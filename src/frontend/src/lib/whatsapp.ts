/**
 * Generates a pre-filled WhatsApp URL for hotel booking inquiries.
 */
export function generateWhatsAppUrl(
  phoneNumber: string,
  message: string,
): string {
  const cleaned = phoneNumber.replace(/\D/g, "");
  const encoded = encodeURIComponent(message);
  return `https://wa.me/${cleaned}?text=${encoded}`;
}

export const WHATSAPP_NUMBER = "2348012345678";

export function bookRoomWhatsApp(roomName: string, price: string): string {
  const message = `Hello, I'm interested in booking the ${roomName} (${price}/night) at Arians Hotel & Suites. Please confirm availability.`;
  return generateWhatsAppUrl(WHATSAPP_NUMBER, message);
}

export function generalInquiryWhatsApp(subject?: string): string {
  const message = subject
    ? `Hello, I have an inquiry about ${subject} at The Arians Hotel & Suites.`
    : "Hello, I would like to make a reservation at The Arians Hotel & Suites. Please assist me.";
  return generateWhatsAppUrl(WHATSAPP_NUMBER, message);
}

export function inquiryFormWhatsApp(params: {
  name: string;
  phone: string;
  checkIn: string;
  checkOut: string;
  room: string;
}): string {
  const msg = `Hello! I'd like to book a room at The Arians Hotel & Suites.\n\n👤 Name: ${params.name}\n📞 Phone: ${params.phone}\n🛎️ Room: ${params.room}\n📅 Check-in: ${params.checkIn}\n📅 Check-out: ${params.checkOut}\n\nPlease confirm availability. Thank you!`;
  return generateWhatsAppUrl(WHATSAPP_NUMBER, msg);
}
