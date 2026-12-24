import type { Metadata, Viewport } from "next";
import { Host_Grotesk } from "next/font/google";
import "./globals.css";

// One variable font covers headlines and body text, so the page downloads a single font file.
const font = Host_Grotesk({ variable: "--font-host", subsets: ["latin"] });

export const metadata: Metadata = {
  title: "PromptEdit: every major AI tool, one balance",
  description: "Make images, video and audio with Veo, Kling, ElevenLabs, Suno and more. Buy AI credits once and pay only for what you use. No subscription required.",
};

export const viewport: Viewport = { themeColor: "#000d22" };

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en" className={font.variable}>
      <body>{children}</body>
    </html>
  );
}
