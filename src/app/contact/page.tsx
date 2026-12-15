import type { Metadata } from "next";
import { ContactContent } from "./contact-content";

export const metadata: Metadata = {
  title: "Contact",
  description:
    "Get in touch with Andrew Vu — AI infrastructure engineer and founder of StrokeVision.",
};

export default function ContactPage() {
  return <ContactContent />;
}
