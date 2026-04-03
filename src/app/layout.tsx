import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Far North Construction LLC | Home Renovations & Remodeling in Anchorage, AK",
  description:
    "Licensed, bonded, and insured home renovation contractor serving Anchorage and Eagle River, Alaska. Kitchen remodels, bathroom renovations, interior remodels, and more. Get a free estimate today.",
  keywords: [
    "home renovation",
    "remodeling",
    "Anchorage",
    "Eagle River",
    "Alaska",
    "kitchen remodel",
    "bathroom renovation",
    "interior remodel",
    "Far North Construction",
    "contractor",
  ],
  openGraph: {
    title: "Far North Construction LLC | Home Renovations in Anchorage, AK",
    description:
      "Trusted home renovation contractor serving Anchorage and Eagle River, Alaska. Licensed, bonded, and insured.",
    type: "website",
    locale: "en_US",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="antialiased">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link
          href="https://fonts.googleapis.com/css2?family=DM+Sans:ital,opsz,wght@0,9..40,100..1000;1,9..40,100..1000&family=DM+Serif+Display&display=swap"
          rel="stylesheet"
        />
      </head>
      <body className="min-h-screen flex flex-col">{children}</body>
    </html>
  );
}
