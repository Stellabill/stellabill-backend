import { describe, expect, it } from "vitest";
import { sanitizeToken } from "../src/auth";

describe("sanitizeToken", () => {
  describe("rejected inputs", () => {
    it("returns undefined when token is undefined", () => {
      expect(sanitizeToken(undefined)).toBeUndefined();
    });

    it("returns undefined for an empty string", () => {
      expect(sanitizeToken("")).toBeUndefined();
    });

    it("returns undefined for a whitespace-only string", () => {
      expect(sanitizeToken("   ")).toBeUndefined();
      expect(sanitizeToken("\t\n ")).toBeUndefined();
    });

    it("returns undefined for strings with internal whitespace", () => {
      expect(sanitizeToken("abc def")).toBeUndefined();
      expect(sanitizeToken(" abc\tdef ")).toBeUndefined();
    });

    it("returns undefined for non-string values", () => {
      expect(sanitizeToken(123 as unknown as string)).toBeUndefined();
      expect(sanitizeToken(null as unknown as string)).toBeUndefined();
      expect(sanitizeToken({} as unknown as string)).toBeUndefined();
      expect(sanitizeToken([] as unknown as string)).toBeUndefined();
      expect(sanitizeToken(true as unknown as string)).toBeUndefined();
    });
  });

  describe("valid inputs", () => {
    it("returns the token unchanged when already sanitized", () => {
      expect(sanitizeToken("abc")).toBe("abc");
    });

    it("trims surrounding whitespace from a valid token", () => {
      expect(sanitizeToken(" abc ")).toBe("abc");
      expect(sanitizeToken("\tabc\n")).toBe("abc");
    });
  });
});