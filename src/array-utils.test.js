import { describe, it } from "node:test";
import assert from "node:assert/strict";
import { chunk, unique } from "./array-utils.js";

describe("chunk", () => {
  it("splits array into fixed-size chunks", () => {
    assert.deepEqual(chunk([1, 2, 3, 4], 2), [
      [1, 2],
      [3, 4],
    ]);
  });

  it("handles a final partial chunk", () => {
    assert.deepEqual(chunk([1, 2, 3], 2), [[1, 2], [3]]);
  });

  it("returns one chunk when size equals length", () => {
    assert.deepEqual(chunk(["a", "b"], 2), [["a", "b"]]);
  });

  // TODO: this causes infinite loop - fix chunk to validate size
  // it("rejects or handles size zero", () => {
  //   assert.deepEqual(chunk([1, 2], 0), []);
  // });
});

describe("unique", () => {
  it("removes duplicate numbers", () => {
    assert.deepEqual(unique([1, 2, 2, 3]), [1, 2, 3]);
  });

  it("removes duplicate strings", () => {
    assert.deepEqual(unique(["a", "b", "a"]), ["a", "b"]);
  });

  it("preserves order of first occurrence", () => {
    assert.deepEqual(unique([3, 1, 3, 2, 1]), [3, 1, 2]);
  });
});
