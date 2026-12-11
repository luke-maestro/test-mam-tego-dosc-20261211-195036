import { test } from "node:test";
import assert from "node:assert/strict";
import worker, { strona, suma, TRENINGI } from "../src/index.js";

test("strona pokazuje każdy trening", () => {
  const html = strona(TRENINGI);
  assert.match(html, /2026-12-08 · bieg · 32 min/);
  assert.match(html, /2026-12-10 · rower · 55 min/);
});

test("punkt zdrowia odpowiada ok", async () => {
  const odpowiedz = await worker.fetch(new Request("https://przyklad.invalid/zdrowie"));
  assert.equal(odpowiedz.status, 200);
  assert.equal(await odpowiedz.text(), "ok");
});

test("suma minut pod listą treningów", async () => {
  assert.match(strona(TRENINGI), /<\/ul><p id="suma">Razem: 87 min<\/p>/);
  assert.equal(suma([{ minuty: 10 }, { minuty: 20 }]), 30);
  assert.equal(suma([]), 0);
  const odpowiedz = await worker.fetch(new Request("https://przyklad.invalid/"));
  assert.equal(odpowiedz.status, 200);
  assert.match(await odpowiedz.text(), /Razem: 87 min/);
});
