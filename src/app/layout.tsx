import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Farah Bashir · فرح بشیر",
  description:
    "Farah Bashir — Founder and former President of the Dera Ghazi Khan Women Chamber of Commerce & Industry, FPCCI General Body member, and advocate for home-based women entrepreneurs across South Punjab.",
  openGraph: {
    title: "Farah Bashir · فرح بشیر",
    description:
      "Founder of the Dera Ghazi Khan Women Chamber of Commerce & Industry — bringing the craft and enterprise of South Punjab’s women to national and international markets.",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link
          rel="stylesheet"
          href="https://fonts.googleapis.com/css2?family=Noto+Nastaliq+Urdu:wght@400;500;600&family=Playfair+Display:ital,wght@0,400;0,500;0,600;1,400&family=Poppins:wght@300;400;500;600&display=swap"
        />
      </head>
      <body className="bg-[#faf7f1] font-sans text-[#1e2a23] antialiased">
        {children}
      </body>
    </html>
  );
}
