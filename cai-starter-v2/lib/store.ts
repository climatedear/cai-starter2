import { promises as fs } from 'fs';
import path from 'path';
import { randomUUID } from 'crypto';

const DATA_DIR = path.join(process.cwd(), 'data');
const file = (name: string) => path.join(DATA_DIR, name + '.json');

async function ensure() {
  await fs.mkdir(DATA_DIR, { recursive: true });
}

export async function insert(collection: string, doc: any) {
  await ensure();
  const f = file(collection);
  let arr: any[] = [];
  try { arr = JSON.parse(await fs.readFile(f, 'utf8')); } catch {}
  const now = new Date().toISOString();
  const withId = { id: randomUUID(), createdAt: now, updatedAt: now, ...doc };
  arr.push(withId);
  await fs.writeFile(f, JSON.stringify(arr, null, 2));
  return withId;
}

export async function all(collection: string) {
  await ensure();
  const f = file(collection);
  try { return JSON.parse(await fs.readFile(f, 'utf8')); } catch { return []; }
}

export async function update(collection: string, id: string, patch: any) {
  await ensure();
  const f = file(collection);
  const arr = await all(collection);
  const idx = arr.findIndex((d:any)=>d.id===id);
  if (idx === -1) return null;
  arr[idx] = { ...arr[idx], ...patch, updatedAt: new Date().toISOString() };
  await fs.writeFile(f, JSON.stringify(arr, null, 2));
  return arr[idx];
}
