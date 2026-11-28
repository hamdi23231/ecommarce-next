"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { FaBorderAll, FaChevronLeft, FaChevronRight, FaList, FaMagnifyingGlass } from "react-icons/fa6";
 
import { ProductType } from "@/api/types/product.type";
import ProductCard from "../_components/ProductCard/ProductCard";

const API = "https://ecommerce.routemisr.com/api/v1";
const PER_PAGE = 12;

type Product = ProductType & {
  _id: string;
  title: string;
  price: number;
  priceAfterDiscount?: number;
  ratingsAverage: number;
  category?: { _id: string };
  brand?: { _id: string } | null;
};
type Option = { _id: string; name: string };

// loads every page of an endpoint
async function getAll<T>(path: string): Promise<T[]> {
  const all: T[] = [];
  let page = 1;
  let pages = 1;
  do {
    const res = await fetch(`${API}${path}?limit=40&page=${page}`);
    if (!res.ok) throw new Error("Could not load data");
    const json = await res.json();
    all.push(...json.data);
    pages = json.metadata?.numberOfPages ?? 1;
    page++;
  } while (page <= pages);
  return all;
}

const finalPrice = (p: Product) => p.priceAfterDiscount ?? p.price;

const sorters: Record<string, (a: Product, b: Product) => number> = {
  low: (a, b) => finalPrice(a) - finalPrice(b),
  high: (a, b) => finalPrice(b) - finalPrice(a),
  rating: (a, b) => b.ratingsAverage - a.ratingsAverage,
};

const priceChips = [
  { label: "Under 500", max: "500" },
  { label: "Under 1K", max: "1000" },
  { label: "Under 5K", max: "5000" },
  { label: "Under 10K", max: "10000" },
];

const features = [
  ["🚚", "Free Shipping", "On orders over 500 EGP"],
  ["↩️", "Easy Returns", "14-day return policy"],
  ["🛡", "Secure Payment", "100% secure checkout"],
  ["🎧", "24/7 Support", "Contact us anytime"],
];

// only one choice at a time: clicking it again removes it
const toggle = (list: string[], id: string) => (list.includes(id) ? [] : [id]);

function Checks({ title, options, selected, onToggle }: {
  title: string; options: Option[]; selected: string[]; onToggle: (id: string) => void;
}) {
  return (
    <fieldset>
      <legend className="mb-2 text-sm font-bold">{title}</legend>
      <div className="max-h-40 space-y-2 overflow-y-auto">
        {options.map((o) => (
          <label key={o._id} className="flex cursor-pointer items-center gap-2 text-sm text-gray-600">
            <input type="checkbox" className="accent-green-600" checked={selected.includes(o._id)} onChange={() => onToggle(o._id)} />
            {o.name}
          </label>
        ))}
      </div>
    </fieldset>
  );
}

