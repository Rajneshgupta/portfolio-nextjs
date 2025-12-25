import type { Metadata } from "next";
import { Open_Sans } from "next/font/google";
import "../globals.css";
import { HeaderSite } from "../components/common/HeaderSite";
import { FooterSite } from "../components/common/FooterSite";

const openSans = Open_Sans({
  variable: "--font-open-sans",
  subsets: ["latin"],
  weight: ["300", "400", "500", "600", "700", "800"],
});

export const metadata: Metadata = {
  title: "My Website",
  description: "A Next.js site layout with a reusable header and footer.",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body className={`${openSans.variable} font-sans antialiased`}>
        {/* Reusable header */}
        <HeaderSite />

        {/* Main content */}
        <main className="min-h-screen bg-gray-50">{children}</main>

        {/* Footer */}
        <FooterSite />
      </body>
    </html>
  );
}
