# Docent

**A museum trail from what's on view today.** Search The Met's collection for objects on view, pick up to twelve,
choose the age group. Docent puts the stops in gallery order, writes a question the label answers and one about
looking, and gives the adults an answer key from each object's own record. It makes:

- a trail (PDF, A4): each stop's photo, gallery number and two questions with room to write; the last page is the
  answer key for the adults (title, maker or culture, date, material, gallery, the label question's answer)
- a note for the adults (email): meeting point, the route by gallery with photos, what to bring
- "Can you find these?" (PNG, 1200 × 630): the stops' photos and gallery numbers, for the class before the visit

Built with [Hyper Elements](https://github.com/hyper-elements/hyper-elements) for the Hyper Elements Template Challenge.
Not made by or affiliated with The Met.

**Live:** https://docent.rohitkashyapmrt.workers.dev

![Docent with eight objects on the trail, in gallery order](media/desk.png)

## Why this exists

A trail keeps a class looking instead of drifting, and making one is real work: objects actually on view, an order you
can walk, questions that fit the age, answers checked on every label. Museum educators make them by hand: "I've been
tasked with creating four scavenger hunts for my museum: One for grade levels K-2, one for 3-5, one for middle school,
and one for high school and up" ([r/MuseumPros](https://www.reddit.com/r/MuseumPros/comments/1gl910w/)). Teachers adapt
worksheets for their class ("I want to make this worksheet a little more involved for the older kids but I have a huge
ESL population at the school", [r/ArtEd](https://www.reddit.com/r/ArtEd/comments/1mhg7je/)), and buy ready-made
museum scavenger hunts ([example on Teachers Pay Teachers](https://www.teacherspayteachers.com/Product/Art-Museum-Scavenger-Hunt-9605547)),
which can't know what's in which gallery this week.

**A real trail.** "Animals around the world" for ages 8–11, eight objects on view at The Met on 29 November 2026, in
gallery order: William the faience hippo and a jerboa (gallery 111), a baboon (127), a crocodile mummy (130), the twelve
animals of the Chinese zodiac in jade (207), a gold double-end animal pendant (360), a glass animal flask (451) and the
"Pair of Eagles" folio (455). The answer key quotes each record: William is faience; the jerboa is "ca. 1850–1640 B.C.".

| Trail (page 1) | Note for the adults | Can you find these? |
|---|---|---|
| ![Trail](media/trail.png) | ![Note](media/note-top.png) | ![Card](media/card.png) |

The landing page (7 sections with an FAQ): [media/landing.jpg](media/landing.jpg). On a phone:
[media/mobile.png](media/mobile.png). The full email: [media/note.png](media/note.png). The sample trail:
[public/landing/trail.pdf](public/landing/trail.pdf).

## How it works

| Step | What happens (`templates/_shared/trail.ts`) |
|---|---|
| **Search** | The Met's Open Access API, `/v1.1/search?isOnView=true&hasImages=true&q=…` (the old `/v1/search` was retired on 1 Oct 2026, its error says), then `/v1/objects/{id}` six at a time. Only objects on view, with a photo, in the public domain are offered. |
| **Stop** | `fromObject()`: title, maker (the artist, else the culture, else "from the … department"), date, material, gallery, photo, page. Nothing about an object is written by Docent. |
| **Route** | `route()`: gallery order, so neighbours are walked together; anything no longer on view goes last and says so. |
| **Questions** | Four age groups. Each stop gets one label question (what it's made of, when, who) whose answer comes from the record, and one looking question (draw a detail, compare with the last stop, what it tells you about the people who made it). |
| **Photos** | The Met's image server sends a CORS header only on some responses (we saw both on the same files), so the browser can't reliably read the photos. The site's one Worker route, `/api/img` (`src/worker.ts`), fetches `images.metmuseum.org` photos server-side and adds the header; it refuses any other host. |

## How Hyper Elements is used

The three outputs are **Hyper Elements templates** in `templates/`. The app renders them in the browser
(`src/lib/render-route.ts`, so the site is static files on Cloudflare plus the one image route), and the CLI renders
the same files (fetching the photos itself).

- **Typed fields with rules:** up to twelve stops, each photo URL must be on `images.metmuseum.org`, object pages are
  `prop.link`, the visit a `prop.date`.
- **Images handed over:** `renderPdf()` and `renderImage()` fetch nothing; the route lists each template's photos with
  `templateAssets()` and passes their bytes. When the photos couldn't be read, Hyper Elements refused the render with
  "PDF output loads no images: give this one's file in renderPdf's images option", which is how we found the CDN problem.
- **`<Document>` + `renderPdf()`** for the trail in Nunito and Lora italic: photos cropped by a `Layer`, numbered stop
  stickers, write-on lines, three or four stops a page, then the answer key with the label answer in a `Span`.
- **`<Email>`** for the adults, with lint (`lang`, `contrast`, `link-text`, `image-alt`), email client checks and
  preview text required.
- **`<Canvas>` + `renderImage()`** for "Can you find these?", a 4 × 2 photo grid, with `image/overflow`, `image/glyph`
  and `image/fit` required.
- **Values files + CLI:** `npm run sheets` turns `docs/sample.json` into values files with `hyper-elements design new`,
  then renders all three with `hyper-elements render`.

## Run it

Needs Node 22.6+.

```bash
npm install
npm run dev            # http://localhost:3000 (landing) and /trail (the app; the photo route needs wrangler dev)
```

```bash
npm test               # object links, records to stops, gallery order, questions and answers (4 tests)
npm run check          # check the three templates with their example
npm run sheets         # docs/sample.json → renders/docs/ (trail PDF, email, card PNG)
npm run sample         # rebuild docs/sample.json from public/samples/
npm run preview:email  # the email as each email client draws it
npm run build && npx wrangler dev   # the site with its image route, served the way Cloudflare does
```

## Sample data

`public/samples/met-objects.json` is The Met's records for the eight objects, read 29 November 2026. They are public
domain, and The Met releases their images under its Open Access policy. The class, visit and meeting point are made
up. Objects move between galleries: check in the week of a visit.

## License

MIT for the code. Fonts: Nunito and Lora, SIL Open Font License 1.1.
