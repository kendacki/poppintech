const inbox = 'procurement@poppintechs.com'

export type OrderMail = {
  name: string
  email: string
  phone: string
  company: string
  requirement: string
  picked: string[]
  consent: boolean
  file: File | null
}

export async function sendOrder(order: OrderMail) {
  const name = order.name.trim()
  const email = order.email.trim()
  const company = order.company.trim()
  const phone = order.phone.trim()
  const body = new FormData()

  body.append('_subject', `New order from ${name} — ${company}`)
  body.append('_template', 'table')
  body.append('_captcha', 'false')
  body.append('_replyto', email)
  body.append('Name', name)
  body.append('Email', email)
  body.append('Phone', phone || 'Not given')
  body.append('Organisation', company)
  body.append('Ordering', order.picked.length > 0 ? order.picked.join(', ') : 'Not specified')
  body.append('Order', order.requirement.trim())
  body.append('Contact', order.consent ? 'Please contact me about this order.' : 'No contact requested.')

  if (order.file) body.append('attachment', order.file, order.file.name)
  else body.append('Attachment', 'None')

  let payload: { success?: string; message?: string } | null = null
  try {
    const response = await fetch(`https://formsubmit.co/ajax/${inbox}`, {
      method: 'POST',
      headers: { Accept: 'application/json' },
      body,
      signal: AbortSignal.timeout(20000),
    })
    payload = (await response.json()) as { success?: string; message?: string }
  } catch {
    throw new Error('The order did not go through. Please try again.')
  }

  if (String(payload?.success) === 'true') return

  const message = payload?.message ?? ''
  if (/activation/i.test(message)) {
    throw new Error(
      'Open the activation email sent to procurement@poppintechs.com and confirm it once. Then send the order again.',
    )
  }
  throw new Error('The order did not go through. Please try again.')
}
