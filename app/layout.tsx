import type { Metadata } from "next";
import Script from "next/script";
import { Inter, Space_Grotesk } from "next/font/google";
import { Footer } from "@/components/layout/Footer";
import { Header } from "@/components/layout/Header";
import { Providers } from "@/components/layout/Providers";
import { DeferredAssistant } from "@/components/ai/DeferredAssistant";
import { WhatsAppWidget } from "@/components/ui/WhatsAppWidget";
import { ScrollProgress } from "@/components/motion/ScrollProgress";
import { JsonLd } from "@/components/seo/JsonLd";
import { pageMetadata, siteJsonLd } from "@/lib/seo";
import { googleTagBootstrap } from "@/lib/analytics-config";
import "./globals.css";
import "./motion.css";
import "./case-resume.css";
import "./process-journey.css";
import "./visual-story.css";
import "./page-hero-evidence.css";
import "./experience-tokens.css";

const inter = Inter({ subsets: ["latin"], variable: "--font-inter", display: "swap" });
const display = Space_Grotesk({ subsets: ["latin"], variable: "--font-display", display: "swap" });

export const metadata: Metadata = pageMetadata({
  title: "Custom Software, Web Development & AI | Anas Tanveer",
  description:
    "Dubai-based developer for UAE, UK and Canadian teams. Fix AI-built websites, improve Shopify stores and connect Laravel, CRM and AI workflows. Explore real project work.",
  path: "/",
  image: "/images/anas-hero-ai-1600.webp"
});

export default function RootLayout({ children }: { children: React.ReactNode }) {
  const jsonLd = siteJsonLd();

  return (
    <html lang="en" className="light" data-ui-release="visual-story-2026-12-09" data-design-version="editorial-2026-12-08" suppressHydrationWarning>
      <head>
        <meta name="google-site-verification" content="gllYNE1pcbGLwfP2PMahnrbVB6fcVfM0x0gbbsiBSCg" />
        <meta name="msvalidate.01" content="05912E41DB6D3873705967B1875E326A" />
        {/* RSS / Feed */}
        <link rel="alternate" type="application/rss+xml" title="Anas Tanveer Web Development Blog" href="https://anastanveer.com/feed.xml" />
        {/* Sitemaps */}
        <link rel="sitemap" type="application/xml" title="Main Sitemap" href="https://anastanveer.com/sitemap.xml" />
        <link rel="sitemap" type="application/xml" title="Image Sitemap" href="https://anastanveer.com/sitemap-images.xml" />
        {/* Author & identity */}
        <link rel="author" href="https://anastanveer.com/about" />
        <link rel="me" href="https://www.linkedin.com/in/anas-fullstackdev/" />
        <link rel="me" href="https://github.com/anastanveer" />
        {/* Performance preconnects */}
        <link rel="preconnect" href="https://www.googletagmanager.com" />
        <link rel="preconnect" href="https://www.google-analytics.com" />
        <link rel="dns-prefetch" href="https://www.googletagmanager.com" />
        <link rel="dns-prefetch" href="https://www.google-analytics.com" />
        <meta name="google-adsense-account" content="ca-pub-9027630763788678" />
        <meta name="theme-color" content="#0a0a0f" media="(prefers-color-scheme: dark)" />
        <meta name="theme-color" content="#f8fafc" media="(prefers-color-scheme: light)" />
        <Script id="google-tag-loader" strategy="lazyOnload" src="https://www.googletagmanager.com/gtag/js?id=G-3DEZL0WXWD" />
        <script
          dangerouslySetInnerHTML={{
            __html:
              googleTagBootstrap
          }}
        />
        {/* Ownership is verified by the meta tag and ads.txt. Ad serving is
            intentionally disabled during editorial review. After approval,
            enable it only on reviewed content with the published Google CMP. */}
        <script
          id="theme-init"
          dangerouslySetInnerHTML={{
            __html:
              "try{var t=localStorage.getItem('theme');document.documentElement.classList.toggle('light',t!=='dark')}catch(e){document.documentElement.classList.add('light')}"
          }}
        />
      </head>
      <body className={`${inter.variable} ${display.variable} font-sans antialiased site-shell`} suppressHydrationWarning>
        <JsonLd data={jsonLd} id="site-json-ld" />
        <Providers>
          <a className="skip-link" href="#main-content">Skip to content</a>
          <ScrollProgress />
          <Header />
          <main id="main-content" tabIndex={-1}>{children}</main>
          <Footer />
          <WhatsAppWidget />
          <DeferredAssistant />
        </Providers>
      </body>
    </html>
  );
}
