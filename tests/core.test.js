import assert from "node:assert/strict";
import { analyze } from "../src/core.js";
import sample from "../examples/input.json" with { type: "json" };
assert.throws(() => analyze(null));
assert.deepEqual(analyze(sample), analyze(structuredClone(sample)));
assert.equal(analyze(sample).rows.length, 435);
assert.throws(() => analyze([sample[0], sample[0]]));
