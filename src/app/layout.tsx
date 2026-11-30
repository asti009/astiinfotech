import "./globals.css";
import Header from "@/app/components/Layout/Header";
import Footer from "@/app/components/Layout/Footer";
import ScrollToTop from "@/app/components/ScrollToTop";
import SessionProviderComp from "@/app/provider/nextauth/SessionProvider";
import { AuthDialogProvider } from "../context/AuthDialogContext";
import NextTopLoader from "nextjs-toploader";
import LenisProvider from "@/app/provider/LenisProvider";

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <head>
        <link rel="stylesheet" href="https://rsms.me/inter/inter.css" />
      </head>
      <body className="font-inter-display">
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
