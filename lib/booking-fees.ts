import type { PricingRow } from "@/lib/cms/types";

export const DESTINY_READING_HOURS = "2 PM to 6 PM, Monday to Friday, Manila time";

export type BookingFeeLine = {
  id: string;
  name: string;
  priceLabel: string;
  currency: string;
};

const KNOWN_SERVICE_NAMES: Record<string, string> = {
  personal: "Personal Destiny Reading",
  home: "Home / Office Feng Shui",
  business: "Business Strategy"
};

export function bookingFeeLines(pricing: PricingRow[]): BookingFeeLine[] {
  return pricing
    .filter((row) => row.active !== false && row.price != null && !Number.isNaN(Number(row.price)))
    .sort((a, b) => a.sortOrder - b.sortOrder)
    .map((row) => {
      const currency = (row.currency || "USD").toUpperCase();
      const amount = row.promoPrice ?? row.price;
      return {
        id: row.id,
        name: KNOWN_SERVICE_NAMES[row.serviceId] || row.serviceId,
        currency,
        priceLabel: `${currency} ${Number(amount).toLocaleString("en-US")}`
      };
    });
}
