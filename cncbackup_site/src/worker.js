const HOST = 'cncbackup.gpvsolutions.org';

export default {
  async fetch(request, env) {
    const url = new URL(request.url);
    if (url.hostname === HOST && url.protocol === 'http:') {
      url.protocol = 'https:';
      return new Response(null, {
        status: 301,
        headers: { location: url.toString(), 'cache-control': 'public, max-age=3600' },
      });
    }

    const path = url.pathname === '/' ? '/index.html' : url.pathname;
    const asset = (pathname) => {
      const target = new URL(url);
      target.pathname = pathname;
      return env.ASSETS.fetch(new Request(target, request));
    };

    let response = await asset(path);
    // GitHub Pages also served /support for support.html; published links may rely on it.
    if (response.status === 404 && !path.endsWith('/') && !/\.[^/]*$/.test(path)) {
      response = await asset(`${path}.html`);
    }
    if (response.status !== 404) return response;
    return new Response(`Page not found. Go to https://${HOST}/\n`, {
      status: 404,
      headers: { 'content-type': 'text/plain; charset=utf-8' },
    });
  },
};
