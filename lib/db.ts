import {DatabaseSync} from 'node:sqlite';
import {mkdirSync} from 'node:fs';
import {dirname,resolve} from 'node:path';
const globalDB=globalThis as typeof globalThis & {gfDB?:DatabaseSync};
export function db(){if(!globalDB.gfDB){const path=resolve(process.env.DATABASE_PATH||'data/gestorfacil.sqlite');mkdirSync(dirname(path),{recursive:true});const d=new DatabaseSync(path);d.exec(`PRAGMA journal_mode=WAL; PRAGMA busy_timeout=5000;
CREATE TABLE IF NOT EXISTS sessions(id TEXT PRIMARY KEY, secret_hash TEXT NOT NULL, answers TEXT NOT NULL DEFAULT '{}', source TEXT NOT NULL, created_at INTEGER NOT NULL, expires_at INTEGER NOT NULL, result_token TEXT UNIQUE, result TEXT, completed_at INTEGER);
CREATE TABLE IF NOT EXISTS leads(id TEXT PRIMARY KEY, dedup_key TEXT UNIQUE, contact TEXT NOT NULL, created_at INTEGER NOT NULL);
CREATE TABLE IF NOT EXISTS diagnostics(session_id TEXT PRIMARY KEY, lead_id TEXT NOT NULL, score TEXT NOT NULL, questionnaire_version TEXT NOT NULL, privacy_version TEXT NOT NULL, created_at INTEGER NOT NULL);
CREATE TABLE IF NOT EXISTS consents(id TEXT PRIMARY KEY, lead_id TEXT NOT NULL, payload TEXT NOT NULL, created_at INTEGER NOT NULL);
CREATE TABLE IF NOT EXISTS events(id TEXT PRIMARY KEY, session_id TEXT, name TEXT NOT NULL, created_at INTEGER NOT NULL);
CREATE TABLE IF NOT EXISTS jobs(id TEXT PRIMARY KEY, session_id TEXT UNIQUE NOT NULL, status TEXT NOT NULL DEFAULT 'pending', attempts INTEGER NOT NULL DEFAULT 0, next_attempt INTEGER NOT NULL DEFAULT 0, last_error TEXT);
CREATE TABLE IF NOT EXISTS contacts(idempotency_key TEXT PRIMARY KEY, lead_id TEXT NOT NULL, created_at INTEGER NOT NULL);
CREATE TABLE IF NOT EXISTS rate_limits(key TEXT PRIMARY KEY, count INTEGER NOT NULL, expires_at INTEGER NOT NULL);`);globalDB.gfDB=d;}return globalDB.gfDB;}
export function transaction<T>(fn:()=>T){const d=db();d.exec('BEGIN IMMEDIATE');try{const result=fn();d.exec('COMMIT');return result;}catch(e){d.exec('ROLLBACK');throw e;}}
