import type { Metadata } from "next";
import { Aref_Ruqaa, Cairo } from "next/font/google";
import "./globals.css";

const cairo = Cairo({ subsets: ["arabic"] });
const arefRuqaa = Aref_Ruqaa({
  subsets: ["arabic"],
  weight: ["700"],
  variable: "--font-ruqaa",
});

export const metadata: Metadata = {
  title: "متجر الكوجينة",
  description: "أرقى مستلزمات وأدوات المطبخ في ليبيا",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="ar" dir="rtl">
      <body className={cairo.className + " " + arefRuqaa.variable}>
        {children}
      </body>
    </html>
  );
}
