import type { Metadata } from "next";
import { Krona_One } from "next/font/google";
import { Hanken_Grotesk } from "next/font/google";
import "./globals.css";

const kronaOne = Krona_One({
  variable: "--font-krona",
  subsets: ["latin"],
  weight: "400",
});

const hankenGrotesk = Hanken_Grotesk({
  variable: "--font-hanken",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
});

export const metadata: Metadata = {
  title: "Yes! One Day Home Services | Mississauga Family Home Renovation Team",
  description:
    "Ana, John, and Ricardo — a family team in Mississauga doing home renovation, electrical, painting, and maintenance with professionalism, punctuality, and spotless results. 5 stars across 11 Google reviews.",
  openGraph: {
    title: "Yes! One Day Home Services | Mississauga",
    description:
      "Family-run home services in Mississauga since 2018. Professional, punctual, spotless. Call (416) 523-2998.",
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
      className={`${kronaOne.variable} ${hankenGrotesk.variable} antialiased`}
    >
      <body className="min-h-full flex flex-col">{children}</body>
    </html>
  );
}
