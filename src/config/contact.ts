import { profile } from "@/data/profile";
import { contactEmail } from "@/lib/validation/contact";

export type PublicContact = {
  brand: string;
  email?: string;
  phone?: string;
  phoneHref?: string;
  whatsapp?: string;
  location?: string;
  availability?: "available" | "unavailable";
  socials: readonly { label: string; href: string }[];
};

export function telUrl(phone?: string | null) {
  if (!phone || !/^\+[\d (). -]+$/.test(phone)) return undefined;
  const digits = phone.replace(/\D/g, "");
  return /^[1-9]\d{7,14}$/.test(digits) ? `tel:+${digits}` : undefined;
}

export function whatsappUrl(
  phone: string | undefined,
  message = "Hello! I found your portfolio and would like to discuss a website development project.",
) {
  if (!phone || !/^\+[\d ().-]+$/.test(phone)) return undefined;
  const digits = phone.replace(/\D/g, "");
  return /^[1-9]\d{7,14}$/.test(digits)
    ? `https://wa.me/${digits}?text=${encodeURIComponent(message)}`
    : undefined;
}

export function httpsUrl(value?: string | null, host?: string) {
  try {
    const url = new URL(value ?? "");
    return url.protocol === "https:" &&
      !url.username &&
      !url.password &&
      (!host || url.hostname === host || url.hostname === `www.${host}`)
      ? url
      : undefined;
  } catch {
    return undefined;
  }
}

export function getPublicContact(
  env: Readonly<Record<string, string | undefined>> = process.env,
): PublicContact {
  const email = contactEmail.safeParse(
    env.CONTACT_PUBLIC_EMAIL ?? profile.email,
  );
  const socials = [
    {
      label: "GitHub",
      url: httpsUrl(env.CONTACT_GITHUB_URL ?? profile.githubUrl, "github.com"),
    },
    {
      label: "LinkedIn",
      url: httpsUrl(
        env.CONTACT_LINKEDIN_URL ?? profile.linkedinUrl,
        "linkedin.com",
      ),
    },
    {
      label: env.CONTACT_PROFILE_LABEL?.trim().slice(0, 60),
      url: httpsUrl(env.CONTACT_PROFILE_URL),
    },
  ].flatMap((item) =>
    item.url && item.label ? [{ label: item.label, href: item.url.href }] : [],
  );
  const phoneRaw =
    env.CONTACT_PUBLIC_PHONE?.trim() ?? profile.phone ?? undefined;
  const phoneHref = telUrl(phoneRaw);
  return {
    brand: env.CONTACT_BUSINESS_NAME?.trim() || profile.personalBrand,
    email: email.success ? email.data : undefined,
    phone: phoneHref ? phoneRaw : undefined,
    phoneHref,
    whatsapp: whatsappUrl(env.CONTACT_WHATSAPP),
    location: env.CONTACT_LOCATION?.trim() || profile.location || undefined,
    availability:
      env.CONTACT_AVAILABILITY === "available" ||
      env.CONTACT_AVAILABILITY === "unavailable"
        ? env.CONTACT_AVAILABILITY
        : profile.availability === "unconfirmed"
          ? undefined
          : profile.availability,
    socials,
  };
}

export function siteOrigin(
  env: Readonly<Record<string, string | undefined>> = process.env,
) {
  return httpsUrl(env.NEXT_PUBLIC_SITE_URL)?.origin;
}
