import { CodeXml, Briefcase, Mail, MessageCircle, Phone } from "lucide-react";
import { RollingText } from "@/components/animations/rolling-text";
import type { PublicContact } from "@/config/contact";

export function SocialLinks({ config }: { config: PublicContact }) {
  const links = [
    ...config.socials.map((link) => ({
      ...link,
      icon: link.label === "GitHub" ? CodeXml : Briefcase,
      external: true,
    })),
    ...(config.phone && config.phoneHref
      ? [
          {
            label: config.phone,
            href: config.phoneHref,
            icon: Phone,
            external: false,
          },
        ]
      : []),
    ...(config.whatsapp
      ? [
          {
            label: "WhatsApp",
            href: config.whatsapp,
            icon: MessageCircle,
            external: true,
          },
        ]
      : []),
    ...(config.email
      ? [
          {
            label: config.email,
            href: `mailto:${config.email}`,
            icon: Mail,
            external: false,
          },
        ]
      : []),
  ];
  if (!links.length) return null;
  return (
    <nav aria-label="Contact and social links">
      <h2 className="eyebrow">Connect</h2>
      <ul role="list">
        {links.map(({ label, href, icon: Icon, external }) => (
          <li key={label}>
            <a
              href={href}
              target={external ? "_blank" : undefined}
              rel={external ? "noopener noreferrer" : undefined}
            >
              <Icon aria-hidden="true" size={15} />
              <RollingText text={label} />
              {external && (
                <span className="sr-only"> (opens in a new tab)</span>
              )}
            </a>
          </li>
        ))}
      </ul>
    </nav>
  );
}
