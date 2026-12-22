import type { Metadata } from "next";

import { Analytics } from "@vercel/analytics/next";
import { Asap, Fraunces, JetBrains_Mono } from "next/font/google";

import "./globals.css";
import { LayoutInspectorMount } from "./components/layout-inspector-mount";
import { SiteHeader } from "./components/site-header";
import ThemeProvider from "./components/theme-provider";

const asap = Asap({
  variable: "--font-sans",
  subsets: ["latin"],
});

const fraunces = Fraunces({
  variable: "--font-serif",
  subsets: ["latin"],
});

const jetbrainsMono = JetBrains_Mono({
  variable: "--font-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: {
    default: "Sector23",
    template: "%s | Sector23",
  },
  description: "A component library utilizing Base UI and Tailwind CSS",
  icons: {
    icon: {
      url: "/Sector23-favicon-32.svg",
      type: "image/svg+xml",
    },
  },
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="en"
      suppressHydrationWarning
      className={`${asap.variable} ${fraunces.variable} ${jetbrainsMono.variable} h-full antialiased`}
    >
      <body className="flex min-h-full flex-col">
        {process.env.NODE_ENV === "development" ? <LayoutInspectorMount /> : null}
        <ThemeProvider
          attribute="class"
          defaultTheme="system"
          enableSystem
          disableTransitionOnChange
        >
          <div className="isolate flex min-h-dvh flex-col">
            <SiteHeader />
            {children}
          </div>
        </ThemeProvider>
        <Analytics />
      </body>
    </html>
  );
}
