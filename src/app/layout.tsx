import type { Metadata } from "next";
import {
  Instrument_Serif,
  Averia_Serif_Libre,
  Gochi_Hand,
  Geist_Mono,
  IBM_Plex_Sans,
} from "next/font/google";
import "./globals.css";
import FrameShell from "@/components/FrameShell";

const instrumentSerif = Instrument_Serif({
  subsets: ["latin"],
  weight: "400",
  style: ["normal", "italic"],
  variable: "--font-serif-tall",
});

const averiaSerif = Averia_Serif_Libre({
  subsets: ["latin"],
  weight: ["300", "400", "700"],
  variable: "--font-averia",
});

const gochiHand = Gochi_Hand({
  subsets: ["latin"],
  weight: "400",
  variable: "--font-hand",
});

const geistMono = Geist_Mono({
  subsets: ["latin"],
  weight: ["400", "500", "600"],
  variable: "--font-mono",
});

const ibmPlexSans = IBM_Plex_Sans({
  subsets: ["latin"],
  weight: ["400", "500", "600"],
  variable: "--font-sans",
});

export const metadata: Metadata = {
  title: "Portfolio — Creative Developer & Designer",
  description:
    "Tactile digital sketchbook and interactive web portfolio.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${instrumentSerif.variable} ${averiaSerif.variable} ${gochiHand.variable} ${geistMono.variable} ${ibmPlexSans.variable} antialiased`}
    >
      <body className="chalk-canvas min-h-screen font-[family-name:var(--font-sans)] text-[#f5e1cd] selection:bg-[#e35342] selection:text-[#171717]">
        <FrameShell>{children}</FrameShell>
      </body>
    </html>
  );
}
