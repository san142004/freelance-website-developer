import { SectionBackground } from "@/components/animations/section-background";
import { TransitionLink as Link } from "@/components/animations/transition-link";
import { cacheLife } from "next/cache";
import { ArrowUpRight } from "lucide-react";
import { TextReveal } from "@/components/animations/text-reveal";
import { getPublicContact } from "@/config/contact";
import { getServiceHref, publishedServices } from "@/data/services";
import { Container } from "./Container";
import { FooterNavigation } from "./footer-navigation";
import { SocialLinks } from "./social-links";
import { BackToTop } from "./back-to-top";

async function copyrightYear() {
  "use cache";
  cacheLife("hours");
  return new Date().getUTCFullYear();
}

export async function Footer() {
  const config = getPublicContact();
  const year = await copyrightYear();
  return (
    <footer className="site-footer">
      <SectionBackground variant="footer" />
      <Container>
        <div className="footer-intro">
          <p className="eyebrow">{config.brand}</p>
          <TextReveal as="h2" reveal="scroll" className="project-display">
            Let’s Work <em>Together</em>
          </TextReveal>
          <Link className="project-action" href="/contact">
            Start a Project <ArrowUpRight size={18} aria-hidden="true" />
          </Link>
        </div>
        <div className="footer-grid">
          <FooterNavigation />
          <nav aria-label="Footer services">
            <h2 className="eyebrow">Services</h2>
            <ul role="list">
              {publishedServices.map((service) => (
                <li key={service.id}>
                  <Link href={getServiceHref(service)}>
                    {service.shortTitle}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>
          <SocialLinks config={config} />
        </div>
        <div className="footer-bottom">
          <p>
            © {year} {config.brand}
          </p>
          <Link href="/privacy-policy">Privacy Policy</Link>
          <BackToTop />
        </div>
      </Container>
    </footer>
  );
}
