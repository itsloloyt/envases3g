"use client";
import { useRef, useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import { currency } from "@/lib/catalog";
import { useCart } from "@/store/cart";
import { flyToCart } from "../FlyToCart";

export type BuilderOption = { id: string; name: string; price: number; available: boolean; minQuantity: number; image: string; bare: boolean };
export type BuilderBottle = { slug: string; name: string; subcategory: string; options: BuilderOption[] };

/** Lista de precios viva: al pasar por cada tapa cambia la foto del envase. */
export function Builder({ bottles }: { bottles: BuilderBottle[] }) {
  const add = useCart((s) => s.add);
  const stage = useRef<HTMLDivElement>(null);
  const [index, setIndex] = useState(0);
  const [chosen, setChosen] = useState(bottles[0].options[0].id);
  const [hover, setHover] = useState<string | null>(null);
  const bottle = bottles[index];
  const option = bottle.options.find((o) => o.id === chosen) ?? bottle.options[0];
  const shown = bottle.options.find((o) => o.id === hover) ?? option;

  function chooseBottle(i: number) {
    const same = bottles[i].options.find((o) => o.name === option.name);
    setIndex(i);
    setHover(null);
    setChosen((same ?? bottles[i].options[0]).id);
  }

  function addToCart() {
    flyToCart(option.image, stage.current, bottle.name);
    add({ slug: bottle.slug, variantId: option.id, name: bottle.name, variantName: option.name, price: option.price, image: option.image, minQuantity: option.minQuantity, subcategory: bottle.subcategory }, option.minQuantity);
  }

  return (
    <section aria-label="Armá tu envase" className="border-b border-ink lg:grid lg:grid-cols-2">
      <div ref={stage} className="sticky top-[61px] z-10 h-[42svh] overflow-hidden border-b border-ink bg-photo lg:relative lg:top-0 lg:z-0 lg:h-auto lg:min-h-[640px] lg:border-b-0 lg:border-r">
        <AnimatePresence initial={false}>
          <motion.img
            key={shown.image}
            src={shown.image}
            alt={`${bottle.name}, ${shown.name}`}
            width={900}
            height={1200}
            fetchPriority="high"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0, transition: { duration: 0.2, delay: 0.15 } }}
            transition={{ duration: 0.25 }}
            className="absolute inset-0 size-full object-cover object-[50%_32%]"
          />
        </AnimatePresence>
      </div>

      <div className="flex flex-col">
        <h1 className="text-balance px-4 pb-5 pt-6 text-2xl font-semibold leading-tight tracking-tight sm:px-6 lg:px-10 lg:pt-9 lg:text-[2rem]">
          Envases de vidrio y plástico, con la tapa que elijas.
        </h1>
        <div role="group" aria-label="Envase" className="grid grid-cols-3 border-y border-ink">
          {bottles.map((b, i) => (
            <button
              key={b.slug}
              type="button"
              onClick={() => chooseBottle(i)}
              aria-pressed={i === index}
              className={`min-h-13 border-ink px-2 text-sm font-medium leading-tight outline-offset-[-4px] transition-colors not-first:border-l ${i === index ? "bg-ink text-white" : "hover:bg-paper-2"}`}
            >
              {b.name}
            </button>
          ))}
        </div>
        <ul className="grid flex-1 content-start sm:grid-cols-2" onPointerLeave={() => setHover(null)}>
          {bottle.options.map((o) => (
            <li key={o.id} className="border-b border-line sm:odd:border-r">
              <button
                type="button"
                onClick={() => setChosen(o.id)}
                onPointerEnter={(e) => e.pointerType === "mouse" && setHover(o.id)}
                aria-pressed={o.id === option.id}
                className={`flex min-h-11 w-full items-center justify-between gap-3 px-4 py-2 text-left text-[15px] outline-offset-[-3px] sm:px-6 lg:pl-10 lg:pr-5 sm:[li:nth-child(even)>&]:pl-5 ${o.id === option.id ? "bg-sun font-semibold" : "hover:bg-paper-2"} ${o.available ? "" : "text-muted"}`}
              >
                <span>{o.name}</span>
                <span className="shrink-0 tabular-nums">{o.available ? currency(o.price) : "Sin stock"}</span>
              </button>
            </li>
          ))}
        </ul>
        <button
          type="button"
          onClick={addToCart}
          disabled={!option.available}
          className="sticky bottom-[84px] z-10 flex min-h-16 items-center justify-between border-b lg:static lg:border-b-0 gap-4 border-t border-ink bg-teal px-4 text-left font-semibold outline-offset-[-4px] transition-colors hover:bg-ink hover:text-white disabled:opacity-60 sm:px-6 lg:px-10"
        >
          <span>Agregar al carrito</span>
          <span className="text-2xl tabular-nums">{currency(option.price)}</span>
        </button>
      </div>
    </section>
  );
}
