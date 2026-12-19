import Link from "next/link";
import { CASH_TIERS } from "@/lib/discounts";

/** Barra superior con el descuento máximo vigente. */
export function AnnouncementBar() {
  const top = CASH_TIERS[0];
  return (
    <div className="bg-ink text-white" role="region" aria-label="Descuentos">
      <p className="px-4 py-2 text-[13px] sm:px-6 lg:px-10">
        Hasta {top.percent}% de descuento en efectivo.{" "}
        <Link href="/como-comprar#descuentos" className="underline underline-offset-2 hover:no-underline">
          Ver descuentos
        </Link>
      </p>
    </div>
  );
}
