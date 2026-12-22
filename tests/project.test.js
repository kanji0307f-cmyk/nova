import { describe, it } from "node:test";
import assert from "node:assert/strict";
import { readFile } from "node:fs/promises";

const app = await readFile(new URL("../src/App.vue", import.meta.url), "utf8");
const store = await readFile(new URL("../src/stores/contact.js", import.meta.url), "utf8");

describe("ТЗ structure", () => {
  it("contains all required content blocks", () => {
    for (const block of ["skills", "services", "expert", "plans", "team", "cases", "reviews", "clients", "faq", "contact"]) {
      assert.match(app, new RegExp(`id=\\"${block}\\"`));
    }
  });
  it("has the required advanced APIs", async () => {
    assert.match(store, /fetch\(/);
    assert.match(store, /localStorage/);
    const modal = await readFile(new URL("../src/components/modal.js", import.meta.url), "utf8");
    const router = await readFile(new URL("../src/router/index.js", import.meta.url), "utf8");
    assert.match(modal, /requestAnimationFrame/);
    assert.match(router, /createWebHistory/);
  });
});

