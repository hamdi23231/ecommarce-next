"use client";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { useState, type FormEvent } from "react";
import {
  FaEnvelope,
  FaLock,
  FaEye,
  FaEyeSlash,
  FaUsers,
  FaStar,
  FaTruck,
  FaShieldHalved,
  FaRotateLeft,
  FaHeadset,
  FaFacebook,
} from "react-icons/fa6";
import { FcGoogle } from "react-icons/fc";
import type { IconType } from "react-icons";

const API_URL = "https://ecommerce.routemisr.com/api/v1/auth/signin";
const IMAGE_SRC = "/images/login-cart.jpg"; // public/images/login-cart.jpg

const heroPerks: [IconType, string][] = [
  [FaTruck, "Free Delivery"],
  [FaShieldHalved, "Secure Payment"],
  [FaHeadset, "24/7 Support"],
];

const stats: [IconType, string][] = [
  [FaLock, "SSL Secured"],
  [FaUsers, "50K+ Users"],
  [FaStar, "4.9 Rating"],
];

const perks: [IconType, string, string][] = [
  [FaTruck, "Free Shipping", "On orders over 500 EGP"],
  [FaRotateLeft, "Easy Returns", "14-day return policy"],
  [FaShieldHalved, "Secure Payment", "100% secure checkout"],
  [FaHeadset, "24/7 Support", "Contact us anytime"],
];

const inputClass = (invalid: boolean) =>
  `w-full rounded-lg border bg-slate-50 py-2.5 pl-9 pr-9 text-xs outline-none placeholder:text-slate-400 focus:border-green-600 focus:bg-white focus:ring-2 focus:ring-green-600/20 ${
    invalid ? "border-red-500" : "border-slate-200"
  }`;

