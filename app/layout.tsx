import type { Metadata } from "next";
import { Geist, Geist_Mono, Bricolage_Grotesque} from "next/font/google";
import "./globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

const Bricolage = Bricolage_Grotesque({
  variable: "--font-Bricolage",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "SeatPointer",
  description: "Find and book tickets for Broadway shows with confidence.",
};

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en">
      <head>
        {/* Font Awesome CDN for icons */}
        <link
          rel="stylesheet"
          href="https://cdnjs.cloudflare.com/ajax/libs/font-awesome/6.5.0/css/all.min.css"
        />
      </head>
      <body className={`${geistSans.variable} ${geistMono.variable} ${Bricolage.variable}  antialiased`}>
        {children}
      </body>
    </html>
  );
}
