import type { Metadata, Viewport } from "next";
import { Onest } from "next/font/google";
import "./globals.css";

const onest = Onest({
  variable: "--font-onest",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "OTC | Agentic AI, secure software and AWS consulting",
  description:
    "OTC helps companies adopt AI safely. We consult on agentic AI, AI enablement, secure web and mobile software and AWS, and build AI agents and custom software that automate business processes end to end.",
};

export const viewport: Viewport = {
  themeColor: "#ffffff",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en" className={onest.variable}>
      <body>{children}</body>
    </html>
  );
}
