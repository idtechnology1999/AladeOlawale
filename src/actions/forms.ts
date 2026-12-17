'use server'

import config from '@payload-config'
import { getPayload } from 'payload'

export type FormState = {
  success: boolean
  message: string
  errors?: {
    name?: string
    email?: string
    message?: string
  }
}

const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/

const readText = (formData: FormData, key: string) => {
  const value = formData.get(key)
  return typeof value === 'string' ? value.trim() : ''
}

export async function subscribeToGrowthLetter(
  _previousState: FormState,
  formData: FormData,
): Promise<FormState> {
  const name = readText(formData, 'name')
  const email = readText(formData, 'email').toLowerCase()
  const website = readText(formData, 'website')
  const errors: FormState['errors'] = {}

  if (website) return { success: true, message: 'Thank you.' }
  if (name.length < 2 || name.length > 100) errors.name = 'Enter your name.'
  if (!emailPattern.test(email)) errors.email = 'Enter a valid email address.'

  if (Object.keys(errors).length) {
    return { success: false, message: 'Please check your details.', errors }
  }

  try {
    const payload = await getPayload({ config })
    await payload.create({
      collection: 'growth-letter-subscriptions',
      data: { name, email },
      overrideAccess: false,
    })
    return { success: true, message: 'You are subscribed to the Growth Letter.' }
  } catch {
    return {
      success: false,
      message: 'This email may already be subscribed. Please try another address.',
    }
  }
}

export async function sendContactMessage(
  _previousState: FormState,
  formData: FormData,
): Promise<FormState> {
  const name = readText(formData, 'name')
  const email = readText(formData, 'email').toLowerCase()
  const message = readText(formData, 'message')
  const website = readText(formData, 'website')
  const errors: FormState['errors'] = {}

  if (website) return { success: true, message: 'Thank you.' }
  if (name.length < 2 || name.length > 100) errors.name = 'Enter your name.'
  if (!emailPattern.test(email)) errors.email = 'Enter a valid email address.'
  if (message.length < 10 || message.length > 5000) {
    errors.message = 'Enter a message of at least 10 characters.'
  }

  if (Object.keys(errors).length) {
    return { success: false, message: 'Please check your details.', errors }
  }

  try {
    const payload = await getPayload({ config })
    await payload.create({
      collection: 'contact-messages',
      data: { name, email, message },
      overrideAccess: false,
    })
    return { success: true, message: 'Your message has been received.' }
  } catch {
    return {
      success: false,
      message: 'Your message could not be sent. Please try again.',
    }
  }
}
