import type { Metadata, Viewport } from "next";
import type { ReactNode } from "react";
import "@fontsource-variable/bricolage-grotesque/wght.css";
import "@fontsource-variable/instrument-sans/wght.css";
import "@fontsource/ibm-plex-mono/latin-400.css";
import "@fontsource/ibm-plex-mono/latin-500.css";
import "./globals.css";
import { siteProfile, siteSkills } from "@/lib/content";
import { SITE_DESCRIPTION, SITE_NAME, SITE_TITLE, SITE_URL } from "@/lib/routes";

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: SITE_TITLE,
  description: SITE_DESCRIPTION,
  applicationName: `${SITE_NAME} portfolio`,
  authors: [{ name: SITE_NAME, url: SITE_URL }],
  creator: SITE_NAME,
  keywords: [
    "Sumit Parakh",
    "Principal Software Engineer",
    "Atlassian Forge",
    "AI-assisted engineering",
    "AI-native developer tooling",
    "Claude Code",
    "AI agents",
    "Model Context Protocol",
    "MCP",
    "data masking",
    "security engineering",
    "API management",
    "e-commerce",
    "compliance",
    "developer tooling",
    "portfolio",
    "Pune",
  ],
  alternates: {
    canonical: `${SITE_URL}/`,
  },
  manifest: "/manifest.webmanifest",
  openGraph: {
    type: "website",
    locale: "en_US",
    url: `${SITE_URL}/`,
    siteName: `${SITE_NAME} portfolio`,
    title: SITE_TITLE,
    description: SITE_DESCRIPTION,
    images: [
      {
        url: "/og.png",
        width: 1200,
        height: 630,
        alt: "Sumit Parakh, Principal Software Engineer at Perforce Software",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: SITE_TITLE,
    description: SITE_DESCRIPTION,
    creator: "@sumitparak",
    images: ["/og.png"],
  },
  robots: {
    index: true,
    follow: true,
  },
};

export const viewport: Viewport = {
  themeColor: "#070a08",
};

const themeScript = `(function(){try{var root=document.documentElement;var t=localStorage.getItem("sp-theme");if(t!=="dark"&&t!=="light"&&t!=="system")t="dark";var dark=t==="system"?window.matchMedia("(prefers-color-scheme: dark)").matches:t==="dark";var resolved=dark?"dark":"light";root.dataset.theme=resolved;root.dataset.themePreference=t;root.style.colorScheme=resolved;var m=localStorage.getItem("sp-motion");if(m!=="standard"&&m!=="reduced"&&m!=="off")m="standard";var effective=m==="standard"&&window.matchMedia("(prefers-reduced-motion: reduce)").matches?"reduced":m;root.dataset.motion=effective;root.dataset.motionPreference=m;var meta=document.querySelector('meta[name="theme-color"]');if(meta)meta.setAttribute("content",resolved==="dark"?"#070a08":"#f4f1e7");}catch(e){}})();`;

const personJsonLd = {
  "@context": "https://schema.org",
  "@type": "Person",
  name: siteProfile.name,
  url: `${SITE_URL}/`,
  image: `${SITE_URL}${siteProfile.avatar}`,
  jobTitle: siteProfile.role,
  worksFor: {
    "@type": "Organization",
    name: siteProfile.company,
  },
  address: {
    "@type": "PostalAddress",
    addressLocality: "Pune",
    addressCountry: "IN",
  },
  sameAs: siteProfile.socials.map((social) => social.href),
  knowsAbout: Array.from(new Set(siteSkills.flatMap((group) => group.items))),
};

const jsonLdScript = JSON.stringify(personJsonLd).replace(/</g, "\\u003c");

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html
      lang="en"
      data-theme="dark"
      data-motion="standard"
      suppressHydrationWarning
    >
      <head>
        <script dangerouslySetInnerHTML={{ __html: themeScript }} />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: jsonLdScript }}
        />
      </head>
      <body>{children}</body>
    </html>
  );
}
