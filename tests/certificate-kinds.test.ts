import { describe, expect, it } from "vitest";
import { CERTIFICATE_KINDS } from "../src/certificate-kinds.ts";
import { CERTIFICATE_KINDS as ROOT_CERTIFICATE_KINDS } from "../src/index.ts";

describe("certificate-kinds subpath", () => {
  it("exports the exact same CERTIFICATE_KINDS tuple as the root entry", () => {
    expect(CERTIFICATE_KINDS).toBe(ROOT_CERTIFICATE_KINDS);
    expect(CERTIFICATE_KINDS).toStrictEqual([
      "natural_person",
      "legal_representative",
    ]);
  });
});
