/**
 * The trail: an A4 worksheet for the visit. Each stop with the object's photo, its gallery number, a question the
 * label answers and a question about looking, with room to write. Three stops a page; the last page is the teacher's
 * answer key, from each object's own record.
 */
import { Fragment } from "react";
import { Column, Document, Link, PageBreak, PageFooter, PageNumber, Row, Span, Text } from "@hyper-elements/react";
import { template } from "@hyper-elements/react/template";
import { BLUE, FONT_FILES, INK, INK2, LINE, MUTED, PAPER, Photo, SANS, SERIF, WASH, example, fields, longDate, sticker, type Stop, type Values } from "./_shared/doc.tsx";

const W = 682;
const PW = 190;
const PH = 150;
const label = { fontFamily: SANS, fontWeight: 800, fontSize: 7.5, letterSpacing: 0.9, textTransform: "uppercase", color: MUTED } as const;

function Lines({ n, width }: { n: number; width: number }) {
  return (
    <Column style={{ width, gap: 0 }}>
      {Array.from({ length: n }, (_, i) => (
        <Column key={i} style={{ width, height: 19, border: { bottom: `0.75px solid ${LINE}` } }}>
          <Text style={{ fontSize: 1, color: PAPER }}> </Text>
        </Column>
      ))}
    </Column>
  );
}

function StopBlock({ s }: { s: Stop }) {
  const TW = W - PW - 16;
  return (
    <Row style={{ width: W, gap: 16, padding: [12, 0], border: { top: `1px solid ${LINE}` }, alignItems: "start" }}>
      <Column style={{ width: PW, gap: 6 }}>
        <Photo s={s} w={PW} h={PH} />
        <Row style={{ width: PW, gap: 6, alignItems: "center" }}>
          <Column style={{ width: 26, height: 26, backgroundColor: sticker(s.n), borderRadius: 13, alignItems: "center", justifyContent: "center" }}>
            <Text style={{ fontWeight: 800, fontSize: 12, color: INK, textAlign: "center" }}>{String(s.n)}</Text>
          </Column>
          <Text style={{ fontWeight: 800, fontSize: 11, color: BLUE }}>{s.gallery === "not on view" ? "Not on view" : `Gallery ${s.gallery}`}</Text>
        </Row>
      </Column>
      <Column style={{ width: TW, gap: 6 }}>
        <Text style={{ fontWeight: 600, fontSize: 9, color: MUTED }}>Find this in the gallery. Look closely before you read the label.</Text>
        <Text style={{ fontWeight: 800, fontSize: 11.5, color: INK }}>{s.q1}</Text>
        <Lines n={2} width={TW} />
        <Text style={{ fontWeight: 800, fontSize: 11.5, color: INK, padding: [4, 0, 0] }}>{s.q2}</Text>
        <Lines n={3} width={TW} />
      </Column>
    </Row>
  );
}

