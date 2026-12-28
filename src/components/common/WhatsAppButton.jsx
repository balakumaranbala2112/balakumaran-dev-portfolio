import { FaWhatsapp } from "react-icons/fa6";
import { PROFILE } from "@/data/profile";
import "./WhatsAppButton.css";

const DEFAULT_MESSAGE =
  "Hi Balakumaran, I visited your portfolio and would like to discuss an opportunity.";

export function WhatsAppButton() {
  const digits = PROFILE.phone ? PROFILE.phone.replace(/\D/g, "") : "";
  if (!digits) return null;

  const href = `https://wa.me/${digits}?text=${encodeURIComponent(
    DEFAULT_MESSAGE
  )}`;

  return (
    <a
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      className="whatsapp-fab"
      aria-label="Chat on WhatsApp"
      title="Chat on WhatsApp"
    >
      <FaWhatsapp aria-hidden="true" />
    </a>
  );
}
