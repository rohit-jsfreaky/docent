/**
 * What every Docent template shares: the fields (the trail, the visit, each stop with its two questions and the
 * label answer) and a field-trip look: Nunito for everything a child reads, Lora italic for artwork titles, a deep
 * blue, and warm sticker colours for stop numbers.
 */
import { Column, Image, Layer, Text, defineTheme, prop } from "@hyper-elements/react";
import sample from "./example.ts";

export const fields = {
  title: prop.text({ label: "Trail", required: true, maxLength: 70 }),
  museum: prop.text({ label: "Museum", required: true, maxLength: 60 }),
  band: prop.text({ label: "Age group", required: true, maxLength: 20 }),
  group: prop.text({ label: "Class or group", maxLength: 60 }),
  visit: prop.date({ label: "Visit day", required: true }),
  meet: prop.text({ label: "Meeting point and time", maxLength: 120 }),
  note: prop.text({ label: "Note for adults", maxLength: 300 }),
  date: prop.date({ label: "Checked on", required: true }),
  offView: prop.number({ label: "Stops not on view", required: true, min: 0, integer: true }),
  stops: prop.list(
    prop.object(
      {
        n: prop.number({ label: "Stop", required: true, min: 1, integer: true }),
        title: prop.text({ label: "Title", required: true, maxLength: 140 }),
        who: prop.text({ label: "Maker or culture", required: true, maxLength: 80 }),
        date: prop.text({ label: "Date", required: true, maxLength: 60 }),
        medium: prop.text({ label: "Made of", required: true, maxLength: 120 }),
        gallery: prop.text({ label: "Gallery", required: true, maxLength: 20 }),
        image: prop.text({ label: "Image", pattern: "^https://images\\.metmuseum\\.org/" }),
        q1: prop.text({ label: "Label question", required: true, maxLength: 140 }),
        answer: prop.text({ label: "Answer (from the label)", required: true, maxLength: 200 }),
        q2: prop.text({ label: "Looking question", required: true, maxLength: 140 }),
        url: prop.link({ label: "Object page", required: true }),
      },
      { label: "Stop" },
    ),
    { label: "Stops", min: 1, max: 12 },
  ),
};

export type Stop = { n: number; title: string; who: string; date: string; medium: string; gallery: string; image?: string; q1: string; answer: string; q2: string; url: string };
export type Values = { title: string; museum: string; band: string; group?: string; visit: string; meet?: string; note?: string; date: string; offView: number; stops: Stop[] };

/** The sample: a made-up Year 5 class, eight real objects on view at The Met. */
export const example = sample as unknown as Values;

/* ---------- look ---------- */

export const INK = "#14213D";
export const INK2 = "#36435E";
export const MUTED = "#5C6780";
export const LINE = "#E0E5EE";
export const WASH = "#F3F6FA";
export const PAPER = "#FFFFFF";
export const BLUE = "#1D4E89";
export const STICKERS = ["#F4B942", "#4FB0A6", "#E58F65", "#8FA8E0"];

export const SANS = "Nunito, 'Helvetica Neue', Arial, sans-serif";
export const SERIF = "Lora, Georgia, serif";

export const FONT_FILES = [
  { family: "Nunito", src: "../fonts/Nunito-400.ttf", weight: 400 },
  { family: "Nunito", src: "../fonts/Nunito-600.ttf", weight: 600 },
  { family: "Nunito", src: "../fonts/Nunito-800.ttf", weight: 800 },
  { family: "Lora", src: "../fonts/Lora-500i.ttf", weight: 500, style: "italic" as const },
];
// The email loads its fonts from a CDN (Fontsource, OFL); clients that block web fonts fall back to Arial.
const CDN = "https://cdn.jsdelivr.net/npm/@fontsource";
export const FONT_URLS = [
  { family: "Nunito", src: `${CDN}/nunito@5.3.0/files/nunito-latin-400-normal.woff2`, weight: 400 },
  { family: "Nunito", src: `${CDN}/nunito@5.3.0/files/nunito-latin-800-normal.woff2`, weight: 800 },
];

export const theme = defineTheme({
  colors: { background: WASH, foreground: INK, primary: BLUE, primaryForeground: PAPER, muted: MUTED, border: LINE, paper: PAPER },
  fonts: { body: SANS, heading: SANS },
  fontSizes: { body: 16 },
  lineHeights: { body: 1.5 },
  elements: { Heading: { fontWeight: 800, lineHeight: 1.2, by: { level: { 1: { fontSize: 28, mobile: { fontSize: 24 } }, 2: { fontSize: 20 } } } } },
  styles: {
    label: { fontFamily: SANS, fontWeight: 800, fontSize: 12, letterSpacing: 1, textTransform: "uppercase", color: MUTED },
    card: { backgroundColor: PAPER, padding: 26, gap: 16, border: `1px solid ${LINE}` },
  },
});

export const longDate = (iso: string) => new Date(`${iso}T12:00:00Z`).toLocaleDateString("en-GB", { weekday: "long", day: "numeric", month: "long", year: "numeric", timeZone: "UTC" });
export const sticker = (n: number) => STICKERS[(n - 1) % STICKERS.length];

/** The object's photo cropped to a fixed box (a Layer covers its box with its first image). */
export function Photo({ s, w, h }: { s: Stop; w: number; h: number }) {
  if (!s.image) {
    return (
      <Column style={{ width: w, height: h, backgroundColor: WASH }}>
        <Text style={{ fontSize: 9, color: MUTED, padding: 8 }}>No photo</Text>
      </Column>
    );
  }
  return (
    <Layer style={{ width: w, height: h }}>
      <Image src={s.image} alt={s.title} />
    </Layer>
  );
}
