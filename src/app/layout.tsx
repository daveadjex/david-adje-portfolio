import type { Metadata } from "next";
import { Analytics } from "@vercel/analytics/next"
import { Outfit } from "next/font/google";
import "./globals.css";

const outfit = Outfit({
  variable: "--font-outfit",
  subsets: ["latin"],
  display: "swap",
});

export const metadata: Metadata = {
  title: "Dadje | Junior Full-Stack Developer",

  description:
    "Portfolio of David Assemien Adje, a Computer Science student and junior full-stack developer based in Kumasi, Ghana.",

  keywords: [
    "David Assemien Adje",
    "Dadje",
    "Software Developer",
    "Full-Stack Developer",
    "Computer Science",
    "Next.js",
    "React",
    "FastAPI",
    "Ghana",
  ],

  authors: [
    {
      name: "David Assemien Adje",
    },
  ],

  icons: {
    icon: "/images/dadje-mark.svg",
  },

  openGraph: {
    title: "Dadje | Junior Full-Stack Developer",
    description:
      "Portfolio of David Assemien Adje — Computer Science student and junior full-stack developer.",
    type: "website",
    locale: "en_GB",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className={outfit.variable}>
        {children}
        <Analytics />
      </body>
    </html>
  );
}