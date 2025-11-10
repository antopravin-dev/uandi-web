import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import { Playfair_Display, Poppins, Dancing_Script } from "next/font/google";
import "../globals.css";
import EnhancedFairyDustCursor from "../components/common/EnhancedFairyDustCursor";
import Layout from "../components/layout/Layout";
import RecaptchaProvider from "../components/providers/RecaptchaProvider";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

const playfair = Playfair_Display({
  subsets: ["latin"],
  weight: ["400", "700", "900"],
  variable: "--font-playfair",
});

const poppins = Poppins({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-poppins",
});

const dancing = Dancing_Script({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-dancing",
});

export const metadata: Metadata = {
  title: "Uandi x Coimbatore",
  description: "Uandi x Coimbatore",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body
        className={`
          ${geistSans.variable}
          ${geistMono.variable}
          ${playfair.variable}
          ${poppins.variable}
          ${dancing.variable}
          antialiased
        `}
      >
        <RecaptchaProvider>
          <EnhancedFairyDustCursor />
          <Layout>
            {children}
          </Layout>
        </RecaptchaProvider>
      </body>
    </html>
  );
}
