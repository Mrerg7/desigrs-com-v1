/**
 * Edge response shaping for desigrs.com:
 * - www → apex (301)
 * - http → https (301)
 * - /index.html → clean trailing-slash URL (301)
 * - explicit Cache-Control for hashed and static assets
 *
 * Caching lives here rather than in `_headers` because Workers Static
 * Assets merges `_headers` values with its own defaults, which produced
 * conflicting `max-age` directives.
 */

const CACHE_RULES = [
  { prefix: '/_astro/', value: 'public, max-age=31536000, immutable' },
  { prefix: '/og-image.jpg', value: 'public, max-age=86400, stale-while-revalidate=604800' },
  { prefix: '/favicon.png', value: 'public, max-age=604800' },
  { prefix: '/favicon.ico', value: 'public, max-age=604800' },
  { prefix: '/apple-touch-icon.png', value: 'public, max-age=604800' },
];

function cacheValueFor(pathname) {
  const path = pathname.toLowerCase();
  for (const rule of CACHE_RULES) {
    if (path.startsWith(rule.prefix)) return rule.value;
  }
  return null;
}

function withCacheControl(response, value) {
  if (response.status === 304) return response;
  const headers = new Headers(response.headers);
  headers.set('Cache-Control', value);
  return new Response(response.body, {
    status: response.status,
    statusText: response.statusText,
    headers,
  });
}

export default {
  async fetch(request, env) {
    const url = new URL(request.url);

    if (url.hostname === 'www.desigrs.com') {
      url.hostname = 'desigrs.com';
      return Response.redirect(url.toString(), 301);
    }

    if (url.protocol === 'http:') {
      url.protocol = 'https:';
      return Response.redirect(url.toString(), 301);
    }

    if (url.pathname.toLowerCase().endsWith('/index.html')) {
      url.pathname = url.pathname.replace(/index\.html$/i, '');
      return Response.redirect(url.toString(), 301);
    }

    const response = await env.ASSETS.fetch(request);
    const cacheValue = cacheValueFor(url.pathname);
    return cacheValue ? withCacheControl(response, cacheValue) : response;
  },
};
