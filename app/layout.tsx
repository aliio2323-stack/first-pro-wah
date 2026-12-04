import type { Metadata } from "next";
import { Aref_Ruqaa, Cairo } from "next/font/google";
import "./globals.css";

const cairo = Cairo({
  subsets: ["arabic"],
  weight: ["400", "600", "700"],
});

const arefRuqaa = Aref_Ruqaa({
  subsets: ["arabic"],
  weight: ["700"],
  variable: "--font-ruqaa",
});

export const metadata: Metadata = {
  title: {
    default: "متجر الكوجينة | أناقة المطبخ الليبي",
    template: "%s | متجر الكوجينة",
  },
  description:
    "وجهتك الأولى لأحدث مستلزمات وأدوات المطبخ العصرية في ليبيا، توصيل لكل المدن والدفع عند الاستلام.",
  openGraph: {
    title: "متجر الكوجينة | أناقة المطبخ الليبي",
    description:
      "أرقى مستلزمات وأدوات المطبخ في ليبيا مع توصيل سريع والدفع عند الاستلام.",
    locale: "ar_LY",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="ar" dir="rtl">
      <body className={`${cairo.className} ${arefRuqaa.variable} antialiased`}>
        {children}
      </body>
    </html>
  );
}
