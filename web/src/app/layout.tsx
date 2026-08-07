import type { Metadata } from "next";
import { Geist, Space_Grotesk, JetBrains_Mono } from "next/font/google";
import { MotionProvider } from "@/components/chrome/MotionProvider";
import { Nav } from "@/components/chrome/Nav";
import { Footer } from "@/components/chrome/Footer";
import { IntroSequence } from "@/components/chrome/IntroSequence";
import { ConsoleEasterEgg } from "@/components/chrome/ConsoleEasterEgg";
import { CricketEasterEgg } from "@/components/chrome/CricketEasterEgg";
import { CricketBallCursor } from "@/components/chrome/CricketBallCursor";
import { ScoreboardProgress } from "@/components/chrome/ScoreboardProgress";
import { site } from "@/content/site";
import "./globals.css";

const geist = Geist({
  variable: "--font-geist",
  subsets: ["latin"],
});

const spaceGrotesk = Space_Grotesk({
  variable: "--font-space-grotesk",
  subsets: ["latin"],
});

const jetbrainsMono = JetBrains_Mono({
  variable: "--font-jetbrains-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: `${site.name} — Data Scientist & Storyteller`,
  description: site.summary,
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${geist.variable} ${spaceGrotesk.variable} ${jetbrainsMono.variable}`}
    >
      <body className="min-h-screen bg-paper font-body text-ink antialiased">
        <MotionProvider>
          <ConsoleEasterEgg />
          <IntroSequence />
          <Nav />
          {children}
          <Footer />
          <CricketEasterEgg />
          <ScoreboardProgress />
          <CricketBallCursor />
        </MotionProvider>
      </body>
    </html>
  );
}
