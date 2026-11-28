"use client";

import { FormEvent, useState } from "react";
import { FaApple, FaArrowRight, FaEnvelope, FaGooglePlay, FaLeaf, FaStar, FaTag, FaTruck } from "react-icons/fa6";

const chips = [
  { Icon: FaLeaf, text: "Fresh Picks Weekly" },
  { Icon: FaTruck, text: "Free Delivery Codes" },
  { Icon: FaTag, text: "Members-Only Deals" },
];

const stores = [
  { Icon: FaApple, small: "DOWNLOAD ON", name: "App Store" },
  { Icon: FaGooglePlay, small: "GET IT ON", name: "Google Play" },
];

export default function Newsletter() {
  const [note, setNote] = useState("");

  const subscribe = (e: FormEvent) => {
    e.preventDefault();
    // connect your newsletter API here
    setNote("The newsletter isn't connected yet.");
  };

  return (
    <section className="mx-auto my-10 w-[90%] rounded-3xl bg-gradient-to-br from-emerald-50 via-white to-rose-50 p-6 md:p-8">
      <div className="grid gap-8 lg:grid-cols-[1fr_300px]">
        <div className="lg:border-e lg:border-gray-100 lg:pe-8">
          <div className="flex items-center gap-3">
            <span className="grid size-11 place-items-center rounded-xl bg-emerald-500 text-white shadow-lg"><FaEnvelope /></span>
            <div>
              <p className="text-sm font-bold text-emerald-600">NEWSLETTER</p>
              <p className="text-xs text-gray-500">50,000+ subscribers</p>
            </div>
          </div>

          <h2 className="mt-5 text-2xl font-bold text-slate-900 md:text-3xl">
            Get the Freshest Updates <span className="text-emerald-600">Delivered Free</span>
          </h2>
          <p className="mt-2 text-gray-500">Weekly recipes, seasonal offers &amp; exclusive member perks.</p>

          <ul className="mt-4 flex flex-wrap gap-2">
            {chips.map(({ Icon, text }) => (
              <li key={text} className="flex items-center gap-2 rounded-full border border-gray-100 bg-white py-1.5 pe-4 ps-2 text-xs shadow-sm">
                <span className="grid size-6 place-items-center rounded-full bg-emerald-50 text-emerald-600"><Icon /></span>
                {text}
              </li>
            ))}
          </ul>

          <form onSubmit={subscribe} className="mt-5 flex flex-col gap-2 sm:flex-row">
            <input type="email" required aria-label="Email address" placeholder="you@example.com"
              className="min-w-0 flex-1 rounded-xl border border-gray-200 bg-white px-4 py-3 text-sm outline-none focus:border-emerald-500" />
            <button className="flex items-center justify-center gap-2 rounded-xl bg-emerald-600 px-6 py-3 text-sm font-semibold text-white shadow-lg hover:bg-emerald-700">
              Subscribe <FaArrowRight />
            </button>
          </form>
          <p role="status" className="mt-2 text-xs text-gray-400">{note || "✨ Unsubscribe anytime. No spam, ever."}</p>
        </div>

        <div className="rounded-2xl bg-slate-900 p-5 text-white">
          <span className="rounded-full bg-emerald-500/20 px-3 py-1 text-[11px] font-semibold text-emerald-300">📱 MOBILE APP</span>
          <h3 className="mt-3 text-lg font-bold">Shop Faster on Our App</h3>
          <p className="mt-2 text-xs text-slate-400">Get app-exclusive deals &amp; 15% off your first order.</p>
          <div className="mt-4 space-y-2">
            {stores.map(({ Icon, small, name }) => (
              <a key={name} href="#" className="flex items-center gap-3 rounded-xl border border-white/10 bg-white/10 px-4 py-2 hover:bg-white/20">
                <Icon className="text-xl" />
                <span>
                  <span className="block text-[10px] text-slate-400">{small}</span>
                  <span className="block text-sm font-semibold">{name}</span>
                </span>
              </a>
            ))}
          </div>
          <p className="mt-4 flex items-center gap-1 text-xs text-slate-400">
            {Array.from({ length: 5 }, (_, i) => <FaStar key={i} className="text-yellow-400" />)}
            <span className="ms-1">4.9 · 100K+ downloads</span>
          </p>
        </div>
      </div>
    </section>
  );
}