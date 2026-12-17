'use client'

import { useActionState } from 'react'
import { sendContactMessage, subscribeToGrowthLetter, type FormState } from '@/actions/forms'

const initialState: FormState = { success: false, message: '' }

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
      <input aria-hidden="true" className="absolute -left-[9999px]" name="website" tabIndex={-1} />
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
      <input aria-hidden="true" className="absolute -left-[9999px]" name="website" tabIndex={-1} />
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
