import { MessageCircle } from "lucide-react";

export function WhatsAppAction({ href }: { href?: string }) {
  return href ? (
    <a
      className="project-action"
      href={href}
      target="_blank"
      rel="noopener noreferrer"
    >
      <MessageCircle aria-hidden="true" size={18} /> WhatsApp{" "}
      <span className="sr-only">(opens in a new tab)</span>
    </a>
  ) : null;
}
