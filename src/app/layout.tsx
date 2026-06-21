import type { Metadata } from "next";
import { ThemeProvider } from "next-themes";
import { inter, playfairDisplay, fraunces } from "@/lib/fonts";
import "./globals.css";

export const metadata: Metadata = {
  title: "Anirudh Kulkarni",
  description: "Software Engineer · Building thoughtful products",
  openGraph: {
    title: "Anirudh Kulkarni",
    description: "Software Engineer · Building thoughtful products",
    type: "website",
    locale: "en_US",
    url: "https://anirudhkulkarni.com",
    siteName: "Anirudh Kulkarni",
  },
  twitter: {
    card: "summary",
    title: "Anirudh Kulkarni",
    description: "Software Engineer · Building thoughtful products",
  },
  icons: { icon: "/favicon.svg" },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      suppressHydrationWarning
      className={`${inter.variable} ${playfairDisplay.variable} ${fraunces.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col">
        <ThemeProvider attribute="class" defaultTheme="system" enableSystem>
          {children}
        </ThemeProvider>
      </body>
    </html>
  );
}
