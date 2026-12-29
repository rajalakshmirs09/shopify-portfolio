# Raji — Shopify Frontend Developer Portfolio

A production-focused React and Vite portfolio built entirely with JavaScript.

## Local development

```bash
npm install
npm run dev
```

## Quality checks

```bash
npm run lint
npm run build
```

## EmailJS contact form

1. Create an EmailJS service and email template.
2. Configure the recipient in the EmailJS dashboard.
3. Add the template variables `from_name`, `from_email`, `reply_to`, `company`, `subject`, and `message`.
4. Copy `.env.example` to `.env` and provide the service ID, template ID, and public key.

Configure the same environment variables on the production host. Never commit the local `.env` file.
