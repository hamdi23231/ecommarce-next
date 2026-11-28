"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { FormEvent, useEffect, useState } from "react";
import { getCart } from "@/lib/cartApi";

const API = "https://ecommerce.routemisr.com/api/v1";

type Address = { _id?: string; name?: string; details: string; phone: string; city: string };
type Item = {
  count: number;
  price: number;
  product: { _id: string; title: string; imageCover: string };
};
type Method = "cash" | "online";

const features = [
  { icon: "🚚", title: "Free Shipping", text: "On orders over 500 EGP" },
  { icon: "↩️", title: "Easy Returns", text: "14-day return policy" },
  { icon: "🛡", title: "Secure Payment", text: "100% secure checkout" },
  { icon: "🎧", title: "24/7 Support", text: "Contact us anytime" },
];

const empty: Address = { city: "", details: "", phone: "" };
const money = (n: number) => n.toLocaleString("en-US");

async function api(path: string, body?: object) {
  const token = localStorage.getItem("token");
  if (!token) throw new Error("Please sign in first");
  const res = await fetch(API + path, {
    method: body ? "POST" : "GET",
    headers: { "Content-Type": "application/json", token },
    body: body ? JSON.stringify(body) : undefined,
  });
  const data = await res.json();
  if (!res.ok) throw new Error(data.message ?? "Request failed");
  return data;
}

const card = "overflow-hidden rounded-xl bg-white shadow-sm";
const head = "bg-gradient-to-r from-green-600 to-green-700 px-4 py-3 text-white";
const input = "mt-1 w-full rounded-lg border border-gray-200 px-3 py-2 text-sm outline-none focus:border-green-600";
const option = (active: boolean) =>
  `w-full rounded-lg border p-3 text-left ${active ? "border-green-600 bg-green-50" : "border-gray-200 bg-white"}`;

