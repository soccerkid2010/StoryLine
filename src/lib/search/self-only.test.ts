import { describe, expect, it } from "vitest";
import { assertSelfOnlySearch } from "./self-only";

describe("assertSelfOnlySearch", () => {
  it("allows matching name", () => {
    expect(
      assertSelfOnlySearch({
        signedInUserId: "u1",
        queryName: "Brightline",
        profileFullName: "Brightline",
        confirmedIsMe: false,
      }).ok,
    ).toBe(true);
  });

  it("blocks renamed query without confirmation", () => {
    expect(
      assertSelfOnlySearch({
        signedInUserId: "u1",
        queryName: "Someone Else",
        profileFullName: "Brightline",
        confirmedIsMe: false,
      }).ok,
    ).toBe(false);
  });

  it("allows renamed with confirmation", () => {
    expect(
      assertSelfOnlySearch({
        signedInUserId: "u1",
        queryName: "Bright Line",
        profileFullName: "Brightline",
        confirmedIsMe: true,
      }).ok,
    ).toBe(true);
  });
});
