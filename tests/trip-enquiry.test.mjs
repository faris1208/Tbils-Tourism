import assert from "node:assert/strict";
import { readFile } from "node:fs/promises";
import test from "node:test";
import { tripEnquiryWhatsAppUrl, validateTripEnquiry } from "../src/lib/trip-enquiry.mjs";

const componentPath = new URL("../src/components/marketplace/trip-enquiry-form.tsx", import.meta.url);

const validEnquiry = {
  name: "Ada Ojo",
  phone: "0801 234 5678",
  email: "ada@example.com",
  destination: "Singapore",
  travelType: "Holiday package",
  travelDates: "26–31 March 2027",
  travellers: "2",
  budget: "₦3,000,000–₦3,500,000",
  notes: "Food & culture — no red-eye flights",
};

test("reports every missing required trip-enquiry field", () => {
  assert.deepEqual(
    validateTripEnquiry({
      name: " ",
      phone: "",
      destination: "",
      travelType: "",
      travelDates: "",
      travellers: "",
    }),
    {
      valid: false,
      errors: {
        name: "Enter your name.",
        phone: "Enter your WhatsApp number.",
        destination: "Choose a destination.",
        travelType: "Choose a travel type.",
        travelDates: "Tell us when you want to travel.",
        travellers: "Tell us how many people are travelling.",
      },
    },
  );
});

test("builds a readable TBIL WhatsApp enquiry using the primary booking line", () => {
  const url = new URL(tripEnquiryWhatsAppUrl(validEnquiry));

  assert.equal(url.origin, "https://wa.me");
  assert.equal(url.pathname, "/2348132656354");
  assert.equal(
    url.searchParams.get("text"),
    "Hello TBIL, I’d like help planning a trip.\n\nName: Ada Ojo\nWhatsApp: 0801 234 5678\nEmail: ada@example.com\nDestination: Singapore\nTravel type: Holiday package\nTravel dates: 26–31 March 2027\nTravellers: 2\nBudget: ₦3,000,000–₦3,500,000\nNotes: Food & culture — no red-eye flights",
  );
});

test("keeps the trip-enquiry form accessible and routes valid submissions to WhatsApp", async () => {
  const component = await readFile(componentPath, "utf8");

  for (const feature of ["aria-describedby", "validateTripEnquiry", "window.location.assign", "HOME_WHATSAPP_NUMBER"]) {
    assert.ok(component.includes(feature), `missing form behaviour: ${feature}`);
  }
});
