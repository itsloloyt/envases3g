import type { Metadata, Viewport } from "next";
import { Archivo } from "next/font/google";
import "./globals.css";
import { Header } from "@/components/Header";
import { Footer } from "@/components/Footer";
import { CartDrawer } from "@/components/CartDrawer";
import { SmoothScroll } from "@/components/SmoothScroll";
import { WhatsAppFab } from "@/components/WhatsAppFab";
import { MobileNav } from "@/components/MobileNav";
import { FlyToCart } from "@/components/FlyToCart";
import { site } from "@/lib/site";

const archivo = Archivo({ variable: "--font-archivo", subsets: ["latin"] });

export const metadata: Metadata = {
  metadataBase: new URL(process.env.NEXT_PUBLIC_SITE_URL ?? "https://envases3g.vercel.app"),
  title: { default: "Envases 3G · Envases de vidrio y plástico en Mar del Plata", template: "%s | Envases 3G" },
  description: site.description,
  openGraph: { title: "Envases 3G", description: site.description, locale: "es_AR", type: "website", siteName: "Envases 3G", images: ["/brand/logo-3g.png"] },
};

export const viewport: Viewport = { themeColor: "#ffffff" };

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="es-AR" className={archivo.variable}>
      <body className="min-h-dvh pb-24 lg:pb-0">
        <SmoothScroll />
        <a
          href="#contenido"
          className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[100] focus:rounded-full focus:bg-ink focus:px-4 focus:py-2 focus:text-white"
        >
          Saltar al contenido
        </a>
        <Header />
        <main id="contenido">{children}</main>
        <Footer />
        <CartDrawer />
        <WhatsAppFab />
        <MobileNav />
        <FlyToCart />
      </body>
    </html>
  );
}
