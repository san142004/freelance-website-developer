import type { ReactNode, RefObject } from "react";

export function IntroCurtain({
  curtainRef,
  children,
}: {
  curtainRef: RefObject<HTMLDivElement | null>;
  children: ReactNode;
}) {
  return (
    <div
      ref={curtainRef}
      className="cinematic-intro fixed inset-0 z-[100] grid min-h-dvh place-items-center overflow-hidden bg-background px-4 py-6"
      aria-hidden="true"
      data-preloader
      data-intro-curtain
    >
      <div
        data-preloader-content
        className="relative grid w-full max-w-xl place-items-center text-center"
      >
        {children}
      </div>
    </div>
  );
}
