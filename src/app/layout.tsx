import "./globals.css";
import Header from "@/app/components/Layout/Header";
import Footer from "@/app/components/Layout/Footer";
import ScrollToTop from "@/app/components/ScrollToTop";
import SessionProviderComp from "@/app/provider/nextauth/SessionProvider";
import { AuthDialogProvider } from "../context/AuthDialogContext";
import NextTopLoader from "nextjs-toploader";
import LenisProvider from "@/app/provider/LenisProvider";
import { Figtree } from "next/font/google";

const figtree = Figtree({
  subsets: ["latin"],
  weight: ["300", "400", "500", "600", "700", "800", "900"],
  variable: "--font-figtree",
  display: "swap",
});

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={figtree.variable}>
      <body className={`${figtree.className}`}>
        <NextTopLoader color="#EE7B11" />
        <LenisProvider>
          <AuthDialogProvider>
            <SessionProviderComp>
              <Header />
              {children}
              <Footer />
              <ScrollToTop />
            </SessionProviderComp>
          </AuthDialogProvider>
        </LenisProvider>
      </body>
    </html>
  );
}
