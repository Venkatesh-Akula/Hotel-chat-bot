"use server";

import { analyzeCustomMessageIntent } from "@/ai/flows/analyze-custom-message-intent";

const responses: Record<string, string> = {
  request_wifi: "We've received your request for Wi-Fi details. You can connect to 'BloomHotel_Guest' with the password 'bloom123'.",
  request_towels: "Fresh towels are on their way to your room. They should arrive within 10 minutes.",
  request_dental_kit: "A dental kit will be delivered to your room shortly.",
  request_slippers: "A fresh pair of slippers is being sent to your room now.",
  request_comb: "We've sent your request for a comb to our housekeeping team.",
  request_shaving_kit: "A shaving kit is on its way to your room.",
  request_toilet_roll: "More toilet rolls will be delivered to your room right away.",
  request_hair_dryer: "We're sending a hair dryer to your room. Please expect it in a few minutes.",
  request_water_bottle: "Bottled water is on its way to you. Stay hydrated!",
  request_iron_and_board: "An iron and an ironing board will be sent up to your room shortly.",
  report_issue: "Thank you for reporting the issue. A member of our team will contact you or visit your room shortly to address it.",
  other: "Thank you for your message. A member of our team will review it and get back to you shortly.",
};

export async function sendMessageAction(message: string): Promise<string> {
  try {
    const { intent } = await analyzeCustomMessageIntent({ message: `The user wants: ${message}` });
    return responses[intent] || responses.other;
  } catch (error) {
    console.error("Error analyzing message intent:", error);
    return "I'm sorry, I'm having a little trouble understanding. Could you please rephrase, or I can connect you with the front desk.";
  }
}
