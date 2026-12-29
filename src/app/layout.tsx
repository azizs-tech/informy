import type { Metadata } from "next";
import { LocaleProvider } from "@/components/locale-provider";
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
    <html lang="en" dir="ltr">
      <body><LocaleProvider>{children}</LocaleProvider></body>
    </html>
  );
}
