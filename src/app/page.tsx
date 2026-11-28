import Image from "next/image";
import Link from "next/link";
import type { ReactNode } from "react";
import { ArrowRight, ArrowUpRight, CheckDone01, File06, HelpCircle, Image01, Mail01, Map01, Users01 } from "@untitledui/icons";
import { Logo } from "@/components/Logo";

const WRAP = "mx-auto max-w-[1200px] px-6";

export default function Home() {
  return (
    <div className="bg-paper text-ink">
      <Nav />
      <Hero />
      <Why />
      <Example />
      <Questions />
      <How />
      <Outputs />
      <Faq />
      <Close />
    </div>
  );
}

function Nav() {
  return (
    <header className="sticky top-0 z-30 bg-paper/95 backdrop-blur border-b border-line">
      <div className={`${WRAP} h-16 flex items-center gap-4 md:gap-8`}>
        <Link href="/" className="flex items-center gap-2 font-extrabold text-[20px]">
          <Logo /> Docent
        </Link>
        <nav className="hidden md:flex gap-6 text-[15px] font-semibold text-muted">
          <a href="#why" className="hover:text-ink">Why</a>
          <a href="#example" className="hover:text-ink">Example</a>
          <a href="#questions" className="hover:text-ink">The questions</a>
          <a href="#outputs" className="hover:text-ink">What you get</a>
          <a href="#faq" className="hover:text-ink">FAQ</a>
        </nav>
        <div className="flex-1" />
        <Link href="/trail" className="btn btn-ink">
          <span className="hidden sm:inline">Make a trail</span>
          <span className="sm:hidden">Start</span> <ArrowRight size={16} />
        </Link>
      </div>
    </header>
  );
}

function Hero() {
  return (
    <section className="border-b border-line">
      <div className={`${WRAP} pt-16 md:pt-24 grid lg:grid-cols-[1fr_1.1fr] gap-12 items-center`}>
        <div>
          <p className="label">For teachers, home educators and museum educators</p>
          <h1 className="mt-5 font-extrabold text-[44px] md:text-[66px] leading-[1.04] tracking-[-0.02em]">A museum trail from what&apos;s on view today.</h1>
          <p className="mt-6 text-[19px] leading-relaxed text-ink-2 max-w-[540px]">
            Search The Met&apos;s collection for what&apos;s on view, pick the objects, choose the age group. Docent puts the stops in gallery order, writes a question the label answers and one about looking, and gives the adults an answer key from each object&apos;s own record.
          </p>
          <div className="mt-8 flex flex-wrap gap-3">
            <Link href="/trail" className="btn btn-ink !px-5 !py-3 !text-[16px]">
              Make a trail <ArrowRight size={17} />
            </Link>
            <a href="/landing/trail.pdf" className="btn btn-line !px-5 !py-3 !text-[16px]">
              Sample trail (PDF)
            </a>
          </div>
        </div>
        <Image src="/landing/card.png" alt="Can you find these? Eight animals on view at The Met with their gallery numbers" width={1200} height={630} priority className="w-full h-auto rounded-2xl border border-line shadow-[0_30px_70px_-34px_rgb(20_33_61/0.45)]" />
      </div>
      <div className={`${WRAP} mt-14`}>
        <figure className="rounded-t-xl border border-b-0 border-rule bg-wash p-2.5 pb-0">
          <Image src="/landing/desk.png" alt="Docent with eight objects on the trail, in gallery order" width={1440} height={900} className="w-full h-auto rounded-t-lg border border-b-0 border-line" />
        </figure>
      </div>
    </section>
  );
}

