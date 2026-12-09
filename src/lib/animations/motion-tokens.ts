export const motionTokens = {
  duration: {
    instant: 0,
    fast: 0.18,
    micro: 0.25,
    standard: 0.4,
    cardReveal: 0.64,
    headingReveal: 0.8,
    imageReveal: 0.8,
    menu: 0.7,
    reveal: 0.8,
    cinematic: 1.2,
  },
  stagger: {
    small: 0.04,
    text: 0.06,
    standard: 0.07,
    editorial: 0.1,
  },
  distance: {
    small: 12,
    standard: 24,
    large: 40,
  },
  tilt: {
    maxDegrees: 4,
  },
  scale: {
    subtleImage: 1.045,
  },
  ease: {
    hover: "power2.out",
    entrance: "power3.out",
    cinematic: "power4.out",
    interface: "power3.inOut",
    reveal: "expo.out",
    exit: "power2.in",
    magnetic: "sine.out",
  },
} as const;
