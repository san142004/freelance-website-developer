import {
  CodeXml,
  Globe,
  LayoutTemplate,
  Palette,
  Settings,
  ShoppingBag,
} from "lucide-react";
import type { ServiceIcon as ServiceIconName } from "@/types/service";

const icons = {
  globe: Globe,
  "shopping-bag": ShoppingBag,
  "layout-template": LayoutTemplate,
  palette: Palette,
  "code-xml": CodeXml,
  settings: Settings,
} satisfies Record<ServiceIconName, typeof Globe>;

export function ServiceIcon({
  name,
  size = 22,
}: {
  name: ServiceIconName;
  size?: number;
}) {
  const Icon = icons[name];
  return (
    <Icon aria-hidden="true" focusable="false" size={size} strokeWidth={1.5} />
  );
}
