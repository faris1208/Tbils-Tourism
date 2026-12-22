export type TripEnquiryInput = {
  name?: string;
  phone?: string;
  email?: string;
  destination?: string;
  travelType?: string;
  travelDates?: string;
  travellers?: string;
  budget?: string;
  notes?: string;
};

export const HOME_WHATSAPP_NUMBER: string;
export function validateTripEnquiry(input?: TripEnquiryInput): {
  valid: boolean;
  errors: Record<string, string>;
};
export function tripEnquiryWhatsAppUrl(input?: TripEnquiryInput): string;
