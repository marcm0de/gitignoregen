import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";

const inter = Inter({ subsets: ["latin"] });

export const metadata: Metadata = {
  title: "GitIgnoreGen — .gitignore Generator",
  description:
    "Generate .gitignore files by combining 25+ technology templates. Search, select, preview, and download.",
  openGraph: {
    title: "GitIgnoreGen — .gitignore Generator",
    description: "Generate .gitignore files by combining 25+ technology templates.",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="dark">
      <body className={`${inter.className} bg-zinc-950 text-zinc-100 antialiased`}>
        {children}
      </body>
    </html>
  );
}
