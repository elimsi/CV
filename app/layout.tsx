import type { Metadata } from "next";
import { Press_Start_2P, Plus_Jakarta_Sans, JetBrains_Mono } from "next/font/google";
import Script from "next/script";
import "../styles/globals.css";
import { Providers } from "./providers";

const GA_ID = "G-D32FBZ8BZJ";

const pixel = Press_Start_2P({
  weight: "400",
  subsets: ["latin"],
  variable: "--font-pixel",
  display: "swap",
});

const jakarta = Plus_Jakarta_Sans({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-body",
  display: "swap",
});

const jetbrains = JetBrains_Mono({
  subsets: ["latin"],
  weight: ["400", "500", "600"],
  variable: "--font-mono",
  display: "swap",
});

export const metadata: Metadata = {
  title: "Ismail EL KHOBZI (@elimsi) · Industrial & Data Engineering Portfolio",
  description:
    "Interactive 16-bit Pixel RPG Portfolio of Ismail EL KHOBZI — Industrial Engineering, Data Engineering (dbt, n8n, Talend), Business Intelligence (Power BI, Star Schema), Applied AI & Offensive Security.",
  keywords: [
    "Ismail EL KHOBZI",
    "elimsi",
    "Industrial Engineering",
    "Génie Industriel",
    "Data Engineering",
    "Business Intelligence",
    "Power BI",
    "dbt",
    "FastAPI",
    "ESITH",
    "PFE 2027",
  ],
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body className={`${pixel.variable} ${jakarta.variable} ${jetbrains.variable} font-body antialiased`}>
        {/* Google Analytics 4 */}
        <Script src={"https://www.googletagmanager.com/gtag/js?id=" + GA_ID} strategy="afterInteractive" />
        <Script id="ga4-init" strategy="afterInteractive">
          {`
            window.dataLayer = window.dataLayer || [];
            function gtag(){dataLayer.push(arguments);}
            gtag('js', new Date());
            gtag('config', '${GA_ID}');
          `}
        </Script>
        <Providers>{children}</Providers>
      </body>
    </html>
  );
}