export default template({
  id: "docent.Trail",
  version: "1.0.0",
  label: "Museum trail with answer key (PDF)",
  guidance: "Print one per child or pair, and keep the last page (the answer key) for the adults.",
  root: "Document",
  formats: { a4: { size: "A4", orientation: "portrait" } },
  fields,
  example,
  render(input) {
    const v = input as unknown as Values;
    const pages: Stop[][] = [];
    for (let i = 0; i < v.stops.length; i += i === 0 ? 3 : 4) pages.push(v.stops.slice(i, i + (i === 0 ? 3 : 4)));
    return (
      <Document size="A4" margin={48} title={`${v.title}: a trail at ${v.museum}`} lang="en" fonts={FONT_FILES} style={{ fontFamily: SANS, fontSize: 10.5, color: INK, gap: 10 }}>
        <Row style={{ width: W, alignItems: "end", padding: [0, 0, 6], border: { bottom: `2px solid ${BLUE}` } }}>
          <Column>
            <Text style={{ ...label, color: BLUE }}>{`A trail at ${v.museum} · ${v.band}`}</Text>
          </Column>
          <Column style={{ width: 260 }}>
            <Text style={{ ...label, textAlign: "right" }}>{longDate(v.visit)}</Text>
          </Column>
        </Row>
        <Row style={{ width: W, gap: 16, alignItems: "end" }}>
          <Column style={{ gap: 2 }}>
            <Text style={{ fontWeight: 800, fontSize: 26, lineHeight: 1.1 }}>{v.title}</Text>
            <Text style={{ fontSize: 10, color: INK2 }}>{`${v.stops.length} stops, in gallery order.${v.group ? ` ${v.group}.` : ""}`}</Text>
          </Column>
          <Column style={{ width: 230, gap: 2, padding: [6, 10], backgroundColor: WASH }}>
            <Text style={{ fontWeight: 600, fontSize: 9, color: INK2 }}>Name</Text>
            <Column style={{ width: 210, height: 14, border: { bottom: `0.75px solid ${MUTED}` } }}>
              <Text style={{ fontSize: 1, color: WASH }}> </Text>
            </Column>
          </Column>
        </Row>
        {pages.map((page, i) => (
          <Fragment key={i}>
            {i ? <PageBreak /> : null}
            <Column style={{ width: W, gap: 0 }}>
              {page.map((s) => (
                <StopBlock key={s.n} s={s} />
              ))}
            </Column>
          </Fragment>
        ))}
        <PageBreak />
        <Column style={{ width: W, gap: 4 }}>
          <Text style={{ ...label, color: BLUE }}>For adults: the answer key</Text>
          <Text style={{ fontSize: 9.5, color: INK2 }}>{`From each object's record at ${v.museum}, checked ${longDate(v.date)}. Objects can move: check they're on view before the visit.`}</Text>
        </Column>
        <Column style={{ width: W, gap: 0 }}>
          {v.stops.map((s) => (
            <Row key={s.n} style={{ width: W, gap: 12, padding: [7, 0], border: { top: `0.75px solid ${LINE}` }, alignItems: "start" }}>
              <Text style={{ width: 22, fontWeight: 800, fontSize: 11, color: BLUE }}>{String(s.n)}</Text>
              <Column style={{ width: W - 34, gap: 2 }}>
                <Text style={{ fontFamily: SERIF, fontStyle: "italic", fontWeight: 500, fontSize: 11 }}>{s.title}</Text>
                <Text style={{ fontSize: 9, color: INK2 }}>{`${s.who} · ${s.date} · ${s.medium} · ${s.gallery === "not on view" ? "not on view" : `gallery ${s.gallery}`}`}</Text>
                <Text style={{ fontSize: 9, color: INK }}>{`${s.q1} `}<Span style={{ fontWeight: 800 }}>{s.answer}</Span></Text>
                <Text style={{ fontSize: 8, color: MUTED }}>
                  <Link href={s.url} style={{ color: MUTED }}>{s.url.replace("https://www.", "")}</Link>
                </Text>
              </Column>
            </Row>
          ))}
        </Column>
        {v.note ? <Text style={{ width: W, fontSize: 9.5, padding: [6, 10], backgroundColor: WASH }}>{v.note}</Text> : null}
        <PageFooter style={{ padding: [6, 0, 0], border: { top: `0.75px solid ${LINE}` } }}>
          <Row>
            <Column>
              <Text style={{ fontSize: 7.5, color: MUTED }}>{`Docent · objects and photos from ${v.museum}'s Open Access collection (public domain) · not made by the museum`}</Text>
            </Column>
            <Column style={{ width: 70 }}>
              <Text style={{ fontSize: 7.5, color: MUTED, textAlign: "right" }}>
                Page <PageNumber /> of <PageNumber total />
              </Text>
            </Column>
          </Row>
        </PageFooter>
      </Document>
    );
  },
});
