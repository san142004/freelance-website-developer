import { TransitionLink as Link } from "@/components/animations/transition-link";
import { homepageSectionNavigation, siteNavigation } from "@/config/navigation";
import { KineticTypography as RollingText } from "@/components/animations/kinetic-typography";

const navigation = [
  ...siteNavigation,
  ...homepageSectionNavigation.filter((item) =>
    ["/#experience", "/#skills", "/#education"].includes(item.href),
  ),
];
export function FooterNavigation() {
  return (
    <nav aria-label="Footer navigation">
      <h2 className="eyebrow">Explore</h2>
      <ul role="list">
        {navigation.map((link) => (
          <li key={link.href}>
            <Link href={link.href}>
              <RollingText text={link.label} />
            </Link>
          </li>
        ))}
      </ul>
    </nav>
  );
}
