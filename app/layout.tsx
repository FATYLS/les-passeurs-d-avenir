import type { Metadata, Viewport } from "next";
import "@fontsource-variable/archivo";
import "@fontsource-variable/newsreader/opsz.css";
import "@fontsource-variable/newsreader/opsz-italic.css";
import "./globals.css";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import ScrollFx from "@/components/ScrollFx";

export const metadata: Metadata = {
  title: {
    default: "Les Passeurs d'Avenir",
    template: "%s · Les Passeurs d'Avenir",
  },
  description:
    "Association d'accompagnement des jeunes majeurs sortant de l'Aide sociale à l'enfance vers l'autonomie. Un toit, des soutiens, un avenir.",
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  themeColor: "#0B2342",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="fr">
      <body>
        <svg width="0" height="0" style={{ position: "absolute" }} aria-hidden="true">
          <symbol id="st" viewBox="0 0 24 24">
            <path className="star" d="M12 3v18M3 12h18M5.6 5.6l12.8 12.8M18.4 5.6 5.6 18.4" />
          </symbol>
          <symbol id="chk" viewBox="0 0 24 24">
            <path d="m5 12.5 4.5 4.5L19 7.5" fill="none" stroke="currentColor" strokeWidth="2.6" strokeLinecap="round" strokeLinejoin="round" />
          </symbol>
          <symbol id="arr" viewBox="0 0 24 24">
            <path d="M5 12h13m-5-6 6 6-6 6" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" />
          </symbol>
          <symbol id="sw" viewBox="0 0 420 200">
            <path d="M8 150C70 70 160 22 232 46c56 19 52 96 8 104-40 7-52-58-6-86 52-31 146-30 168 32 16 46-26 80-62 50" fill="none" stroke="#A9CC34" strokeWidth="7" strokeLinecap="round" />
          </symbol>
        </svg>
        <Header />
        {children}
        <Footer />
        <ScrollFx />
      </body>
    </html>
  );
}
