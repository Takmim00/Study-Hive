import { Caveat, DM_Sans, Kaushan_Script, Outfit } from "next/font/google";
import "./globals.css";
import Providers from "@/components/Providers";

const dmSans = DM_Sans({
  subsets: ["latin"],
  variable: "--font-dm-sans",
  weight: ["400", "500", "600", "700"],
  display: "swap",
});

const outfit = Outfit({
  subsets: ["latin"],
  variable: "--font-outfit",
  weight: ["500", "600", "700", "800"],
  display: "swap",
});

const caveat = Caveat({
  subsets: ["latin"],
  variable: "--font-caveat",
  display: "swap",
});

const kaushan = Kaushan_Script({
  subsets: ["latin"],
  variable: "--font-kaushan",
  weight: "400",
  display: "swap",
});

export const metadata = {
  metadataBase: new URL("https://study-hive-steel.vercel.app"),
  title: "StudyHive — Collaborative Study & Personal Tutoring",
  description:
    "Connect with verified tutors, join live study sessions, manage personal study passes, and master your coursework with StudyHive.",
  icons: {
    icon: "/studyHive-logo.svg",
  },
  openGraph: {
    title: "StudyHive — Collaborative Learning & Live Tutoring Platform",
    description:
      "Live tutor-led study sessions, interactive personal study passes, shared materials, and role-based workspaces.",
    url: "https://study-hive-steel.vercel.app",
    siteName: "StudyHive",
    images: [
      {
        url: "/readme/hero-banner.jpg",
        width: 1200,
        height: 675,
        alt: "StudyHive — Collaborative Learning & Live Tutoring Platform",
      },
    ],
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "StudyHive — Collaborative Learning & Live Tutoring Platform",
    description:
      "Connect with verified tutors, book live study sessions, and unlock personal study passes.",
    images: ["/readme/hero-banner.jpg"],
  },
};

export default function RootLayout({ children }) {
  return (
    <html
      lang="en"
      className={`${dmSans.variable} ${outfit.variable} ${caveat.variable} ${kaushan.variable}`}
      suppressHydrationWarning
    >
      <body
        className="font-sans bg-cream text-ink antialiased selection:bg-royal-100 selection:text-navy"
        suppressHydrationWarning
      >
        <Providers>{children}</Providers>
      </body>
    </html>
  );
}
