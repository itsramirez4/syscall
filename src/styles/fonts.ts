import { Inter, JetBrains_Mono, Silkscreen, Space_Grotesk } from "next/font/google";

/**
 * Fonts are self-hosted by next/font at build time (no request to Google
 * from the visitor's browser). Exposed as CSS variables consumed by tokens.css.
 * Replace with the official Syscall typefaces if they exist.
 */
const inter = Inter({ subsets: ["latin"], variable: "--font-inter", display: "swap" });

const spaceGrotesk = Space_Grotesk({
  subsets: ["latin"],
  variable: "--font-space-grotesk",
  weight: ["500", "600", "700"],
  display: "swap",
});

const jetbrainsMono = JetBrains_Mono({
  subsets: ["latin"],
  variable: "--font-jetbrains-mono",
  display: "swap",
  preload: false,
});

const silkscreen = Silkscreen({
  subsets: ["latin"],
  variable: "--font-silkscreen",
  weight: "400",
  display: "swap",
  preload: false,
});

export const fontVariables = [inter, spaceGrotesk, jetbrainsMono, silkscreen]
  .map((font) => font.variable)
  .join(" ");
