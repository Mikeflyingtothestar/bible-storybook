const WEB_ORIGINS = new Set([
  'https://mikeflyingtothestar.github.io',
  'https://sfxbiblebook.netlify.app',
])

/** Browser calls are limited to the published sites. Other callers get no matching origin. */
export function corsHeaders(origin: string | null): Record<string, string> {
  const allow = origin && WEB_ORIGINS.has(origin) ? origin : 'https://mikeflyingtothestar.github.io'
  return {
    'access-control-allow-origin': allow,
    'access-control-allow-headers': 'authorization, content-type, apikey, x-client-info',
    vary: 'Origin',
  }
}

export function escapeHtml(value: string): string {
  return value.replace(/[&<>"']/g, (char) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[char] ?? char)
}
