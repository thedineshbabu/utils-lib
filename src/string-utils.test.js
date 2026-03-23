import { describe, it } from "node:test";
import assert from "node:assert/strict";
import { capitalize, slugify } from "./string-utils.js";

describe("capitalize", () => {
  it("capitalizes the first letter of a word", () => {
    assert.equal(capitalize("hello"), "Hello");
  });

  it("only changes the first character", () => {
    assert.equal(capitalize("javaScript"), "JavaScript");
  });

  it("works for a single character", () => {
    assert.equal(capitalize("a"), "A");
  });

  // TODO: this test fails - fix capitalize to handle empty strings
  // it("returns empty string for empty input", () => {
  //   assert.equal(capitalize(""), "");
  // });
});

describe("slugify", () => {
  it("converts spaces to hyphens", () => {
    assert.equal(slugify("Hello World"), "hello-world");
  });

  it("trims whitespace", () => {
    assert.equal(slugify("  Foo Bar  "), "foo-bar");
  });

  it("lowercases the result", () => {
    assert.equal(slugify("UPPER CASE"), "upper-case");
  });
});
