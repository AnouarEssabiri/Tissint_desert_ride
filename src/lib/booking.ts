import { siteConfig } from "@/config/site";
import type {
  BookingDetails,
  BookingErrors,
  PackageId,
  PeoplePerQuad,
} from "@/types";

export const PACKAGE_PRICES: Record<
  PackageId,
  Record<PeoplePerQuad, number>
> = {
  standard: { 1: 249, 2: 329 },
  vip: { 1: 299, 2: 399 },
};

export function getPricePerQuad(
  packageId: PackageId,
  peoplePerQuad: PeoplePerQuad,
): number {
  return PACKAGE_PRICES[packageId][peoplePerQuad];
}

export function getBookingTotal(
  packageId: PackageId,
  peoplePerQuad: PeoplePerQuad,
  quadCount: number,
): number {
  if (!Number.isInteger(quadCount) || quadCount < 1 || quadCount > 20) {
    throw new RangeError("Quad count must be an integer between 1 and 20.");
  }

  return getPricePerQuad(packageId, peoplePerQuad) * quadCount;
}

export function getLocalDateString(date = new Date()): string {
  const year = date.getFullYear();
  const month = String(date.getMonth() + 1).padStart(2, "0");
  const day = String(date.getDate()).padStart(2, "0");
  return `${year}-${month}-${day}`;
}

export function validateBooking(
  details: BookingDetails,
  today = getLocalDateString(),
): BookingErrors {
  const errors: BookingErrors = {};
  const trimmedName = details.name.trim();
  const phone = details.phone.trim();
  const phoneDigits = phone.replace(/\D/g, "");

  if (trimmedName.length < 2) {
    errors.name = "Enter your full name.";
  }

  if (!/^\+?[\d\s().-]+$/.test(phone) || phoneDigits.length < 8 || phoneDigits.length > 15) {
    errors.phone = "Enter a valid phone number, e.g. +212 6…";
  }

  if (!details.date) {
    errors.date = "Choose a date.";
  } else if (details.date < today) {
    errors.date = "Pick today or a later date.";
  }

  if (!/^(?:[01]\d|2[0-3]):[0-5]\d$/.test(details.time)) {
    errors.time = "Choose a time.";
  }

  return errors;
}

export function createWhatsAppUrl(
  details: BookingDetails,
  packageId: PackageId,
  peoplePerQuad: PeoplePerQuad,
  quadCount: number,
): string {
  const phoneNumber = siteConfig.whatsappNumber.replace(/\D/g, "");
  if (phoneNumber.length < 8 || phoneNumber.length > 15) {
    throw new Error(
      "Set NEXT_PUBLIC_WHATSAPP_NUMBER to a valid 8–15 digit international number.",
    );
  }
  const errors = validateBooking(details);
  const invalidFields = Object.keys(errors);
  if (invalidFields.length > 0) {
    throw new Error(`Cannot create a WhatsApp request with invalid fields: ${invalidFields.join(", ")}.`);
  }

  const message = [
    "Hello! I would like to book a desert adventure.",
    "",
    `Name: ${details.name.trim()}`,
    `Phone: ${details.phone.trim()}`,
    `Package: ${packageId === "vip" ? "VIP" : "Standard"}`,
    `Number of quads: ${quadCount}`,
    `People per quad: ${peoplePerQuad}`,
    `Reservation date: ${details.date}`,
    `Preferred time: ${details.time}`,
    `Total price: ${getBookingTotal(packageId, peoplePerQuad, quadCount)} MAD`,
    `Additional notes: ${details.notes.trim() || "-"}`,
    "",
    "Thank you!",
  ].join("\n");

  return `https://wa.me/${phoneNumber}?text=${encodeURIComponent(message)}`;
}
