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
    requirement: order.requirement.trim(),
    contact: order.consent ? 'Please contact me about this order.' : 'No contact requested.',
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
  if (message.trim()) return message
  return 'The order did not go through. Please try again.'
}

export async function sendOrder(order: OrderMail) {
  const data = fields(order)
  const controller = new AbortController()
  const timer = window.setTimeout(() => controller.abort(), 70000)

  let payload: SubmitPayload | null = null
  try {
    let response: Response
    if (order.file) {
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
      body.append('attachment', order.file, order.file.name)
      response = await fetch(endpoint, {
        method: 'POST',
        headers: { Accept: 'application/json' },
        body,
        signal: controller.signal,
      })
    } else {
      response = await fetch(endpoint, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          Accept: 'application/json',
        },
        body: JSON.stringify({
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
          Attachment: 'None',
        }),
        signal: controller.signal,
      })
    }
    payload = await readPayload(response)
  } catch {
    throw new Error('The order did not go through. Please try again.')
  } finally {
    window.clearTimeout(timer)
  }

  if (String(payload?.success) === 'true') return
  throw new Error(failMessage(payload))
}
