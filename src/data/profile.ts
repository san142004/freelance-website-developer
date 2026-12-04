export type ProfileConfig = {
  developerName: string | null;
  personalBrand: string;
  professionalTitle: string;
  shortBiography: string;
  detailedBiography: string;
  profileImagePath: string | null;
  profileImageAlt: string;
  location: string | null;
  availability: "available" | "unconfirmed" | "unavailable";
  resumePath: string | null;
  githubUrl: string | null;
  linkedinUrl: string | null;
  email: string | null;
  values: Array<{
    title: string;
    description: string;
  }>;
  interests: string[];
};

export const profile: ProfileConfig = {
  developerName: null,
  personalBrand: "Royal Portfolio",
  professionalTitle: "Independent Creative Web Developer",
  shortBiography:
    "I create modern, responsive and interactive digital experiences through thoughtful design, clean development and purposeful motion.",
  detailedBiography:
    "This portfolio is being developed as a focused creative studio presence. The work will emphasize responsive web development, accessible frontend interfaces, maintainable implementation and careful interaction design. Personal biography details will be replaced only when verified.",
  profileImagePath: null,
  profileImageAlt: "Portrait placeholder for the portfolio developer",
  location: null,
  availability: "unconfirmed",
  resumePath: null,
  githubUrl: null,
  linkedinUrl: null,
  email: null,
  values: [
    {
      title: "Clean and Maintainable Code",
      description:
        "Structure work for clarity, reuse and long-term maintenance.",
    },
    {
      title: "Responsive Design",
      description:
        "Build layouts that remain readable and usable across viewports.",
    },
    {
      title: "Creative User Interfaces",
      description:
        "Combine strong typography and measured motion with clear intent.",
    },
    {
      title: "Performance-Focused Development",
      description:
        "Keep interaction lightweight and loading behavior purposeful.",
    },
    {
      title: "Attention to Detail",
      description:
        "Review accessibility, states, typography and edge cases carefully.",
    },
    {
      title: "Continuous Learning",
      description:
        "Improve implementation quality as tools and standards evolve.",
    },
  ],
  interests: [
    "Responsive web development",
    "Creative frontend interfaces",
    "Interactive website experiences",
    "Modern web applications",
    "Maintainable code",
    "Performance and accessibility",
  ],
};
