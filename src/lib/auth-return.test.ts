import { describe, expect, it } from "vitest";
import { authReturnPath } from "./auth-return";
describe("sign-in destination", () => {
  it("returns to weekly meal planning", () => expect(authReturnPath("/meal-plan")).toBe("/meal-plan"));
  it("never redirects to an external origin", () => expect(authReturnPath("https://example.com")).toBe("/account"));
});