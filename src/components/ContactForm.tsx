import { useState, type ChangeEvent, type FocusEvent, type FormEvent } from 'react'
import { Loader2, Send, XCircle } from 'lucide-react'
import Button from './ui/button'
import { useToast } from './ToastProvider'
import { cn } from '../lib/utils'

type FormValues = {
  name: string
  email: string
  subject: string
  message: string
}

type FieldName = keyof FormValues

type FormErrors = Partial<Record<FieldName, string>>

const initialForm: FormValues = { name: '', email: '', subject: '', message: '' }

function validateField(name: FieldName, value: string): string | undefined {
  const trimmed = value.trim()
  if (name === 'name' && (trimmed.length < 1 || trimmed.length > 200)) return 'Please enter a name between 1 and 200 characters.'
  if (name === 'email' && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(trimmed)) return 'Enter a valid email address.'
  if (name === 'subject' && trimmed.length > 500) return 'Keep the subject under 500 characters.'
  if (name === 'message' && (trimmed.length < 1 || trimmed.length > 5000)) return 'Please enter a message between 1 and 5,000 characters.'
  return undefined
}

export default function ContactForm() {
  const { showToast } = useToast()
  const [form, setForm] = useState<FormValues>(initialForm)
  const [errors, setErrors] = useState<FormErrors>({})
  const [submitting, setSubmitting] = useState(false)
  const [formError, setFormError] = useState<string | null>(null)

  const updateField = (event: ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { name, value } = event.target
    const field = name as FieldName
    setForm((current) => ({ ...current, [field]: value }))
    if (errors[field]) setErrors((current) => ({ ...current, [field]: validateField(field, value) }))
    if (formError) setFormError(null)
  }

  const validateOnBlur = (event: FocusEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const field = event.target.name as FieldName
    setErrors((current) => ({ ...current, [field]: validateField(field, form[field]) }))
  }

  const submitMessage = async () => {
    const nextErrors = Object.fromEntries(
      (Object.keys(form) as FieldName[]).map((field) => [field, validateField(field, form[field])]).filter(([, error]) => Boolean(error)),
    ) as FormErrors
    setErrors(nextErrors)
    if (Object.keys(nextErrors).length > 0) return

    setSubmitting(true)
    setFormError(null)
    try {
      await window.genmb.contactForm.submit({
        name: form.name.trim(),
        email: form.email.trim(),
        subject: form.subject.trim() || undefined,
        message: form.message.trim(),
      })
      const messageRecord = {
        id: crypto.randomUUID(),
        name: form.name.trim(),
        email: form.email.trim(),
        subject: form.subject.trim(),
        message: form.message.trim(),
        createdAt: new Date().toISOString(),
      }
      await window.genmb.kv.set(`portfolio:message:${messageRecord.id}`, messageRecord)
      await window.genmb.kv.increment('portfolio:message-count')
      setForm(initialForm)
      setErrors({})
      showToast({ title: 'Message sent', description: 'Thanks — I’ll be in touch soon.', variant: 'success' })
    } catch (error) {
      const message = error instanceof Error ? error.message : 'Something went wrong while sending your message.'
      setFormError(message)
      showToast({ title: 'Message not sent', description: message, variant: 'error' })
    } finally {
      setSubmitting(false)
    }
  }

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault()
    void submitMessage()
  }

  const inputClass = (field: FieldName) => cn(
    'mt-2 w-full rounded-md border bg-background px-3 py-2.5 text-sm text-foreground shadow-sm outline-none transition placeholder:text-muted-foreground focus:ring-2 focus:ring-ring focus:ring-offset-2 disabled:cursor-not-allowed disabled:bg-muted disabled:opacity-50',
    errors[field] ? 'border-destructive' : 'border-input',
  )

  return (
    <form onSubmit={handleSubmit} noValidate className="rounded-lg border bg-card p-6 text-card-foreground shadow-sm sm:p-8">
      <div className="grid gap-5 sm:grid-cols-2">
        <div>
          <label htmlFor="name" className="text-sm font-medium">Name</label>
          <input id="name" name="name" autoComplete="name" value={form.name} onChange={updateField} onBlur={validateOnBlur} aria-invalid={Boolean(errors.name)} aria-describedby={errors.name ? 'name-error' : undefined} className={inputClass('name')} placeholder="Your name" disabled={submitting} />
          {errors.name ? <p id="name-error" className="mt-1.5 text-sm text-destructive">{errors.name}</p> : null}
        </div>
        <div>
          <label htmlFor="email" className="text-sm font-medium">Email</label>
          <input id="email" name="email" type="email" autoComplete="email" value={form.email} onChange={updateField} onBlur={validateOnBlur} aria-invalid={Boolean(errors.email)} aria-describedby={errors.email ? 'email-error' : undefined} className={inputClass('email')} placeholder="you@example.com" disabled={submitting} />
          {errors.email ? <p id="email-error" className="mt-1.5 text-sm text-destructive">{errors.email}</p> : null}
        </div>
      </div>
      <div className="mt-5">
        <label htmlFor="subject" className="text-sm font-medium">Subject <span className="text-muted-foreground">(optional)</span></label>
        <input id="subject" name="subject" value={form.subject} onChange={updateField} onBlur={validateOnBlur} aria-invalid={Boolean(errors.subject)} aria-describedby={errors.subject ? 'subject-error' : undefined} className={inputClass('subject')} placeholder="What would you like to make?" disabled={submitting} />
        {errors.subject ? <p id="subject-error" className="mt-1.5 text-sm text-destructive">{errors.subject}</p> : null}
      </div>
      <div className="mt-5">
        <label htmlFor="message" className="text-sm font-medium">Message</label>
        <textarea id="message" name="message" rows={5} value={form.message} onChange={updateField} onBlur={validateOnBlur} aria-invalid={Boolean(errors.message)} aria-describedby={errors.message ? 'message-error' : undefined} className={inputClass('message')} placeholder="Tell me a little about your project, timeline, and goals." disabled={submitting} />
        {errors.message ? <p id="message-error" className="mt-1.5 text-sm text-destructive">{errors.message}</p> : null}
      </div>
      {formError ? (
        <div role="alert" className="mt-5 flex flex-col gap-3 rounded-md border border-destructive/30 bg-destructive/10 p-4 text-destructive sm:flex-row sm:items-center sm:justify-between">
          <div className="flex gap-2 text-sm"><XCircle size={18} className="mt-0.5 shrink-0" /><span>{formError}</span></div>
          <Button variant="outline" className="border-destructive/30 bg-background text-destructive hover:bg-destructive/10" onClick={() => void submitMessage()} disabled={submitting}>Try again</Button>
        </div>
      ) : null}
      <Button type="submit" className="mt-6 w-full sm:w-auto" disabled={submitting}>
        {submitting ? <><Loader2 size={17} className="animate-spin" /> Sending message</> : <><Send size={17} /> Send message</>}
      </Button>
      <p className="mt-4 text-xs leading-5 text-muted-foreground">Your note is delivered by email and securely recorded so I can follow up.</p>
    </form>
  )
}
