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
  title: "StudyHive — Collaborative Study & Personal Tutoring",
  description:
    "Connect with verified tutors, join live study sessions, and master your coursework with StudyHive.",
  icons: {
    icon: "/studyHive-logo.svg",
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
