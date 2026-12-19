"use client";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState, useSyncExternalStore } from "react";
import { AnimatePresence, motion } from "motion/react";
import { Menu, Search, ShoppingBag, X } from "lucide-react";
import { SearchPalette } from "./SearchPalette";
import { AnnouncementBar } from "./AnnouncementBar";
import { cartCount, useCart } from "@/store/cart";
import { Logo } from "./icons";
import { lockScroll } from "./SmoothScroll";
import { ease } from "./Reveal";

const nav = [
  { href: "/productos", label: "Catálogo" },
  { href: "/#rubros", label: "Rubros" },
  { href: "/como-comprar", label: "Cómo comprar" },
  { href: "/contacto", label: "Contacto" },
];

const noop = () => () => {};
const useHydrated = () => useSyncExternalStore(noop, () => true, () => false);

export function Header() {
  const pathname = usePathname();
  const [menu, setMenu] = useState(false);
  const [search, setSearch] = useState(false);
  const items = useCart((s) => s.items);
  const setOpen = useCart((s) => s.setOpen);
  const count = useHydrated() ? cartCount(items) : 0;

  useEffect(() => lockScroll(menu), [menu]);

  // Atajo de teclado Ctrl/⌘ + K para buscar.
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === "k") {
        e.preventDefault();
        setSearch(true);
      }
    };
    const open = () => setSearch(true);
    window.addEventListener("keydown", onKey);
    window.addEventListener("abrir-busqueda", open);
    return () => {
      window.removeEventListener("keydown", onKey);
      window.removeEventListener("abrir-busqueda", open);
    };
  }, []);

  if (pathname.startsWith("/administracion")) return <AdminBar />;

  return (
    <>
      <AnnouncementBar />
    <header className="sticky top-0 z-50">
      <div className="border-b border-ink bg-teal text-ink">
      <div className="flex h-[60px] items-center gap-4 px-4 sm:px-6 lg:gap-8 lg:px-10">
        <Link href="/" className="group flex items-center gap-3" aria-label="Envases 3G — inicio" onClick={() => setMenu(false)}>
          <motion.span whileHover={{ rotate: -12, scale: 1.05 }} transition={{ type: "spring", stiffness: 300, damping: 15 }} className="block">
            <Logo priority className="size-11 " />
          </motion.span>
          <span className="leading-none">
            <span className="block font-display text-[17px] ">Envases 3G</span>
            <span className="mt-1 block text-xs">Mar del Plata</span>
          </span>
        </Link>

        <nav aria-label="Principal" className="hidden lg:block">
          <ul className="flex items-center gap-1">
            {nav.map((n) => {
              const active = n.href === pathname || (n.href === "/productos" && pathname.startsWith("/productos"));
              return (
                <li key={n.href}>
                  <Link
                    href={n.href}
                    className={`relative isolate rounded-none px-4 py-2.5 text-sm font-medium transition-colors duration-200 ${
                      active ? "text-ink" : "hover:underline"
                    }`}
                  >
                    {active && (
                      <motion.span
                        layoutId="nav-pill"
                        className={`absolute inset-x-4 bottom-0.5 -z-10 h-0.5 bg-ink`}
                        transition={{ duration: 0.4, ease }}
                      />
                    )}
                    {n.label}
                  </Link>
                </li>
              );
            })}
          </ul>
        </nav>

        <button
          type="button"
          onClick={() => setSearch(true)}
          className={`hidden h-10 flex-1 items-center gap-3 border border-ink bg-white px-4 text-left text-sm text-muted ${pathname === "/productos" ? "" : "lg:flex"}`}
        >
          <Search className="size-4" /> Buscar gotero, 250 cc, rosca 24…
        </button>
        <div className="ml-auto flex items-center gap-1">
          <button type="button" onClick={() => setSearch(true)} className="grid size-11 place-items-center lg:hidden" aria-label="Buscar productos">
            <Search className="size-5" strokeWidth={1.8} />
          </button>
          <button
            type="button"
            onClick={() => setOpen(true)}
            data-cart-target="header"
            className={`relative grid size-11 place-items-center rounded-none transition-colors duration-200 hover:bg-white/30`}
            aria-label={`Abrir carrito, ${count} ${count === 1 ? "producto" : "productos"}`}
          >
            <ShoppingBag className="size-5" strokeWidth={1.8} />
            <AnimatePresence>
              {count > 0 && (
                <motion.span
                  key={count}
                  initial={{ scale: 0.4, opacity: 0 }}
                  animate={{ scale: 1, opacity: 1 }}
                  exit={{ scale: 0.4, opacity: 0 }}
                  transition={{ type: "spring", stiffness: 500, damping: 22 }}
                  className="absolute right-0.5 top-0.5 grid h-5 min-w-5 place-items-center rounded-none bg-sun px-1 text-[11px] font-bold text-ink"
                >
                  {count}
                </motion.span>
              )}
            </AnimatePresence>
          </button>
          <button
            type="button"
            className={`grid size-11 place-items-center rounded-none transition-colors duration-200 lg:hidden hover:bg-white/30`}
            onClick={() => setMenu((m) => !m)}
            aria-expanded={menu}
            aria-controls="mobile-menu"
            aria-label={menu ? "Cerrar menú" : "Abrir menú"}
          >
            {menu ? <X className="size-5" /> : <Menu className="size-5" />}
          </button>
        </div>
      </div>

      </div>
      <SearchPalette open={search} onClose={() => setSearch(false)} />
      <AnimatePresence>
        {menu && (
          <motion.nav
            id="mobile-menu"
            aria-label="Menú móvil"
            initial={{ opacity: 0, y: -12, scale: 0.98 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: -8, transition: { duration: 0.2 } }}
            transition={{ duration: 0.4, ease }}
            className="absolute inset-x-0 border-b border-ink bg-white lg:hidden"
          >
            <ul>
              {nav.map((n, i) => (
                <motion.li key={n.href} initial={{ opacity: 0, x: -10 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: 0.04 * i }}>
                  <Link
                    href={n.href}
                    onClick={() => setMenu(false)}
                    className="flex items-center justify-between rounded-2xl border-b border-line px-4 py-4 text-lg font-medium hover:bg-paper-2"
                  >
                    {n.label}
                  </Link>
                </motion.li>
              ))}
            </ul>
          </motion.nav>
        )}
      </AnimatePresence>
    </header>
    </>
  );
}

/** Barra simple para el panel de administración. */
function AdminBar() {
  return (
    <header className="sticky top-0 z-50 border-b border-line bg-white/90 backdrop-blur">
      <div className="mx-auto flex max-w-7xl items-center justify-between gap-4 px-4 py-3 sm:px-6">
        <a href="/" className="flex items-center gap-3">
          <Logo className="size-9" />
          <span className="font-display text-base">Envases 3G · Administración</span>
        </a>
        <nav className="flex gap-1 text-sm">
          {[
            ["/administracion/pedidos", "Pedidos"],
            ["/administracion/catalogo", "Catálogo"],
            ["/administracion/importar", "Importar precios"],
          ].map(([href, label]) => (
            <a key={href} href={href} className="rounded-none px-3 py-2 hover:bg-teal/10">
              {label}
            </a>
          ))}
        </nav>
      </div>
    </header>
  );
}
