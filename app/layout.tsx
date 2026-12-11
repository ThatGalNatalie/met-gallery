import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import Link from "next/link";
import { OfflineBanner } from "@/app/ui/offline-banner";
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
    default: "Mini Met Museum",
    template: "%s | Mini Met Museum",
  },
  description:
    "A small virtual gallery of highlights from The Metropolitan Museum of Art.",
};

export default function RootLayout({ children, modal }: LayoutProps<"/">) {
  return (
    <html
      lang="en"
      className={`${geistSans.variable} ${geistMono.variable} h-full antialiased`}
    >
      <body className="flex min-h-full flex-col">
        <a
          href="#main"
          className="sr-only focus:not-sr-only focus:absolute focus:left-4 focus:top-4 focus:z-10 focus:rounded-md focus:bg-foreground focus:text-background focus:px-4 focus:py-2"
        >
          Skip to content
        </a>
        <OfflineBanner />
        <header className="rainbow-line border-b-2">
          <div className="mx-auto flex max-w-6xl items-center px-4 py-4">
            <Link href="/" className="text-lg font-semibold">
              Mini Met Museum
            </Link>
          </div>
        </header>
        <main id="main" className="mx-auto w-full max-w-6xl flex-1 px-4 py-8">
          {children}
        </main>
        <footer className="rainbow-line border-t-2 py-6 text-center text-sm text-subtle">
          Artwork and data from{" "}
          <a
            href="https://metmuseum.github.io/"
            className="underline hover:text-foreground"
          >
            The Metropolitan Museum of Art Collection API
          </a>
          .
        </footer>
        {modal}
      </body>
    </html>
  );
}
