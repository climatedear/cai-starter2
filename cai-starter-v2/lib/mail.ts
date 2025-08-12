import { promises as fs } from 'fs';
import path from 'path';

export async function sendMail(to: string, subject: string, html: string) {
  const dir = '/tmp/emails';
  await fs.mkdir(dir, { recursive: true });
  const name = `${Date.now()}_${to.replace(/[^a-z0-9@.]+/gi,'_')}.html`;
  await fs.writeFile(path.join(dir, name), html, 'utf8');
  console.log('Email written to', path.join(dir, name));
  return { ok: true };
}
