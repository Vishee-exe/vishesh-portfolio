const WEB3FORMS_ENDPOINT = 'https://api.web3forms.com/submit'
const REQUEST_TIMEOUT_MS = 12000

/**
 * Submits contact form payload to Web3Forms using VITE_WEB3FORMS_ACCESS_KEY.
 * Never logs or exposes the access key.
 */
export async function submitContactTransmission({ name, email, message }) {
  const accessKey = import.meta.env.VITE_WEB3FORMS_ACCESS_KEY?.trim()
  if (!accessKey) {
    throw new Error('Contact service is not configured yet.')
  }

  if (typeof navigator !== 'undefined' && navigator.onLine === false) {
    throw new Error('You appear to be offline. Please check your connection.')
  }

  const controller = new AbortController()
  const timeoutId = setTimeout(() => controller.abort(), REQUEST_TIMEOUT_MS)

  try {
    const response = await fetch(WEB3FORMS_ENDPOINT, {
      method: 'POST',
      signal: controller.signal,
      headers: {
        'Content-Type': 'application/json',
        Accept: 'application/json',
      },
      body: JSON.stringify({
        access_key: accessKey,
        subject: `Portfolio Inquiry from ${name}`,
        from_name: 'VISHESH.exe Portfolio',
        name,
        email,
        message,
      }),
    })

    const result = await response.json().catch(() => null)
    if (!response.ok || !result?.success) {
      throw new Error(result?.message || 'Unable to transmit message. Please try again.')
    }

    return result
  } catch (err) {
    if (err.name === 'AbortError') {
      throw new Error('Request timed out. Please try again.')
    }
    throw err
  } finally {
    clearTimeout(timeoutId)
  }
}
