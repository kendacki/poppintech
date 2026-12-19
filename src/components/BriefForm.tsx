import { useEffect, useRef, useState, type ChangeEvent, type FormEvent } from 'react'
import { createPortal } from 'react-dom'
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion'
import { ease, shake } from '../motion'
import { sendOrder } from '../sendOrder'
import { Button } from './Button'
import { Icon } from './Icon'

type Errors = {
  name?: string
  email?: string
  phone?: string
  company?: string
  requirement?: string
  file?: string
}

const empty: Errors = {}

const interests = ['Laptop', 'Phone', 'Desktop', 'Printer', 'Office', 'Other'] as const

function fileMessage(file: File | null) {
  if (!file) return undefined
  const name = file.name.toLowerCase()
  const allowed = name.endsWith('.pdf') || name.endsWith('.png') || name.endsWith('.xlsx')
  if (!allowed) return 'Please use a PDF, PNG, or XLSX file.'
  if (file.size > 10 * 1024 * 1024) return 'Please keep the attachment under 10 MB.'
  return undefined
}

function fileSize(bytes: number) {
  if (bytes < 1024 * 1024) return `${Math.max(1, Math.round(bytes / 1024))} KB`
  return `${(bytes / (1024 * 1024)).toFixed(1)} MB`
}

