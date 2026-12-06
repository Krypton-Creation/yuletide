// Build time values. vite.config.ts stops the build if the webhook or bot link is missing.
export const WEBHOOK_URL = String(import.meta.env.VITE_N8N_WEBHOOK_URL ?? '').trim()
export const TELEGRAM_URL = String(import.meta.env.VITE_TELEGRAM_URL ?? '').trim()
