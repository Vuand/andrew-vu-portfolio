import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import { ThemeProvider } from "@/components/layout/theme-provider";
import { ClearSectionHash } from "@/components/layout/clear-section-hash";
import { Navbar } from "@/components/layout/navbar";
import { Footer } from "@/components/layout/footer";
import { SITE_CONFIG } from "@/lib/constants";
import "./globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: {
    default: SITE_CONFIG.title,
    template: `%s | ${SITE_CONFIG.name}`,
  },
  description: SITE_CONFIG.description,
  metadataBase: new URL(SITE_CONFIG.url),
  // "./" resolves against metadataBase + the current pathname, so every route
  // emits its own canonical on the apex host (Vercel redirects www → apex).
  alternates: {
    canonical: "./",
  },
  openGraph: {
    title: SITE_CONFIG.title,
    description: SITE_CONFIG.description,
    url: SITE_CONFIG.url,
    siteName: SITE_CONFIG.name,
    locale: "en_US",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: SITE_CONFIG.title,
    description: SITE_CONFIG.description,
  },
  robots: {
    index: true,
    follow: true,
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    // Dark is the default theme. The class is here too so the page is dark
    // before (or without) JavaScript; next-themes swaps it for visitors who
    // have chosen light.
    <html lang="en" className="dark" suppressHydrationWarning>
      <head>
        {/* A refresh should keep the visitor's place. With a #section in the
            address the browser jumps to that section instead, so drop it
            before the browser gets that far. */}
        <script
          dangerouslySetInnerHTML={{
            __html: `if(location.hash&&(performance.getEntriesByType("navigation")[0]||{}).type==="reload")history.replaceState(history.state,"",location.pathname+location.search)`,
          }}
        />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify({
              "@context": "https://schema.org",
              "@type": "Person",
              // Stable @id so the specialised Person node on /security is
              // merged into this one rather than read as a second individual.
              "@id": `${SITE_CONFIG.url}#person`,
              name: "Andrew Vu",
              url: SITE_CONFIG.url,
              jobTitle: SITE_CONFIG.jobTitle,
              alumniOf: {
                "@type": "CollegeOrUniversity",
                name: "Oregon State University",
              },
              sameAs: [SITE_CONFIG.linkedin, SITE_CONFIG.github],
              knowsAbout: [
                "AI Infrastructure",
                "Systems Reliability",
                "Linux",
                "Kubernetes",
                "Full-Stack Development",
                "Digital Forensics",
                "Incident Response",
                "Vulnerability Assessment",
                "Application Security",
                "TypeScript",
                "Python",
                "Next.js",
                "React",
              ],
            }),
          }}
        />
      </head>
      <body
        className={`${geistSans.variable} ${geistMono.variable} min-h-screen bg-background font-sans antialiased`}
      >
        <ThemeProvider>
          <a
            href="#main-content"
            className="sr-only focus:not-sr-only focus:fixed focus:top-4 focus:left-4 focus:z-[100] focus:rounded-lg focus:bg-accent-solid focus:px-4 focus:py-2 focus:text-accent-foreground"
          >
            Skip to main content
          </a>
          <ClearSectionHash />
          <Navbar />
          <main id="main-content" tabIndex={-1}>
            {children}
          </main>
          <Footer />
        </ThemeProvider>
      </body>
    </html>
  );
}
