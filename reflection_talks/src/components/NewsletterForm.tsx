import { useId, useState, type FormEvent } from 'react'
import { links, newsletter } from '../data/content'

type NewsletterFormProps = {
  className?: string
}

// One email field and one button, the same everywhere on the site.
// Until Sabina picks a newsletter service, sending opens an email to her with the address filled in;
// once newsletter.action holds the service's form address, the browser posts straight to it.
export default function NewsletterForm({ className = '' }: NewsletterFormProps) {
  const id = useId()
  const [opened, setOpened] = useState(false)

  function onSubmit(event: FormEvent<HTMLFormElement>) {
    if (newsletter.action) return
    event.preventDefault()
    const email = String(new FormData(event.currentTarget).get('email') ?? '')
    const body = encodeURIComponent(newsletter.body(email))
    window.location.href = `${links.newsletter}&body=${body}`
    setOpened(true)
  }

  return (
    <form
      className={`signup ${className}`}
      action={newsletter.action || undefined}
      method="post"
      onSubmit={onSubmit}
    >
      <label htmlFor={id} className="sr-only">
        {newsletter.field}
      </label>
      <input
        id={id}
        className="signup__field"
        name="email"
        type="email"
        required
        autoComplete="email"
        placeholder={newsletter.field}
      />
      <button type="submit" className="btn btn--primary signup__button">
        {newsletter.button}
      </button>
      {opened && (
        <p className="signup__note" role="status">
          {newsletter.pending}
        </p>
      )}
    </form>
  )
}
