"use client";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { categories } from "@/lib/catalog";
import { site, waLink } from "@/lib/site";
import { FacebookIcon, InstagramIcon, Logo, WhatsAppIcon } from "./icons";

export function Footer() {
  const pathname = usePathname();
  if (pathname.startsWith("/administracion")) return null;
  return (
    <footer className="bg-ink text-white">
      <div className="px-4 pb-8 pt-12 sm:px-6 lg:px-10">
        <div className="grid gap-10 md:grid-cols-[1.4fr_1fr_1fr]">
          <div>
            <Logo className="size-20" />
            <p className="mt-4 text-xl font-semibold">Envases 3G</p>
            <div className="mt-5 flex gap-2">
              {[
                { href: site.instagram, label: "Instagram", Icon: InstagramIcon },
                { href: site.facebook, label: "Facebook", Icon: FacebookIcon },
                { href: waLink(), label: "WhatsApp", Icon: WhatsAppIcon },
              ].map(({ href, label, Icon }) => (
                <a key={label} href={href} target="_blank" rel="noopener noreferrer" aria-label={label} className="grid size-11 place-items-center rounded-none border border-white/30 transition-colors hover:bg-sun hover:text-ink">
                  <Icon className="size-5" />
                </a>
              ))}
            </div>
          </div>
          <nav aria-label="Rubros">
            <h2 className="font-semibold">Rubros</h2>
            <ul className="mt-3 space-y-2">
              {categories.map((c) => (
                <li key={c.slug}>
                  <Link href={`/productos?rubro=${c.slug}`} className="text-white/80 hover:text-sun">
                    {c.name}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>
          <div>
            <h2 className="font-semibold">Contacto</h2>
            <address className="mt-3 space-y-2 not-italic text-white/80">
              <p>
                {site.address}, {site.city}
              </p>
              <p>
                <a href={`tel:${site.phone}`} className="hover:text-sun">{site.phoneDisplay}</a>
              </p>
              <p>
                <a href={`mailto:${site.email}`} className="hover:text-sun">{site.email}</a>
              </p>
            </address>
          </div>
        </div>
        <div className="mt-12 flex flex-col justify-between gap-3 border-t border-white/20 pt-5 text-sm text-white/70 sm:flex-row">
          <p>© {new Date().getFullYear()} Envases 3G. Precios sujetos a cambio sin previo aviso.</p>
          <Link href="/contacto?tipo=arrepentimiento" className="underline underline-offset-4 hover:text-white">
            Botón de arrepentimiento
          </Link>
        </div>
      </div>
    </footer>
  );
}
