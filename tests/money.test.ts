import { describe, expect, it } from "vitest";
import { addCents, splitEvenly } from "@/lib/money";

describe("addCents", () => {
  it("adds without float drift", () => {
    expect(addCents(10, 20)).toBe(30);
  });
});

describe("splitEvenly", () => {
  it("splits exactly when divisible", () => {
    expect(splitEvenly(900, 3)).toEqual([300, 300, 300]);
  });

  it("distributes remainder pennies first", () => {
    expect(splitEvenly(1000, 3)).toEqual([334, 333, 333]);
  });

  it("rejects zero ways", () => {
    expect(() => splitEvenly(100, 0)).toThrow();
  });
});
