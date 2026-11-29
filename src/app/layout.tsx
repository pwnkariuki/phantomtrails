import type { Metadata } from "next";
import "./globals.css";
import { Toaster } from "@/components/ui/sonner";
import { LoadingProvider } from "@/context/LoadingContext";

export const metadata: Metadata = {
  metadataBase: new URL("https://phantomtrails.com"),
  title: "Phantom Trails",
  description:
    "Curated expeditions through Kenya's secret corridors. Where luxury meets the raw, untamed heartbeat of the wild.",
  icons: {
    icon: "/favicon.ico",
  },
  authors: [{ name: "Brian" }],
  keywords:
    "Phantom Trails, Kenya, expeditions, travel, adventure, wildlife, safaris",
  openGraph: {
    type: "website",
    title: "Phantom Trails",
    description:
      "Curated expeditions through Kenya's secret corridors. Where luxury meets the raw, untamed heartbeat of the wild.",
    images: ["/gebeya.webp"],
    siteName: "Phantom Trails",
  },
  twitter: {
    card: "summary_large_image",
    title: "Phantom Trails",
    description:
      "Curated expeditions through Kenya's secret corridors. Where luxury meets the raw, untamed heartbeat of the wild.",
    images: ["/gebeya.webp"],
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" className="dark">
      <body className="min-h-screen bg-[#05070A] text-slate-200 selection:bg-[#2DD4BF]/30 selection:text-[#2DD4BF] font-sans antialiased">
        <LoadingProvider>
          {children}
          <Toaster position="top-center" expand={true} richColors />
        </LoadingProvider>
      </body>
    </html>
  );
}
