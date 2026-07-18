import type { VercelRequest, VercelResponse } from '@vercel/node'
import { Resend } from 'resend'

const resend = process.env.RESEND_API_KEY ? new Resend(process.env.RESEND_API_KEY) : null

function sendJson(res: VercelResponse, status: number, payload: Record<string, unknown>) {
  res.status(status).json(payload)
}

function sanitizeText(input: string | undefined) {
  return (input || '').trim()
}

export default async function handler(req: VercelRequest, res: VercelResponse) {
  if (req.method !== 'POST') {
    return sendJson(res, 405, { success: false, message: 'Method not allowed.' })
  }

  const isProduction = process.env.NODE_ENV === 'production'
  const { name, email, subject, message, company, cfTurnstileResponse } = req.body || {}

  const normalizedName = sanitizeText(name)
  const normalizedEmail = sanitizeText(email)
  const normalizedSubject = sanitizeText(subject)
  const normalizedMessage = sanitizeText(message)
  const honeypot = sanitizeText(company)
  const turnstileToken = sanitizeText(cfTurnstileResponse)

  if (honeypot) {
    return sendJson(res, 400, { success: false, message: 'Bot submission detected.' })
  }

  if (!normalizedName || normalizedName.length < 2) {
    return sendJson(res, 400, { success: false, message: 'Please enter your name.' })
  }

  if (!normalizedEmail || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(normalizedEmail)) {
    return sendJson(res, 400, { success: false, message: 'Please provide a valid email address.' })
  }

  if (!normalizedSubject || normalizedSubject.length < 3) {
    return sendJson(res, 400, { success: false, message: 'Please provide a subject.' })
  }

  if (!normalizedMessage || normalizedMessage.length < 10) {
    return sendJson(res, 400, { success: false, message: 'Please include a message with at least 10 characters.' })
  }

  if (!process.env.CONTACT_TO_EMAIL) {
    if (!isProduction) {
      return sendJson(res, 200, { success: true, message: 'Your message was received. Local preview mode is enabled.' })
    }

    return sendJson(res, 500, { success: false, message: 'Recipient email is not configured.' })
  }

  if (process.env.TURNSTILE_SECRET_KEY) {
    try {
      const verificationResponse = await fetch('https://challenges.cloudflare.com/turnstile/v0/siteverify', {
        method: 'POST',
        headers: { 'Content-Type': 'application/x-www-form-urlencoded' },
        body: new URLSearchParams({
          secret: process.env.TURNSTILE_SECRET_KEY,
          response: turnstileToken,
        }),
      })

      const verification = (await verificationResponse.json()) as { success?: boolean }

      if (!verification.success) {
        return sendJson(res, 400, { success: false, message: 'Spam verification failed. Please try again.' })
      }
    } catch {
      return sendJson(res, 500, { success: false, message: 'Unable to verify security challenge right now.' })
    }
  } else if (isProduction) {
    return sendJson(res, 500, { success: false, message: 'Spam protection is not configured.' })
  }

  if (!process.env.RESEND_API_KEY) {
    if (isProduction) {
      return sendJson(res, 500, { success: false, message: 'Email service is not configured.' })
    }

    return sendJson(res, 200, { success: true, message: 'Your message was received. Local preview mode is enabled.' })
  }

  if (!resend) {
    return sendJson(res, 500, { success: false, message: 'Email service is unavailable.' })
  }

  try {
    const emailResult = await resend.emails.send({
      from: process.env.RESEND_FROM_EMAIL || 'Portfolio Contact <onboarding@resend.dev>',
      to: [process.env.CONTACT_TO_EMAIL],
      replyTo: normalizedEmail,
      subject: `New portfolio contact: ${normalizedSubject}`,
      html: `
        <h2>New contact form submission</h2>
        <p><strong>Name:</strong> ${normalizedName}</p>
        <p><strong>Email:</strong> ${normalizedEmail}</p>
        <p><strong>Subject:</strong> ${normalizedSubject}</p>
        <p><strong>Message:</strong></p>
        <p>${normalizedMessage.replace(/\n/g, '<br />')}</p>
      `,
      text: `New contact form submission\nName: ${normalizedName}\nEmail: ${normalizedEmail}\nSubject: ${normalizedSubject}\nMessage: ${normalizedMessage}`,
    })

    if (emailResult.error) {
      return sendJson(res, 502, { success: false, message: 'The email could not be delivered.' })
    }

    return sendJson(res, 200, { success: true, message: 'Your message was sent successfully.' })
  } catch (error) {
    console.error('Contact email failed', error)
    return sendJson(res, 500, { success: false, message: 'We could not send your message right now.' })
  }
}
