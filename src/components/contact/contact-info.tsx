import { Mail } from "lucide-react";
import type { PublicContact } from "@/config/contact";
import { WhatsAppAction } from "./whatsapp-action";

export function ContactInfo({ config }: { config: PublicContact }) {
  if (
    !config.email &&
    !config.whatsapp &&
    !config.location &&
    !config.availability
  )
    return null;
  return (
    <div className="contact-info">
      {config.email && (
        <a className="project-action" href={`mailto:${config.email}`}>
          <Mail aria-hidden="true" size={18} />
          {config.email}
        </a>
      )}
      <WhatsAppAction href={config.whatsapp} />
      {config.location && <p>{config.location}</p>}
      {config.availability && (
        <p>
          {config.availability === "available"
            ? "Available for new projects"
            : "Currently unavailable for new projects"}
        </p>
      )}
    </div>
  );
}
