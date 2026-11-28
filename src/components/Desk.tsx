"use client";

import NextLink from "next/link";
import { useEffect, useMemo, useState, type ReactNode } from "react";
import { AlertTriangle, ArrowUpRight, Download01, File06, Image01, Mail01, Plus, SearchMd, XClose } from "@untitledui/icons";
import { BANDS, fromObject, objectUrl, parseIds, route, searchUrl, toValues, type Band, type MetObject, type Stop } from "../../templates/_shared/trail.ts";
import { renderLocal } from "@/lib/render-local";
import { SAMPLE, SAMPLE_IDS } from "@/lib/sample";
import { Logo } from "./Logo";

type Out = "trail" | "note" | "card";
const OUTS: Array<{ key: Out; label: string; icon: ReactNode; file: string }> = [
  { key: "trail", label: "Trail", icon: <File06 size={16} />, file: "museum-trail.pdf" },
  { key: "note", label: "Adults' note", icon: <Mail01 size={16} />, file: "visit-note.html" },
  { key: "card", label: "Card", icon: <Image01 size={16} />, file: "can-you-find-these.png" },
];
const today = () => new Date().toISOString().slice(0, 10);
const inAWeek = () => new Date(Date.now() + 7 * 86400000).toISOString().slice(0, 10);

const cache = new Map<number, Promise<Stop | undefined>>();
function getStop(id: number) {
  if (!cache.has(id)) cache.set(id, fetch(objectUrl(id)).then((r) => (r.ok ? r.json().then((o: MetObject) => fromObject(o)) : undefined)).catch(() => undefined));
  return cache.get(id)!;
}
async function getMany(ids: number[]) {
  const out: Array<Stop | undefined> = [];
  for (let i = 0; i < ids.length; i += 6) out.push(...(await Promise.all(ids.slice(i, i + 6).map(getStop))));
  return out.filter((s): s is Stop => !!s);
}

