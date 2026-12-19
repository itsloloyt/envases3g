import { percentFor } from "@/lib/discounts";

const UNITS = [20, 50, 100, 200];

/** Tabla de descuentos vigentes por cantidad y forma de pago. */
export function Discounts() {
  const rows = [
    { method: "efectivo", label: "Efectivo", note: "retirando en el local" },
    { method: "transferencia", label: "Transferencia", note: "con retiro o envío" },
  ] as const;
  return (
    <section id="descuentos" className="scroll-mt-[61px] border-b border-ink bg-paper-2 px-4 py-10 sm:px-6 lg:px-10">
      <h2 className="text-2xl font-semibold tracking-tight">Descuentos por cantidad</h2>
      <table className="mt-6 w-full table-fixed border-collapse text-left tabular-nums">
        <thead>
          <tr className="border-b border-ink align-bottom text-sm">
            <th scope="col" className="w-[34%] pb-2 font-normal">
              Desde
            </th>
            {UNITS.map((u) => (
              <th key={u} scope="col" className="pb-2 font-normal">
                {u} u.
              </th>
            ))}
          </tr>
        </thead>
        <tbody>
          {rows.map((r) => (
            <tr key={r.method} className="border-b border-line">
              <th scope="row" className="py-4 pr-2 text-left font-semibold leading-tight">
                {r.label}
                <span className="mt-1 block text-sm font-normal text-muted">{r.note}</span>
              </th>
              {UNITS.map((u) => {
                const percent = percentFor(u, r.method);
                return (
                  <td key={u} className={`text-xl font-semibold sm:text-4xl ${percent ? "" : "text-muted"}`}>
                    {percent ? `${percent}%` : <span aria-label="sin descuento">–</span>}
                  </td>
                );
              })}
            </tr>
          ))}
        </tbody>
      </table>
    </section>
  );
}
