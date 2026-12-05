"use client";
import type { ComponentProps } from "react";
import Link from "next/link";
import { useRouteTransition } from "./transition-provider";

type Props = Omit<ComponentProps<typeof Link>, "href" | "onNavigate"> & {
  href: string;
  destinationLabel?: string;
};
export function TransitionLink({
  href,
  destinationLabel,
  replace,
  scroll,
  ...props
}: Props) {
  const route = useRouteTransition();
  return (
    <Link
      {...props}
      href={href}
      replace={replace}
      scroll={scroll}
      onNavigate={(event) => {
        if (route?.begin(href, { label: destinationLabel, replace, scroll }))
          event.preventDefault();
      }}
    />
  );
}
