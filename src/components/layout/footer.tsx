import { SectionBackground } from "@/components/animations/section-background";
import { StaggerReveal } from "@/components/animations/scroll/scroll-stagger";
import { AnimatedPath } from "@/components/animations/svg/animated-path";
import { CharacterReveal } from "@/components/animations/typography/character-reveal";
import { LineReveal } from "@/components/animations/typography/line-reveal";
import { TransitionLink as Link } from "@/components/animations/transition-link";
import { cacheLife } from "next/cache";
import { ArrowUpRight } from "lucide-react";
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
          <CharacterReveal as="p" className="eyebrow" once>
            {config.brand}
          </CharacterReveal>
          <LineReveal
            as="h2"
            reveal="scroll"
            className="project-display"
            masked
          >
            Let’s Work <em>Together</em>
          </LineReveal>
          <Link className="project-action" href="/contact">
            Start a Project <ArrowUpRight size={18} aria-hidden="true" />
          </Link>
        </div>
        <div className="my-6" aria-hidden="true">
          <AnimatedPath variant="horizontal" selfAnimated once />
        </div>
        <StaggerReveal cardPreset="editorial" marker={false}>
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
        </StaggerReveal>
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
