import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Amimer Ayoub | Developer Portfolio",
  description:
    "Premium futuristic portfolio foundation for Amimer Ayoub, full stack developer, AI engineer, and security researcher.",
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
