import type { Metadata } from "next";
import { Cormorant_Garamond, Manrope } from "next/font/google";
import "./globals.css";
import "./projects/projects.css";
import "./pricing/engagement.css";
import "./contact/contact.css";
import "./motion.css";
import { Footer } from "@/components/layout/footer";
import { AppProviders } from "@/components/providers/app-providers";
import { Header } from "@/components/layout/header";
import { Preloader } from "@/components/animations/preloader";
import { CustomCursor } from "@/components/animations/custom-cursor";
import { ScrollProgress } from "@/components/animations/scroll-progress";

const cormorant = Cormorant_Garamond({
  variable: "--font-display",
  subsets: ["latin"],
  weight: ["500", "600", "700"],
});

const manrope = Manrope({
  variable: "--font-sans",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
});

export const metadata: Metadata = {
  title: "Royal Portfolio",
  description: "Creative freelance web developer portfolio foundation.",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="en"
      className={`${cormorant.variable} ${manrope.variable} h-full antialiased`}
    >
      <body id="site-top" tabIndex={-1} className="min-h-full flex flex-col">
        <a className="skip-link" href="#main-content">
          Skip to main content
        </a>
        <AppProviders>
          <Preloader />
          <ScrollProgress />
          <CustomCursor />
          <Header />
          {children}
          <Footer />
        </AppProviders>
      </body>
    </html>
  );
}
