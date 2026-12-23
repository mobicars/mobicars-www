import assert from "node:assert/strict";
import { describe, it } from "node:test";

import { isCurrentPage, isInTrail } from "./menu-path";

describe("menu path", () => {
  it("marks an entry on its links and the pages under them", () => {
    const trail = ["/pl/flota", "/pl/wynajem-na-dni?utm=menu"];
    assert.equal(isInTrail(trail, "/pl/flota"), true);
    assert.equal(isInTrail(trail, "/pl/flota/toyota-aygo-1218"), true);
    assert.equal(isInTrail(trail, "/pl/wynajem-na-dni"), true);
    assert.equal(isInTrail(trail, "/pl/flota-busow"), false);
    assert.equal(isInTrail(trail, "/pl"), false);
  });

  it("counts the home page and other sites for themselves only", () => {
    assert.equal(isInTrail(["/pl"], "/pl/flota"), false);
    assert.equal(isInTrail(["/pl"], "/pl"), true);
    assert.equal(isInTrail(["https://mobicars.pl/pl/flota", "tel:+48881328328"], "/pl/flota"), false);
  });

  it("marks only the link to the page itself", () => {
    assert.equal(isCurrentPage("/pl/blog", "/pl/blog"), true);
    assert.equal(isCurrentPage("/pl/blog", "/pl/blog/wpis"), false);
    assert.equal(isCurrentPage("/pl/blog", null), false);
  });
});