export function Desk() {
  const [stops, setStops] = useState<Stop[]>([]);
  const [results, setResults] = useState<Stop[]>([]);
  const [q, setQ] = useState("");
  const [paste, setPaste] = useState("");
  const [meta, setMeta] = useState<{ title: string; band: Band; group: string; visit: string; meet: string; note: string }>({ title: "", band: "35", group: "", visit: inAWeek(), meet: "", note: "" });
  const [sheet, setSheet] = useState<Out | null>(null);
  const [busy, setBusy] = useState<string | null>(null);
  const [error, setError] = useState<string | null>(null);

  async function search() {
    if (!q.trim()) return;
    setBusy("Searching what's on view…");
    setError(null);
    try {
      const r = await fetch(searchUrl(q.trim(), 24));
      if (!r.ok) throw new Error(`The Met's API answered ${r.status}. Try again in a minute.`);
      const ids = ((await r.json()).objectIDs ?? []) as number[];
      if (!ids.length) throw new Error(`Nothing on view with a photo for “${q}”. Try a broader word.`);
      // On view with a photo, and public domain so its photo can be printed.
      setResults((await getMany(ids)).filter((s) => s.onView && s.image && s.open));
    } catch (e) {
      setError((e as Error).message);
    } finally {
      setBusy(null);
    }
  }
  async function addPasted(text: string, sample = false) {
    const ids = parseIds(text);
    if (!ids.length) return setError("No Met object links or numbers found.");
    setBusy("Reading the objects…");
    setError(null);
    let got: Stop[];
    if (sample) {
      // The saved records stand in for the live API, so the sample always shows what it showed on 29 Nov 2026.
      got = ((await (await fetch("/samples/met-objects.json")).json()) as MetObject[]).map(fromObject);
      setMeta({ ...SAMPLE, group: SAMPLE.group, meet: SAMPLE.meet, note: SAMPLE.note });
    } else got = await getMany(ids);
    setStops((prev) => [...prev, ...got.filter((s) => !prev.some((p) => p.id === s.id))].slice(0, 12));
    setPaste("");
    setBusy(null);
  }
  const toggle = (s: Stop) => setStops((prev) => (prev.some((p) => p.id === s.id) ? prev.filter((p) => p.id !== s.id) : [...prev, s].slice(0, 12)));

  const values = useMemo(() => (stops.length ? toValues(stops, { ...meta, date: today() }) : null), [stops, meta]);
  const ordered = route(stops);

  return (
    <div className="min-h-dvh flex flex-col bg-wash">
      <header className="h-14 shrink-0 bg-paper border-b border-line flex items-center gap-3 px-4 md:px-6">
        <NextLink href="/" className="flex items-center gap-2 font-extrabold text-[19px]" aria-label="Docent home">
          <Logo /> <span className="max-[420px]:hidden">Docent</span>
        </NextLink>
        <div className="flex-1" />
        <div className="flex gap-1.5">
          {OUTS.map((o) => (
            <button key={o.key} disabled={!values} className={`btn !py-1.5 max-lg:!px-2.5 ${o.key === "trail" ? "btn-ink" : "btn-line"}`} onClick={() => setSheet(o.key)} aria-label={o.label}>
              {o.icon} <span className="hidden lg:inline">{o.label}</span>
            </button>
          ))}
        </div>
      </header>

      <div className="flex-1 mx-auto w-full max-w-[1280px] px-4 md:px-6 py-6 grid grid-cols-[minmax(0,1fr)] lg:grid-cols-[320px_minmax(0,1fr)] gap-6 items-start">
        <aside className="min-w-0 space-y-4 lg:sticky lg:top-6">
          <section className="bg-paper border border-line rounded-lg p-4 space-y-3">
            <p className="label">The visit</p>
            <label className="block">
              <span className="text-[12.5px] font-bold text-ink-2">Trail name</span>
              <input className="input mt-1 !py-1.5 !text-[14px]" maxLength={70} value={meta.title} placeholder="Animals around the world" onChange={(e) => setMeta({ ...meta, title: e.target.value })} />
            </label>
            <div className="grid grid-cols-2 gap-2">
              <label className="block">
                <span className="text-[12.5px] font-bold text-ink-2">Age group</span>
                <select className="input mt-1 !py-1.5 !text-[14px]" value={meta.band} onChange={(e) => setMeta({ ...meta, band: e.target.value as Band })}>
                  {Object.entries(BANDS).map(([k, l]) => (
                    <option key={k} value={k}>
                      {l}
                    </option>
                  ))}
                </select>
              </label>
              <label className="block">
                <span className="text-[12.5px] font-bold text-ink-2">Visit day</span>
                <input type="date" className="input mt-1 !py-1.5 !text-[14px]" value={meta.visit} onChange={(e) => setMeta({ ...meta, visit: e.target.value })} />
              </label>
            </div>
            <label className="block">
              <span className="text-[12.5px] font-bold text-ink-2">Class or group</span>
              <input className="input mt-1 !py-1.5 !text-[14px]" maxLength={60} value={meta.group} onChange={(e) => setMeta({ ...meta, group: e.target.value })} />
            </label>
            <label className="block">
              <span className="text-[12.5px] font-bold text-ink-2">Meeting point and time</span>
              <input className="input mt-1 !py-1.5 !text-[14px]" maxLength={120} value={meta.meet} onChange={(e) => setMeta({ ...meta, meet: e.target.value })} />
            </label>
            <label className="block">
              <span className="text-[12.5px] font-bold text-ink-2">Note for the adults</span>
              <textarea className="input mt-1 !text-[14px] h-16" maxLength={300} value={meta.note} onChange={(e) => setMeta({ ...meta, note: e.target.value })} />
            </label>
          </section>
          <section className="bg-paper border border-line rounded-lg p-4 space-y-2">
            <p className="label">{`The trail · ${ordered.length} of 12 stops`}</p>
            {!ordered.length ? <p className="text-[13.5px] text-muted">Search on the right and add objects, or paste Met object links.</p> : null}
            <ol className="space-y-1.5">
              {ordered.map((s, i) => (
                <li key={s.id} className="flex items-center gap-2 text-[13.5px]">
                  <span className="grid place-items-center size-6 rounded-full bg-sun font-extrabold text-[12px] shrink-0">{i + 1}</span>
                  <span className="flex-1 min-w-0 truncate">{s.title}</span>
                  <span className="text-muted text-[12px] shrink-0">{s.gallery ? `G${s.gallery}` : "off view"}</span>
                  <button className="text-muted hover:text-ink" onClick={() => toggle(s)} aria-label={`Remove ${s.title}`}>
                    <XClose size={15} />
                  </button>
                </li>
              ))}
            </ol>
            <textarea className="input !text-[13px] h-14 font-mono" value={paste} placeholder="Or paste Met object links or numbers" onChange={(e) => setPaste(e.target.value)} aria-label="Met object links" />
            <div className="flex flex-wrap gap-2">
              <button className="btn btn-line !py-1.5 !text-[14px]" disabled={!paste.trim() || !!busy} onClick={() => addPasted(paste)}>
                Add these
              </button>
              <button className="btn btn-line !py-1.5 !text-[14px]" disabled={!!busy} onClick={() => (setStops([]), addPasted(SAMPLE_IDS, true))}>
                Sample trail
              </button>
            </div>
          </section>
        </aside>

        <main className="min-w-0 space-y-4">
          <section className="bg-paper border border-line rounded-lg p-4">
            <div className="flex gap-2">
              <input className="input" value={q} placeholder="Search what's on view at The Met: horses, masks, boats, gold…" onChange={(e) => setQ(e.target.value)} onKeyDown={(e) => e.key === "Enter" && search()} aria-label="Search the collection" />
              <button className="btn btn-ink" disabled={!q.trim() || !!busy} onClick={search}>
                <SearchMd size={16} /> Search
              </button>
            </div>
            <p className="mt-2 text-[12.5px] text-muted">Only objects on view, with a photo, in the public domain. Your browser asks The Met&apos;s open collection directly.</p>
            {busy ? <p className="mt-2 text-[13px] text-muted">{busy}</p> : null}
            {error ? (
              <p className="mt-2 text-[13.5px] text-red flex gap-2">
                <AlertTriangle size={16} className="shrink-0 mt-0.5" /> {error}
              </p>
            ) : null}
          </section>
          {(results.length ? results : ordered).length ? (
            <section className="grid grid-cols-2 sm:grid-cols-3 xl:grid-cols-4 gap-3">
              {(results.length ? results : ordered).map((s) => {
                const on = stops.some((p) => p.id === s.id);
                return (
                  <article key={s.id} className={`bg-paper border rounded-lg overflow-hidden flex flex-col ${on ? "border-blue ring-2 ring-blue/30" : "border-line"}`}>
                    {/* eslint-disable-next-line @next/next/no-img-element */}
                    <img src={s.image} alt={s.title} className="w-full aspect-[4/3] object-cover bg-wash" loading="lazy" />
                    <div className="p-3 flex-1 flex flex-col gap-1">
                      <p className="font-serif italic text-[15px] leading-snug line-clamp-2">{s.title}</p>
                      <p className="text-[12.5px] text-muted line-clamp-1">{`${s.who} · ${s.date}`}</p>
                      <div className="mt-auto pt-2 flex items-center justify-between gap-2">
                        <span className="text-[12.5px] font-extrabold text-blue">{s.gallery ? `Gallery ${s.gallery}` : "Not on view"}</span>
                        <a href={s.url} target="_blank" rel="noreferrer" className="text-muted hover:text-ink" aria-label="On the museum's site">
                          <ArrowUpRight size={15} />
                        </a>
                      </div>
                      <button className={`btn !py-1 !text-[13.5px] justify-center ${on ? "btn-ink" : "btn-line"}`} onClick={() => toggle(s)}>
                        {on ? "On the trail" : (
                          <>
                            <Plus size={15} /> Add
                          </>
                        )}
                      </button>
                    </div>
                  </article>
                );
              })}
            </section>
          ) : null}
        </main>
      </div>

      {sheet && values ? <Sheet out={sheet} setOut={setSheet} values={values} onClose={() => setSheet(null)} /> : null}
    </div>
  );
}

