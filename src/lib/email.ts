import emailjs from "@emailjs/browser";
import { identity } from "@/lib/content";

const SERVICE_ID = process.env.NEXT_PUBLIC_EMAILJS_SERVICE_ID;
const TEMPLATE_ID = process.env.NEXT_PUBLIC_EMAILJS_TEMPLATE_ID;
const PUBLIC_KEY = process.env.NEXT_PUBLIC_EMAILJS_PUBLIC_KEY;

if (typeof window !== "undefined" && PUBLIC_KEY) {
  emailjs.init({ publicKey: PUBLIC_KEY });
}

export type ContactMessage = {
  name: string;
  email: string;
  message: string;
};

export function sendContactMessage({ name, email, message }: ContactMessage) {
  if (!SERVICE_ID || !TEMPLATE_ID || !PUBLIC_KEY) {
    return Promise.reject(new Error("EmailJS is not configured"));
  }

  return emailjs.send(
    SERVICE_ID,
    TEMPLATE_ID,
    {
      name,
      email,
      from_name: name,
      from_email: email,
      reply_to: email,
      message,
      to_name: identity.name,
      to_email: identity.email,
      user_name: identity.name,
      user_email: identity.email,
    },
    { publicKey: PUBLIC_KEY },
  );
}
