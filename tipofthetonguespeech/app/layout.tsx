import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Tip of the Tongue Speech & Language Therapy",
  description: "In-home speech and language therapy for children across Greater Vancouver and areas of the Fraser Valley.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className="antialiased">
        {children}
      </body>
    </html>
  );
}