export function BriefForm() {
  const reduce = useReducedMotion()
  const buttonRef = useRef<HTMLButtonElement>(null)
  const fileRef = useRef<HTMLInputElement>(null)
  const [name, setName] = useState('')
  const [email, setEmail] = useState('')
  const [phone, setPhone] = useState('')
  const [company, setCompany] = useState('')
  const [requirement, setRequirement] = useState('')
  const [picked, setPicked] = useState<string[]>([])
  const [file, setFile] = useState<File | null>(null)
  const [consent, setConsent] = useState(false)
  const [errors, setErrors] = useState<Errors>(empty)
  const [status, setStatus] = useState<'idle' | 'loading' | 'success'>('idle')
  const [sendError, setSendError] = useState<string | null>(null)
  const [lockWidth, setLockWidth] = useState<number>()
  const [notice, setNotice] = useState(false)
  const closeRef = useRef<HTMLButtonElement>(null)

  function validate(nextFile = file): Errors {
    const next: Errors = {}
    if (!name.trim()) next.name = 'Please add your name.'
    if (!email.trim()) next.email = 'Please add your email.'
    else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim())) next.email = 'That email needs a domain after the @.'
    if (phone.trim() && phone.replace(/\D/g, '').length < 7) next.phone = 'Add a phone number we can reach.'
    if (!company.trim()) next.company = 'Please add a company, or your own name if this order is for you.'
    const note = requirement.trim()
    if (!note) next.requirement = 'Tell us what you would like to order.'
    else if (note.length < 12) next.requirement = 'Add the quantity, or the name of the model.'
    const fileError = fileMessage(nextFile)
    if (fileError) next.file = fileError
    return next
  }

  function openFile() {
    const input = fileRef.current
    if (!input || status === 'success') return
    input.value = ''
    input.click()
  }

  function onFile(event: ChangeEvent<HTMLInputElement>) {
    const next = event.target.files?.[0] ?? null
    setFile(next)
    setErrors((current) => ({ ...current, file: fileMessage(next) }))
  }

  function clearFile() {
    setFile(null)
    setErrors((current) => ({ ...current, file: undefined }))
    if (fileRef.current) fileRef.current.value = ''
  }

  function toggleInterest(item: string) {
    if (status === 'success') return
    setPicked((current) => (current.includes(item) ? current.filter((value) => value !== item) : [...current, item]))
  }

  async function onSubmit(event: FormEvent) {
    event.preventDefault()
    const next = validate()
    setErrors(next)
    setSendError(null)
    if (Object.values(next).some(Boolean)) return

    setLockWidth(buttonRef.current?.getBoundingClientRect().width)
    setStatus('loading')
    try {
      if (!navigator.onLine) throw new Error('The order did not go through. Please try again.')
      await sendOrder({
        name,
        email,
        phone,
        company,
        requirement,
        picked,
        consent,
        file,
      })
      setStatus('success')
      setNotice(true)
    } catch (error) {
      setStatus('idle')
      setSendError(error instanceof Error ? error.message : 'The order did not go through. Please try again.')
    } finally {
      setLockWidth(undefined)
    }
  }

  const sent = status === 'success'

  useEffect(() => {
    if (!notice) return
    closeRef.current?.focus()
    const onKey = (event: KeyboardEvent) => {
      if (event.key === 'Escape') setNotice(false)
    }
    document.body.style.overflow = 'hidden'
    window.addEventListener('keydown', onKey)
    return () => {
      document.body.style.overflow = ''
      window.removeEventListener('keydown', onKey)
    }
  }, [notice])

  return (
    <div className="order-card">
      <aside className="order-intro">
        <div className="order-intro-top">
          <div className="order-pills">
            <a className="order-pill" href="mailto:procurement@poppintechs.com">
              procurement@poppintechs.com
            </a>
            <button type="button" className="order-pill" onClick={() => document.getElementById('name')?.focus()}>
              Place an order
            </button>
          </div>
        </div>
        <p className="order-person">
          <strong>
            Promise <span className="order-dash">-</span>
          </strong>
          <span>We are ready to receive your order and ensure that your order is delivered on time.</span>
        </p>
        <div className="order-portrait">
          <img
            src="/assets/photo/promise-portrait.png?v=p7"
            alt=""
            width={1623}
            height={2024}
          />
        </div>
        <p className="order-line">
          Every order
          <br />
          starts with a <span>list.</span>
        </p>
      </aside>

      <form className="order-form" noValidate onSubmit={onSubmit}>
        <h2 className="order-ask">What can we get for you?</h2>
        <p className="order-kicker">I&apos;m ordering</p>
        <div className="order-chips" role="group" aria-label="I'm ordering">
          {interests.map((item) => {
            const on = picked.includes(item)
            return (
              <button
                key={item}
                type="button"
                className={`order-chip ${on ? 'is-on' : ''}`}
                aria-pressed={on}
                disabled={sent}
                onClick={() => toggleInterest(item)}
              >
                {item}
              </button>
            )
          })}
        </div>

        <Field
          id="name"
          label="Your name"
          value={name}
          autoComplete="name"
          error={errors.name}
          success={sent}
          onChange={(value) => {
            setName(value)
            setErrors((current) => ({ ...current, name: undefined }))
          }}
        />
        <Field
          id="email"
          label="Email"
          type="email"
          value={email}
          autoComplete="email"
          error={errors.email}
          success={sent}
          onChange={(value) => {
            setEmail(value)
            setErrors((current) => ({ ...current, email: undefined }))
          }}
        />
        <Field
          id="phone"
          label="Phone"
          type="tel"
          value={phone}
          autoComplete="tel"
          error={errors.phone}
          success={sent}
          onChange={(value) => {
            setPhone(value)
            setErrors((current) => ({ ...current, phone: undefined }))
          }}
        />
        <Field
          id="company"
          label="Company or organisation"
          value={company}
          autoComplete="organization"
          error={errors.company}
          success={sent}
          onChange={(value) => {
            setCompany(value)
            setErrors((current) => ({ ...current, company: undefined }))
          }}
        />

        <div className="field-block is-area">
          <label className="field-label" htmlFor="requirement">
            Your order
          </label>
          <textarea
            id="requirement"
            className={`textarea ${errors.requirement ? 'is-invalid' : ''} ${sent ? 'is-success' : ''}`}
            value={requirement}
            readOnly={sent}
            aria-invalid={errors.requirement ? true : undefined}
            onChange={(event) => {
              setRequirement(event.target.value)
              setErrors((current) => ({ ...current, requirement: undefined }))
            }}
          />
          <p className="field-error" role={errors.requirement ? 'alert' : undefined}>
            {errors.requirement ? (
              <>
                <Icon name="warning" size="sm" />
                {errors.requirement}
              </>
            ) : null}
          </p>
        </div>

        <div className="order-file">
          <span className="field-label" id="attachment-label">
            A list or a picture, optional
          </span>
          <div className="order-file-line">
            <button
              type="button"
              className="order-file-btn"
              onClick={openFile}
              disabled={sent}
              aria-describedby="attachment-note"
            >
              <Icon name="file" size="sm" />
              {file ? 'Replace file' : 'Choose a file'}
            </button>
            <span className={`order-file-name ${file ? '' : 'is-empty'}`} id="attachment-note">
              {file ? `${file.name} · ${fileSize(file.size)}` : 'PDF, PNG, or XLSX, up to 10 MB'}
            </span>
            {file ? (
              <button type="button" className="order-file-clear" onClick={clearFile} disabled={sent}>
                Remove
              </button>
            ) : null}
          </div>
          <input
            ref={fileRef}
            id="attachment"
            className="sr-only"
            type="file"
            tabIndex={-1}
            accept=".pdf,.png,.xlsx,application/pdf,image/png,application/vnd.openxmlformats-officedocument.spreadsheetml.sheet"
            disabled={sent}
            aria-labelledby="attachment-label"
            onChange={onFile}
          />
          <p className="field-error" role={errors.file ? 'alert' : undefined}>
            {errors.file ? (
              <>
                <Icon name="fileExclamation" size="sm" />
                {errors.file}
              </>
            ) : null}
          </p>
        </div>

        <label className="consent">
          <input
            type="checkbox"
            checked={consent}
            disabled={sent}
            onChange={(event) => setConsent(event.target.checked)}
          />
          <span className="box">{consent ? <Icon name="check" size="sm" /> : null}</span>
          Please contact me about this order.
        </label>

        <Button ref={buttonRef} type="submit" size="md" busy={status === 'loading'} disabled={sent} lockWidth={lockWidth}>
          {status === 'loading' ? 'Sending' : 'Send the order'}
        </Button>

        <div className="form-status">
          {sendError ? (
            <motion.p className="form-error" role="alert" animate={reduce ? undefined : shake}>
              <Icon name="warning" size="sm" />
              <span>{sendError}</span>
              <button type="button" className="dismiss" onClick={() => setSendError(null)} aria-label="Dismiss">
                <Icon name="closeCircle" size="sm" />
              </button>
            </motion.p>
          ) : (
            <p className="form-error" />
          )}
          <p className={`helper ${sent ? 'is-success' : ''}`} aria-live="polite">
            {sent ? (
              <>
                <Icon name="checkCircle" size="sm" />
                We have your order. We will reply within 15 minutes.
              </>
            ) : (
              'We will reply within 15 minutes.'
            )}
          </p>
        </div>

        {createPortal(
          <AnimatePresence>
            {notice ? (
              <motion.div
                className="sent-layer"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                transition={{ duration: reduce ? 0.01 : 0.25, ease }}
                onMouseDown={(event) => {
                  if (event.target === event.currentTarget) setNotice(false)
                }}
              >
                <motion.div
                  className="sent-dialog"
                  role="dialog"
                  aria-modal="true"
                  aria-labelledby="sent-title"
                  initial={reduce ? { opacity: 0 } : { opacity: 0, y: 16, scale: 0.96 }}
                  animate={{ opacity: 1, y: 0, scale: 1 }}
                  exit={reduce ? { opacity: 0 } : { opacity: 0, y: 8, scale: 0.98 }}
                  transition={{ duration: reduce ? 0.01 : 0.35, ease }}
                >
                  <button
                    ref={closeRef}
                    type="button"
                    className="sent-close"
                    onClick={() => setNotice(false)}
                    aria-label="Close"
                  >
                    <Icon name="closeCircle" />
                  </button>
                  <motion.div
                    className="sent-mark"
                    initial={reduce ? false : { scale: 0.7, opacity: 0 }}
                    animate={{ scale: 1, opacity: 1 }}
                    transition={reduce ? { duration: 0.01 } : { type: 'spring', stiffness: 360, damping: 18, delay: 0.08 }}
                  >
                    <Icon name="check" />
                  </motion.div>
                  <h2 id="sent-title" className="card-title">
                    Order received.
                  </h2>
                  <p className="support">We will reply within 15 minutes.</p>
                </motion.div>
              </motion.div>
            ) : null}
          </AnimatePresence>,
          document.body,
        )}
      </form>
    </div>
  )
}

function Field({
  id,
  label,
  value,
  error,
  success,
  onChange,
  type = 'text',
  autoComplete,
}: {
  id: string
  label: string
  value: string
  error?: string
  success: boolean
  onChange: (value: string) => void
  type?: string
  autoComplete?: string
}) {
  return (
    <div className="field-block">
      <label className="field-label" htmlFor={id}>
        {label}
      </label>
      <input
        id={id}
        className={`input ${error ? 'is-invalid' : ''} ${success ? 'is-success' : ''}`}
        type={type}
        value={value}
        autoComplete={autoComplete}
        readOnly={success}
        aria-invalid={error ? true : undefined}
        onChange={(event) => onChange(event.target.value)}
      />
      <p className="field-error" role={error ? 'alert' : undefined}>
        {error ? (
          <>
            <Icon name="warning" size="sm" />
            {error}
          </>
        ) : null}
      </p>
    </div>
  )
}
