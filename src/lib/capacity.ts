/** Capacidad en cc leída del nombre del producto ("Omega 200 cc Ambar" → 200). */
export function capacityOf(name: string): number | null {
  const m = name.toLowerCase().match(/(\d+(?:[.,]\d+)?)\s*(cc|ml|lts?|litros?|l)\b/);
  if (!m) return null;
  return parseFloat(m[1].replace(",", ".")) * (m[2].startsWith("l") ? 1000 : 1);
}

export const CAPACITIES = [
  { id: "30", label: "Hasta 30 cc", min: 0, max: 30 },
  { id: "100", label: "31 a 100 cc", min: 30, max: 100 },
  { id: "250", label: "101 a 250 cc", min: 100, max: 250 },
  { id: "500", label: "251 a 500 cc", min: 250, max: 500 },
  { id: "mas", label: "Más de 500 cc", min: 500, max: Infinity },
] as const;

export function inCapacity(name: string, id: string) {
  const range = CAPACITIES.find((c) => c.id === id);
  if (!range) return true;
  const cc = capacityOf(name);
  return cc !== null && cc > range.min && cc <= range.max;
}
