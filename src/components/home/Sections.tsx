"use client";
import Link from "next/link";
import { useSyncExternalStore } from "react";
import type { Card } from "@/lib/shop";
import { site, waLink } from "@/lib/site";
import { CAPACITIES } from "@/lib/capacity";
import { ProductCard } from "../ProductCard";
import { WhatsAppIcon } from "../icons";

/* ───────────────────────── Índice ───────────────────────── */
export type Rubro = { slug: string; name: string; count: number; image: string; subs: { slug: string; name: string; count: number }[] };

/** Índice completo del catálogo, como la primera hoja de una lista de precios. */
export function Rubros({ rubros }: { rubros: Rubro[] }) {
  const total = rubros.reduce((n, r) => n + r.count, 0);
  return (
    <section id="rubros" aria-label="Rubros" className="grid scroll-mt-[61px] overflow-hidden border-b border-ink sm:grid-cols-2 lg:grid-cols-4">
      {rubros.map((r) => (
        <div key={r.slug} className="-mb-px -mr-px flex flex-col border-b border-r border-ink">
          <Link href={`/productos?rubro=${r.slug}`} className="group flex items-center gap-4 p-4 outline-offset-[-4px] transition-colors hover:bg-sun sm:px-6">
            <img src={r.image} alt="" width={64} height={80} loading="lazy" className="h-20 w-16 shrink-0 bg-photo object-cover transition-transform duration-300 ease-out group-hover:-rotate-3 group-hover:scale-110" />
            <h2 className="text-xl font-semibold leading-tight tracking-tight">{r.name}</h2>
            <span className="ml-auto tabular-nums">{r.count}</span>
          </Link>
          {r.subs.length > 1 && (
            <ul className="hidden border-t border-line px-6 py-3 text-[15px] sm:block">
              {r.subs.map((s) => (
                <li key={s.slug}>
                  <Link href={`/productos?rubro=${r.slug}&cat=${s.slug}`} className="flex justify-between gap-3 py-1 text-ink-2 underline-offset-4 hover:text-ink hover:underline">
                    {s.name}
                    <span className="tabular-nums text-muted">{s.count}</span>
                  </Link>
                </li>
              ))}
            </ul>
          )}
        </div>
      ))}
      <Link href="/productos" className="-mb-px -mr-px flex min-h-28 items-end justify-between gap-4 border-b border-r border-ink bg-teal p-4 text-xl font-semibold leading-tight tracking-tight outline-offset-[-4px] transition-colors hover:bg-ink hover:text-white sm:p-6">
        Catálogo completo
        <span className="text-4xl tabular-nums">{total}</span>
      </Link>
    </section>
  );
}

/* ───────────────────────── Capacidad ───────────────────────── */
export function Capacities() {
  return (
    <nav aria-label="Buscar por capacidad" className="grid overflow-hidden grid-cols-2 border-b border-ink bg-sun sm:grid-cols-3 lg:grid-cols-6">
      <p className="-mb-px flex items-center border-b border-ink px-4 py-4 font-semibold sm:px-6 lg:pl-10">Por capacidad</p>
      {CAPACITIES.map((c) => (
        <Link key={c.id} href={`/productos?capacidad=${c.id}`} className="-mb-px -ml-px flex min-h-14 items-center border-b border-l border-ink px-4 outline-offset-[-4px] transition-colors hover:bg-ink hover:text-white sm:px-5">
          {c.label}
        </Link>
      ))}
    </nav>
  );
}

/* ───────────────────────── Destacados ───────────────────────── */
export function Featured({ products }: { products: Card[] }) {
  return (
    <section>
      <div className="flex items-baseline justify-between gap-4 px-4 pb-4 pt-10 sm:px-6 lg:px-10">
        <h2 className="text-2xl font-semibold tracking-tight">Los más elegidos</h2>
        <Link href="/productos" className="underline underline-offset-4 hover:no-underline">
          Ver todo
        </Link>
      </div>
      <div className="grid grid-cols-2 gap-px border-y border-ink bg-line md:grid-cols-4">
        {products.map((p) => (
          <ProductCard key={p.slug} p={p} />
        ))}
      </div>
    </section>
  );
}

/* ───────────────────────── Cómo comprar ───────────────────────── */
export function HowToBuy() {
  const steps = [
    { title: "Elegí tus productos", text: "Sumá el envase y la tapa al carrito." },
    { title: "Confirmá por WhatsApp", text: "Te respondemos con el stock y el total." },
    { title: "Retirá o recibí", text: `En ${site.address} o por envío.` },
  ];
  return (
    <section id="como-comprar" className="border-b border-ink bg-teal">
      <div className="px-4 py-10 sm:px-6 lg:px-10">
        <h1 className="text-3xl font-semibold tracking-tight sm:text-4xl">Cómo comprar</h1>
        <ol className="mt-10 grid gap-8 md:grid-cols-3">
          {steps.map(({ title, text }, i) => (
            <li key={title} className="traza relative pt-4">
              <h2 className="text-xl font-semibold">
                {i + 1}. {title}
              </h2>
              <p className="mt-2">{text}</p>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}

/* ───────────────────────── Local ───────────────────────── */
const noop = () => () => {};
function isOpenNow() {
  const now = new Date(new Date().toLocaleString("en-US", { timeZone: "America/Argentina/Buenos_Aires" }));
  const d = now.getDay();
  const h = now.getHours() + now.getMinutes() / 60;
  return (d >= 1 && d <= 5 && h >= 9 && h < 15) || (d === 6 && h >= 9 && h < 13);
}

export function Location() {
  const openNow = useSyncExternalStore(noop, isOpenNow, () => null);
  return (
    <section id="local" className="grid scroll-mt-[61px] lg:grid-cols-2">
      <div className="px-4 py-10 sm:px-6 lg:px-10">
        <h2 className="text-2xl font-semibold tracking-tight">{site.address}</h2>
        <p className="mt-1 text-ink-2">{site.city}</p>
        <dl className="mt-6 max-w-sm">
          {site.hours.map((h) => (
            <div key={h.days} className="flex justify-between gap-4 border-b border-line py-2.5">
              <dt>{h.days}</dt>
              <dd className="tabular-nums">{h.time}</dd>
            </div>
          ))}
        </dl>
        <p className="mt-3 min-h-6 font-medium text-teal-deep">{openNow === null ? "" : openNow ? "Ahora está abierto" : "Ahora está cerrado"}</p>
        <div className="mt-6 flex flex-wrap gap-2">
          <a href={`https://www.google.com/maps/dir/?api=1&destination=${encodeURIComponent(site.mapsQuery)}`} target="_blank" rel="noopener noreferrer" className="inline-flex min-h-12 items-center rounded-none bg-ink px-6 font-medium text-white transition-colors hover:bg-teal-deep">
            Cómo llegar
          </a>
          <a href={waLink()} target="_blank" rel="noopener noreferrer" className="inline-flex min-h-12 items-center gap-2 rounded-none border border-ink px-6 font-medium transition-colors hover:bg-paper-2">
            <WhatsAppIcon className="size-4" /> WhatsApp
          </a>
        </div>
      </div>
      <div className="relative min-h-[360px] border-t border-ink bg-paper-2 lg:border-l lg:border-t-0">
        <iframe title={`Mapa: ${site.address}, ${site.city}`} src={`https://www.google.com/maps?q=${encodeURIComponent(site.mapsQuery)}&z=16&output=embed`} className="absolute inset-0 size-full" loading="lazy" referrerPolicy="no-referrer-when-downgrade" />
      </div>
    </section>
  );
}
