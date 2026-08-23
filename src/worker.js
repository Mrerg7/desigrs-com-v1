/**
 * Edge redirects for canonical URL consolidation:
 * - www → apex (301)
 * - http → https (301)
 */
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

    return env.ASSETS.fetch(request);
  },
};
