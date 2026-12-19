import { getCatalog } from "@/lib/catalog-server";
import { categories, type Product } from "@/lib/catalog";
import { fixName, subcategories, toCard } from "@/lib/shop";
import { photoFor } from "@/lib/accessories";
import { Builder, type BuilderBottle } from "@/components/home/Builder";
import { Discounts } from "@/components/home/Discounts";
import { Capacities, Featured, Location, Rubros, type Rubro } from "@/components/home/Sections";

export const revalidate = 3600;

// Envases del armador: los que tienen foto propia con casi todas sus tapas.
const BUILDER = [
  "venecia-250-cc-fume",
  "body-60-cc-ambar",
  "heaven-50-cc-cristal-pet",
];

const FEATURED = [
  "omega-200-cc-ambar",
  "heaven-200-ml-cristal",
  "gotero-colirio-vidrio-premium-ambar",
  "frasco-vidrio-hexagonal-190-cc",
  "perfumero-decant-10-ml-de-vidrio-con-spray-enfundados",
  "pote-vidrio-recto-glass-jar-15cc",
  "vaso-vidrio-tennesse-ambar",
  "frasco-round-vidrio-de-30-ml-satinado",
];

// Un producto representativo por rubro, en el orden en que se muestran.
const RUBRO_COVER: Record<string, string> = {
  "cosmetica-y-farmacia": "gotero-vidrio-ambar-30cc-con-pipeta",
  plastico: "body-125-cc-ambar",
  "frascos-y-botellas-de-vidrio": "botella-bells-375cc-con-corcho",
  "esencias-y-difusores": "difusor-vidrio-cilindrico-de-150-ml",
  accesorios: "valvula-crema-rosca-24",
  alimentos: "especiero-200cc-a038",
  "combos-y-kits": "combo-difusor-ambiental",
};
const ORDER = Object.keys(RUBRO_COVER);

function toBottle(p: Product): BuilderBottle {
  const seen = new Set<string>();
  const options = p.variants
    .map((v) => ({ v, photo: photoFor(p, v) }))
    // Solo opciones con foto real de esa combinación; primero las que tienen stock.
    .filter(({ photo }) => photo.exact)
    .sort((a, b) => Number(b.v.available) - Number(a.v.available))
    .filter(({ photo }) => !seen.has(photo.src) && seen.add(photo.src))
    .map(({ v, photo }) => ({ id: v.id, name: v.name, price: v.price, available: v.available, minQuantity: v.minQuantity, image: photo.src, bare: /solo envase/i.test(v.name) }));
  // Arranca con una tapa puesta; el envase solo queda al final.
  options.sort((a, b) => Number(a.bare) - Number(b.bare) || a.name.localeCompare(b.name, "es"));
  return { slug: p.slug, name: p.name, subcategory: p.subcategory, options };
}

export default async function Home() {
  const products = await getCatalog();
  const bySlug = new Map(products.map((p) => [p.slug, p]));

  const bottles = BUILDER.flatMap((slug) => {
    const p = bySlug.get(slug);
    const bottle = p && toBottle(p);
    return bottle && bottle.options.length ? [bottle] : [];
  });
  const rubros: Rubro[] = [...categories]
    .sort((a, b) => ORDER.indexOf(a.slug) - ORDER.indexOf(b.slug))
    .map((c) => {
      const inRubro = products.filter((p) => p.category === c.slug);
      const subs = subcategories
        .filter((s) => s.category === c.slug)
        .map((s) => ({ slug: s.slug, name: fixName(s.name), count: inRubro.filter((p) => p.subcategory === s.slug).length }))
        .filter((s) => s.count > 0);
      return { slug: c.slug, name: c.name, count: inRubro.length, image: `/portadas/${RUBRO_COVER[c.slug]}.webp`, subs };
    });
  const featured = FEATURED.flatMap((s) => (bySlug.has(s) ? [toCard(bySlug.get(s)!)] : []));

  return (
    <>
      {bottles.length > 0 && <Builder bottles={bottles} />}
      <Capacities />
      <Rubros rubros={rubros} />
      <Featured products={featured.length ? featured : products.slice(0, 8).map(toCard)} />
      <Discounts />
      <Location />
    </>
  );
}
