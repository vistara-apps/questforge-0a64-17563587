
import "@coinbase/onchainkit/styles.css";
import type { Metadata, Viewport } from "next";
import "./globals.css";
import { Providers } from "./providers";

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
};

export const metadata: Metadata = {
  title: "QuestForge",
  description: "Forge Your Path: On-Chain Missions for Streamers & Communities",
  other: {
    "fc:frame": JSON.stringify({
      version: "next",
      imageUrl: "/hero-image.png",
      button: {
        title: "Launch QuestForge",
        action: {
          type: "launch_frame",
          name: "QuestForge",
          url: process.env.NEXT_PUBLIC_URL,
          splashImageUrl: "/splash.png",
          splashBackgroundColor: "#d1d5db",
        },
      },
    }),
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className="bg-bg">
        <Providers>{children}</Providers>
      </body>
    </html>
  );
}
