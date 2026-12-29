export type Language = "en" | "fr" | "ar";

export type PackageId = "standard" | "vip";

export type PeoplePerQuad = 1 | 2;

export type BookingDetails = {
  name: string;
  phone: string;
  date: string;
  time: string;
  notes: string;
};

export type BookingField = keyof BookingDetails;

export type BookingErrors = Partial<Record<BookingField, string>>;
