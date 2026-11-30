// Serves the static site from ./out (see wrangler.jsonc). Every request runs through here
// first (run_worker_first), so all routing lives in this one file.

interface Env {
  ASSETS: { fetch: (request: Request) => Promise<Response> };
}

// The site lives on www; the bare domain redirects there, like it did on Vercel.
const CANONICAL_HOST = "www.polariscomponents.dev";
const APEX_HOST = "polariscomponents.dev";

// Every /components/<name> URL is the same exported page (pages/components/[component].tsx),
// which loads <name> in the browser.
const COMPONENT_PAGE = /^\/components\/[^/]+\/?$/;
// The exported file is out/components/[component].html; asset paths are matched URL-encoded.
const COMPONENT_PAGE_ASSET = "/components/%5Bcomponent%5D";

export default {
  async fetch(request: Request, env: Env): Promise<Response> {
    const url = new URL(request.url);

    if (url.hostname === APEX_HOST) {
      url.hostname = CANONICAL_HOST;
      return Response.redirect(url.toString(), 308);
    }

    if (COMPONENT_PAGE.test(url.pathname)) {
      url.pathname = COMPONENT_PAGE_ASSET;
      return env.ASSETS.fetch(new Request(url, request));
    }

    return env.ASSETS.fetch(request);
  },
};
