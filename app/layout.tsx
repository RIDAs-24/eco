import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";
import { ThemeProvider } from "@/components/providers/ThemeProvider";
import { Navbar } from "@/components/ui/Navbar";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
  display: "swap",
});

export const metadata: Metadata = {
  title: {
    default: "ScopeIQ — Smart Project Scoping & Instant Quotes",
    template: "%s | ScopeIQ",
  },
  description:
    "ScopeIQ helps freelancers and web agencies generate professional project quotes instantly. Scope your project, select features, and send branded PDF proposals in minutes.",
  keywords: ["freelance quote generator", "project estimation", "web agency quotes", "scoping tool", "freelancer pricing"],
  authors: [{ name: "ScopeIQ" }],
  creator: "ScopeIQ",
  metadataBase: new URL("https://scopeiq.dev"),
  openGraph: {
    type: "website",
    locale: "en_US",
    url: "https://scopeiq.dev",
    siteName: "ScopeIQ",
    title: "ScopeIQ — Smart Project Scoping & Instant Quotes",
    description: "Generate professional project quotes in minutes. Manage leads, track deals, analyze revenue.",
  },
  twitter: {
    card: "summary_large_image",
    title: "ScopeIQ — Smart Project Scoping & Instant Quotes",
    description: "Generate professional project quotes in minutes.",
  },
  robots: {
    index: true,
    follow: true,
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body className={`${inter.variable} antialiased`}>
        <ThemeProvider>
          <Navbar />
          <main>{children}</main>
        </ThemeProvider>
      </body>
    </html>
  );
}
