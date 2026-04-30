import type { Metadata, Viewport } from "next";
import { Geist, Geist_Mono } from "next/font/google";

import { ThemeProvider } from "@/components/theme-provider";
import { profile } from "@/lib/data";
import "./globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

const siteUrl = "https://my-first-nextjs-orcin.vercel.app";

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: {
    default: `${profile.name} \u2014 ${profile.title}`,
    template: `%s \u2014 ${profile.name}`,
  },
  description: `CV portfolio of ${profile.name}, an Information Technology student at ${profile.school} on the path to becoming a full-stack developer.`,
  keywords: [
    "Aniceto Obina Jr",
    "CV portfolio",
    "Information Technology",
    "Full-stack developer",
    "Next.js",
    "Philippines",
  ],
  authors: [{ name: profile.name, url: profile.github }],
  creator: profile.name,
  openGraph: {
    type: "website",
    url: siteUrl,
    siteName: `${profile.name} \u2014 Portfolio`,
    title: `${profile.name} \u2014 ${profile.title}`,
    description: `Portfolio and CV of ${profile.name}.`,
    locale: "en_US",
  },
  twitter: {
    card: "summary_large_image",
    title: `${profile.name} \u2014 ${profile.title}`,
    description: `Portfolio and CV of ${profile.name}.`,
  },
  robots: {
    index: true,
    follow: true,
  },
};

export const viewport: Viewport = {
  themeColor: [
    { media: "(prefers-color-scheme: light)", color: "#ffffff" },
    { media: "(prefers-color-scheme: dark)", color: "#0a0a0a" },
  ],
};

const personJsonLd = {
  "@context": "https://schema.org",
  "@type": "Person",
  name: profile.name,
  jobTitle: profile.title,
  email: `mailto:${profile.email}`,
  url: siteUrl,
  sameAs: [profile.github],
  alumniOf: {
    "@type": "CollegeOrUniversity",
    name: profile.school,
  },
  address: {
    "@type": "PostalAddress",
    addressCountry: profile.location,
  },
};

// Defense in depth: escape `<`, `>`, and U+2028/U+2029 so the JSON payload
// cannot terminate the surrounding <script> tag, even if data ever becomes dynamic.
function safeJsonLd(value: unknown) {
  return JSON.stringify(value)
    .replace(/</g, "\\u003c")
    .replace(/>/g, "\\u003e")
    .replace(/&/g, "\\u0026")
    .replace(/\u2028/g, "\\u2028")
    .replace(/\u2029/g, "\\u2029");
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body className={`${geistSans.variable} ${geistMono.variable} antialiased`}>
        <a href="#main" className="skip-link">
          Skip to content
        </a>
        <ThemeProvider>{children}</ThemeProvider>
        <script
          type="application/ld+json"
          // Static, build-time content. Sanitized by safeJsonLd above.
          dangerouslySetInnerHTML={{ __html: safeJsonLd(personJsonLd) }}
        />
      </body>
    </html>
  );
}