function Why() {
  return (
    <section id="why" className="border-b border-line bg-wash">
      <div className={`${WRAP} py-20 md:py-28`}>
        <Head n="01" eyebrow="Why" title="A good trail takes an evening. A bad one takes the visit.">
          A trail keeps a class looking instead of drifting. Making one means picking objects that are actually on view, putting them in an order you can walk, writing questions that fit the age, and checking the answers on every label.
        </Head>
        <div className="mt-12 grid md:grid-cols-3 gap-4">
          <blockquote className="bg-paper border border-line rounded-xl p-6 flex flex-col">
            <p className="text-[19px] font-semibold leading-snug flex-1">&ldquo;I&apos;ve been tasked with creating four scavenger hunts for my museum: One for grade levels K-2, one for 3-5, one for middle school, and one for high school and up.&rdquo;</p>
            <footer className="mt-5 text-[14px] text-muted">
              A museum educator.{" "}
              <a className="underline underline-offset-2 hover:text-ink" href="https://www.reddit.com/r/MuseumPros/comments/1gl910w/">
                r/MuseumPros
              </a>
            </footer>
          </blockquote>
          <blockquote className="bg-paper border border-line rounded-xl p-6 flex flex-col">
            <p className="text-[19px] font-semibold leading-snug flex-1">&ldquo;I want to make this worksheet a little more involved for the older kids but I have a huge ESL population at the school.&rdquo;</p>
            <footer className="mt-5 text-[14px] text-muted">
              A K-6 art teacher making a scavenger hunt.{" "}
              <a className="underline underline-offset-2 hover:text-ink" href="https://www.reddit.com/r/ArtEd/comments/1mhg7je/">
                r/ArtEd
              </a>
            </footer>
          </blockquote>
          <div className="bg-paper border border-line rounded-xl p-6 flex flex-col">
            <p className="text-[19px] font-semibold leading-snug flex-1">Teachers buy ready-made art museum scavenger hunts, but a generic sheet can&apos;t know what&apos;s in gallery 111 this week.</p>
            <footer className="mt-5 text-[14px] text-muted">
              For example,{" "}
              <a className="underline underline-offset-2 hover:text-ink" href="https://www.teacherspayteachers.com/Product/Art-Museum-Scavenger-Hunt-9605547">
                on Teachers Pay Teachers
              </a>
            </footer>
          </div>
        </div>
      </div>
    </section>
  );
}

function Example() {
  return (
    <section id="example" className="border-b border-line">
      <div className={`${WRAP} py-20 md:py-28 grid lg:grid-cols-[1fr_1fr] gap-12 items-center`}>
        <Head n="02" eyebrow="A real trail" title="Eight animals, from William the hippo to a pair of eagles.">
          “Animals around the world” for ages 8 to 11: eight objects on view at The Met on 29 November 2026, in gallery order from 111 to 455. William the faience hippo and a jerboa in gallery 111, a baboon, a crocodile mummy, the twelve animals of the Chinese zodiac in jade, a gold pendant, a glass animal flask and a painted pair of eagles. Each stop asks what the label says (what it&apos;s made of, when, who made it) and something to look for.
        </Head>
        <Image src="/landing/trail.png" alt="The trail PDF, page 1: three stops with photos, gallery numbers and questions" width={1241} height={1754} className="w-full max-w-[520px] mx-auto h-auto rounded-xl border border-line shadow-[0_24px_60px_-34px_rgb(20_33_61/0.4)]" />
      </div>
    </section>
  );
}

const BANDS: Array<[string, string, string]> = [
  ["Ages 5–7", "Find the label. What is it made of? Ask a grown-up to read it with you.", "Draw the animal or shape you see."],
  ["Ages 8–11", "Read the label: when was it made?", "Draw one small detail you might miss if you walked past."],
  ["Ages 11–14", "From the label: where or who is it from, and when?", "Compare it with the last stop: one thing the same, one thing different."],
  ["Ages 14–18", "From the label: who made it, when, and from what?", "Pick one detail and explain how it adds to the meaning."],
];