export default function Shop() {
  const [products, setProducts] = useState<Product[]>([]);
  const [categories, setCategories] = useState<Option[]>([]);
  const [brands, setBrands] = useState<Option[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  const [search, setSearch] = useState("");
  const [cats, setCats] = useState<string[]>([]);
  const [brandIds, setBrandIds] = useState<string[]>([]);
  const [min, setMin] = useState("");
  const [max, setMax] = useState("");
  const [sort, setSort] = useState("");
  const [view, setView] = useState<"grid" | "list">("grid");
  const [page, setPage] = useState(1);

  useEffect(() => {
    Promise.all([getAll<Product>("/products"), getAll<Option>("/categories"), getAll<Option>("/brands")])
      .then(([p, c, b]) => {
        setProducts(p);
        setCategories(c);
        setBrands(b);
      })
      .catch((e: Error) => setError(e.message))
      .finally(() => setLoading(false));
  }, []);

  const filtered = products.filter(
    (p) =>
      p.title.toLowerCase().includes(search.trim().toLowerCase()) &&
      (!cats.length || cats.includes(p.category?._id ?? "")) &&
      (!brandIds.length || brandIds.includes(p.brand?._id ?? "")) &&
      (!min || finalPrice(p) >= Number(min)) &&
      (!max || finalPrice(p) <= Number(max))
  );
  if (sorters[sort]) filtered.sort(sorters[sort]);

  const pages = Math.max(1, Math.ceil(filtered.length / PER_PAGE));
  const visible = filtered.slice((page - 1) * PER_PAGE, page * PER_PAGE);

  // every filter change goes back to the first page
  const change = <T,>(set: (v: T) => void, value: T) => {
    set(value);
    setPage(1);
  };

  const goTo = (n: number) => {
    setPage(n);
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  const pageButton = "grid h-9 w-9 place-items-center rounded-lg border text-sm disabled:opacity-40";
  const field = "w-full rounded-lg border border-gray-200 px-2 py-1.5 text-sm outline-none focus:border-green-600";

  return (
    <div className="min-h-screen bg-white text-gray-900">
      <div className="mx-auto max-w-6xl p-4">
        <nav className="text-xs text-gray-500">
          <Link href="/">Home</Link> / <span className="font-semibold text-gray-900">Search Results</span>
        </nav>

        <label className="relative mt-3 block max-w-md">
          <FaMagnifyingGlass className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" />
          <input type="search" placeholder="Search for products..." value={search}
            onChange={(e) => change(setSearch, e.target.value)} className={`${field} py-2.5 pl-9`} />
        </label>

        <div className="mt-6 grid items-start gap-5 md:grid-cols-[210px_1fr]">
          <aside className="space-y-5 rounded-xl border border-gray-100 p-4 shadow-sm">
            <Checks title="Categories" options={categories} selected={cats} onToggle={(id) => { setBrandIds([]); change(setCats, toggle(cats, id)); }} />

            <div className="border-t pt-4">
              <p className="mb-2 text-sm font-bold">Price Range</p>
              <div className="grid grid-cols-2 gap-2">
                <label className="text-xs text-gray-500">Min (EGP)
                  <input type="number" min={0} placeholder="0" value={min} onChange={(e) => change(setMin, e.target.value)} className={field} />
                </label>
                <label className="text-xs text-gray-500">Max (EGP)
                  <input type="number" min={0} placeholder="No limit" value={max} onChange={(e) => change(setMax, e.target.value)} className={field} />
                </label>
              </div>
              <div className="mt-2 flex flex-wrap gap-2">
                {priceChips.map((c) => (
                  <button key={c.max} onClick={() => { setMin(""); change(setMax, c.max); }}
                    className={`rounded-full px-2.5 py-1 text-xs ${max === c.max && !min ? "bg-green-600 text-white" : "bg-gray-100 text-gray-600"}`}>
                    {c.label}
                  </button>
                ))}
              </div>
            </div>

            <div className="border-t pt-4">
              <Checks title="Brands" options={brands} selected={brandIds} onToggle={(id) => { setCats([]); change(setBrandIds, toggle(brandIds, id)); }} />
            </div>

            <button onClick={() => { setCats([]); setBrandIds([]); setMin(""); setMax(""); change(setSearch, ""); }}
              className="w-full rounded-lg bg-gray-100 py-2 text-sm">
              Clear filters
            </button>
          </aside>

          <main>
            <div className="mb-4 flex flex-wrap items-center justify-between gap-3">
              <div className="flex gap-1">
                <button aria-label="Grid view" aria-pressed={view === "grid"} onClick={() => setView("grid")}
                  className={`${pageButton} ${view === "grid" ? "bg-green-600 text-white" : ""}`}><FaBorderAll /></button>
                <button aria-label="List view" aria-pressed={view === "list"} onClick={() => setView("list")}
                  className={`${pageButton} ${view === "list" ? "bg-green-600 text-white" : ""}`}><FaList /></button>
              </div>
              <label className="flex items-center gap-2 text-sm text-gray-500">Sort by:
                <select value={sort} onChange={(e) => change(setSort, e.target.value)} className={field}>
                  <option value="">Relevance</option>
                  <option value="low">Price: Low to High</option>
                  <option value="high">Price: High to Low</option>
                  <option value="rating">Top Rated</option>
                </select>
              </label>
            </div>

            {loading && <p>Loading...</p>}
            {error && <p className="text-red-600">{error}</p>}
            {!loading && !error && visible.length === 0 && <p className="text-gray-500">No products found.</p>}

            <div className={view === "grid" ? "grid grid-cols-2 gap-3 lg:grid-cols-4" : "grid max-w-sm gap-3"}>
              {visible.map((p) => <ProductCard key={p._id} product={p} />)}
            </div>

            {pages > 1 && (
              <nav aria-label="Pagination" className="mt-8 flex flex-wrap justify-center gap-2">
                <button className={pageButton} aria-label="Previous page" disabled={page === 1} onClick={() => goTo(page - 1)}><FaChevronLeft /></button>
                {Array.from({ length: pages }, (_, i) => i + 1).map((n) => (
                  <button key={n} onClick={() => goTo(n)} aria-current={n === page ? "page" : undefined}
                    className={`${pageButton} ${n === page ? "bg-green-600 text-white" : ""}`}>{n}</button>
                ))}
                <button className={pageButton} aria-label="Next page" disabled={page === pages} onClick={() => goTo(page + 1)}><FaChevronRight /></button>
              </nav>
            )}
          </main>
        </div>
      </div>

      <div className="mt-8 bg-green-50">
        <div className="mx-auto grid max-w-6xl gap-4 p-4 sm:grid-cols-2 lg:grid-cols-4">
          {features.map(([icon, title, text]) => (
            <div key={title} className="flex items-center gap-3">
              <span className="grid h-10 w-10 shrink-0 place-items-center rounded-lg bg-white" aria-hidden="true">{icon}</span>
              <div>
                <p className="text-sm font-semibold">{title}</p>
                <p className="text-xs text-gray-500">{text}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}