/* ---------- outputs ---------- */

function Sheet({ out, setOut, values, onClose }: { out: Out; setOut: (o: Out) => void; values: ReturnType<typeof toValues>; onClose: () => void }) {
  const [view, setView] = useState<{ url?: string; html?: string; issues?: string[] } | null>(null);
  const key = JSON.stringify(values);
  useEffect(() => {
    let alive = true;
    const timer = setTimeout(async () => {
      const res = await renderLocal({ method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ output: out, values }) });
      const type = res.headers.get("Content-Type") ?? "";
      const next = type.includes("json")
        ? await res.json().then((j) => (res.ok ? { html: j.html as string } : { issues: (j.diagnostics ?? [{ message: j.error }]).map((d: { message: string; path?: string }) => `${d.path ? `${d.path.replace(/^values\./, "")}: ` : ""}${d.message}`) }))
        : { url: URL.createObjectURL(await res.blob()) };
      if (!alive) return;
      setView((prev) => {
        if (prev?.url) URL.revokeObjectURL(prev.url);
        return next;
      });
    }, 150);
    return () => {
      alive = false;
      clearTimeout(timer);
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [out, key]);

  function download() {
    if (!view || view.issues) return;
    const a = document.createElement("a");
    a.href = view.url ?? URL.createObjectURL(new Blob([view.html ?? ""], { type: "text/html" }));
    a.download = `${values.title.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "").slice(0, 40)}-${OUTS.find((o) => o.key === out)!.file}`;
    a.click();
  }

  return (
    <div className="fixed inset-0 z-40 flex justify-end bg-ink/35" onClick={onClose}>
      <div className="w-full md:w-[min(1040px,94vw)] h-full bg-paper flex flex-col shadow-2xl" onClick={(e) => e.stopPropagation()}>
        <div className="h-14 shrink-0 border-b border-line flex items-center gap-1 sm:gap-2 px-3 sm:px-5">
          {OUTS.map((o) => (
            <button key={o.key} onClick={() => o.key !== out && (setOut(o.key), setView(null))} className={`px-2.5 sm:px-3 py-1.5 rounded-md text-[14px] font-bold whitespace-nowrap ${out === o.key ? "bg-blue text-white" : "text-muted hover:text-ink"}`}>
              {o.label}
            </button>
          ))}
          <div className="flex-1" />
          <button className="btn btn-ink max-sm:!px-2.5" onClick={download} disabled={!view || !!view.issues} aria-label="Download">
            <Download01 size={16} /> <span className="hidden sm:inline">Download</span>
          </button>
          <button className="text-muted hover:text-ink ml-1" onClick={onClose} aria-label="Close">
            <XClose size={20} />
          </button>
        </div>
        <div className="flex-1 min-h-0 bg-wash flex">
          {view?.issues ? (
            <div className="m-6 rounded-lg bg-sun/30 p-4 space-y-1 self-start">
              <p className="font-bold text-red text-[14px]">The template refused these values</p>
              {view.issues.map((m) => (
                <p key={m} className="text-[13px]">
                  {m}
                </p>
              ))}
            </div>
          ) : view?.url && out === "trail" ? (
            <iframe title="Museum trail" src={view.url} className="flex-1" />
          ) : view?.url ? (
            <div className="flex-1 min-h-0 flex items-center justify-center p-6">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src={view.url} alt="Can you find these card" className="max-h-full max-w-full object-contain border border-line rounded-lg shadow-lg" />
            </div>
          ) : view?.html ? (
            <iframe title="Note for the adults" srcDoc={view.html} className="flex-1 bg-white" />
          ) : (
            <p className="m-auto text-[14px] text-muted">Fetching the photos and rendering with Hyper Elements…</p>
          )}
        </div>
      </div>
    </div>
  );
}
