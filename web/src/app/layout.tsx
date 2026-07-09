import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Rosetti Family Vet Clinic",
  description:
    "Professional family veterinary clinic in București. Services, transparent pricing, and easy appointments.",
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
