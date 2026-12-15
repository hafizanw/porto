import type { Metadata } from "next";
import localFont from "next/font/local";
import type { ReactNode } from "react";
import { ThemeProvider } from "next-themes";
import { profile } from "@/data/portfolio";
import { siteUrl } from "@/lib/site";
import "./globals.css";

const inter = localFont({
  src: "../../node_modules/@fontsource-variable/inter/files/inter-latin-wght-normal.woff2",
  weight: "100 900",
  variable: "--font-inter",
  display: "swap",
});

const title = `${profile.name} | ${profile.role}`;
const description = `Explore ${profile.name}’s software projects, experience, and research in Indonesian sentiment analysis. Based in ${profile.location}.`;

export const metadata: Metadata = {
  title,
  description,
  authors: [{ name: profile.name }],
  metadataBase: siteUrl,
  alternates: { canonical: siteUrl },
  openGraph: {
    type: "website",
    title,
    description,
    siteName: profile.name,
    url: siteUrl,
  },
  twitter: { card: "summary_large_image", title, description },
};

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body className={`${inter.variable} min-h-dvh bg-background font-sans text-foreground antialiased`}>
        <ThemeProvider attribute="class" defaultTheme="system" enableSystem>
          {children}
        </ThemeProvider>
      </body>
    </html>
  );
}
