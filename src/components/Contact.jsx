import { useState } from 'react'
import { AlertTriangle, Loader2 } from 'lucide-react'
import { contact as c } from '../data/content'

// Web3Forms stuurt inzendingen per e-mail door zonder eigen backend. Het
// e-mailadres staat niet in de code; alleen de access key (zie content.js).
const ENDPOINT = 'https://api.web3forms.com/submit'
const [primary] = c.recipients

export default function Contact() {
  const [status, setStatus] = useState('idle') // idle | sending | sent | error

  const handleSubmit = async (e) => {
    e.preventDefault()
    setStatus('sending')
    const data = Object.fromEntries(new FormData(e.target))
    try {
      if (!c.web3formsKey || c.web3formsKey.startsWith('PLAK_')) {
        throw new Error('Web3Forms access key is nog niet ingevuld in content.js')
      }
      const res = await fetch(ENDPOINT, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
        body: JSON.stringify({
          access_key: c.web3formsKey,
          subject: `Bericht via de buurtwebsite: ${data.onderwerp || ''}`,
          from_name: 'Buurtwebsite Wassenaar-Duyndigt',
          replyto: data.email,
          ...data,
        }),
      })
      const body = await res.json().catch(() => ({}))
      if (!res.ok || body.success === false) {
        throw new Error(body.message || `Web3Forms gaf status ${res.status}`)
      }
      setStatus('sent')
    } catch (err) {
      console.error('Versturen mislukt:', err)
      setStatus('error')
    }
  }

  // Mailto-fallback voor als de doorstuurdienst onbereikbaar is.
  const mailtoHref = `mailto:${c.recipients.join(',')}?subject=${encodeURIComponent(
    'Bericht via de buurtwebsite',
  )}`

  return (
    <section id="contact" className="section">
      <div className="mx-auto max-w-2xl">
        <p className="eyebrow">{c.eyebrow}</p>
        <h2 className="mt-3 text-3xl font-semibold md:text-4xl">{c.heading}</h2>
        <p className="mt-4 text-sage">{c.intro}</p>

        {status === 'sent' ? (
          <div className="mt-10 rounded-2xl border border-forest/30 bg-forest/5 p-8 text-center">
            <p className="font-serif text-xl text-forest">Bedankt voor uw bericht!</p>
            <p className="mt-2 text-sage">
              Het bestuur neemt zo snel mogelijk contact met u op.
            </p>
          </div>
        ) : (
          <form onSubmit={handleSubmit} className="mt-10 space-y-5">
            {c.fields.map((f) => (
              <div key={f.name}>
                <label
                  htmlFor={f.name}
                  className="mb-1.5 block text-sm font-medium text-ink"
                >
                  {f.label}
                </label>
                <input
                  id={f.name}
                  name={f.name}
                  type={f.type}
                  required
                  className="w-full rounded-xl border border-beige bg-white/70 px-4 py-3 text-ink outline-none transition focus:border-forest focus:ring-2 focus:ring-forest/20"
                />
              </div>
            ))}
            <div>
              <label
                htmlFor="bericht"
                className="mb-1.5 block text-sm font-medium text-ink"
              >
                {c.messageLabel}
              </label>
              <textarea
                id="bericht"
                name="bericht"
                rows={5}
                required
                className="w-full rounded-xl border border-beige bg-white/70 px-4 py-3 text-ink outline-none transition focus:border-forest focus:ring-2 focus:ring-forest/20"
              />
            </div>
            {/* Honeypot tegen spambots — mensen zien dit veld niet. */}
            <input
              type="checkbox"
              name="botcheck"
              tabIndex={-1}
              autoComplete="off"
              className="hidden"
              aria-hidden="true"
            />

            {status === 'error' && (
              <div className="flex items-start gap-2 rounded-xl bg-amber-500/10 p-4 text-sm text-amber-700">
                <AlertTriangle size={16} className="mt-0.5 flex-shrink-0" />
                <p>
                  Het versturen is niet gelukt. Probeer het later opnieuw, of mail ons
                  direct via{' '}
                  <a href={mailtoHref} className="font-medium underline">
                    {primary}
                  </a>
                  .
                </p>
              </div>
            )}

            <button
              type="submit"
              disabled={status === 'sending'}
              className="inline-flex items-center gap-2 rounded-full bg-forest px-8 py-3 font-medium text-white transition hover:bg-forest/90 disabled:opacity-60"
            >
              {status === 'sending' && <Loader2 size={16} className="animate-spin" />}
              {status === 'sending' ? 'Versturen…' : c.submitLabel}
            </button>
          </form>
        )}
      </div>
    </section>
  )
}
