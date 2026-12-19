"use client";
import { usePathname } from "next/navigation";
import { waLink } from "@/lib/site";
import { WhatsAppIcon } from "./icons";

export function WhatsAppFab() {
  const pathname = usePathname();
  if (pathname.startsWith("/administracion")) return null;
  return (
    <a
      href={waLink("Hola Envases 3G! Quería hacer una consulta.")}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Escribinos por WhatsApp"
      className="fixed bottom-5 right-5 z-40 hidden size-14 lg:grid place-items-center rounded-none bg-[#25D366] text-white transition-transform duration-200 hover:scale-105 active:scale-95"
    >
      <WhatsAppIcon className="relative size-7" />
    </a>
  );
}
