import type { Metadata } from "next";
import { Inter_Tight, DM_Sans, DM_Mono } from "next/font/google";
import "./globals.css";

const display = Inter_Tight({
  variable: "--font-display",
  subsets: ["latin"],
  weight: ["500", "600", "700", "800", "900"],
});

const body = DM_Sans({
  variable: "--font-body",
  subsets: ["latin"],
});

const mono = DM_Mono({
  variable: "--font-mono",
  subsets: ["latin"],
  weight: ["400", "500"],
});

export const metadata: Metadata = {
  title: "Book an Appointment — Dr. Nida Khan, Family Dentist Qatar",
  description:
    "Book your visit with Dr. Nida Khan, Qatar's family dentist. Painless root canals, smile makeovers, and family care — confirmed instantly on WhatsApp.",
  openGraph: {
    title: "Book an Appointment — Dr. Nida Khan, Family Dentist Qatar",
    description:
      "Painless procedures, same-day consultations, WhatsApp confirmation. Book your visit in seconds.",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${display.variable} ${body.variable} ${mono.variable} antialiased`}
    >
      <body>{children}</body>
    </html>
  );
}
