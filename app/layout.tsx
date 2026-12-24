import type { Metadata, Viewport } from "next";
import { Archivo } from "next/font/google";
import Link from "next/link";
import { Float } from "@/components/Float";
import { Footer } from "@/components/Footer";
import { Reveal } from "@/components/Reveal";
import "./globals.css";

const archivo = Archivo({ subsets: ["latin"], axes: ["wdth"], variable: "--font" });

const host = process.env.VERCEL_PROJECT_PRODUCTION_URL;
const description =
  "Eti is a web developer who builds complete websites with React and Next.js. See Velora, Keystead, Nexora, LendLoop and StudyFlow.";

export const metadata: Metadata = {
  metadataBase: new URL(host ? `https://${host}` : "http://localhost:3000"),
  title: { default: "Eti, web developer", template: "%s | Eti" },
  description,
  openGraph: { type: "website", siteName: "Eti", title: "Eti, web developer", description },
  twitter: { card: "summary_large_image" },
};

export const viewport: Viewport = { themeColor: "#0e1015", colorScheme: "dark" };

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={archivo.variable} data-scroll-behavior="smooth">
      <body>
        <a className="skip" href="#main">Skip to content</a>
        <header>
          <div className="w">
            <nav aria-label="Main">
              <Link href="/#work">Work</Link>
              <Link href="/#about">About</Link>
              <a href="#contact">Contact</a>
            </nav>
          </div>
        </header>
        <main id="main" tabIndex={-1}>{children}</main>
        <Footer />
        <Reveal />
        <Float />
      </body>
    </html>
  );
}
