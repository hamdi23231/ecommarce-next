"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { clearCart, getCart, removeItem, updateCount } from "@/lib/cartApi";

type CartItem = {
  count: number;
  price: number;
  product: {
    _id: string;
    title: string;
    imageCover: string;
    category?: { name: string };
  };
};

type CartResponse = {
  data: { products: CartItem[]; totalCartPrice: number };
};

const features = [
  { icon: "🚚", title: "Free Shipping", text: "On orders over 500 EGP" },
  { icon: "↩️", title: "Easy Returns", text: "14-day return policy" },
  { icon: "🛡", title: "Secure Payment", text: "100% secure checkout" },
  { icon: "🎧", title: "24/7 Support", text: "Contact us anytime" },

];

const money = (n: number): string => n.toLocaleString("en-US");

export default function ShoppingCart() {
  const [items, setItems] = useState<CartItem[]>([]);
  const [subtotal, setSubtotal] = useState(0);
  const [loading, setLoading] = useState(true);
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState("");

  const run = async (action: () => Promise<CartResponse>) => {
    setBusy(true);
    setError("");
    try {
      const res = await action();
      setItems(res.data.products);
      setSubtotal(res.data.totalCartPrice);
    } catch (e) {
      setError(e instanceof Error ? e.message : "Something went wrong");
    } finally {
      setBusy(false);
      setLoading(false);
    }
  };

  const clearAll = async () => {
    if (!window.confirm("Remove all items from your cart?")) return;
    setBusy(true);
    setError("");
    try {
      await clearCart();
      setItems([]);
      setSubtotal(0);
    } catch (e) {
      setError(e instanceof Error ? e.message : "Something went wrong");
    } finally {
      setBusy(false);
    }
  };

  useEffect(() => {
    getCart()
      .then((res: CartResponse) => {
        setItems(res.data.products);
        setSubtotal(res.data.totalCartPrice);
      })
      .catch((e: Error) => setError(e.message))
      .finally(() => setLoading(false));
  }, []);

  const count = items.reduce((sum, i) => sum + i.count, 0);
  const countLabel = `${count} ${count === 1 ? "item" : "items"}`;

  return (
    <div className="min-h-screen bg-gray-50 text-gray-900">
      <div className="mx-auto max-w-5xl p-4">
        <nav className="text-xs text-gray-500">
          <Link href="/">Home</Link> / <span className="font-semibold text-gray-900">Shopping Cart</span>
        </nav>

        <h1 className="mt-3 flex items-center gap-2 text-2xl font-bold">
          <span className="rounded-lg bg-green-600 px-2 py-1 text-xl" aria-hidden="true">🛒</span>
          Shopping Cart
        </h1>
        <p className="mt-1 text-sm text-gray-500">
          You have <b className="text-green-600">{countLabel}</b> in your cart
        </p>

        <div className="mt-6 grid items-start gap-5 md:grid-cols-[1fr_292px]">
          <section className="grid gap-3">
            {error && <div className="rounded-xl bg-red-50 p-4 text-red-600">{error}</div>}
            {loading && <div className="rounded-xl bg-white p-4 shadow-sm">Loading...</div>}
            {!loading && !error && items.length === 0 && (
              <div className="rounded-xl bg-white p-4 shadow-sm">Your cart is empty.</div>
            )}

            {items.map((item) => (
              <article key={item.product._id} className="flex gap-4 rounded-xl bg-white p-3 shadow-sm">
                <div className="shrink-0">
                  <div className="grid h-20 w-20 place-items-center rounded-lg bg-gray-100 text-[11px] text-gray-400">
                    <img src={item.product.imageCover} alt={item.product.title} className="h-full w-full object-contain" />
                  </div>
                  <span className="ml-auto mt-2 table rounded-full bg-green-500 px-2 py-0.5 text-[10px] text-white">
                    ✓ In Stock
                  </span>
                </div>

                <div className="min-w-0 flex-1">
                  <h3 className="font-semibold">{item.product.title}</h3>
                  <div className="mt-1 text-xs text-gray-500">
                    <span className="mr-2 rounded-full bg-green-50 px-2 py-0.5 text-green-700">
                      {item.product.category?.name}
                    </span>
                    SKU: {item.product._id.slice(-6).toUpperCase()}
                  </div>
                  <p className="mt-2">
                    <b className="text-green-600">{money(item.price)} EGP</b>{" "}
                    <span className="text-xs text-gray-500">per unit</span>
                  </p>

                  <div className="mt-2 flex items-center justify-between gap-3">
                    <div className="flex items-center gap-3 rounded-lg bg-gray-50 p-0.5">
                      <button
                        onClick={() => run(() => updateCount(item.product._id, item.count - 1))}
                        disabled={busy || item.count === 1}
                        aria-label="Decrease quantity"
                        className="h-7 w-7 rounded-md bg-white disabled:cursor-not-allowed disabled:opacity-40"
                      >
                        −
                      </button>
                      <span className="text-sm font-semibold">{item.count}</span>
                      <button
                        onClick={() => run(() => updateCount(item.product._id, item.count + 1))}
                        disabled={busy}
                        aria-label="Increase quantity"
                        className="h-7 w-7 rounded-md bg-green-600 text-white hover:bg-green-700"
                      >
                        +
                      </button>
                    </div>

                    <div className="flex items-center gap-3 text-right">
                      <div>
                        <div className="text-xs text-gray-500">Total</div>
                        <b className="text-lg">{money(item.price * item.count)}</b>{" "}
                        <span className="text-xs text-gray-500">EGP</span>
                      </div>
                      <button
                        onClick={() => run(() => removeItem(item.product._id))}
                        disabled={busy}
                        aria-label={`Remove ${item.product.title}`}
                        className="rounded-lg border border-red-200 bg-red-50 px-2 py-1 hover:bg-red-100"
                      >
                        🗑
                      </button>
                    </div>
                  </div>
                </div>
              </article>
            ))}

            <div className="mt-2 flex items-center justify-between border-t border-gray-200 pt-4 text-sm">
              <Link href="/" className="text-green-600 hover:underline">← Continue Shopping</Link>
              {items.length > 0 && (
                <button onClick={clearAll} disabled={busy} className="text-gray-400 hover:text-red-500 disabled:opacity-40">
                  🗑 Clear all items
                </button>
              )}
            </div>
          </section>

          <aside className="overflow-hidden rounded-xl bg-white shadow-sm md:sticky md:top-4">
            <header className="bg-gradient-to-r from-green-600 to-green-700 px-4 py-3 text-white">
              <h2 className="font-semibold">Order Summary</h2>
              <p className="text-xs text-green-100">{countLabel} in your cart</p>
            </header>

            <div className="space-y-3 p-4 text-center text-sm">
              {items.length > 0 && (
                <div className="flex gap-3 rounded-lg bg-green-50 p-3 text-left text-green-700">
                  <span>🚚</span>
                  <div><b>Free Shipping!</b><br />You qualify for free delivery</div>
                </div>
              )}
              <div className="flex justify-between">
                <span>Subtotal</span><span>{money(subtotal)} EGP</span>
              </div>
              <div className="flex justify-between">
                <span>Shipping</span><span className="text-green-600">FREE</span>
              </div>
              <div className="flex items-center justify-between border-t pt-3">
                <span className="font-semibold">Total</span>
                <span>
                  <b className="text-xl">{money(subtotal)}</b>{" "}
                  <span className="text-xs text-gray-500">EGP</span>
                </span>
              </div>

              <button className="w-full rounded-lg border border-dashed border-gray-300 py-2 hover:bg-gray-50">
                🏷 Apply Promo Code
              </button>
              {items.length > 0 && (
  <Link
    href="/checkout"
    className="block w-full rounded-lg bg-green-600 py-2.5 font-semibold text-white hover:bg-green-700"
  >
    🔒 Secure Checkout
  </Link>
)}
              <p className="text-xs text-gray-500">🛡 Secure Payment | 🚚 Fast Delivery</p>
              <Link href="/" className="block text-green-600">← Continue Shopping</Link>
            </div>
          </aside>
        </div>
      </div>

      <div className="mt-8 bg-green-50">
        <div className="mx-auto grid max-w-5xl gap-4 p-4 sm:grid-cols-2 lg:grid-cols-4">
          {features.map((f) => (
            <div key={f.title} className="flex items-center gap-3">
              <span className="grid h-10 w-10 shrink-0 place-items-center rounded-lg bg-white" aria-hidden="true">
                {f.icon}
              </span>
              <div>
                <p className="text-sm font-semibold">{f.title}</p>
                <p className="text-xs text-gray-500">{f.text}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}