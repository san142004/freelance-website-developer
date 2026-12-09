import type { Metadata } from "next";
import { Cormorant_Garamond, Manrope } from "next/font/google";
import "./globals.css";
import "./projects/projects.css";
import "./pricing/engagement.css";
import "./contact/contact.css";
import "./motion.css";
import "./cards.css";
import { getSeoConfig } from "@/config/seo";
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

const seo = getSeoConfig();

export const metadata: Metadata = {
  metadataBase: new URL(seo.origin ?? "http://localhost:3000"),
  title: seo.defaultTitle,
  description: seo.defaultDescription,
  openGraph: {
    title: seo.defaultTitle,
    description: seo.defaultDescription,
    type: "website",
    locale: seo.locale,
    siteName: seo.siteName,
  },
  twitter: {
    card: "summary_large_image",
    title: seo.defaultTitle,
    description: seo.defaultDescription,
  },
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="en"
      className={`${cormorant.variable} ${manrope.variable} h-full antialiased`}
    >
      <body
        id="site-top"
        tabIndex={-1}
        className="min-h-full flex flex-col"
        suppressHydrationWarning
      >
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
