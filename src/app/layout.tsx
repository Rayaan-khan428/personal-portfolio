import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Rayaan Khan's Personal Portfolio",
  description: "Software Engineering Student at Wilfrid Laurier University",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className="antialiased">{children}</body>
    </html>
  );
}
