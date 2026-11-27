import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import { LoaderGate } from "./components/loader-gate";
import "./globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "Oasif Ahmed Rikto",
  description: "Full-Stack Software Engineer building scalable web platforms and refined developer tooling.",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="en"
      suppressHydrationWarning
      className={`${geistSans.variable} ${geistMono.variable} h-full antialiased`}
    >
      <head>
        <script
          dangerouslySetInnerHTML={{
            __html: `(function(){try{var n=performance.getEntriesByType("navigation")[0];if(n&&n.type==="reload")document.documentElement.dataset.portfolioSeen="1";var t=localStorage.getItem("portfolio-theme");if(t==="light"||t==="white"||t==="dark")document.documentElement.dataset.portfolioTheme=t}catch(e){}})()`,
          }}
        />
      </head>
      <body className="min-h-full flex flex-col">
        <LoaderGate />
        {children}
      </body>
    </html>
  );
}
