import { useEffect, useRef, useState } from 'react'
import { contact } from '../../data/portfolio.js'
import useScrollReveal from '../../hooks/useScrollReveal.js'
import { submitContactTransmission } from '../../services/contactService.js'

const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]+$/

export default function Contact() {
  const [revealRef, isVisible] = useScrollReveal()
  const [formData, setFormData] = useState({ name: '', email: '', message: '' })
  const [status, setStatus] = useState('idle') // 'idle' | 'submitting' | 'success' | 'error'
  const [feedback, setFeedback] = useState('')
  const [copyState, setCopyState] = useState('idle') // 'idle' | 'copied' | 'error'
  const copyTimerRef = useRef(null)

  useEffect(() => {
    return () => {
      if (copyTimerRef.current) window.clearTimeout(copyTimerRef.current)
    }
  }, [])

  const handleCopyEmail = async () => {
    if (copyTimerRef.current) window.clearTimeout(copyTimerRef.current)
    try {
      if (!navigator.clipboard?.writeText) {
        throw new Error('Clipboard API unavailable')
      }
      await navigator.clipboard.writeText(contact.email)
      setCopyState('copied')
      copyTimerRef.current = window.setTimeout(() => setCopyState('idle'), 2000)
    } catch {
      setCopyState('error')
      copyTimerRef.current = window.setTimeout(() => setCopyState('idle'), 2500)
    }
  }

  const handleChange = (e) => {
    const { name, value } = e.target
    setFormData((prev) => ({ ...prev, [name]: value }))
    if (status === 'error' || status === 'success') {
      setStatus('idle')
      setFeedback('')
    }
  }

  const handleSubmit = async (e) => {
    e.preventDefault()
    const trimmed = {
      name: formData.name.trim(),
      email: formData.email.trim(),
      message: formData.message.trim(),
    }

    if (!trimmed.name || !trimmed.email || !trimmed.message) {
      setStatus('error')
      setFeedback('Please complete Identity, Coordinates, and Transmission before sending.')
      return
    }

    if (!EMAIL_PATTERN.test(trimmed.email)) {
      setStatus('error')
      setFeedback('Please enter a valid email address.')
      return
    }

    setStatus('submitting')
    setFeedback('')

    try {
      await submitContactTransmission(trimmed)
      setStatus('success')
      setFeedback('TRANSMISSION RECEIVED. I will get back to you soon!')
      setFormData({ name: '', email: '', message: '' })
    } catch (err) {
      setStatus('error')
      setFeedback(err.message || 'Transmission failed. Please email directly.')
    }
  }

  return (
    <section id="contact" className="py-24 px-4 max-w-5xl mx-auto scroll-mt-20">
      <div
        ref={revealRef}
        className={`bg-white border-4 border-black shadow-hard-xl p-6 sm:p-8 md:p-12 relative reveal mt-12 ${
          isVisible ? 'active' : ''
        }`}
      >
        <div className="absolute -top-10 -left-2 sm:-left-6 bg-neo-yellow border-4 border-black px-4 sm:px-6 py-2 shadow-hard rotate-[-5deg]">
          <span className="font-black text-xl sm:text-2xl">{contact.badge}</span>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
          <div>
            <h2 className="text-5xl sm:text-6xl font-black uppercase mb-6 leading-[0.85]">
              Let&apos;s
              <br />
              Talk
              <br />
              Code.
            </h2>
            <p className="font-mono text-lg mb-8 text-gray-600">{contact.subtitle}</p>

            <div className="space-y-4">
              <div className="flex items-center gap-4">
                <div className="w-12 h-12 shrink-0 bg-neo-black text-white flex items-center justify-center border-2 border-black">
                  <i className="ri-mail-line text-xl" aria-hidden="true" />
                </div>
                <div className="flex flex-wrap items-center gap-2 min-w-0">
                  <a
                    href={contact.emailHref || `mailto:${contact.email}`}
                    className="text-base sm:text-xl font-bold hover:bg-neo-blue hover:text-white transition-colors break-all cursor-hover"
                  >
                    {contact.email}
                  </a>
                  <button
                    type="button"
                    onClick={handleCopyEmail}
                    aria-label={
                      copyState === 'copied'
                        ? 'Email address copied'
                        : copyState === 'error'
                          ? 'Failed to copy email address'
                          : 'Copy email address'
                    }
                    className={`inline-flex items-center gap-1 border-2 border-black px-2 py-1 font-mono text-xs font-bold transition-colors shrink-0 cursor-hover ${
                      copyState === 'copied'
                        ? 'bg-neo-green text-black'
                        : copyState === 'error'
                          ? 'bg-neo-red text-white'
                          : 'bg-white text-black hover:bg-neo-yellow'
                    }`}
                  >
                    {copyState === 'copied' ? (
                      <span>COPIED ✓</span>
                    ) : copyState === 'error' ? (
                      <span>FAILED</span>
                    ) : (
                      <i className="ri-file-copy-line text-sm" aria-hidden="true" />
                    )}
                  </button>
                  <span className="sr-only" role="status" aria-live="polite">
                    {copyState === 'copied'
                      ? 'Email address copied to clipboard.'
                      : copyState === 'error'
                        ? 'Unable to copy email address.'
                        : ''}
                  </span>
                </div>
              </div>

              <div className="flex items-center gap-4">
                <div className="w-12 h-12 shrink-0 bg-neo-black text-white flex items-center justify-center border-2 border-black">
                  <i className="ri-map-pin-line text-xl" aria-hidden="true" />
                </div>
                <span className="text-base sm:text-xl font-bold">{contact.location}</span>
              </div>
            </div>
          </div>

          <form
            onSubmit={handleSubmit}
            noValidate
            className="space-y-6 bg-gray-50 p-6 border-2 border-black"
          >
            <div className="flex flex-col">
              <label htmlFor="contact-name" className="font-mono font-bold mb-1 uppercase text-xs">
                Identity
              </label>
              <input
                id="contact-name"
                name="name"
                type="text"
                autoComplete="name"
                required
                value={formData.name}
                onChange={handleChange}
                aria-invalid={status === 'error' && !formData.name.trim() ? 'true' : undefined}
                aria-describedby={status === 'error' ? 'contact-feedback' : undefined}
                placeholder="NAME / COMPANY"
                className="bg-white border-2 border-black p-3 font-bold focus:outline-none focus:bg-neo-yellow focus:shadow-hard-sm transition-all"
              />
            </div>

            <div className="flex flex-col">
              <label htmlFor="contact-email" className="font-mono font-bold mb-1 uppercase text-xs">
                Coordinates
              </label>
              <input
                id="contact-email"
                name="email"
                type="email"
                autoComplete="email"
                required
                value={formData.email}
                onChange={handleChange}
                aria-invalid={
                  status === 'error' && !EMAIL_PATTERN.test(formData.email.trim())
                    ? 'true'
                    : undefined
                }
                aria-describedby={status === 'error' ? 'contact-feedback' : undefined}
                placeholder="EMAIL ADDRESS"
                className="bg-white border-2 border-black p-3 font-bold focus:outline-none focus:bg-neo-yellow focus:shadow-hard-sm transition-all"
              />
            </div>

            <div className="flex flex-col">
              <label
                htmlFor="contact-message"
                className="font-mono font-bold mb-1 uppercase text-xs"
              >
                Transmission
              </label>
              <textarea
                id="contact-message"
                name="message"
                rows={4}
                required
                value={formData.message}
                onChange={handleChange}
                aria-invalid={status === 'error' && !formData.message.trim() ? 'true' : undefined}
                aria-describedby={status === 'error' ? 'contact-feedback' : undefined}
                placeholder="PROJECT DETAILS..."
                className="bg-white border-2 border-black p-3 font-bold focus:outline-none focus:bg-neo-yellow focus:shadow-hard-sm transition-all resize-none"
              />
            </div>

            {status === 'error' ? (
              <div
                id="contact-feedback"
                role="alert"
                className="bg-neo-red text-white border-2 border-black p-3 font-mono text-xs font-bold"
              >
                {feedback}
              </div>
            ) : null}

            {status === 'success' ? (
              <div
                role="status"
                className="bg-neo-green text-black border-2 border-black p-3 font-mono text-xs font-bold"
              >
                {feedback}
              </div>
            ) : null}

            <button
              type="submit"
              disabled={status === 'submitting'}
              className="w-full bg-neo-blue text-white font-black text-xl py-4 border-2 border-black shadow-hard neo-button hover:bg-neo-black hover:translate-y-1 hover:shadow-none transition-all cursor-hover disabled:opacity-60 disabled:cursor-not-allowed"
            >
              {status === 'submitting' ? 'TRANSMITTING...' : contact.submitLabel}
            </button>
          </form>
        </div>
      </div>
    </section>
  )
}
