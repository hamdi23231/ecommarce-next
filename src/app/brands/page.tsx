"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { FaTags } from "react-icons/fa6";

type Brand = { _id: string; name: string; image: string };

const features = [
  ["🚚", "Free Shipping", "On orders over 500 EGP"],
  ["↩️", "Easy Returns", "14-day return policy"],
  ["🛡", "Secure Payment", "100% secure checkout"],
  ["🎧", "24/7 Support", "Contact us anytime"],
];

export default function Brands() {
  const [brands, setBrands] = useState<Brand[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    fetch("https://ecommerce.routemisr.com/api/v1/brands?limit=100")
      .then((res) => {
        if (!res.ok) throw new Error("Could not load brands");
        return res.json();
      })
      .then((json) => setBrands(json.data))
      .catch((e: Error) => setError(e.message))
      .finally(() => setLoading(false));
  }, []);

  return (
    <div className="min-h-screen bg-gray-50 text-gray-900">
      <div className="bg-gradient-to-r from-violet-600 to-purple-400 text-white">
        <div className="mx-auto max-w-6xl px-4 pb-10 pt-6">
          <nav className="text-xs text-violet-100">
            <Link href="/">Home</Link> / <span className="text-white">Brands</span>
          </nav>
          <div className="mt-4 flex items-center gap-3">
            <span className="grid h-14 w-14 place-items-center rounded-2xl bg-white/20 text-2xl">
              <FaTags />
            </span>
            <div>
              <h1 className="text-3xl font-bold">Top Brands</h1>
              <p className="text-sm text-violet-100">Shop from your favorite brands</p>
            </div>
          </div>
        </div>
      </div>

      <div className="mx-auto max-w-6xl px-4 py-6">
        {loading && <p>Loading...</p>}
        {error && <p className="text-red-600">{error}</p>}

        <div className="grid grid-cols-2 gap-4 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-6">
          {brands.map((b) => (
            <div key={b._id} className="rounded-xl border border-gray-100 bg-white p-3 text-center shadow-sm transition hover:-translate-y-1 hover:shadow-lg">
              <div className="grid aspect-square place-items-center rounded-lg bg-gray-50 p-3">
                <img src={b.image} alt={b.name} loading="lazy" className="max-h-full max-w-full object-contain mix-blend-multiply" />
              </div>
              <p className="mt-3 truncate text-sm font-semibold">{b.name}</p>
            </div>
          ))}
        </div>
      </div>

      <div className="bg-green-50">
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