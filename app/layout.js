import "./globals.css";
import { Inter } from "next/font/google";

const inter = Inter({ subsets: ["latin"] });

export const metadata = {
  title: "AuroraPay Console",
  description:
    "Unified fiat and crypto payment orchestration for modern payment service providers."
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body className={`${inter.className} theme`}>{children}</body>
    </html>
  );
}
