import type { Metadata } from "next";
import { Anybody, Figtree } from "next/font/google";
import "lenis/dist/lenis.css";
import "./globals.css";
import { ThemeProvider } from "@/providers/ThemeProvider";
import { MotionProvider } from "@/components/motion/MotionProvider";
import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";
import { Toaster } from "sonner";

const anybody = Anybody({ subsets: ["latin"], axes: ["wdth"], variable: "--font-anybody" });
const figtree = Figtree({ subsets: ["latin"], variable: "--font-figtree" });

export const metadata: Metadata = {
  title: { default: "The Games | Olympic Stories", template: "%s | The Games" },
  description: "An independent educational fan project celebrating Olympic sport, history and athletes.",
  icons: { icon: (process.env.NEXT_PUBLIC_BASE_PATH ?? "") + "/favicon.svg" },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body className={anybody.variable + " " + figtree.variable + " antialiased"}>
        <ThemeProvider>
          <MotionProvider>
            <Navbar />
            <main id="main-content" className="overflow-x-clip">{children}</main>
            <Footer />
            <Toaster richColors position="top-right" />
          </MotionProvider>
        </ThemeProvider>
      </body>
    </html>
  );
}
