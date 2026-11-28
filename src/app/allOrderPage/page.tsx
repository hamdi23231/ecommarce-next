"use client";

import Link from "next/link";
import { useEffect, useState } from "react";

type Order = {
  _id: string;
  id: number;
  createdAt: string;
  isDelivered: boolean;
  paymentMethodType: "cash" | "card";
  totalOrderPrice: number;
  shippingPrice: number;
  shippingAddress?: { city: string; details: string; phone: string };
  cartItems: {
    _id: string;
    count: number;
    price: number;
    product: { title: string; imageCover: string };
  }[];
};

const money = (n: number) => n.toLocaleString("en-US");
const date = (d: string) =>
  new Date(d).toLocaleDateString("en-US", { month: "short", day: "numeric", year: "numeric" });

async function fetchOrders(): Promise<Order[]> {
  const token = localStorage.getItem("token");
  if (!token) throw new Error("Please sign in first");
  // the user id is inside the token payload
  const payload = token.split(".")[1].replace(/-/g, "+").replace(/_/g, "/");
  const { id } = JSON.parse(atob(payload));
  const res = await fetch(`https://ecommerce.routemisr.com/api/v1/orders/user/${id}`);
  const data = await res.json();
  if (!res.ok) throw new Error(data.message ?? "Request failed");
  return data;
}

export default function Orders() {
  const [orders, setOrders] = useState<Order[]>([]);
  const [openId, setOpenId] = useState("");
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    fetchOrders()
      .then(setOrders)
      .catch((e: Error) => setError(e.message))
      .finally(() => setLoading(false));
  }, []);

  return (
    <div className="min-h-screen bg-gray-50 text-gray-900">
      <div className="mx-auto max-w-4xl p-4">
        <nav className="text-xs text-gray-500">
          <Link href="/">Home</Link> / <span className="font-semibold text-gray-900">My Orders</span>
        </nav>

        <div className="mt-3 flex flex-wrap items-center justify-between gap-3">
          <div className="flex items-center gap-3">
            <span className="grid h-11 w-11 place-items-center rounded-xl bg-green-600 text-xl">📦</span>
            <div>
              <h1 className="text-2xl font-bold">My Orders</h1>
              <p className="text-xs text-gray-500">Track and manage your {orders.length} orders</p>
            </div>
          </div>
          <Link href="/" className="text-sm text-green-600">🛍 Continue Shopping</Link>
        </div>

        <div className="mt-5 space-y-3">
          {loading && <p className="rounded-xl bg-white p-4">Loading...</p>}
          {error && <p className="rounded-xl bg-red-50 p-4 text-red-600">{error}</p>}
          {!loading && !error && orders.length === 0 && (
            <p className="rounded-xl bg-white p-4">You have no orders yet.</p>
          )}

          {orders.map((order) => {
            const open = openId === order._id;
            const count = order.cartItems.reduce((s, i) => s + i.count, 0);
            const subtotal = order.cartItems.reduce((s, i) => s + i.price * i.count, 0);

            return (
              <article key={order._id} className={`overflow-hidden rounded-xl border bg-white ${open ? "border-green-200" : "border-gray-100"}`}>
                <div className="flex gap-4 p-4">
                  <div className="relative h-16 w-16 shrink-0">
                    <img src={order.cartItems[0]?.product.imageCover} alt="" className="h-full w-full rounded-lg border object-contain p-1" />
                    {order.cartItems.length > 1 && (
                      <span className="absolute -right-2 -top-2 rounded-full bg-gray-900 px-1.5 py-0.5 text-[10px] text-white">
                        +{order.cartItems.length - 1}
                      </span>
                    )}
                  </div>

                  <div className="min-w-0 flex-1">
                    <span className={`rounded-full px-2 py-0.5 text-[11px] ${order.isDelivered ? "bg-green-100 text-green-700" : "bg-amber-100 text-amber-700"}`}>
                      {order.isDelivered ? "✓ Delivered" : "🕒 Processing"}
                    </span>
                    <h2 className="mt-1 font-bold"># {order.id}</h2>
                    <p className="text-xs text-gray-500">
                      📅 {date(order.createdAt)} · 🧾 {count} {count === 1 ? "item" : "items"} · 📍 {order.shippingAddress?.city ?? "-"}
                    </p>
                    <p className="mt-2">
                      <b className="text-xl">{money(order.totalOrderPrice)}</b>{" "}
                      <span className="text-xs text-gray-500">EGP</span>
                    </p>
                  </div>

                  <div className="flex flex-col items-end justify-between">
                    <span title={order.paymentMethodType === "cash" ? "Cash on delivery" : "Card"} className="rounded-lg bg-gray-100 px-2 py-1">
                      {order.paymentMethodType === "cash" ? "💵" : "💳"}
                    </span>
                    <button
                      onClick={() => setOpenId(open ? "" : order._id)}
                      aria-expanded={open}
                      className={`rounded-lg px-3 py-1.5 text-sm ${open ? "bg-green-600 text-white" : "bg-gray-100"}`}
                    >
                      {open ? "Hide ▲" : "Details ▼"}
                    </button>
                  </div>
                </div>

                {open && (
                  <div className="space-y-3 border-t bg-gray-50 p-4">
                    <h3 className="text-sm font-semibold">🧾 Order Items</h3>
                    {order.cartItems.map((i) => (
                      <div key={i._id} className="flex items-center gap-3 rounded-lg bg-white p-2">
                        <img src={i.product.imageCover} alt={i.product.title} className="h-10 w-10 object-contain" />
                        <div className="min-w-0 flex-1">
                          <p className="truncate text-sm">{i.product.title}</p>
                          <p className="text-xs text-gray-500">{i.count} × {money(i.price)} EGP</p>
                        </div>
                        <b className="text-sm">{money(i.count * i.price)} EGP</b>
                      </div>
                    ))}

                    <div className="grid gap-3 sm:grid-cols-2">
                      <div className="rounded-lg bg-white p-3 text-sm">
                        <h3 className="font-semibold">📍 Delivery Address</h3>
                        <p className="mt-2">{order.shippingAddress?.city}</p>
                        <p className="text-xs text-gray-500">{order.shippingAddress?.details}</p>
                        <p className="mt-1 text-xs text-gray-500">📞 {order.shippingAddress?.phone}</p>
                      </div>
                      <div className="space-y-1 rounded-lg bg-amber-100 p-3 text-sm">
                        <h3 className="font-semibold">🕒 Order Summary</h3>
                        <div className="flex justify-between"><span>Subtotal</span><span>{money(subtotal)} EGP</span></div>
                        <div className="flex justify-between">
                          <span>Shipping</span>
                          <span>{order.shippingPrice ? `${money(order.shippingPrice)} EGP` : "Free"}</span>
                        </div>
                        <div className="flex justify-between border-t border-amber-200 pt-2 font-bold">
                          <span>Total</span><span>{money(order.totalOrderPrice)} EGP</span>
                        </div>
                      </div>
                    </div>
                  </div>
                )}
              </article>
            );
          })}
        </div>
      </div>
    </div>
  );
}