import {session,guard,readBody,complete,apiError} from '@/lib/server';
import {answersSchema,contactSchema} from '@/lib/validation';
import {cleanAnswers,validateAnswers} from '@/config/questionnaire';
export const runtime='nodejs';
export async function POST(req:Request){try{guard(req);const s=await session();if(!s)return Response.json({error:'Sua sessão expirou. Volte ao início para retomá-la.'},{status:401});if(s.result_token)return Response.json({token:s.result_token});const body=await readBody(req);if(body.website)return Response.json({error:'Solicitação inválida.'},{status:422});const a=cleanAnswers(answersSchema.parse(body.answers));const errors=validateAnswers(a);if(errors.length)return Response.json({error:`Revise: ${errors.join(' ')}`},{status:422});const c=contactSchema.parse(body.contact);const token=complete(s,a,c);return Response.json({token});}catch{return apiError();}}
