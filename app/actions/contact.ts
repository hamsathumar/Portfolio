'use server'

import { Resend } from 'resend'

const resend = new Resend(process.env.RESEND_API_KEY)

export interface ContactFormState {
  status: 'idle' | 'success' | 'error'
  message: string
}

export async function sendContactEmail(
  _prev: ContactFormState,
  formData: FormData,
): Promise<ContactFormState> {
  const name = formData.get('name')?.toString().trim() ?? ''
  const email = formData.get('email')?.toString().trim() ?? ''
  const message = formData.get('message')?.toString().trim() ?? ''

  if (!name || !email || !message) {
    return { status: 'error', message: 'Please fill in all fields.' }
  }

  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
    return { status: 'error', message: 'Please enter a valid email address.' }
  }

  if (message.length > 2000) {
    return { status: 'error', message: 'Message must be under 2000 characters.' }
  }

  try {
    await resend.emails.send({
      from: 'Portfolio Contact <onboarding@resend.dev>',
      to: 'hamsathumar05@gmail.com',
      replyTo: email,
      subject: `Portfolio message from ${name}`,
      html: `
        <div style="font-family: sans-serif; max-width: 600px; margin: 0 auto; padding: 32px;">
          <h2 style="margin: 0 0 8px; font-size: 20px; color: #111;">New message from your portfolio</h2>
          <hr style="border: none; border-top: 1px solid #e5e5e5; margin: 16px 0;" />
          <p style="margin: 0 0 4px; font-size: 13px; color: #888; text-transform: uppercase; letter-spacing: 0.05em;">From</p>
          <p style="margin: 0 0 16px; font-size: 15px; color: #111;">${name} &lt;${email}&gt;</p>
          <p style="margin: 0 0 4px; font-size: 13px; color: #888; text-transform: uppercase; letter-spacing: 0.05em;">Message</p>
          <p style="margin: 0; font-size: 15px; color: #333; line-height: 1.7; white-space: pre-wrap;">${message}</p>
          <hr style="border: none; border-top: 1px solid #e5e5e5; margin: 24px 0;" />
          <p style="margin: 0; font-size: 12px; color: #aaa;">Sent from hamsath.dev portfolio contact form</p>
        </div>
      `,
    })

    return { status: 'success', message: "Message sent! I'll get back to you soon." }
  } catch {
    return { status: 'error', message: 'Something went wrong. Please try emailing me directly.' }
  }
}
