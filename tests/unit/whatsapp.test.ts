import { describe, expect, it } from "vitest";
import { telLink, whatsappLink } from "@/lib/whatsapp";

describe("whatsappLink", () => {
  it("uses digits only and encodes the message", () => {
    expect(whatsappLink("+9647501234567", "سڵاو، کارگەم هەیە")).toBe(
      "https://wa.me/9647501234567?text=" + encodeURIComponent("سڵاو، کارگەم هەیە"),
    );
  });
  it("works without a message", () => {
    expect(whatsappLink("+9647501234567")).toBe("https://wa.me/9647501234567");
  });
  it("tel link keeps the +", () => {
    expect(telLink("+9647501234567")).toBe("tel:+9647501234567");
  });
});
