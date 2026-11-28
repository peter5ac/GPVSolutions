const APEX = 'gpvsolutions.org';
const CANONICAL = 'www.gpvsolutions.org';

export default {
  async fetch(request, env) {
    const url = new URL(request.url);
    const insecure = url.hostname === CANONICAL && url.protocol === 'http:';
    if (url.hostname !== APEX && !insecure) return env.ASSETS.fetch(request);
    // Set the parts on the URL object: a path starting "//" must not become the host.
    url.protocol = 'https:';
    url.hostname = CANONICAL;
    // An explicit lifetime: browsers otherwise keep a 301 long after a rollback.
    return new Response(null, {
      status: 301,
      headers: { location: url.toString(), 'cache-control': 'public, max-age=3600' },
    });
  },
};
