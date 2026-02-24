import type { Metadata } from "next";
import { Alexandria, Geist_Mono } from "next/font/google";
import "./globals.css";

const alexandria = Alexandria({
  variable: "--font-alexandria",
  subsets: ["arabic", "latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "تعلم الذكاء الاصطناعي | Ethereal AI",
  description: "اكتشف كيف تعمل نماذج الذكاء الاصطناعي من خلال تجارب بصرية تفاعلية.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="ar" dir="rtl" className="dark">
      <body
        className={`${alexandria.variable} ${geistMono.variable} antialiased font-sans bg-zinc-950 text-zinc-50 min-h-[100dvh] flex flex-col`}
      >
        {children}
      </body>
    </html>
  );
}
