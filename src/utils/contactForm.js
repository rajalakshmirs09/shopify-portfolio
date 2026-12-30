// Contact form submission via Netlify Forms (the site is hosted on Netlify).
// A hidden static form named "contact" in index.html lets Netlify detect the
// form at deploy time; this React form POSTs the same fields back to "/".
// No API keys or environment variables are needed. Submissions only deliver
// once the site is deployed on Netlify.
export async function submitContactForm(data) {
  const body = new URLSearchParams({
    'form-name': 'contact',
    'bot-field': data['bot-field'] || '',
    name: data.name.trim(),
    company: data.company?.trim() || '',
    email: data.email.trim(),
    subject: data.subject.trim(),
    message: data.message.trim(),
  })

  const response = await fetch('/', {
    method: 'POST',
    headers: { 'Content-Type': 'application/x-www-form-urlencoded' },
    body: body.toString(),
  })

  if (!response.ok) {
    throw new Error(`Contact form submission failed with HTTP ${response.status}`)
  }

  return response
}
