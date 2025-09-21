import "./globals.css";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Campus Connect",
  description: "Digital Notice Board & Circular System",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body className="bg-gradient-to-br from-green-100 via-white to-green-200 min-h-screen">
        {children}
      </body>
    </html>
  );
}
