import type { Metadata } from "next";
import { Inter, Fira_Mono } from "next/font/google";
import "./globals.css";
import Providers from "./providers";

const interSans = Inter({
  variable: "--font-inter-sans",
  subsets: ["latin"],
});

const firaMono = Fira_Mono({
  variable: "--font-fira-mono",
  weight: "400",
});

export const metadata: Metadata = {
  title: "Oneliner — Daily One-Line Journal",
  description:
    "Oneliner is a minimal journaling app that lets you capture each day in just one sentence. Clean, elegant, and distraction-free.",
  keywords: [
    "oneliner",
    "journal",
    "daily",
    "one line",
    "minimal app",
    "next.js",
  ],
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body
        className={`${interSans.variable} ${firaMono.variable} antialiased`}
      >
        <Providers>{children}</Providers>
      </body>
    </html>
  );
}
