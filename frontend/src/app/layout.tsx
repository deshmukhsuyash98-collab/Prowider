import type { Metadata } from "next";
import { Geist_Mono, Manrope, Montserrat, Onest } from "next/font/google";
import { Backdrop } from "@/components/layout/Backdrop";
import { BackendStatusBanner } from "@/components/layout/BackendStatusBanner";
import { Footer } from "@/components/layout/Footer";
import { Navbar } from "@/components/layout/Navbar";
import { ToastProvider } from "@/components/layout/ToastProvider";
import "./globals.css";

const manrope = Manrope({ variable: "--font-sans", subsets: ["latin"] });
const montserrat = Montserrat({ variable: "--font-montserrat", subsets: ["latin"] });
const onest = Onest({ variable: "--font-onest", subsets: ["latin"] });
const geistMono = Geist_Mono({ variable: "--font-mono", subsets: ["latin"] });

export const metadata: Metadata = {
  title: "Prowider: Lead Generation & Auto Distribution",
  description: "Automated lead distribution, real-time provider dashboard, and webhook billing.",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={`${manrope.variable} ${montserrat.variable} ${onest.variable} ${geistMono.variable} h-full antialiased`}>
      <body className="min-h-dvh flex flex-col selection:bg-orange-100 selection:text-neutral-900">
        <ToastProvider>
          <Backdrop />
          <Navbar />
          <BackendStatusBanner />
          <main className="flex-1 mx-auto w-full max-w-6xl px-6 py-8 sm:px-12 animate-fade-up">{children}</main>
          <Footer />
        </ToastProvider>
      </body>
    </html>
  );
}
