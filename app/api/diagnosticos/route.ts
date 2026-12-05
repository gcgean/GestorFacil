import {cookies} from 'next/headers';
import {randomUUID} from 'node:crypto';
import {db} from '@/lib/db';
import {session,opaque,hash,guard,readBody,apiError,event} from '@/lib/server';
import {sourceSchema,answersSchema} from '@/lib/validation';
import {cleanAnswers,validateAnswers} from '@/config/questionnaire';
export const runtime='nodejs';
export async function GET(){const s=await session();return Response.json(s?{answers:JSON.parse(s.answers),resultToken:s.result_token}:{answers:{}},{headers:{'Cache-Control':'no-store'}});}
export async function POST(req:Request){try{guard(req);const body=await readBody(req);const existing=await session();if(existing&&!existing.completed_at)return Response.json({ok:true});const source=sourceSchema.parse(body.source||{});const secret=opaque();const id=randomUUID();db().prepare('INSERT INTO sessions(id,secret_hash,source,created_at,expires_at) VALUES(?,?,?,?,?)').run(id,hash(secret),JSON.stringify(source),Date.now(),Date.now()+7*86400000);(await cookies()).set('gf_session',secret,{httpOnly:true,secure:process.env.PRODUCTION_READY==='true'||new URL(req.url).protocol==='https:',sameSite:'strict',path:'/',maxAge:7*86400});event(id,'diagnostic_start');return Response.json({ok:true});}catch{return apiError();}}
export async function PATCH(req:Request){try{guard(req);const s=await session();if(!s||s.completed_at)return Response.json({error:'Sessão expirada ou já concluída. Inicie um novo diagnóstico.'},{status:409});const body=await readBody(req);const a=cleanAnswers(answersSchema.parse(body.answers));if(validateAnswers(a,false).length)return Response.json({error:'Revise as respostas selecionadas.'},{status:422});db().prepare('UPDATE sessions SET answers=? WHERE id=?').run(JSON.stringify(a),s.id);event(s.id,'diagnostic_step_complete');return Response.json({ok:true});}catch{return apiError();}}
