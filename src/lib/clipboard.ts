import type { PlatformResult } from './repurpose'
import { PLATFORM_MAP } from '../config/platforms'

/** Copy text with a graceful fallback for browsers/contexts without the
 *  async Clipboard API (e.g. some in-app webviews). */
export async function copyText(text: string): Promise<boolean> {
  try {
    if (navigator.clipboard && window.isSecureContext) {
      await navigator.clipboard.writeText(text)
      return true
    }
  } catch {
    /* fall through to legacy path */
  }
  try {
    const ta = document.createElement('textarea')
    ta.value = text
    ta.style.position = 'fixed'
    ta.style.opacity = '0'
    document.body.appendChild(ta)
    ta.select()
    const ok = document.execCommand('copy')
    document.body.removeChild(ta)
    return ok
  } catch {
    return false
  }
}

/** Assemble a single, paste-ready block for one platform result. */
export function formatResult(r: PlatformResult): string {
  const meta = PLATFORM_MAP[r.platform].metaLabel
  const lines: string[] = []
  if (r.meta) lines.push(`${meta ?? 'Title'}: ${r.meta}`)
  if (r.hook) lines.push(r.hook)
  if (r.body) lines.push('', r.body)
  if (r.hashtags.length) lines.push('', r.hashtags.join(' '))
  if (r.cta) lines.push('', r.cta)
  return lines.join('\n').trim()
}
