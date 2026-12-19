import { SCRIPT_URL } from '../config'

export type Enquiry = { name: string; email: string; phone: string; service: string; description: string }

export class SubmitError extends Error {}

/**
 * Sends the enquiry to the Google Apps Script Web App.
 * The JSON body is sent as a plain string (default Content-Type text/plain) so the browser
 * treats it as a "simple request" and skips the CORS preflight that Apps Script cannot answer.
 * Success is only reported when the script's JSON reply confirms it saved the row.
 */
export async function submitEnquiry(data: Enquiry): Promise<void> {
  if (!SCRIPT_URL) throw new SubmitError('The contact form is not configured yet (missing VITE_GOOGLE_SCRIPT_URL).')

  const ctrl = new AbortController()
  const timer = setTimeout(() => ctrl.abort(), 25000)
  let res: Response
  try {
    res = await fetch(SCRIPT_URL, { method: 'POST', body: JSON.stringify(data), redirect: 'follow', signal: ctrl.signal })
  } catch (e) {
    throw new SubmitError(
      (e as Error).name === 'AbortError'
        ? 'The request timed out. Please check your connection and try again.'
        : 'We could not reach the server. Please check your connection and try again.',
    )
  } finally {
    clearTimeout(timer)
  }
  if (!res.ok) throw new SubmitError(`The server returned an error (${res.status}). Please try again.`)

  let json: Record<string, unknown>
  try { json = await res.json() } catch { throw new SubmitError('We could not confirm that your enquiry was saved. Please try again.') }

  const ok = json.success === true || json.result === 'success' || json.status === 'success'
  if (!ok) {
    const msg = (json.error ?? json.message) as string | undefined
    throw new SubmitError(msg ? `Submission failed: ${msg}` : 'Your enquiry could not be saved. Please try again.')
  }
}
