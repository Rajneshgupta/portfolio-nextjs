import type { Metadata } from "next";
import "./globals.css"; 

export const metadata: Metadata = {
  title: "Khatabook Tailwind",
  description: "A modern Tailwind + Next.js app",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body className="antialiased bg-gray-50">
        {children}
      </body>
    </html>
  );
}
