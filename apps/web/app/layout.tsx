import type { Metadata } from "next";
import "./globals.css";
import Navbar from "@/components/Layout/Navbar";

export const metadata: Metadata = {
  title: "AI Job Copilot",
  description: "Land your dream job faster with AI.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body>
        {children}
      </body>
    </html>
  );
}