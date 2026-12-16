import type { Metadata } from "next";
import "@fontsource/geist/400.css";
import "@fontsource/geist/500.css";
import "@fontsource/geist/600.css";
import "@fontsource/instrument-serif/400.css";
import "@fontsource/jetbrains-mono/400.css";
import "./globals.css";

export const metadata: Metadata = {
  title: "THE SHARIB® — Beyond the Code",
  description: "Sharib is a developer building thoughtful digital experiences across web, mobile applications and AI solutions.",
  applicationName: "THE SHARIB",
  openGraph: {
    title: "THE SHARIB® — Beyond the Code",
    description: "I turn complex ideas into digital experiences.",
    type: "website",
  },
  robots: { index: true, follow: true },
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return <html lang="en"><body>{children}</body></html>;
}
