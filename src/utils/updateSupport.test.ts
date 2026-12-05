import { describe, expect, it } from "vitest";
import { isBuiltinAutoUpdateEnabled } from "./updateSupport";


describe("updateSupport", () => {
  it("disables built-in auto update for the forked desktop app", () => {
    expect(isBuiltinAutoUpdateEnabled()).toBe(false);
  });
});
