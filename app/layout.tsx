import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Elohim Beekeeping",
  description: "Local beekeeping, hive care, and honey production.",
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
