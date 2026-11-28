/**
 * The card: a 1200 × 630 "Can you find these?" image for the class before the visit, with each stop's photo and
 * gallery number. Up to eight stops, four to a row.
 */
import { Canvas, Column, Row, Text } from "@hyper-elements/react";
import { template } from "@hyper-elements/react/template";
import { BLUE, FONT_FILES, INK, MUTED, PAPER, Photo, SANS, example, fields, sticker, type Values } from "./_shared/doc.tsx";

const W = 1200;
const H = 630;
const PAD = 48;
const IN = W - 2 * PAD;
const GAP = 16;
const CW = (IN - 3 * GAP) / 4;

export default template({
  id: "docent.Card",
  version: "1.0.0",
  label: "Can you find these? (image)",
  guidance: "Show it to the class before the visit, or put it on the class page.",
  root: "Canvas",
  formats: { card: { width: W, height: H, scale: 1 } },
  fields,
  rules: { require: { core: ["image/overflow", "image/glyph", "image/fit"] } },
  example,
  render(input) {
    const v = input as unknown as Values;
    const stops = v.stops.slice(0, 8);
    const rows = [stops.slice(0, 4), stops.slice(4, 8)].filter((r) => r.length);
    const ph = rows.length > 1 ? 178 : 300;
    return (
      <Canvas width={W} height={H} fonts={FONT_FILES} style={{ backgroundColor: PAPER, fontFamily: SANS, color: INK, padding: [36, PAD, 0], gap: 14 }}>
        <Row style={{ width: IN, alignItems: "end" }}>
          <Column style={{ width: IN - 360 }}>
            <Text fit={{ sizes: [40, 34, 30], maxLines: 1 }} style={{ width: IN - 360, fontWeight: 800, lineHeight: 1.1 }}>
              Can you find these?
            </Text>
          </Column>
          <Column style={{ width: 360 }}>
            <Text fit={{ sizes: [20, 18, 16], maxLines: 2 }} style={{ width: 360, fontWeight: 600, color: MUTED, textAlign: "right" }}>
              {`${v.title} · ${v.museum}`}
            </Text>
          </Column>
        </Row>
        {rows.map((r, i) => (
          <Row key={i} style={{ width: IN, gap: GAP }}>
            {r.map((s) => (
              <Column key={s.n} style={{ width: CW, gap: 8 }}>
                <Photo s={s} w={CW} h={ph} />
                <Row style={{ width: CW, gap: 8, alignItems: "center" }}>
                  <Column style={{ width: 30, height: 30, backgroundColor: sticker(s.n), borderRadius: 15, alignItems: "center", justifyContent: "center" }}>
                    <Text style={{ fontWeight: 800, fontSize: 16, textAlign: "center" }}>{String(s.n)}</Text>
                  </Column>
                  <Text style={{ width: CW - 38, fontWeight: 800, fontSize: 18, color: BLUE }}>{s.gallery === "not on view" ? "Not on view" : `Gallery ${s.gallery}`}</Text>
                </Row>
              </Column>
            ))}
          </Row>
        ))}
      </Canvas>
    );
  },
});
