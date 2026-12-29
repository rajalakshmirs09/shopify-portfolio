import emailjs from '@emailjs/browser'

function getEmailConfig() {
  const config = {
    serviceId: import.meta.env.VITE_EMAILJS_SERVICE_ID?.trim(),
    templateId: import.meta.env.VITE_EMAILJS_TEMPLATE_ID?.trim(),
    publicKey: import.meta.env.VITE_EMAILJS_PUBLIC_KEY?.trim(),
  }

  const missing = [
    !config.serviceId && 'VITE_EMAILJS_SERVICE_ID',
    !config.templateId && 'VITE_EMAILJS_TEMPLATE_ID',
    !config.publicKey && 'VITE_EMAILJS_PUBLIC_KEY',
  ].filter(Boolean)

  if (missing.length > 0) {
    const error = new Error(`Environment Variable Missing: ${missing.join(', ')}`)
    console.error('[EmailJS] Configuration error:', error.message)
    throw error
  }

  return config
}

function getFailureDetails(error) {
  if (error instanceof Error) return error.message
  if (typeof error === 'object' && error !== null) {
    return [error.status && `HTTP ${error.status}`, error.text].filter(Boolean).join(': ') || 'Unknown EmailJS error'
  }
  return String(error)
}

export async function sendContactEmail(data) {
  const config = getEmailConfig()

  try {
    return await emailjs.send(
      config.serviceId,
      config.templateId,
      {
        from_name: data.name.trim(),
        from_email: data.email.trim(),
        reply_to: data.email.trim(),
        company: data.company?.trim() || 'Not provided',
        subject: data.subject.trim(),
        message: data.message.trim(),
      },
      { publicKey: config.publicKey },
    )
  } catch (error) {
    console.error('[EmailJS] Send failed:', getFailureDetails(error), error)
    throw error
  }
}
