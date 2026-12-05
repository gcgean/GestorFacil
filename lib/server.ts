import {randomBytes,randomUUID,createHash} from 'node:crypto';
import {cookies} from 'next/headers';
import {db,transaction} from './db';
import type {Answers} from '@/config/questionnaire';
import {analyze,type Analysis} from './diagnostic-engine';
import {score} from './lead-scoring';
import {contactSchema,type Contact} from './validation';
import {institutionalOnly} from '@/config/publication';

export function unavailableForInstitutionalSite() {
  return institutionalOnly ? Response.json(
    {error: 'O diagnóstico e a coleta de contatos ainda não estão disponíveis.'},
    {status: 503, headers: {'Cache-Control': 'no-store'}},
  ) : null;
}

export const hash=(s:string)=>createHash('sha256').update(s).digest('hex');
export const opaque=()=>randomBytes(32).toString('base64url');
export type Session={id:string;secret_hash:string;answers:string;source:string;created_at:number;expires_at:number;result_token:string|null;result:string|null;completed_at:number|null};
export async function session(){const c=(await cookies()).get('gf_session')?.value;if(!c)return null;return db().prepare('SELECT * FROM sessions WHERE secret_hash=? AND expires_at>?').get(hash(c),Date.now()) as Session|undefined;}
export function event(id:string,name:string){db().prepare('INSERT INTO events VALUES(?,?,?,?)').run(randomUUID(),id,name,Date.now());}
export function saveLead(c:Contact){const contact={...c,email:c.email.trim().toLowerCase(),phone:c.phone.replace(/\D/g,'')};const key=contact.email?hash(`email:${contact.email}`):contact.phone?hash(`phone:${contact.phone}`):randomUUID();const existing=db().prepare('SELECT id FROM leads WHERE dedup_key=?').get(key) as {id:string}|undefined;const id=existing?.id||randomUUID();if(existing)db().prepare('UPDATE leads SET contact=? WHERE id=?').run(JSON.stringify(contact),id);else db().prepare('INSERT INTO leads VALUES(?,?,?,?)').run(id,key,JSON.stringify(contact),Date.now());db().prepare('INSERT INTO consents VALUES(?,?,?,?)').run(randomUUID(),id,JSON.stringify({requestFollowUp:c.requestFollowUp,marketingOptIn:c.marketingOptIn,privacyVersion:'gf-privacy-staging-v1'}),Date.now());return id;}
export function complete(s:Session,a:Answers,c:Contact){return transaction(()=>{const current=db().prepare('SELECT result_token FROM sessions WHERE id=?').get(s.id) as {result_token:string|null};if(current.result_token)return current.result_token;const leadId=saveLead(c);const token=opaque();const result={...analyze(a),company:c.company,sector:a.sector,staffSize:a.staff_size};db().prepare('UPDATE sessions SET answers=?,result_token=?,result=?,completed_at=? WHERE id=?').run(JSON.stringify(a),token,JSON.stringify(result),Date.now(),s.id);db().prepare('INSERT INTO diagnostics VALUES(?,?,?,?,?,?)').run(s.id,leadId,JSON.stringify(score(a)),'gestor-facil-360-v1','gf-privacy-staging-v1',Date.now());db().prepare('INSERT INTO jobs(id,session_id) VALUES(?,?)').run(randomUUID(),s.id);event(s.id,'diagnostic_complete');event(s.id,'lead_saved');if(c.requestFollowUp)event(s.id,'meeting_requested');return token;});}
export type PublicResult=Analysis&{company:string;sector:string;staffSize:string};
export async function resultFor(token:string){if(institutionalOnly||!/^[A-Za-z0-9_-]{43}$/.test(token))return null;const s=await session();if(!s||s.result_token!==token||!s.result)return null;return JSON.parse(s.result) as PublicResult;}
export async function readBody(req:Request){const length=Number(req.headers.get('content-length')||0);if(length>24000)throw new Error('Payload muito grande');const reader=req.body?.getReader();let text='';let size=0;if(reader){const decoder=new TextDecoder();while(true){const {done,value}=await reader.read();if(done)break;size+=value.byteLength;if(size>24000){await reader.cancel();throw new Error('Payload muito grande');}text+=decoder.decode(value,{stream:true});}text+=decoder.decode();}return JSON.parse(text);}
export function guard(req:Request){const origin=req.headers.get('origin');const expectedOrigin=new URL(process.env.NEXT_PUBLIC_SITE_URL||'http://localhost:3180').origin;const localOrigin=!!origin&&/^http:\/\/(localhost|127\.0\.0\.1):\d+$/.test(origin)&&new URL(origin).host===req.headers.get('host');if(!origin||(origin!==expectedOrigin&&!(process.env.PRODUCTION_READY!=='true'&&localOrigin)))throw new Error('Origem não autorizada');if(!req.headers.get('content-type')?.startsWith('application/json'))throw new Error('Formato inválido');if(process.env.NODE_ENV==='production'&&process.env.PRODUCTION_READY==='true'&&(!process.env.PRIVACY_CONTROLLER||!process.env.PRIVACY_EMAIL))throw new Error('Configuração de privacidade pendente');const ip=process.env.TRUST_PROXY==='true'?req.headers.get('x-forwarded-for')?.split(',')[0].trim()||'unknown':'local';const key=hash(ip);const now=Date.now();db().prepare('DELETE FROM rate_limits WHERE expires_at<?').run(now);const row=db().prepare('SELECT count FROM rate_limits WHERE key=?').get(key) as {count:number}|undefined;if((row?.count||0)>=120)throw new Error('Muitas solicitações. Aguarde alguns minutos.');db().prepare('INSERT INTO rate_limits VALUES(?,1,?) ON CONFLICT(key) DO UPDATE SET count=count+1').run(key,now+600000);}
export function apiError(){return Response.json({error:'Não foi possível salvar. Revise os dados e tente novamente. Suas respostas continuam nesta tela.'},{status:400});}
export {contactSchema};
