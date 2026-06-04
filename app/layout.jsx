import "./globals.css";

export const metadata = {
  title: "Artemis — Painter, Designer & Founder of Cafe Artists, Düsseldorf",
  description:
    "Artemis (Niloofar Ghazanfarnezhad) is a Persian-born painter, graphic & brand designer, art educator, and founder of Cafe Artists in Düsseldorf. Original paintings, brand identity, web design, classes, and creative events across NRW.",
  keywords: [
    "Artemis", "Niloofar Ghazanfarnezhad", "Cafe Artists", "Düsseldorf artist",
    "painting", "logo design", "branding", "web design", "art classes", "NRW",
  ],
  openGraph: {
    title: "Artemis — Painter, Designer & Founder of Cafe Artists",
    description:
      "Original paintings, brand identity, web design, art classes, and creative events in Düsseldorf, Germany.",
    type: "website",
    locale: "en_US",
  },
  robots: { index: true, follow: true },
};

export const viewport = {
  themeColor: "#08080F",
  width: "device-width",
  initialScale: 1,
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <head>
        {/* Google Fonts: Cormorant Garamond (display) + DM Sans (body) */}
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link
          href="https://fonts.googleapis.com/css2?family=Cormorant+Garamond:ital,wght@0,300;0,400;0,500;0,600;1,300;1,400;1,500&family=DM+Sans:wght@400;500;600;700&display=swap"
          rel="stylesheet"
        />
      </head>
      <body>{children}</body>
    </html>
  );
}
