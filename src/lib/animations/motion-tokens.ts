export const motionTokens = {
  duration: {
    fast: 0.18,
    micro: 0.25,
    standard: 0.4,
    menu: 0.7,
    reveal: 0.8,
    cinematic: 1.2,
  },
  stagger: {
    text: 0.06,
  },
  ease: {
    hover: "power2.out",
    entrance: "power3.out",
    cinematic: "power4.out",
    interface: "power3.inOut",
    reveal: "expo.out",
  },
} as const;
