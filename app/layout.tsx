import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "BoozerBay | Coming Soon",
  description:
    "A new point of view on everyday style is coming soon. The BoozerBay launch countdown is on.",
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
