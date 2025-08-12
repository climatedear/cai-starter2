import { NextRequest, NextResponse } from 'next/server';
import { insert } from '../../../lib/store';
import { sendMail } from '../../../lib/mail';

export async function POST(req: NextRequest) {
  const body = await req.json();
  const required = ['personName','summary','eventDate','evidenceUrl','nomName','nomEmail','consent'];
  for (const k of required) {
    if (!body[k]) return NextResponse.json({ error: `Missing field: ${k}` }, { status: 400 });
  }
  const entry = await insert('entries', {
    personName: body.personName, role: body.role || '', org: body.org || '', country: body.country || '',
    summary: body.summary, eventDate: body.eventDate, evidenceUrl: body.evidenceUrl,
    status: 'Awaiting reply',
    notice: {
      sentAt: new Date().toISOString(),
      dueAt: new Date(Date.now() + 14*24*60*60*1000).toISOString(),
      status: 'Invited'
    },
    nominator: { name: body.nomName, email: body.nomEmail, phone: body.nomPhone || '' }
  });

  // Simulate notification to subject and confirmation to nominator.
  const subjectEmail = 'subject@example.com'; // Replace with real discovery in production.
  await sendMail(subjectEmail, 'Right of reply invitation', `<p>You have been nominated for inclusion. Reply within fourteen days.</p>`);
  await sendMail(body.nomEmail, 'Nomination received', `<p>Thank you. Your nomination will follow a fourteen day right of reply process.</p>`);

  return NextResponse.json({ ok: true, id: entry.id });
}
