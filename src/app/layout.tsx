import type { Metadata } from "next";
import "./globals.css";
import SmoothScrollProvider from "@/components/providers/SmoothScrollProvider";
import Header from "@/components/layout/Header";
import Footer from "@/components/layout/Footer";
import ScrollToTop from "@/components/layout/ScrollToTop";

const interVariable = "--font-inter";

export const metadata: Metadata = {
  title: "Carmel Hospital | Compassionate Healthcare in Aluva, Kerala",
  description: "Premium multi-speciality hospital providing advanced, human-centric, and compassionate medical care.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={`${interVariable} scroll-smooth antialiased h-full`}>
      <body className="font-sans min-h-full flex flex-col">
        <SmoothScrollProvider>
          <Header />
          {children}
          <Footer />
          <ScrollToTop />
        </SmoothScrollProvider>
      </body>
    </html>
  );
}
