import type { Metadata } from "next";
import { Bricolage_Grotesque, Figtree, IBM_Plex_Mono } from "next/font/google";
import "./globals.css";
import { profile } from "@/data/profile";

const display = Bricolage_Grotesque({
  variable: "--font-display",
  subsets: ["latin"],
  weight: ["500", "600", "700"],
});

const body = Figtree({
  variable: "--font-body",
  subsets: ["latin"],
});

const mono = IBM_Plex_Mono({
  variable: "--font-mono",
  subsets: ["latin"],
  weight: ["400", "500"],
});

const siteTitle = `${profile.githubHandle} — Software Developer`;
const siteDescription =
  "Full-stack software developer building reliable, scalable systems: payroll ERPs, parking and utility platforms, safety management and more. Java · Spring Boot · React · Next.js · Node.js · PostgreSQL.";

export const metadata: Metadata = {
  title: {
    default: siteTitle,
    template: `%s · ${profile.githubHandle}`,
  },
  description: siteDescription,
  openGraph: {
    title: siteTitle,
    description: siteDescription,
    type: "website",
  },
  twitter: {
    card: "summary",
    title: siteTitle,
    description: siteDescription,
  },
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="en"
      className={`${display.variable} ${body.variable} ${mono.variable}`}
    >
      <body className="min-h-dvh bg-ground text-ink">{children}</body>
    </html>
  );
}
