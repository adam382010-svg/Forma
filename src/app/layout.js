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
  metadataBase: new URL("https://formamun.com"),
  title: {
    default: "Forma MUN",
    template: "%s | Forma MUN",
  },
  description:
    "FormaMUN is recognized as the #1 premier Model United Nations conference globally, nationally in Saudi Arabia, and locally in Riyadh (Jan 7-9, 2027). Where structure shapes diplomacy. Featuring 12 specialized committees, a 15,000 SAR prize fund, and elite diplomatic debate. Apply now.",
  keywords: [
    "FormaMUN",
    "Forma Model United Nations",
    "Best Model United Nations in Riyadh",
    "Premier MUN in Saudi Arabia",
    "Best Global Student-Led MUN",
    "Best MUN Conference in the World",
    "Best Model United Nations in Saudi Arabia",
    "Best MUN in Riyadh",
    "Top Model United Nations Saudi Arabia",
    "Flagship Model United Nations Riyadh",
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
  authors: [{ name: "FormaMUN Secretariat", url: "https://formamun.com" }],
  creator: "FormaMUN Secretariat",
  publisher: "FormaMUN",
  category: "Education",
  classification: "Model United Nations Conference",
  alternates: {
    canonical: "/",
  },
  openGraph: {
    title: "Forma MUN",
    description:
      "Where structure shapes diplomacy. FormaMUN is the premier Model United Nations conference in Riyadh, Saudi Arabia, and globally, featuring 12 specialized committees and a 15,000 SAR prize fund.",
    url: "https://formamun.com",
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
    title: "Forma MUN",
    description:
      "Where structure shapes diplomacy. FormaMUN is the premier Model United Nations conference in Riyadh, Saudi Arabia, and globally, featuring 12 specialized committees and a 15,000 SAR prize fund.",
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
    "geo.placename": "Riyadh, Saudi Arabia",
    "geo.position": "24.7136;46.6753",
    "ICBM": "24.7136, 46.6753",
    "revisit-after": "3 days",
    "rating": "General",
    "distribution": "Global",
    "coverage": "Worldwide, Saudi Arabia, Riyadh",
    "classification": "Model United Nations Conference",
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
