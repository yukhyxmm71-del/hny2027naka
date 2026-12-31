
import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Happy New Year 2027 ♡",
  description: "A little New Year surprise for you",
};

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="th">
      <body>{children}</body>
    </html>
  );
}
