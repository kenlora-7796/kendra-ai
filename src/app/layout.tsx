import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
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
  metadataBase: new URL("https://kendra-ai.vercel.app"),

  title: {
    default: "Kendra Liddell | AI Product Designer + Product Builder",
    template: "%s | Kendra Liddell",
  },

  description:
    "Portfolio of Kendra Liddell, an AI Product Designer and Product Builder creating intelligent, human-centered software products through product strategy, UX design, AI systems, and AI-assisted engineering.",

  keywords: [
    "Kendra Liddell",
    "AI Product Designer",
    "Product Builder",
    "AI Product Design",
    "Product Design",
    "UX Design",
    "AI UX",
    "AI Software",
    "AI Product Development",
    "Human-Centered AI",
  ],

  authors: [
    {
      name: "Kendra Liddell",
      url: "https://kendra-ai.vercel.app",
    },
  ],

  creator: "Kendra Liddell",

  alternates: {
    canonical: "/",
  },

  openGraph: {
    type: "website",
    url: "/",
    siteName: "Kendra AI",
    title: "Kendra Liddell | AI Product Designer + Product Builder",
    description:
      "AI Product Designer and Product Builder creating intelligent, human-centered software products.",
  },

  twitter: {
    card: "summary_large_image",
    title: "Kendra Liddell | AI Product Designer + Product Builder",
    description:
      "AI Product Designer and Product Builder creating intelligent, human-centered software products.",
  },

  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
    },
  },
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="en"
      className={`${geistSans.variable} ${geistMono.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col">{children}</body>
    </html>
  );
}