export default function FreshCartLogin() {
  const router = useRouter();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [show, setShow] = useState(false);
  const [errors, setErrors] = useState<{ email?: string; password?: string }>({});
  const [serverError, setServerError] = useState("");
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const errs: { email?: string; password?: string } = {};
    if (!/^\S+@\S+\.\S+$/.test(email)) errs.email = "Enter a valid email address.";
    if (!password) errs.password = "Enter your password.";
    setErrors(errs);
    if (Object.keys(errs).length) return;

    setLoading(true);
    setServerError("");
    try {
      const res = await fetch(API_URL, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email, password }),
      });
      const data = await res.json().catch(() => ({}));
      if (!res.ok) throw new Error(data.message || "Something went wrong. Please try again.");
      localStorage.setItem("token", data.token); // the rest of the app reads it from here
      window.dispatchEvent(new Event("auth-changed"));
      window.dispatchEvent(new Event("cart-updated"));
      router.push("/");
    } catch (err) {
      setServerError(err instanceof Error ? err.message : "Something went wrong. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="flex min-h-screen flex-col bg-white text-slate-800">
      <main className="mx-auto grid w-full max-w-5xl flex-1 items-center gap-12 px-4 py-10 md:grid-cols-2">
        {/* Left: hero */}
        <section className="text-center">
          <div className="mb-6 overflow-hidden rounded-2xl bg-white shadow-lg">
            <img src={IMAGE_SRC} alt="Shopping cart full of fresh vegetables" className="h-64 w-full object-cover" />
          </div>
          <h2 className="mb-3 text-xl font-bold">FreshCart - Your One-Stop Shop for Fresh Products</h2>
          <p className="mb-4 text-sm text-slate-500">
            Join thousands of happy customers who trust FreshCart for their daily grocery needs
          </p>
          <div className="flex justify-center gap-5 text-[11px] text-slate-600">
            {heroPerks.map(([Ico, text]) => (
              <span key={text} className="flex items-center gap-1.5">
                <Ico className="text-green-600" /> {text}
              </span>
            ))}
          </div>
        </section>

        {/* Right: login card */}
        <section className="rounded-2xl bg-white p-8 shadow-[0_8px_30px_rgba(15,23,42,0.12)]">
          <h1 className="text-center text-2xl font-bold">
            <span className="text-green-600">Fresh</span>Cart
          </h1>
          <h2 className="mt-3 text-center text-lg font-bold">Welcome Back!</h2>
          <p className="mb-5 mt-1 text-center text-xs text-slate-500">
            Sign in to continue your fresh shopping experience
          </p>

          <div className="space-y-3">
            {[
              [FcGoogle, "Continue with Google", ""],
              [FaFacebook, "Continue with Facebook", "text-[#1877F2]"],
            ].map(([Ico, text, c]) => {
              const Icon = Ico as IconType;
              return (
                <button
                  key={text as string}
                  type="button"
                  className="flex w-full items-center justify-center gap-2 rounded-lg border border-slate-200 py-2.5 text-xs font-medium hover:bg-slate-50"
                >
                  <Icon className={`size-4 ${c}`} /> {text as string}
                </button>
              );
            })}
          </div>

          <div className="my-5 flex items-center gap-3 text-[10px] tracking-wide text-slate-500">
            <span className="h-px flex-1 bg-slate-200" />
            OR CONTINUE WITH EMAIL
            <span className="h-px flex-1 bg-slate-200" />
          </div>

          <form onSubmit={handleSubmit} noValidate>
            <div className="mb-5">
              <label htmlFor="email" className="mb-2 block text-xs font-medium text-slate-700">
                Email Address
              </label>
              <div className="relative">
                <FaEnvelope className="absolute left-3 top-1/2 size-3 -translate-y-1/2 text-slate-400" />
                <input
                  id="email"
                  type="email"
                  autoComplete="email"
                  placeholder="Enter your email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  className={inputClass(!!errors.email)}
                />
              </div>
              {errors.email && <p className="mt-1 text-[11px] text-red-500">{errors.email}</p>}
            </div>

            <div className="mb-4">
              <div className="mb-2 flex items-center justify-between">
                <label htmlFor="password" className="text-xs font-medium text-slate-700">
                  Password
                </label>
                <Link href="/forgot-password" className="text-[11px] font-medium text-green-600 hover:underline">
                  Forgot Password?
                </Link>
              </div>
              <div className="relative">
                <FaLock className="absolute left-3 top-1/2 size-3 -translate-y-1/2 text-slate-400" />
                <input
                  id="password"
                  type={show ? "text" : "password"}
                  autoComplete="current-password"
                  placeholder="Enter your password"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  className={inputClass(!!errors.password)}
                />
                <button
                  type="button"
                  onClick={() => setShow((s) => !s)}
                  aria-label={show ? "Hide password" : "Show password"}
                  className="absolute right-3 top-1/2 -translate-y-1/2 text-slate-400 hover:text-slate-600"
                >
                  {show ? <FaEyeSlash className="size-3.5" /> : <FaEye className="size-3.5" />}
                </button>
              </div>
              {errors.password && <p className="mt-1 text-[11px] text-red-500">{errors.password}</p>}
            </div>

            <label className="mb-5 flex items-center gap-2 text-xs text-slate-700">
              <input
                type="checkbox"
                defaultChecked
                className="size-3.5 accent-green-600"
              />
              Keep me signed in
            </label>

            {serverError && (
              <p className="mb-3 rounded-md border border-red-100 bg-red-50 p-2.5 text-center text-xs text-red-600">
                {serverError}
              </p>
            )}

            <button
              type="submit"
              disabled={loading}
              className="w-full rounded-lg bg-green-600 py-2.5 text-sm font-semibold text-white hover:bg-green-700 disabled:opacity-60"
            >
              {loading ? "Signing in..." : "Sign In"}
            </button>
          </form>

          <p className="mt-6 text-center text-xs text-slate-600">
            New to FreshCart?{" "}
            <Link href="/register" className="font-medium text-green-600 hover:underline">
              Create an account
            </Link>
          </p>

          <div className="mt-4 flex justify-center gap-5 text-[10px] text-slate-500">
            {stats.map(([Ico, text]) => (
              <span key={text} className="flex items-center gap-1.5">
                <Ico /> {text}
              </span>
            ))}
          </div>
        </section>
      </main>

      <footer className="bg-green-50 px-4 py-4">
        <div className="mx-auto grid max-w-5xl grid-cols-2 gap-4 md:grid-cols-4">
          {perks.map(([Ico, title, text]) => (
            <div key={title} className="flex items-center gap-2.5">
              <span className="grid size-8 place-items-center rounded-lg bg-green-100 text-xs text-green-600">
                <Ico />
              </span>
              <div>
                <p className="text-[11px] font-semibold">{title}</p>
                <p className="text-[10px] text-slate-500">{text}</p>
              </div>
            </div>
          ))}
        </div>
      </footer>
    </div>
  );
}