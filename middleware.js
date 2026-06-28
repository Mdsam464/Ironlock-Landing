import { NextResponse } from 'next/server'

// Map subdomains → internal route prefixes.
// Add more entries here later (e.g. bridge, sentinel, studios).
const SUBDOMAIN_MAP = {
  ironlock: '/ironlock',
}

export function middleware(request) {
  const url = request.nextUrl
  const host = request.headers.get('host') || ''
  // Strip port (e.g. "ironlock.touchstonelabs.ai:443" -> "ironlock.touchstonelabs.ai")
  const hostname = host.split(':')[0].toLowerCase()

  // Extract leftmost label (the subdomain candidate)
  // Examples:
  //   ironlock.touchstonelabs.ai   -> "ironlock"
  //   touchstonelabs.ai            -> "touchstonelabs"  (not in map, ignored)
  //   www.touchstonelabs.ai        -> "www"             (not in map, ignored)
  //   localhost                    -> "localhost"       (not in map, ignored)
  const firstLabel = hostname.split('.')[0]

  const targetPrefix = SUBDOMAIN_MAP[firstLabel]
  if (!targetPrefix) {
    return NextResponse.next()
  }

  // Don't double-rewrite if already on the right path
  if (url.pathname === targetPrefix || url.pathname.startsWith(targetPrefix + '/')) {
    return NextResponse.next()
  }

  // Skip Next.js internals and API routes
  if (
    url.pathname.startsWith('/_next') ||
    url.pathname.startsWith('/api') ||
    url.pathname.match(/\.(png|jpg|jpeg|gif|svg|ico|webp|css|js|map|txt|xml|json)$/)
  ) {
    return NextResponse.next()
  }

  // Rewrite the incoming path under the subdomain's internal prefix.
  // "/"          -> "/ironlock"
  // "/features"  -> "/ironlock/features"  (future-proof)
  const rewritten = url.clone()
  const suffix = url.pathname === '/' ? '' : url.pathname
  rewritten.pathname = targetPrefix + suffix
  return NextResponse.rewrite(rewritten)
}

export const config = {
  matcher: [
    // Run on everything except Next.js internals and static assets
    '/((?!_next/static|_next/image|favicon.ico|icon.png|apple-icon.png|.*\\.(?:png|jpg|jpeg|gif|svg|ico|webp|css|js|map|txt|xml|json)).*)',
  ],
}
