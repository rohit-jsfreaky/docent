// The site is static files, plus one route: /api/img?src=… fetches a photo from The Met's image server and returns it
// with a CORS header. That server sends Access-Control-Allow-Origin on some responses and not others (whichever request
// filled its cache), so the browser can't reliably read the photos it needs to put in the PDF and the card. Only
// images.metmuseum.org JPEGs and PNGs are fetched: it isn't an open proxy.
type Assets = { fetch(request: Request): Promise<Response> };
const ALLOWED = /^https:\/\/images\.metmuseum\.org\/CRDImages\/[\w./%()-]+\.(jpe?g|png)$/i;

const worker = {
  async fetch(request: Request, env: { ASSETS: Assets }) {
    const url = new URL(request.url);
    if (url.pathname !== "/api/img") return env.ASSETS.fetch(request);
    const src = url.searchParams.get("src") ?? "";
    if (!ALLOWED.test(src)) return new Response("Only images.metmuseum.org photos.", { status: 400 });
    const r = await fetch(src);
    if (!r.ok) return new Response(`The Met's image server answered ${r.status}.`, { status: 502 });
    return new Response(r.body, { headers: { "Content-Type": r.headers.get("Content-Type") ?? "image/jpeg", "Access-Control-Allow-Origin": "*", "Cache-Control": "public, max-age=86400" } });
  },
};

export default worker;
