import {db,transaction} from '../lib/db';
const days=Number(process.env.RETENTION_DAYS||90);
if(!Number.isFinite(days)||days<1)throw Error('RETENTION_DAYS inválido');
const cutoff=Date.now()-days*86400000;
transaction(()=>{const d=db();d.prepare('DELETE FROM jobs WHERE session_id IN (SELECT id FROM sessions WHERE created_at<?)').run(cutoff);d.prepare('DELETE FROM events WHERE created_at<?').run(cutoff);d.prepare('DELETE FROM diagnostics WHERE created_at<?').run(cutoff);d.prepare('DELETE FROM sessions WHERE created_at<?').run(cutoff);d.prepare('DELETE FROM contacts WHERE created_at<?').run(cutoff);d.prepare('DELETE FROM consents WHERE created_at<?').run(cutoff);d.prepare('DELETE FROM leads WHERE created_at<? AND id NOT IN (SELECT lead_id FROM diagnostics) AND id NOT IN (SELECT lead_id FROM contacts)').run(cutoff);});
db().exec('PRAGMA wal_checkpoint(TRUNCATE); VACUUM;');
console.log('Limpeza concluída conforme o prazo configurado.');
