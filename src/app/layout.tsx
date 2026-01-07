// app/layout.tsx
import "./globals.css";
import React from "react";
import Nav from "./components/Nav";
import Footer from "./components/Footer";

export const metadata = {
  title: "ReTrack Market - Thrift Marketplace",
  description: "Sustainably recovered items — affordable thrift shopping.",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body className="bg-gray-50 text-gray-900 dark:bg-gray-900 dark:text-gray-100">
        <Nav />
        <main className="min-h-screen">{children}</main>
        <Footer />
      </body>
    </html>
  );
}
