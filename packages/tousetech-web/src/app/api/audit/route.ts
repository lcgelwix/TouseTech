import { NextRequest, NextResponse } from 'next/server';
import nodemailer from 'nodemailer';
import { escapeHtml } from '../../../lib/escape-html';

export async function POST(req: NextRequest) {
  const { business, website, instagram, goal, email } = await req.json();

  if (!business || !goal || !email) {
    return NextResponse.json(
      { error: 'Business name, goal and email are required.' },
      { status: 400 },
    );
  }

  const transporter = nodemailer.createTransport({
    host: process.env.SMTP_HOST,
    port: Number(process.env.SMTP_PORT) || 587,
    secure: false,
    auth: {
      user: process.env.SMTP_USER,
      pass: process.env.SMTP_PASS,
    },
  });

  await transporter.sendMail({
    from: `"TouseTech" <${process.env.SMTP_USER}>`,
    to: process.env.CONTACT_TO_EMAIL,
    replyTo: email,
    subject: `[TouseTech] Free ad audit request: ${business}`,
    html: `
      <h2>New free ad audit request</h2>
      <p><strong>Business:</strong> ${escapeHtml(business)}</p>
      <p><strong>Website:</strong> ${escapeHtml(website || 'Not provided')}</p>
      <p><strong>Instagram:</strong> ${escapeHtml(instagram || 'Not provided')}</p>
      <p><strong>Email:</strong> ${escapeHtml(email)}</p>
      <hr />
      <p><strong>What they want more of:</strong></p>
      <p>${escapeHtml(goal).replace(/\n/g, '<br />')}</p>
    `,
  });

  return NextResponse.json({ ok: true });
}
