import { Bricolage_Grotesque, Hanken_Grotesk } from "next/font/google";
import "./theme.css";

const sans = Hanken_Grotesk({ subsets: ["latin"], variable: "--font-sans2" });
const display = Bricolage_Grotesque({ subsets: ["latin"], variable: "--font-display" });

/** Fonts and theme scope shared by the pages of the site. */
export default function Shell({ children }: { children: React.ReactNode }) {
  return <div className={`v2 ${sans.variable} ${display.variable}`}>{children}</div>;
}
