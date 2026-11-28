import { test } from "node:test";
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { fromObject, parseIds, route, toValues, type MetObject } from "../templates/_shared/trail.ts";

const objects = JSON.parse(readFileSync(new URL("../public/samples/met-objects.json", import.meta.url), "utf8")) as MetObject[];
const stops = objects.map(fromObject);

test("reads Met object links and ids, in order, without repeats", () => {
  assert.deepEqual(parseIds("https://www.metmuseum.org/art/collection/search/544227\n544082, 545213\nhttps://www.metmuseum.org/art/collection/search/544227?pos=1\nnothing here"), [544227, 544082, 545213]);
});

test("a stop from a record: who made it falls back to culture, then the department", () => {
  const hippo = stops.find((s) => s.id === 544227)!;
  assert.equal(hippo.title, 'Hippopotamus ("William")');
  assert.equal(hippo.gallery, "111");
  assert.equal(hippo.medium, "Faience");
  assert.equal(hippo.who, "from the Egyptian Art department");
  assert.equal(stops.find((s) => s.id === 42102)!.who, "China");
  const off = fromObject({ objectID: 1, title: "Kept in storage", GalleryNumber: "" });
  assert.equal(off.onView, false);
  assert.equal(off.who, "Unknown maker");
});

test("route: gallery order, objects not on view last", () => {
  const r = route([...stops, fromObject({ objectID: 2, title: "Away", GalleryNumber: "" })]);
  assert.deepEqual(r.map((s) => s.gallery), ["111", "111", "127", "130", "207", "360", "451", "455", ""]);
});

test("values: questions by age group, the label's answer from the record", () => {
  const v = toValues(stops, { title: "Animals", band: "35", visit: "2026-12-10", date: "2026-11-29" });
  assert.equal(v.band, "Ages 8–11");
  assert.equal(v.stops[0].q1, "Read the label: what is it made of?");
  assert.equal(v.stops[0].answer, "Faience");
  assert.equal(v.stops[1].answer, "ca. 1850–1640 B.C.");
  assert.equal(v.offView, 0);
  const k2 = toValues(stops, { title: "Animals", band: "k2", visit: "2026-12-10", date: "2026-11-29" });
  assert.match(k2.stops[0].q1, /Ask a grown-up/);
  assert.equal(k2.stops[0].q2, "Draw the animal or shape you see.");
});
