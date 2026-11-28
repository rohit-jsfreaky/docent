import type { Metadata } from "next";
import localFont from "next/font/local";
import "./globals.css";

const sans = localFont({
  src: [
    { path: "../../fonts/Nunito-400.ttf", weight: "400" },
    { path: "../../fonts/Nunito-600.ttf", weight: "600" },
    { path: "../../fonts/Nunito-800.ttf", weight: "800" },
  ],
  variable: "--font-nunito",
});
const serif = localFont({ src: [{ path: "../../fonts/Lora-500i.ttf", weight: "500", style: "italic" }], variable: "--font-lora" });

export const metadata: Metadata = {
  title: "Docent · Museum trails from what's on view today",
  description: "Search what's on view at The Met, pick the objects, and get a printable trail in gallery order with questions for the age group and an answer key from each object's own record, a note for the adults and a card for the class. Built with Hyper Elements.",
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en" className={`${sans.variable} ${serif.variable}`}>
      <body>{children}</body>
    </html>
  );
}
