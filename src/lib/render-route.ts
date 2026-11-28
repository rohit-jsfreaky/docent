// Renders the trail, the note and the card with the same Hyper Elements templates the CLI uses. It runs in the
// browser (src/lib/render-local.ts), so the site is static files on Cloudflare.
// POST { output: "trail" | "note" | "card", values } -> a PDF, { html, text } for the email, a PNG.
import { createElement } from "react";
import { ElementsError, render } from "@hyper-elements/react";
import { renderImage, templateAssets as imageAssets } from "@hyper-elements/react/image";
import { renderPdf, templateAssets as pdfAssets } from "@hyper-elements/react/pdf";
import Trail from "@templates/trail";
import Note from "@templates/note";
import Card from "@templates/card";

type Diagnostic = { severity: string; code: string; message: string; path?: string };

const FONT_FILES: Array<[string, string, number, ("normal" | "italic")?]> = [
  ["Nunito", "Nunito-400.ttf", 400],
  ["Nunito", "Nunito-600.ttf", 600],
  ["Nunito", "Nunito-800.ttf", 800],
  ["Lora", "Lora-500i.ttf", 500, "italic"],
];

// In the browser: fonts and the resvg WebAssembly come from /public; Buffer (used for base64) from the buffer package.
let ready: Promise<void> | undefined;
async function fontFile(file: string) {
  ready ??= (async () => {
    const { Buffer } = await import("buffer");
    (globalThis as { Buffer?: unknown }).Buffer ??= Buffer;
    const { initWasm } = await import("@resvg/resvg-wasm");
    await initWasm(fetch("/resvg.wasm"));
  })();
  await ready;
  return new Uint8Array(await (await fetch(`/fonts/${file}`)).arrayBuffer());
}
let fonts: Promise<Array<{ family: string; src: Uint8Array; weight: number; style?: "normal" | "italic" }>> | undefined;
const loadFonts = () => (fonts ??= Promise.all(FONT_FILES.map(async ([family, file, weight, style]) => ({ family, weight, style, src: await fontFile(file) }))));

// Hyper Elements fetches nothing while it renders: each image the template draws is fetched here and handed over by
// its URL. Kept for the session, so the second render is instant.
const files = new Map<string, Promise<Uint8Array>>();
// The Met's image server only sometimes sends a CORS header, so its photos come through the site's own /api/img
// (src/worker.ts). The template still names the photo by its own URL; only the fetch goes the other way.
const viaWorker = (url: string) => (url.startsWith("https://images.metmuseum.org/") ? `/api/img?src=${encodeURIComponent(url)}` : url);
async function loadImages(urls: string[]) {
  const got = await Promise.all(
    urls.map(async (url) => {
      if (!files.has(url)) files.set(url, fetch(viaWorker(url)).then(async (r) => (r.ok ? new Uint8Array(await r.arrayBuffer()) : Promise.reject(new Error(`${r.status}`)))));
      try {
        return [url, await files.get(url)!] as const;
      } catch {
        files.delete(url);
        return undefined;
      }
    }),
  );
  return Object.fromEntries(got.filter((x) => !!x));
}

const brief = (list: readonly unknown[] = []): Diagnostic[] =>
  (list as Diagnostic[]).filter((d) => d.severity === "error" || d.severity === "warning").map(({ severity, code, message, path }) => ({ severity, code, message, path }));

export async function POST(request: Request) {
  const body = (await request.json().catch(() => null)) as { output?: string; values?: Record<string, unknown> } | null;
  if (!body?.values || !["trail", "note", "card"].includes(body.output ?? "")) return Response.json({ error: 'Send { output: "trail" | "note" | "card", values }' }, { status: 400 });
  const { output, values } = body;
  try {
    if (output === "trail") {
      const el = createElement(Trail as never, { ...values, format: "a4" });
      const { pdf } = await renderPdf(el, { fonts: await loadFonts(), images: await loadImages(pdfAssets(el).images) });
      return new Response(new Uint8Array(pdf), { headers: { "Content-Type": "application/pdf" } });
    }
    if (output === "card") {
      const el = createElement(Card as never, { ...values, format: "card" });
      const { image } = await renderImage(el, { fonts: await loadFonts(), images: await loadImages(imageAssets(el).images) });
      return new Response(new Uint8Array(image), { headers: { "Content-Type": "image/png" } });
    }
    const { html, text, diagnostics } = await render(createElement(Note as never, values));
    return Response.json({ html, text, diagnostics: brief(diagnostics) });
  } catch (e) {
    if (e instanceof ElementsError) return Response.json({ diagnostics: brief(e.diagnostics) }, { status: 422 });
    return Response.json({ error: (e as Error).message }, { status: 500 });
  }
}
