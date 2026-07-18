import { Resend } from 'resend'

import type { ContactFormValues } from './contact'

type ContactRequest = {
  method?: string
  body?: Partial<ContactFormValues> | null
  headers?: Record<string, string | undefined>
}

type ContactResponse = {
  status(code: number): ContactResponse
  json(payload: Record<string, unknown>): void
}

type ContactHandlerOptions = {
  env?: Record<string, string | undefined>
  fetchImpl?: typeof fetch
}

function sanitizeText(input: string | undefined) {
  return (input || '').trim()
}

function createErrorResponse(res: ContactResponse, status: number, message: string) {
  return res.status(status).json({ success: false, message })
}

export async function handleContactSubmission(
  req: ContactRequest,
  res: ContactResponse,
  options: ContactHandlerOptions = {},
) {
  if (req.method !== 'POST') {
    return createErrorResponse(res, 405, 'Method not allowed.')
  }

  const env = options.env || process.env
  const fetchImpl = options.fetchImpl || fetch
  const body = req.body || {}

  const name = sanitizeText(body.name)
  const email = sanitizeText(body.email)
  const subject = sanitizeText(body.subject)
  const message = sanitizeText(body.message)
  const company = sanitizeText(body.company)
  const turnstileToken = sanitizeText(body.cfTurnstileResponse)

  if (company) {
    return createErrorResponse(res, 400, 'Bot submission detected.')
  }

  if (!name || name.length < 2) {
    return createErrorResponse(res, 400, 'Please enter your name.')
  }

  if (!email || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
    return createErrorResponse(res, 400, 'Please provide a valid email address.')
  }

  if (!subject || subject.length < 3) {
    return createErrorResponse(res, 400, 'Please provide a subject.')
  }

  if (!message || message.length < 10) {
    return createErrorResponse(res, 400, 'Please include a message with at least 10 characters.')
  }

  const isProduction = env.NODE_ENV === 'production'
  const turnstileSecretKey = env.TURNSTILE_SECRET_KEY
  const resendApiKey = env.RESEND_API_KEY
  const recipientEmail = env.CONTACT_TO_EMAIL

  if (turnstileSecretKey) {
    try {
      const verificationResponse = await fetchImpl('https://challenges.cloudflare.com/turnstile/v0/siteverify', {
        method: 'POST',
        headers: { 'Content-Type': 'application/x-www-form-urlencoded' },
        body: new URLSearchParams({
          secret: turnstileSecretKey,
          response: turnstileToken,
        }),
      })

      const verification = (await verificationResponse.json()) as { success?: boolean }
      if (!verification.success) {
        return createErrorResponse(res, 400, 'Spam verification failed. Please try again.')
      }
    } catch {
      return createErrorResponse(res, 500, 'Unable to verify security challenge right now.')
    }
  } else if (isProduction) {
    return createErrorResponse(res, 500, 'Spam protection is not configured.')
  }

  if (!recipientEmail) {
    if (!isProduction) {
      return res.status(200).json({
        success: true,
        message: 'Your message was received. Local preview mode is enabled.',
      })
    }

    return createErrorResponse(res, 500, 'Recipient email is not configured.')
  }

  if (!resendApiKey) {
    if (isProduction) {
      return createErrorResponse(res, 500, 'Email service is not configured.')
    }

    console.info('[contact] Development mode: email delivery skipped', {
      name,
      email,
      subject,
      message,
    })

    return res.status(200).json({
      success: true,
      message: 'Your message was received. Local preview mode is enabled.',
    })
  }

  try {
    const resend = new Resend(resendApiKey)
    const emailResult = await resend.emails.send({
      from: env.RESEND_FROM_EMAIL || 'Portfolio Contact <onboarding@resend.dev>',
      to: [recipientEmail],
      replyTo: email,
      subject: `New portfolio contact: ${subject}`,
      html: `
        <h2>New contact form submission</h2>
        <p><strong>Name:</strong> ${name}</p>
        <p><strong>Email:</strong> ${email}</p>
        <p><strong>Subject:</strong> ${subject}</p>
        <p><strong>Message:</strong></p>
        <p>${message.replace(/\n/g, '<br />')}</p>
      `,
      text: `New contact form submission\nName: ${name}\nEmail: ${email}\nSubject: ${subject}\nMessage: ${message}`,
    })

    if (emailResult.error) {
      return createErrorResponse(res, 502, 'The email could not be delivered.')
    }

    return res.status(200).json({
      success: true,
      message: 'Your message was sent successfully.',
    })
  } catch (error) {
    console.error('Contact email failed', error)
    return createErrorResponse(res, 500, 'We could not send your message right now.')
  }
}
