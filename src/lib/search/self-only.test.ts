import { describe, expect, it } from "vitest";
import { assertSelfOnlySearch } from "./self-only";

describe("assertSelfOnlySearch", () => {
  it("allows matching name", () => {
    expect(
      assertSelfOnlySearch({
        signedInUserId: "u1",
        queryName: "Demo Creator",
        profileFullName: "Demo Creator",
        confirmedIsMe: false,
      }).ok,
    ).toBe(true);
  });

  it("blocks renamed query without confirmation", () => {
    expect(
      assertSelfOnlySearch({
        signedInUserId: "u1",
        queryName: "Someone Else",
        profileFullName: "Demo Creator",
        confirmedIsMe: false,
      }).ok,
    ).toBe(false);
  });

  it("allows renamed with confirmation", () => {
    expect(
      assertSelfOnlySearch({
        signedInUserId: "u1",
        queryName: "Demo C.",
        profileFullName: "Demo Creator",
        confirmedIsMe: true,
      }).ok,
    ).toBe(true);
  });
});
