/**
 * A museum trail for a class visit, from objects on view at The Met (its Open Access API, CORS open:
 * collectionapi.metmuseum.org/public/collection/v1/objects/{id} and /v1.1/search?isOnView=true&hasImages=true&q=…).
 * Stops go in gallery order, each with two questions for the age group: one the label answers (it goes in the
 * teacher's answer key, from the object's own record) and one about looking. No facts are made up: everything about
 * an object comes from its record.
 * Pure, no imports: the app, the sample script, the templates and the tests share it.
 */

export type MetObject = {
  objectID: number;
  title?: string;
  artistDisplayName?: string;
  culture?: string;
  department?: string;
  objectDate?: string;
  medium?: string;
  GalleryNumber?: string;
  isPublicDomain?: boolean;
  primaryImageSmall?: string;
  objectURL?: string;
  creditLine?: string;
};
export type Stop = { id: number; title: string; who: string; date: string; medium: string; gallery: string; department: string; image?: string; url: string; credit: string; onView: boolean; open: boolean };
export type Band = "k2" | "35" | "68" | "912";
export const BANDS: Record<Band, string> = { k2: "Ages 5–7", "35": "Ages 8–11", "68": "Ages 11–14", "912": "Ages 14–18" };

const API = "https://collectionapi.metmuseum.org/public/collection";
export const objectUrl = (id: number) => `${API}/v1/objects/${id}`;
export const searchUrl = (q: string, limit = 40) => `${API}/v1.1/search?isOnView=true&hasImages=true&limit=${limit}&q=${encodeURIComponent(q)}`;

/** Met object pages ("metmuseum.org/art/collection/search/544227") or plain IDs, one or more per line, in order. */
export function parseIds(text: string) {
  const out: number[] = [];
  for (const m of text.matchAll(/(?:collection\/search\/|^|[\s,])(\d{1,7})(?=$|[\s,/?#])/gm)) {
    const id = Number(m[1]);
    if (id && !out.includes(id)) out.push(id);
  }
  return out.slice(0, 16);
}

/** An object record → a stop. Who made it: the artist, else the culture, else the department. */
export function fromObject(o: MetObject): Stop {
  const gallery = (o.GalleryNumber ?? "").trim();
  return {
    id: o.objectID,
    title: (o.title ?? "Untitled").replace(/\s+/g, " ").trim().slice(0, 140),
    who: (o.artistDisplayName || o.culture || (o.department ? `from the ${o.department} department` : "Unknown maker")).slice(0, 80),
    date: (o.objectDate || "Date unknown").slice(0, 60),
    medium: (o.medium || "Not recorded").slice(0, 120),
    gallery,
    department: (o.department ?? "").slice(0, 60),
    image: o.primaryImageSmall || undefined,
    url: o.objectURL || `https://www.metmuseum.org/art/collection/search/${o.objectID}`,
    credit: (o.creditLine ?? "").slice(0, 120),
    onView: !!gallery,
    open: !!o.isPublicDomain,
  };
}

/** Gallery order, so neighbouring stops are near each other; objects not on view go last. */
export function route(stops: Stop[]) {
  const num = (g: string) => (g ? Number.parseInt(g, 10) || 9999 : 99999);
  return [...stops].sort((a, b) => num(a.gallery) - num(b.gallery) || a.gallery.localeCompare(b.gallery));
}

/** One question the label answers (its answer goes in the key), one about looking. Chosen by stop so a trail varies. */
const LABEL: Record<Band, Array<[string, (s: Stop) => string]>> = {
  k2: [
    ["Find the label. What is it made of? Ask a grown-up to read it with you.", (s) => s.medium],
    ["Find the label. Is it older than your grandparents? Ask a grown-up to read the date.", (s) => s.date],
  ],
  "35": [
    ["Read the label: what is it made of?", (s) => s.medium],
    ["Read the label: when was it made?", (s) => s.date],
    ["Read the label: who made it, or where is it from?", (s) => s.who],
  ],
  "68": [
    ["From the label: where or who is it from, and when?", (s) => `${s.who}, ${s.date}`],
    ["From the label: what is it made of? How do you think it was made?", (s) => s.medium],
    ["From the label: how old is it? Work it out roughly.", (s) => s.date],
  ],
  "912": [
    ["From the label: who made it, when, and from what?", (s) => `${s.who}; ${s.date}; ${s.medium}`],
    ["From the label: what is it made of, and why might that material have been chosen?", (s) => s.medium],
  ],
};
const LOOK: Record<Band, string[]> = {
  k2: ["Draw the animal or shape you see.", "Count the animals you can find. Write the number.", "Is it bigger or smaller than you? Circle one: bigger / smaller."],
  "35": ["What animal is it? What is it doing?", "Draw one small detail you might miss if you walked past.", "If it could make a sound, what would it be?", "Which word fits it best: scary, funny, beautiful or strange? Why?"],
  "68": ["Why might someone have made this? Give a reason from what you can see.", "Compare it with the last stop: one thing the same, one thing different.", "Sketch it from the side. What do you notice that you didn't from the front?", "What does the animal stand for here, do you think? Use a detail."],
  "912": ["What does it tell you about the people who made or used it?", "Pick one detail and explain how it adds to the meaning.", "If you could ask the maker one question, what would it be?", "How does the way it's displayed change how you see it?"],
};

export type Meta = { title: string; band: Band; group?: string; visit: string; meet?: string; note?: string; date: string };

/** The values the three templates take. */
export function toValues(stops: Stop[], meta: Meta) {
  const ordered = route(stops).slice(0, 12);
  return {
    title: meta.title.trim().slice(0, 70) || "Museum trail",
    museum: "The Metropolitan Museum of Art",
    band: BANDS[meta.band],
    group: meta.group?.trim().slice(0, 60) || undefined,
    visit: meta.visit,
    meet: meta.meet?.trim().slice(0, 120) || undefined,
    note: meta.note?.trim().slice(0, 300) || undefined,
    date: meta.date,
    offView: ordered.filter((s) => !s.onView).length,
    stops: ordered.map((s, i) => {
      const [q1, answer] = LABEL[meta.band][i % LABEL[meta.band].length];
      return {
        n: i + 1,
        title: s.title,
        who: s.who,
        date: s.date,
        medium: s.medium,
        gallery: s.gallery || "not on view",
        ...(s.image ? { image: s.image } : {}),
        q1,
        answer: answer(s).slice(0, 200),
        q2: LOOK[meta.band][i % LOOK[meta.band].length],
        url: s.url,
      };
    }),
  };
}
