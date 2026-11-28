/**
 * The note: an email to the adults coming on the visit (teachers, parents, chaperones). When and where to meet, the
 * route by gallery, and what to bring.
 */
import { Column, Email, Heading, Image, Link, Row, Section, Text } from "@hyper-elements/react";
import { lint } from "@hyper-elements/lint";
import { template } from "@hyper-elements/react/template";
import { BLUE, FONT_URLS, INK, INK2, LINE, MUTED, SERIF, WASH, example, fields, longDate, theme, type Values } from "./_shared/doc.tsx";

const label = { fontWeight: 800, fontSize: 12, letterSpacing: 1, textTransform: "uppercase", color: MUTED } as const;

export default template({
  id: "docent.Note",
  version: "1.0.0",
  label: "Note for the adults (email)",
  guidance: "Send it to the teachers, parents and chaperones coming on the visit.",
  root: "Email",
  fields,
  rules: { plugins: { lint: lint() }, require: { lint: ["lang", "contrast", "link-text", "image-alt"] }, root: { previewText: true } },
  example,
  render(input) {
    const v = input as unknown as Values;
    return (
      <Email theme={theme} lang="en" width={600} fonts={FONT_URLS} title={`${v.title}: the visit on ${longDate(v.visit)}`} previewText={`${longDate(v.visit)}${v.meet ? `, ${v.meet}` : ""}. ${v.stops.length} stops at ${v.museum}.`} style={{ gap: 0 }}>
        <Section style={{ padding: [28, 24, 12] }}>
          <Text style={{ ...label, color: BLUE }}>{`Museum visit${v.group ? ` · ${v.group}` : ""}`}</Text>
        </Section>
        <Column style={{ apply: ["card"] }}>
          <Heading level={1}>{`${v.title}: ${longDate(v.visit)}`}</Heading>
          <Text style={{ color: INK2 }}>{`Thank you for coming with us to ${v.museum}. The children follow a trail of ${v.stops.length} objects, in gallery order. Each stop has a question the label answers and one about looking; the answers are on the last page of the trail.`}</Text>
          {v.meet ? <Text style={{ padding: [12, 14], backgroundColor: WASH, color: INK, fontWeight: 800 }}>{`Meet: ${v.meet}`}</Text> : null}
          {v.note ? <Text style={{ color: INK }}>{v.note}</Text> : null}
          <Text style={label}>The route</Text>
          <Column style={{ gap: 0 }}>
            {v.stops.map((s) => (
              <Row key={s.n} style={{ gap: 14, padding: [10, 0], border: { top: `1px solid ${LINE}` } }}>
                {s.image ? (
                  <Column style={{ width: 90 }}>
                    <Image src={s.image} alt={s.title} style={{ width: 90 }} />
                  </Column>
                ) : null}
                <Column style={{ gap: 2 }}>
                  <Text style={{ fontWeight: 800, fontSize: 15, color: BLUE }}>{`Stop ${s.n} · ${s.gallery === "not on view" ? "not on view" : `Gallery ${s.gallery}`}`}</Text>
                  <Text style={{ fontFamily: SERIF, fontStyle: "italic", fontSize: 16, color: INK }}>{s.title}</Text>
                  <Text style={{ fontSize: 14, color: INK2 }}>{`${s.who} · ${s.date}`}</Text>
                  <Link href={s.url} style={{ fontSize: 14, color: BLUE }}>{`About stop ${s.n} on the museum's site`}</Link>
                </Column>
              </Row>
            ))}
          </Column>
          <Text style={label}>Bring</Text>
          <Text style={{ color: INK }}>Pencils (most museums don&apos;t allow pens near the art), something to lean on, and the printed trail.</Text>
        </Column>
        <Section style={{ padding: [16, 24, 28] }}>
          <Text style={{ fontSize: 14, color: MUTED }}>{`Objects from ${v.museum}'s Open Access collection, checked ${longDate(v.date)}. Objects can move between galleries: check before the day.`}</Text>
        </Section>
      </Email>
    );
  },
});
