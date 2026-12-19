const inbox = 'procurement@poppintechs.com'
const endpoint = `https://formsubmit.co/ajax/${inbox}`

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

type SubmitPayload = {
  success?: string | boolean
  message?: string
}

function fields(order: OrderMail) {
  const name = order.name.trim()
  const email = order.email.trim()
  const company = order.company.trim()
  const phone = order.phone.trim()
  return {
    name,
    email,
    company,
    phone,
    subject: `New order from ${name} — ${company}`,
    ordering: order.picked.length > 0 ? order.picked.join(', ') : 'Not specified',
    requirement: order.file
      ? `${order.requirement.trim()}\n\nAttached file: ${order.file.name}`
      : order.requirement.trim(),
    contact: order.consent ? 'Please contact me about this order.' : 'No contact requested.',
    attachment: order.file ? order.file.name : 'None',
  }
}

async function readPayload(response: Response): Promise<SubmitPayload> {
  const text = await response.text()
  try {
    return JSON.parse(text) as SubmitPayload
  } catch {
    return { success: 'false', message: text }
  }
}

function failMessage(payload: SubmitPayload | null) {
  const message = payload?.message ?? ''
  if (/activat/i.test(message)) {
    return `Open the activation email sent to ${inbox} (check spam too) and confirm it once. Then send the order again.`
  }
  if (message.trim() && message.length < 180 && !message.includes('<')) return message
  return 'The order did not go through. Please try again.'
}

async function post(body: BodyInit, headers: HeadersInit | undefined, timeoutMs: number) {
  const controller = new AbortController()
  const timer = window.setTimeout(() => controller.abort(), timeoutMs)
  try {
    const response = await fetch(endpoint, {
      method: 'POST',
      headers,
      body,
      signal: controller.signal,
    })
    const payload = await readPayload(response)
    if (String(payload?.success) === 'true') return
    throw new Error(failMessage(payload))
  } finally {
    window.clearTimeout(timer)
  }
}

async function sendJson(order: OrderMail) {
  const data = fields(order)
  await post(
    JSON.stringify({
      _subject: data.subject,
      _template: 'table',
      _captcha: 'false',
      _replyto: data.email,
      Name: data.name,
      Email: data.email,
      Phone: data.phone || 'Not given',
      Organisation: data.company,
      Ordering: data.ordering,
      Order: data.requirement,
      Contact: data.contact,
      Attachment: data.attachment,
    }),
    {
      'Content-Type': 'application/json',
      Accept: 'application/json',
    },
    90000,
  )
}

async function sendWithFile(order: OrderMail) {
  const data = fields(order)
  const file = order.file
  if (!file) {
    await sendJson(order)
    return
  }

  const body = new FormData()
  body.append('_subject', data.subject)
  body.append('_template', 'table')
  body.append('_captcha', 'false')
  body.append('_replyto', data.email)
  body.append('Name', data.name)
  body.append('Email', data.email)
  body.append('Phone', data.phone || 'Not given')
  body.append('Organisation', data.company)
  body.append('Ordering', data.ordering)
  body.append('Order', data.requirement)
  body.append('Contact', data.contact)
  body.append('Attachment', data.attachment)
  body.append('attachment', file, file.name)

  await post(body, { Accept: 'application/json' }, 90000)
}

export async function sendOrder(order: OrderMail) {
  if (!order.file) {
    try {
      await sendJson(order)
    } catch (error) {
      if (error instanceof Error && error.message !== 'Failed to fetch') throw error
      throw new Error('The order did not go through. Please try again.')
    }
    return
  }

  try {
    await sendWithFile(order)
  } catch {
    // File posts can stall. Still deliver the order details and the file name.
    await sendJson(order)
  }
}
