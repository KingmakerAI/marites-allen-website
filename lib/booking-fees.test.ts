import { describe, expect, it } from "vitest";
import { bookingFeeLines, DESTINY_READING_HOURS } from "./booking-fees";

describe("booking fees", () => {
  it("lists only stored prices and names the currency", () => {
    const lines = bookingFeeLines([
      {
        id: "price-personal",
        serviceId: "personal",
        price: 250,
        currency: "USD",
        promoPrice: null,
        note: "",
        active: true,
        sortOrder: 1
      }
    ]);
    expect(lines).toEqual([
      { id: "price-personal", name: "Personal Destiny Reading", currency: "USD", priceLabel: "USD 250" }
    ]);
    expect(DESTINY_READING_HOURS).toContain("Manila time");
  });
});
