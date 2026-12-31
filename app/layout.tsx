import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Engineer The Imagined",
  description: "Ankit's Portfolio",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body className="antialiased selection:bg-gray-600 selection:text-white">
        {children}
      </body>
    </html>
  );
}
