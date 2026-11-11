import { Inter, Cinzel } from "next/font/google";
import "./globals.css";
import StructuredData from "@/components/StructuredData";

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
  display: "swap",
});

const cinzel = Cinzel({
  variable: "--font-cinzel",
  subsets: ["latin"],
  display: "swap",
});

export const metadata = {
  metadataBase: new URL("https://formamun.org"),
  title: {
    default: "FormaMUN 2026-2027 | Best Model United Nations in Riyadh, Saudi Arabia",
    template: "%s | FormaMUN",
  },
  description:
    "FormaMUN is Saudi Arabia's premier student-led Model United Nations conference in Riyadh (Jan 7-9, 2027). Where structure shapes diplomacy. Featuring 12 elite committees, a 15,000 SAR prize fund, and prestigious debate for high school & university delegates. Apply now.",
  keywords: [
    "FormaMUN",
    "Forma Model United Nations",
    "Best Model United Nations",
    "Best MUN in Saudi Arabia",
    "Model United Nations Riyadh",
    "Saudi Arabia MUN",
    "Middle East Model UN",
    "High School Model United Nations",
    "University Model United Nations",
    "MUN Prize Fund",
    "15000 SAR MUN Award",
    "MUN Delegate Registration",
    "Model UN Committees",
    "Diplomacy Conference Riyadh",
    "Student Leadership Saudi Arabia",
    "JCC MUN",
    "UNSC MUN",
    "Crisis Committee Model UN",
  ],
  authors: [{ name: "FormaMUN Secretariat", url: "https://formamun.org" }],
  creator: "FormaMUN Secretariat",
  publisher: "FormaMUN",
  category: "Education",
  classification: "Model United Nations Conference",
  alternates: {
    canonical: "/",
  },
  openGraph: {
    title: "FormaMUN 2026-2027 | Best Model United Nations in Riyadh, Saudi Arabia",
    description:
      "Where structure shapes diplomacy. Join Saudi Arabia's premier student-led Model UN conference in Riyadh (Jan 7-9, 2027) with 12 specialized committees and a 15,000 SAR prize fund.",
    url: "https://formamun.org",
    siteName: "FormaMUN",
    locale: "en_US",
    type: "website",
    images: [
      {
        url: "/logo.png",
        width: 800,
        height: 800,
        alt: "FormaMUN - Where Structure Shapes Diplomacy Official Emblem",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "FormaMUN 2026-2027 | Premier Model United Nations in Riyadh",
    description:
      "Where structure shapes diplomacy. 12 elite committees, 15,000 SAR prize fund, and world-class diplomatic debate in Riyadh, Saudi Arabia.",
    images: ["/logo.png"],
    creator: "@forma_mun",
    site: "@forma_mun",
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-video-preview": -1,
      "max-image-preview": "large",
      "max-snippet": -1,
    },
  },
  icons: {
    icon: [
      { url: "/logo.png" },
      { url: "/icon.png" },
    ],
    shortcut: "/logo.png",
    apple: "/logo.png",
  },
  other: {
    "geo.region": "SA-01",
    "geo.placename": "Riyadh",
    "geo.position": "24.7136;46.6753",
    "ICBM": "24.7136, 46.6753",
    "revisit-after": "3 days",
    "rating": "General",
    "distribution": "Global",
    "format-detection": "telephone=no",
  },
};

export const viewport = {
  width: "device-width",
  initialScale: 1.0,
  themeColor: "#0B192C",
};

export default function RootLayout({ children }) {
  return (
    <html
      lang="en"
      className={`${inter.variable} ${cinzel.variable} scroll-smooth h-full`}
    >
      <head>
        <StructuredData />
      </head>
      <body className="bg-[#0B192C] text-slate-300 antialiased font-sans min-h-full flex flex-col">
        {children}
      </body>
    </html>
  );
}
