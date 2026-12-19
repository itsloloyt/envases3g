"use client";
import { ViewTransition } from "react";
import Link from "next/link";
import { motion } from "motion/react";
import { Plus } from "lucide-react";
import { currency } from "@/lib/catalog";
import type { Card } from "@/lib/shop";
import { useCart } from "@/store/cart";
import { flyToCart } from "./FlyToCart";

export function ProductCard({ p, priority = false }: { p: Card; priority?: boolean }) {
  const add = useCart((s) => s.add);
  const single = p.variantCount === 1;

  return (
    <motion.article
      layout
      initial={false}
      animate={{ opacity: 1, scale: 1 }}
      exit={{ opacity: 0, scale: 0.96 }}
      transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
      className="group relative flex flex-col bg-white"
    >
      <Link href={`/productos/${p.slug}`} tabIndex={-1} aria-hidden className="relative block aspect-[3/4] overflow-hidden rounded-2xl bg-photo">
        <ViewTransition name={`foto-${p.slug}`} share="foto" default="none">
        <img
          src={p.image}
          alt=""
          width={600}
          height={800}
          loading={priority ? "eager" : "lazy"}
          decoding={priority ? "sync" : "auto"}
          className={`${priority ? "" : "entra "}size-full object-cover transition-transform duration-500 ease-out group-hover:scale-[1.04]`}
        />
        </ViewTransition>
        {!p.available && <span className="absolute left-3 top-3 rounded-md bg-ink px-2.5 py-1 text-xs font-medium text-white">Sin stock</span>}
      </Link>
      <div className="flex items-start justify-between gap-3 flex-1 px-4 pb-5 pt-3.5">
        <div className="min-w-0">
          <h3 className="line-clamp-2 text-[15px] font-medium leading-snug">
            <Link href={`/productos/${p.slug}`} className="after:absolute after:inset-0 after:content-['']">
              {p.name}
            </Link>
          </h3>
          <p className="mt-1.5 text-lg tabular-nums">
            {p.maxPrice !== p.price && <span className="text-muted">desde </span>}
            <span className="font-semibold">{currency(p.price)}</span>
          </p>
          {p.variantCount > 1 && <p className="mt-0.5 text-sm text-muted">{p.variantCount} opciones</p>}
        </div>
        {single && p.available && (
          <button
            type="button"
            onClick={(e) => {
              flyToCart(p.image, e.currentTarget.closest("article")?.querySelector("img") ?? null, p.name);
              add({ slug: p.slug, variantId: p.variantId, name: p.name, variantName: p.variantName, price: p.price, image: p.image, minQuantity: p.minQuantity, subcategory: p.subcategory }, p.minQuantity);
            }}
            className="relative z-10 grid size-11 shrink-0 place-items-center rounded-none border border-ink bg-white transition-colors duration-200 hover:border-ink hover:bg-ink hover:text-white active:scale-95"
            aria-label={`Agregar ${p.name} al carrito`}
          >
            <Plus className="size-4" />
          </button>
        )}
      </div>
    </motion.article>
  );
}