export default function Checkout() {
  const router = useRouter();
  const [cartId, setCartId] = useState("");
  const [items, setItems] = useState<Item[]>([]);
  const [total, setTotal] = useState(0);
  const [addresses, setAddresses] = useState<Address[]>([]);
  const [selected, setSelected] = useState("");
  const [form, setForm] = useState<Address>(empty);
  const [method, setMethod] = useState<Method>("cash");
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState("");

  useEffect(() => {
    getCart()
      .then((res) => {
        setCartId(res.cartId);
        setItems(res.data.products);
        setTotal(res.data.totalCartPrice);
      })
      .catch((e: Error) => setError(e.message));
    api("/addresses")
      .then((res) => setAddresses(res.data))
      .catch(() => setAddresses([]));
  }, []);

  const pickAddress = (a: Address) => {
    setSelected(a._id ?? "");
    setForm({ city: a.city, details: a.details, phone: a.phone });
  };

  const edit = (key: "city" | "details" | "phone", value: string) => {
    setSelected("");
    setForm((f) => ({ ...f, [key]: value }));
  };

  const placeOrder = async (e: FormEvent) => {
    e.preventDefault();
    setBusy(true);
    setError("");
    try {
      const body = { shippingAddress: form };
      if (method === "cash") {
        await api(`/orders/${cartId}`, body);
        window.dispatchEvent(new Event("cart-updated"));
        router.push("/allorders");
      } else {
        const res = await api(`/orders/checkout-session/${cartId}?url=${window.location.origin}`, body);
        router.push(res.session.url);
      }
    } catch (err) {
      setError(err instanceof Error ? err.message : "Something went wrong");
    } finally {
      setBusy(false);
    }
  };

  return (
    <div className="min-h-screen bg-gray-50 text-gray-900">
      <div className="mx-auto max-w-5xl p-4">
        <nav className="text-xs text-gray-500">
          <Link href="/">Home</Link> / <Link href="/cart">Cart</Link> /{" "}
          <span className="font-semibold text-gray-900">Checkout</span>
        </nav>

        <div className="mt-3 flex flex-wrap items-center justify-between gap-2">
          <div>
            <h1 className="text-2xl font-bold">🧾 Complete Your Order</h1>
            <p className="text-sm text-gray-500">Review your items and complete your purchase</p>
          </div>
          <Link href="/cart" className="text-sm text-green-600">← Back to Cart</Link>
        </div>

        {error && <div className="mt-4 rounded-lg bg-red-50 p-3 text-sm text-red-600">{error}</div>}

        <form onSubmit={placeOrder} className="mt-5 grid items-start gap-5 md:grid-cols-[1fr_300px]">
          <div className="space-y-4">
            <section className={card}>
              <header className={head}>
                <h2 className="font-semibold">🏠 Shipping Address</h2>
                <p className="text-xs text-green-100">Where should we deliver your order?</p>
              </header>
              <div className="space-y-3 p-4">
                {addresses.length > 0 && (
                  <>
                    <p className="text-sm font-semibold">Saved Addresses</p>
                    {addresses.map((a) => (
                      <button type="button" key={a._id} onClick={() => pickAddress(a)} className={option(selected === a._id)}>
                        <b className="text-sm">{a.name ?? a.city}</b>
                        <p className="text-xs text-gray-500">{a.details}</p>
                        <p className="text-xs text-gray-500">📞 {a.phone} · {a.city}</p>
                      </button>
                    ))}
                    <button
                      type="button"
                      onClick={() => { setSelected(""); setForm(empty); }}
                      className="w-full rounded-lg border border-dashed border-green-500 bg-green-50 p-3 text-left text-sm"
                    >
                      ➕ Use a different address
                    </button>
                  </>
                )}

                <div className="rounded-lg bg-blue-50 p-3 text-xs text-blue-700">
                  ℹ️ Please ensure your address is accurate for smooth delivery
                </div>

                <label className="block text-sm font-semibold">
                  City *
                  <input required className={input} placeholder="e.g. Cairo, Alexandria, Giza"
                    value={form.city} onChange={(e) => edit("city", e.target.value)} />
                </label>
                <label className="block text-sm font-semibold">
                  Street Address *
                  <textarea required rows={3} className={input} placeholder="Street name, building number, floor, apartment..."
                    value={form.details} onChange={(e) => edit("details", e.target.value)} />
                </label>
                <label className="block text-sm font-semibold">
                  Phone Number *
                  <input required type="tel" pattern="01[0125][0-9]{8}" title="Egyptian mobile number, 11 digits"
                    className={input} placeholder="01xxxxxxxxx"
                    value={form.phone} onChange={(e) => edit("phone", e.target.value)} />
                </label>
              </div>
            </section>

            <section className={card}>
              <header className={head}>
                <h2 className="font-semibold">💳 Payment Method</h2>
                <p className="text-xs text-green-100">Choose how you would like to pay</p>
              </header>
              <div className="space-y-3 p-4">
                <button type="button" onClick={() => setMethod("cash")} aria-pressed={method === "cash"} className={option(method === "cash")}>
                  <b className="text-sm">💵 Cash on Delivery {method === "cash" && "✓"}</b>
                  <p className="text-xs text-gray-500">Pay when your order arrives at your doorstep</p>
                </button>
                <button type="button" onClick={() => setMethod("online")} aria-pressed={method === "online"} className={option(method === "online")}>
                  <b className="text-sm">💳 Pay Online {method === "online" && "✓"}</b>
                  <p className="text-xs text-gray-500">Secure payment with Credit/Debit Card via Stripe</p>
                </button>
                <p className="rounded-lg bg-green-50 p-3 text-xs text-green-700">🛡 Secure &amp; Encrypted</p>
              </div>
            </section>
          </div>

          <aside className={`${card} md:sticky md:top-24`}>
            <header className={head}>
              <h2 className="font-semibold">Order Summary</h2>
              <p className="text-xs text-green-100">{items.length} products</p>
            </header>
            <div className="space-y-3 p-4 text-sm">
              <ul className="max-h-48 space-y-2 overflow-y-auto">
                {items.map((i) => (
                  <li key={i.product._id} className="flex items-center gap-2 rounded-lg bg-gray-50 p-2">
                    <img src={i.product.imageCover} alt={i.product.title} className="h-10 w-10 object-contain" />
                    <div className="min-w-0 flex-1">
                      <p className="truncate text-xs font-semibold">{i.product.title}</p>
                      <p className="text-xs text-gray-500">{i.count} × {money(i.price)} EGP</p>
                    </div>
                    <b>{money(i.count * i.price)}</b>
                  </li>
                ))}
              </ul>
              <div className="flex justify-between"><span>Subtotal</span><span>{money(total)} EGP</span></div>
              <div className="flex justify-between"><span>Shipping</span><span className="text-green-600">FREE</span></div>
              <div className="flex justify-between border-t pt-3 font-semibold">
                <span>Total</span><span className="text-lg text-green-600">{money(total)} EGP</span>
              </div>
              <button
                type="submit"
                disabled={busy || items.length === 0}
                className="w-full rounded-lg bg-green-600 py-2.5 font-semibold text-white hover:bg-green-700 disabled:opacity-40"
              >
                {busy ? "Processing..." : "Place Order"}
              </button>
            </div>
          </aside>
        </form>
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