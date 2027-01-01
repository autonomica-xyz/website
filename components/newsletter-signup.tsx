"use client"

import { useState, useTransition, type FormEvent } from "react"
import { subscribeToNewsletter } from "@/app/actions/newsletter"
import { trackEvent } from "@/lib/analytics"

export default function NewsletterSignup() {
  const [message, setMessage] = useState("")
  const [isPending, startTransition] = useTransition()

  const handleSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault()
    const form = e.currentTarget
    setMessage("")

    startTransition(async () => {
      const result = await subscribeToNewsletter(new FormData(form))

      if (result.success) {
        trackEvent("newsletter_signup", { category: "engagement", label: "waitlist" })
        form.reset()
      } else {
        trackEvent("newsletter_signup_error", { category: "error", label: result.message })
      }
      setMessage(result.message)
    })
  }

  return (
    <form className="signup" onSubmit={handleSubmit}>
      <label htmlFor="email">Your email</label>
      <div>
        <input id="email" type="email" name="email" autoComplete="email" placeholder="you@example.com" required />
        <button type="submit" className="btn primary" disabled={isPending}>
          {isPending ? "Signing up…" : "Sign up"}
        </button>
      </div>
      <p role="status">{message}</p>
    </form>
  )
}