function Questions() {
  return (
    <section id="questions" className="border-b border-line bg-wash">
      <div className={`${WRAP} py-20 md:py-28`}>
        <Head n="03" eyebrow="The questions" title="One the label answers. One about looking.">
          The first sends children to the label, and its answer goes in the adults&apos; key straight from the object&apos;s record. The second has no wrong answer: it&apos;s there to make them look longer. Both change with the age group.
        </Head>
        <div className="mt-12 grid sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {BANDS.map(([b, q1, q2], i) => (
            <div key={b} className="bg-paper border border-line rounded-xl p-6 space-y-3">
              <span className={`inline-flex rounded-full px-3 py-0.5 text-[13px] font-extrabold ${["bg-sun", "bg-teal text-white", "bg-coral", "bg-sky"][i]}`}>{b}</span>
              <p className="text-[15px] font-bold">{q1}</p>
              <p className="text-[15px] text-ink-2">{q2}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

function How() {
  const steps: Array<[ReactNode, string, string]> = [
    [<Map01 key="m" size={20} />, "Search what's on view", "Only objects on view, with a photo, in the public domain, straight from The Met's open collection."],
    [<CheckDone01 key="c" size={20} />, "Pick up to twelve", "They line up in gallery order, so neighbours are walked together."],
    [<Users01 key="u" size={20} />, "Choose the age group", "Four sets of questions, from “ask a grown-up” to “how does the display change how you see it”."],
    [<HelpCircle key="h" size={20} />, "Print and go", "The trail for the children, the answer key and the note for the adults, the card for the class."],
  ];
  return (
    <section className="border-b border-line">
      <div className={`${WRAP} py-20 md:py-28`}>
        <Head n="04" eyebrow="How it works" title="Objects in. A trail out." />
        <ol className="mt-12 grid sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {steps.map(([icon, t, d]) => (
            <li key={t} className="bg-paper border border-line rounded-xl p-6">
              <span className="grid place-items-center size-11 rounded-lg bg-sky text-blue">{icon}</span>
              <h3 className="mt-4 font-extrabold text-[18px]">{t}</h3>
              <p className="mt-2 text-[15.5px] text-ink-2 leading-relaxed">{d}</p>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}

function Outputs() {
  return (
    <section id="outputs" className="border-b border-line bg-wash">
      <div className={`${WRAP} py-20 md:py-28`}>
        <Head n="05" eyebrow="What you get" title="A trail, a note and a card.">
          Three Hyper Elements templates, rendered in your browser or from the command line, with the museum&apos;s own photos.
        </Head>
        <div className="mt-12 grid md:grid-cols-12 gap-4">
          <Tile className="md:col-span-5 md:row-span-2" icon={<File06 size={17} />} name="The trail" note="A4 PDF · photo, gallery, two questions a stop · answer key">
            <Image src="/landing/trail.png" alt="The trail PDF" width={1241} height={1754} className="w-full h-auto rounded-lg border border-line" />
          </Tile>
          <Tile className="md:col-span-7" icon={<Image01 size={17} />} name="Can you find these?" note="1200 × 630 PNG for the class before the visit">
            <Image src="/landing/card.png" alt="The card" width={1200} height={630} className="w-full h-auto rounded-lg border border-line" />
          </Tile>
          <Tile className="md:col-span-7" icon={<Mail01 size={17} />} name="The note for the adults" note="Email: meeting point, the route by gallery, what to bring">
            <div className="h-[300px] overflow-hidden rounded-lg border border-line bg-wash">
              <Image src="/landing/note.png" alt="Email for the adults on the visit" width={745} height={980} className="w-full h-auto" />
            </div>
          </Tile>
        </div>
      </div>
    </section>
  );
}

function Tile({ className = "", icon, name, note, children }: { className?: string; icon: ReactNode; name: string; note: string; children: ReactNode }) {
  return (
    <div className={`min-w-0 bg-paper border border-line rounded-2xl p-5 md:p-6 flex flex-col gap-5 ${className}`}>
      <div className="flex items-center gap-3">
        <span className="grid place-items-center size-10 shrink-0 rounded-lg bg-blue text-white">{icon}</span>
        <div className="min-w-0">
          <p className="font-extrabold text-[18px] leading-tight">{name}</p>
          <p className="text-[13px] text-muted">{note}</p>
        </div>
      </div>
      {children}
    </div>
  );
}

const FAQ = [
  ["Where do the objects come from?", "The Met's Open Access collection API: each object's title, maker or culture, date, material, gallery number and photo. Docent only offers objects marked on view, with a photo, in the public domain."],
  ["Are the answers right?", "The answer key quotes each object's own record, so it matches what the museum publishes. Labels in the gallery can be worded differently, so the key is for the adults to guide, not to mark."],
  ["What if something moves?", "Objects do move between galleries or go off view. Each trail says when it was checked; look again in the week of the visit, and Docent shows any stop that's no longer on view."],
  ["Which museums?", "The Met, for now: its collection is open and says what's on view and where. The templates take any objects, so another open collection could be added."],
  ["Can I use the photos?", "The objects Docent offers are public domain, and The Met releases their images under its Open Access policy, so printing them on a trail is fine."],
  ["Is anything stored?", "No. Your browser asks The Met's API and makes the PDF, email and card itself."],
] as const;

function Faq() {
  return (
    <section id="faq" className="border-b border-line">
      <div className={`${WRAP} py-20 md:py-28 grid md:grid-cols-[360px_1fr] gap-12`}>
        <div className="md:sticky md:top-28 self-start">
          <Head n="06" eyebrow="FAQ" title="Before the visit." />
        </div>
        <div className="border-t-2 border-blue">
          {FAQ.map(([q, a]) => (
            <details key={q} className="group border-b border-line">
              <summary className="flex cursor-pointer list-none items-center justify-between gap-6 py-5 font-extrabold text-[18px]">
                {q}
                <span className="grid place-items-center size-8 shrink-0 rounded-full bg-sun text-ink text-[18px] font-extrabold transition-transform group-open:rotate-45">+</span>
              </summary>
              <p className="pb-6 pr-12 text-[16px] text-ink-2 leading-relaxed">{a}</p>
            </details>
          ))}
        </div>
      </div>
    </section>
  );
}

function Close() {
  return (
    <>
      <section className="bg-blue text-white">
        <div className={`${WRAP} py-16 md:py-20 grid md:grid-cols-[1fr_auto] gap-8 items-end`}>
          <div>
            <p className="label !text-white/70">07 · Start</p>
            <h2 className="mt-3 font-extrabold text-[40px] md:text-[60px] leading-[1.04] tracking-[-0.02em] max-w-[780px]">Twenty minutes tonight, a better visit tomorrow.</h2>
          </div>
          <Link href="/trail" className="btn bg-white !text-blue hover:bg-white/90 !px-6 !py-3.5 !text-[16px]">
            Make a trail <ArrowRight size={17} />
          </Link>
        </div>
      </section>
      <footer className={`${WRAP} py-10 flex flex-col md:flex-row gap-3 justify-between text-[13.5px] text-muted`}>
        <span className="flex items-center gap-2 font-extrabold text-[19px] text-ink">
          <Logo size={22} /> Docent
        </span>
        <p className="max-w-[720px] md:text-right">
          Built with{" "}
          <a className="underline underline-offset-2 hover:text-ink inline-flex items-center gap-0.5" href="https://github.com/hyper-elements/hyper-elements">
            Hyper Elements <ArrowUpRight size={12} />
          </a>
          . Objects and photos from The Metropolitan Museum of Art&apos;s Open Access collection. Not made by or affiliated with the museum. The sample class is made up.
        </p>
      </footer>
    </>
  );
}

function Head({ n, eyebrow, title, children }: { n: string; eyebrow: string; title: string; children?: ReactNode }) {
  return (
    <div className="max-w-[820px]">
      <p className="label">
        <span className="text-blue">{n}</span> · {eyebrow}
      </p>
      <h2 className="mt-4 font-extrabold text-[36px] md:text-[52px] leading-[1.06] tracking-[-0.015em]">{title}</h2>
      {children ? <p className="mt-5 text-[18px] leading-relaxed text-ink-2">{children}</p> : null}
    </div>
  );
}
