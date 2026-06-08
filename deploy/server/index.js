const immutableAssetPattern = /^\/assets\/.+\.[a-z0-9]+$/i;

function withCacheHeaders(response, pathname) {
  const headers = new Headers(response.headers);

  if (immutableAssetPattern.test(pathname)) {
    headers.set("Cache-Control", "public, max-age=31536000, immutable");
  } else if (pathname === "/" || pathname.endsWith(".html")) {
    headers.set("Cache-Control", "no-cache");
  }

  return new Response(response.body, {
    status: response.status,
    statusText: response.statusText,
    headers,
  });
}

export default {
  async fetch(request, env) {
    const url = new URL(request.url);
    const assetResponse = await env.ASSETS.fetch(request);

    if (assetResponse.status !== 404 || request.method !== "GET") {
      return withCacheHeaders(assetResponse, url.pathname);
    }

    const acceptsHtml = request.headers.get("accept")?.includes("text/html");

    if (!acceptsHtml) {
      return assetResponse;
    }

    const indexUrl = new URL("/index.html", url);
    const indexRequest = new Request(indexUrl, request);
    const indexResponse = await env.ASSETS.fetch(indexRequest);

    return withCacheHeaders(indexResponse, "/index.html");
  },
};
