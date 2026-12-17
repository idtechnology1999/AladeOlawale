'use client'

import { useActionState } from 'react'

type FormState = {
  success: boolean
  message: string
  errors?: {
    name?: string
    email?: string
    message?: string
  }
}

const initialState: FormState = { success: false, message: '' }
const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/

const readText = (formData: FormData, key: string) => {
  const value = formData.get(key)
  return typeof value === 'string' ? value.trim() : ''
}

const validateName = (name: string) =>
  name.length < 2 || name.length > 100 ? 'Enter your name.' : undefined

const validateEmail = (email: string) =>
  emailPattern.test(email) ? undefined : 'Enter a valid email address.'

async function subscribeToGrowthLetter(
  _previousState: FormState,
  formData: FormData,
): Promise<FormState> {
  const name = readText(formData, 'name')
  const email = readText(formData, 'email').toLowerCase()
  const errors: FormState['errors'] = {}

  const nameError = validateName(name)
  const emailError = validateEmail(email)
  if (nameError) errors.name = nameError
  if (emailError) errors.email = emailError

  if (Object.keys(errors).length) {
    return { success: false, message: 'Please check your details.', errors }
  }

  return { success: true, message: 'Thanks — this demo form does not send data yet.' }
}

async function sendContactMessage(
  _previousState: FormState,
  formData: FormData,
): Promise<FormState> {
  const name = readText(formData, 'name')
  const email = readText(formData, 'email').toLowerCase()
  const message = readText(formData, 'message')
  const errors: FormState['errors'] = {}

  const nameError = validateName(name)
  const emailError = validateEmail(email)
  if (nameError) errors.name = nameError
  if (emailError) errors.email = emailError
  if (message.length < 10 || message.length > 5000) {
    errors.message = 'Enter a message of at least 10 characters.'
  }

  if (Object.keys(errors).length) {
    return { success: false, message: 'Please check your details.', errors }
  }

  return { success: true, message: 'Thanks — this demo form does not send data yet.' }
}

function SubmitButton({ pending, children }: { pending: boolean; children: React.ReactNode }) {
  return (
    <button
      className="inline-flex min-h-14 items-center justify-center rounded-full bg-[var(--ink)] px-8 text-[16px] font-bold tracking-[0.12em] text-white transition hover:-translate-y-0.5 hover:bg-[var(--orange)] disabled:cursor-wait disabled:opacity-70"
      disabled={pending}
      type="submit"
    >
      {pending ? 'PLEASE WAIT' : children}
    </button>
  )
}

export function GrowthLetterForm() {
  const [state, action, pending] = useActionState(subscribeToGrowthLetter, initialState)

  return (
    <form action={action} className="grid gap-5 lg:grid-cols-[1fr_1fr_auto]">
      <div>
        <label className="sr-only" htmlFor="growth-name">
          Name
        </label>
        <input className="field" id="growth-name" name="name" placeholder="Name" required />
        {state.errors?.name && <p className="field-error">{state.errors.name}</p>}
      </div>
      <div>
        <label className="sr-only" htmlFor="growth-email">
          Email address
        </label>
        <input
          className="field"
          id="growth-email"
          name="email"
          placeholder="Email address"
          required
          type="email"
        />
        {state.errors?.email && <p className="field-error">{state.errors.email}</p>}
      </div>
      <SubmitButton pending={pending}>SUBSCRIBE</SubmitButton>
      {state.message && (
        <p
          className={`lg:col-span-3 ${state.success ? 'text-emerald-800' : 'text-red-800'}`}
          role="status"
        >
          {state.message}
        </p>
      )}
    </form>
  )
}

export function ContactForm() {
  const [state, action, pending] = useActionState(sendContactMessage, initialState)

  return (
    <form action={action} className="grid gap-5">
      <div className="grid gap-5 md:grid-cols-2">
        <div>
          <label className="mb-2 block font-semibold" htmlFor="contact-name">
            Name
          </label>
          <input className="field" id="contact-name" name="name" required />
          {state.errors?.name && <p className="field-error">{state.errors.name}</p>}
        </div>
        <div>
          <label className="mb-2 block font-semibold" htmlFor="contact-email">
            Email address
          </label>
          <input className="field" id="contact-email" name="email" required type="email" />
          {state.errors?.email && <p className="field-error">{state.errors.email}</p>}
        </div>
      </div>
      <div>
        <label className="mb-2 block font-semibold" htmlFor="contact-message">
          Message
        </label>
        <textarea
          className="field min-h-48 resize-y"
          id="contact-message"
          name="message"
          required
        />
        {state.errors?.message && <p className="field-error">{state.errors.message}</p>}
      </div>
      <div>
        <SubmitButton pending={pending}>SEND MESSAGE</SubmitButton>
      </div>
      {state.message && (
        <p className={state.success ? 'text-emerald-800' : 'text-red-800'} role="status">
          {state.message}
        </p>
      )}
    </form>
  )
}
