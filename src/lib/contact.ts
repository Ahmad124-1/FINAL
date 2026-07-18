export type ContactFormValues = {
  name: string
  email: string
  subject: string
  message: string
  company?: string
  cfTurnstileResponse?: string
}

export type ContactApiResponse = {
  success: boolean
  message: string
}

export function validateContactForm(values: ContactFormValues) {
  const errors: Partial<Record<keyof ContactFormValues, string>> = {}

  if (!values.name.trim()) {
    errors.name = 'Please enter your name.'
  } else if (values.name.trim().length < 2) {
    errors.name = 'Name should be at least 2 characters.'
  }

  if (!values.email.trim()) {
    errors.email = 'Please enter your email address.'
  } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(values.email)) {
    errors.email = 'Please enter a valid email address.'
  }

  if (!values.subject.trim()) {
    errors.subject = 'Please enter a subject.'
  } else if (values.subject.trim().length < 3) {
    errors.subject = 'Subject should be at least 3 characters.'
  }

  if (!values.message.trim()) {
    errors.message = 'Please enter a message.'
  } else if (values.message.trim().length < 10) {
    errors.message = 'Message should be at least 10 characters.'
  }

  if (values.company) {
    errors.company = 'Bot submission detected.'
  }

  return {
    errors,
    isValid: Object.keys(errors).length === 0,
  }
}

export async function submitContactForm(
  values: ContactFormValues,
  endpoint = import.meta.env.VITE_CONTACT_ENDPOINT || '/api/contact',
): Promise<ContactApiResponse> {
  const response = await fetch(endpoint, {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
      Accept: 'application/json',
    },
    body: JSON.stringify(values),
  })

  const data = (await response.json().catch(() => ({}))) as ContactApiResponse & { error?: string }

  if (!response.ok) {
    throw new Error(data.message || data.error || 'Unable to send your message right now.')
  }

  return data
}
