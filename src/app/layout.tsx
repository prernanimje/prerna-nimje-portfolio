import type { Metadata, Viewport } from "next";
import { Plus_Jakarta_Sans, JetBrains_Mono } from "next/font/google";
import "./globals.css";

const plusJakarta = Plus_Jakarta_Sans({
  subsets: ["latin"],
  variable: "--font-sans",
  display: "swap",
  weight: ["300", "400", "500", "600", "700", "800"],
});

const jetbrainsMono = JetBrains_Mono({
  subsets: ["latin"],
  variable: "--font-mono",
  display: "swap",
  weight: ["400", "500", "600", "700"],
});

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  maximumScale: 5,
  themeColor: [
    { media: "(prefers-color-scheme: light)", color: "#F8F7F4" },
    { media: "(prefers-color-scheme: dark)", color: "#080B14" },
  ],
};

export const metadata: Metadata = {
  title: "Prerna Nimje | Data Analyst & BI Specialist | SQL • Python • Power BI",
  description:
    "Data Analyst portfolio of Prerna Nimje. Software engineering background applied to data pipelines, PostgreSQL analytics, PaySim fraud intelligence, and executive Power BI dashboards.",
  keywords: [
    "Prerna Nimje",
    "Data Analyst",
    "Junior Data Analyst",
    "Business Intelligence Analyst",
    "Power BI Portfolio",
    "SQL Data Analyst",
    "Python Pandas",
    "PostgreSQL",
    "BankSight AI",
    "Pune Data Analyst",
  ],
  authors: [{ name: "Prerna Nimje" }],
  icons: {
    icon: [
      { url: "/icon.svg", type: "image/svg+xml" },
      { url: "/favicon.svg", type: "image/svg+xml" },
    ],
    shortcut: "/favicon.svg",
    apple: "/icon.svg",
  },
  openGraph: {
    title: "Prerna Nimje | Data Analyst Portfolio",
    description: "Turning Data Into Decisions. SQL, Python, Power BI, and PostgreSQL analytics portfolio.",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" suppressHydrationWarning>
      <head>
        <script
          dangerouslySetInnerHTML={{
            __html: `
              try {
                const storedTheme = localStorage.getItem('portfolio-theme');
                if (storedTheme === 'dark' || (!storedTheme && window.matchMedia('(prefers-color-scheme: dark)').matches)) {
                  document.documentElement.setAttribute('data-theme', 'dark');
                } else {
                  document.documentElement.setAttribute('data-theme', 'light');
                }
              } catch (e) {}
            `,
          }}
        />
      </head>
      <body className={`${plusJakarta.variable} ${jetbrainsMono.variable} font-sans antialiased selection:bg-sky-500/30 selection:text-sky-300 min-h-screen relative`}>
        {children}
      </body>
    </html>
  );
}
