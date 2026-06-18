import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Project Katana | Amimer Ayoub",
  description:
    "A premium cinematic portfolio foundation for Amimer Ayoub, full stack developer, AI engineer, and security researcher.",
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
