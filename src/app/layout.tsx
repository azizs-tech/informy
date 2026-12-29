import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Informy — Clear guidance for your next step in Russia",
  description:
    "Understand residence-permit pathways in Russia with clear explanations, official sources, and reviewed student experiences.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
