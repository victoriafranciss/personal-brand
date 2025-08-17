import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});


const baseUrl =
  process.env.NEXT_PUBLIC_SITE_URL || "http://localhost:3000";
  
export const metadata = {
  title: "Francis – Finance Student & Fintech Intern",
  description:
    "Data-driven finance. Unit economics, credit risk, and dashboards that move KPIs.",
  openGraph: {
    title: "Francis – Personal Brand",
    description:
      "Finance + data for clear, no-fluff decisions.",
    url: "https://your-domain.vercel.app",
    images: ["/og.png"], // pon una imagen 1200x630 en /public/og.png
  },
  twitter: { card: "summary_large_image" },
};


export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body
        className={`${geistSans.variable} ${geistMono.variable} antialiased`}
      >
        {children}
      </body>
    </html>
  );
}
