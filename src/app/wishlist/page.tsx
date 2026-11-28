"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { FaCartShopping, FaHeart, FaTrash } from "react-icons/fa6";
import { addToCart } from "@/lib/cartApi";

const API = "https://ecommerce.routemisr.com/api/v1/wishlist";

type Product = {
  _id: string;
  title: string;
  imageCover: string;
  price: number;
  priceAfterDiscount?: number;
  quantity: number;
  category?: { name: string };
};

const money = (n: number) => n.toLocaleString("en-US");
const errorText = (e: unknown) => (e instanceof Error ? e.message : "Something went wrong");

async function request(path = "", method = "GET") {
  const token = localStorage.getItem("token");
  if (!token) throw new Error("Please sign in first");
  const res = await fetch(API + path, { method, headers: { token } });
  const data = await res.json();
  if (!res.ok) throw new Error(data.message ?? "Request failed");
  return data;
}

export default function Wishlist() {
  const [items, setItems] = useState<Product[]>([]);
  const [loading, setLoading] = useState(true);
  const [busyId, setBusyId] = useState("");
  const [addedId, setAddedId] = useState("");
  const [error, setError] = useState("");

  useEffect(() => {
    request()
      .then((res) => setItems(res.data))
      .catch((e) => setError(errorText(e)))
      .finally(() => setLoading(false));
  }, []);

  const run = async (id: string, action: () => Promise<void>) => {
    setBusyId(id);
    setError("");
    try {
      await action();
    } catch (e) {
      setError(errorText(e));
    } finally {
      setBusyId("");
    }
  };

  const add = (id: string) =>
    run(id, async () => {
      await addToCart(id);
      setAddedId(id);
    });

  const remove = (id: string) =>
    run(id, async () => {
      await request(`/${id}`, "DELETE");
      setItems((list) => list.filter((p) => p._id !== id));
      window.dispatchEvent(new Event("auth-changed")); // refresh the navbar count
    });

  const columns = "md:grid md:grid-cols-[1fr_130px_130px_180px] md:items-center md:gap-4";

  return (
    <div className="min-h-screen bg-gray-50 text-gray-900">
      <div className="border-b border-gray-100 bg-white">
        <div className="mx-auto max-w-6xl px-4 py-5">
          <nav className="text-xs text-gray-500">
            <Link href="/">Home</Link> / <span className="font-semibold text-gray-900">Wishlist</span>
          </nav>
          <div className="mt-3 flex items-center gap-3">
            <span className="grid h-11 w-11 place-items-center rounded-xl bg-red-50 text-xl text-red-500">
              <FaHeart />
            </span>
            <div>
              <h1 className="text-2xl font-bold">My Wishlist</h1>
              <p className="text-sm text-gray-500">{items.length} {items.length === 1 ? "item" : "items"} saved</p>
            </div>
          </div>
        </div>
      </div>

      <div className="mx-auto max-w-6xl px-4 py-6">
        {error && <p className="mb-3 rounded-lg bg-red-50 p-3 text-sm text-red-600">{error}</p>}
        {loading && <p>Loading...</p>}
        {!loading && !error && items.length === 0 && (
          <p className="rounded-xl bg-white p-4">Your wishlist is empty.</p>
        )}

        {items.length > 0 && (
          <div className="overflow-hidden rounded-xl border border-gray-100 bg-white">
            <div className={`hidden bg-gray-50 px-4 py-3 text-sm text-gray-500 ${columns}`}>
              <span>Product</span>
              <span className="text-center">Price</span>
              <span className="text-center">Status</span>
              <span className="text-center">Actions</span>
            </div>

            {items.map((p) => (
              <div key={p._id} className={`space-y-3 border-t border-gray-100 p-4 md:space-y-0 ${columns}`}>
                <div className="flex min-w-0 items-center gap-3">
                  <img src={p.imageCover} alt={p.title} className="h-16 w-16 shrink-0 rounded-lg border border-gray-100 object-contain p-1" />
                  <div className="min-w-0">
                    <p className="text-sm font-semibold">{p.title}</p>
                    <p className="text-xs text-gray-500">{p.category?.name}</p>
                  </div>
                </div>

                <div className="text-sm md:text-center">
                  <b>{money(p.priceAfterDiscount ?? p.price)} EGP</b>
                  {p.priceAfterDiscount && (
                    <p className="text-xs text-gray-400 line-through">{money(p.price)} EGP</p>
                  )}
                </div>

                <div className="md:text-center">
                  <span className={`rounded-full px-2 py-1 text-xs ${p.quantity > 0 ? "bg-green-50 text-green-600" : "bg-red-50 text-red-600"}`}>
                    ● {p.quantity > 0 ? "In Stock" : "Out of Stock"}
                  </span>
                </div>

                <div className="flex items-center gap-2 md:justify-center">
                  <button onClick={() => add(p._id)} disabled={busyId === p._id || p.quantity === 0}
                    className="flex items-center gap-2 rounded-lg bg-green-600 px-4 py-2 text-sm font-semibold text-white hover:bg-green-700 disabled:opacity-50">
                    <FaCartShopping /> {addedId === p._id ? "Added ✓" : "Add to Cart"}
                  </button>
                  <button onClick={() => remove(p._id)} disabled={busyId === p._id} aria-label={`Remove ${p.title}`}
                    className="grid h-9 w-9 place-items-center rounded-lg border border-gray-200 text-gray-500 hover:text-red-500 disabled:opacity-50">
                    <FaTrash />
                  </button>
                </div>
              </div>
            ))}
          </div>
        )}

        <Link href="/" className="mt-6 inline-block text-sm text-gray-500 hover:text-green-600">← Continue Shopping</Link>
      </div>
    </div>
  );
}
