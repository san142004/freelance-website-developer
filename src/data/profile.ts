import { portfolioData } from "./portfolio";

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
  phone: string | null;
  values: Array<{
    title: string;
    description: string;
  }>;
  interests: string[];
};

const source = portfolioData.profile;

export const profile: ProfileConfig = {
  developerName: source.name,
  personalBrand: source.brand,
  professionalTitle: source.role,
  shortBiography: source.introduction,
  detailedBiography: source.about,
  profileImagePath: source.profileImagePath,
  profileImageAlt: source.profileImageAlt,
  location: source.location,
  availability: source.availability,
  resumePath: source.resumePath,
  githubUrl: source.githubUrl,
  linkedinUrl: source.linkedinUrl,
  email: source.email,
  phone: source.phone,
  values: source.values.map((item) => ({ ...item })),
  interests: [...source.interests],
};
