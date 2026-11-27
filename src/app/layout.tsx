import "~/styles/globals.css";

import { type Metadata } from "next";

export const metadata: Metadata = {
  title: "Gabriel Viern M. Casiño | AI Video Editor Portfolio",
  description:
    "Gabriel Viern M. Casiño - Computer Engineering Graduate, CSC Eligible, and AI Video Editor specializing in AI-generated video editing, Premiere Pro post-production, and visual storytelling.",
  keywords: [
    "Gabriel Viern M. Casiño",
    "AI Video Editor",
    "Premiere Pro",
    "Photoshop",
    "Video Editing",
    "Computer Engineering",
  ],
  authors: [{ name: "Gabriel Viern M. Casiño" }],
  openGraph: {
    type: "website",
    title: "Gabriel Viern M. Casiño | AI Video Editor Portfolio",
    description:
      "Portfolio of Gabriel Viern M. Casiño — AI video editor, Computer Engineer, and visual storyteller.",
    images: [{ url: "/assets/graduation-portrait.webp" }],
  },
  twitter: {
    card: "summary_large_image",
    title: "Gabriel Viern M. Casiño | AI Video Editor Portfolio",
    description:
      "Portfolio of Gabriel Viern M. Casiño — AI video editor, Computer Engineer, and visual storyteller.",
    images: ["/assets/graduation-portrait.webp"],
  },
  icons: [{ rel: "icon", url: "/assets/graduation-portrait.webp" }],
};

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en" className="scroll-smooth dark">
      <body className="bg-[#090a0c] text-neutral-300 font-sans antialiased selection:bg-white selection:text-black">
        {children}
      </body>
    </html>
  );
}
