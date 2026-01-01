import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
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
  title: {
    default: "Web Chat",
    template: "Web Chat | %s ", // Ex: "Web Chat | Perfil"
  },
  description: "O chat do futuro. Converse com seus amigos em tempo real e com mais segurança.",
  authors: [{ name: 'Natanael', url: 'https://natan11ael.github.io/portfolio/' }],
  creator: 'Natanael',
  openGraph: {
    title: "Web Chat",
    description: "O chat do futuro. Converse com seus amigos em tempo real e com mais segurança.",
    url: "",
    siteName: "Web Chat",
    images: [
      {
        url: "/og-image.png",
        width: 1200,
        height: 630,
      },
    ],
    locale: "pt_BR",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Web Chat",
    description: "O chat do futuro. Converse com seus amigos em tempo real e com mais segurança.",
    images: ["/og-image.png"],
  },
  icons: {
    icon: "/favicon.ico",
    apple: "/apple-touch-icon.png",
  },
  metadataBase: new URL(
    process.env.NODE_ENV === 'production' ? 'https://seu-dominio.com' : 'http://localhost:3000'
  ),
};

export const viewport = {
  width: "device-width",
  initialScale: 1,
  maximumScale: 1, // Impede zoom indesejado em inputs no iPhone
  themeColor: "#000000", // Cor da barra do navegador no Android/iOS
};

export default function RootLayout({ children, }: Readonly<{ children: React.ReactNode; }>) {
  return (
    <html lang="pt-BR" suppressHydrationWarning>
      <body className={`${geistSans.variable} ${geistMono.variable} antialiased`}>
        {children}
      </body>
    </html>
  );
}
