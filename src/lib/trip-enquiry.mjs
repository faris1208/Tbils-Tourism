export const HOME_WHATSAPP_NUMBER = "2348132656354";

const requiredFields = {
  name: "Enter your name.",
  phone: "Enter your WhatsApp number.",
  destination: "Choose a destination.",
  travelType: "Choose a travel type.",
  travelDates: "Tell us when you want to travel.",
  travellers: "Tell us how many people are travelling.",
};

const labels = {
  name: "Name",
  phone: "WhatsApp",
  email: "Email",
  destination: "Destination",
  travelType: "Travel type",
  travelDates: "Travel dates",
  travellers: "Travellers",
  budget: "Budget",
  notes: "Notes",
};

const trimmedValue = (value) => typeof value === "string" ? value.trim() : "";

export function validateTripEnquiry(input = {}) {
  const errors = Object.fromEntries(
    Object.entries(requiredFields)
      .filter(([field]) => !trimmedValue(input[field]))
      .map(([field, message]) => [field, message]),
  );

  const travellers = trimmedValue(input.travellers);
  if (travellers && !/^[1-9]\d*$/.test(travellers)) {
    errors.travellers = "Enter a whole number of travellers.";
  }

  return { valid: Object.keys(errors).length === 0, errors };
}

export function tripEnquiryWhatsAppUrl(input = {}) {
  const validation = validateTripEnquiry(input);

  if (!validation.valid) throw new Error("A complete trip enquiry is required before contacting TBIL.");

  const details = Object.entries(labels)
    .map(([field, label]) => [label, trimmedValue(input[field])])
    .filter(([, value]) => value)
    .map(([label, value]) => `${label}: ${value}`);
  const text = ["Hello TBIL, I’d like help planning a trip.", "", ...details].join("\n");

  return `https://wa.me/${HOME_WHATSAPP_NUMBER}?${new URLSearchParams({ text })}`;
}
