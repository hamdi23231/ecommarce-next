"use client";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { useState, type ChangeEvent, type FormEvent, type ReactNode } from "react";
import {
  FaStar,
  FaTruck,
  FaShieldHalved,
  FaRotateLeft,
  FaHeadset,
  FaUserPlus,
  FaFacebook,
} from "react-icons/fa6";
import { FcGoogle } from "react-icons/fc";
import type { IconType } from "react-icons";

const API_URL = "https://ecommerce.routemisr.com/api/v1/auth/signup";

/* ---------- Validation ---------- */
type Values = {
  name: string;
  email: string;
  password: string;
  confirm: string;
  phone: string;
};
type FieldId = keyof Values;

const rules: Record<FieldId, (v: string, all: Values) => true | string> = {
  name: (v) => v.trim().length >= 2 || "Please enter your name (at least 2 characters).",
  email: (v) => /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(v) || "Enter a valid email address.",
  password: (v) =>
    (v.length >= 8 && /\d/.test(v) && /[^A-Za-z0-9]/.test(v)) ||
    "Use 8+ characters with at least one number and one symbol.",
  confirm: (v, all) => (v !== "" && v === all.password) || "Passwords do not match.",
  phone: (v) => /^\+?[\d\s\-()]{8,16}$/.test(v.trim()) || "Enter a valid phone number.",
};
const FIELD_ORDER: FieldId[] = ["name", "email", "password", "confirm", "phone"];

const strengthScore = (p: string): number => {
  let s = 0;
  if (p.length >= 8) s++;
  if (p.length >= 12) s++;
  if (/[A-Z]/.test(p) && /[a-z]/.test(p)) s++;
  if (/\d/.test(p)) s++;
  if (/[^A-Za-z0-9]/.test(p)) s++;
  return Math.min(s, 4);
};

const STRENGTH = [
  { label: "Weak", width: "w-0", color: "bg-red-500" },
  { label: "Weak", width: "w-1/4", color: "bg-red-500" },
  { label: "Fair", width: "w-1/2", color: "bg-amber-500" },
  { label: "Good", width: "w-3/4", color: "bg-lime-500" },
  { label: "Strong", width: "w-full", color: "bg-green-600" },
];

/* ---------- Icons (react-icons) ---------- */
const StarIcon = FaStar;
const TruckIcon = FaTruck;
const ShieldIcon = FaShieldHalved;
const RotateIcon = FaRotateLeft;
const HeadsetIcon = FaHeadset;
const UserPlusIcon = FaUserPlus;
const GoogleLogo = () => <FcGoogle className="size-4" />;
const FacebookLogo = () => <FaFacebook className="size-4 text-[#1877F2]" />;

/* ---------- Static content ---------- */
const AVATAR_SRC = "https://i.pravatar.cc/80?img=47"; // replace with Sarah's real photo

const features: [IconType, string, string][] = [
  [StarIcon, "Premium Quality", "Premium quality products sourced from trusted suppliers."],
  [TruckIcon, "Fast Delivery", "Same-day delivery available in most areas"],
  [ShieldIcon, "Secure Shopping", "Your data and payments are completely secure"],
];

const perks: [IconType, string, string][] = [
  [TruckIcon, "Free Shipping", "On orders over 500 EGP"],
  [RotateIcon, "Easy Returns", "14-day return policy"],
  [ShieldIcon, "Secure Payment", "100% secure checkout"],
  [HeadsetIcon, "24/7 Support", "Contact us anytime"],
];

/* ---------- Form pieces ---------- */
const inputClass = (status: string) =>
  `w-full rounded-md border bg-slate-50 px-3 py-2 text-xs text-slate-800 outline-none transition placeholder:text-slate-400 focus:bg-white focus:ring-2 focus:ring-green-600/20 ${
    status === "invalid"
      ? "border-red-500"
      : status === "valid"
      ? "border-green-600"
      : "border-slate-200 focus:border-green-600"
  }`;

type FieldProps = {
  id: string;
  label: string;
  type?: string;
  placeholder?: string;
  autoComplete?: string;
  value: string;
  error?: string;
  status: string;
  onChange: (e: ChangeEvent<HTMLInputElement>) => void;
  onBlur: () => void;
  children?: ReactNode;
};

function Field({ id, label, type = "text", placeholder, autoComplete, value, error, status, onChange, onBlur, children }: FieldProps) {
  return (
    <div className="mb-5">
      <label htmlFor={id} className="mb-2 block text-xs font-medium text-slate-700">
        {label}*
      </label>
      <input
        id={id}
        type={type}
        placeholder={placeholder}
        autoComplete={autoComplete}
        className={inputClass(status)}
        value={value}
        onChange={onChange}
        onBlur={onBlur}
      />
      {children}
      {error && <p className="mt-1 text-[11px] text-red-500">{error}</p>}
    </div>
  );
}

/* ---------- Page ---------- */
export default function FreshCartSignup({ onSuccess }: { onSuccess?: (data: unknown) => void }) {
  const [values, setValues] = useState<Values>({ name: "", email: "", password: "", confirm: "", phone: "" });
  const [errors, setErrors] = useState<Partial<Record<FieldId, string>>>({});
  const [agree, setAgree] = useState(false);
  const [agreeError, setAgreeError] = useState("");
  const router = useRouter();
  const [done, setDone] = useState(false);
  const [loading, setLoading] = useState(false);
  const [serverError, setServerError] = useState("");

  const validate = (id: FieldId, vals: Values = values) => {
    const result = rules[id](vals[id], vals);
    setErrors((e) => ({ ...e, [id]: result === true ? "" : result }));
    return result === true;
  };

  const statusOf = (id: FieldId) => (errors[id] ? "invalid" : values[id] && errors[id] === "" ? "valid" : "");

  const handleChange = (id: FieldId) => (e: ChangeEvent<HTMLInputElement>) => {
    const next = { ...values, [id]: e.target.value };
    setValues(next);
    if (errors[id]) validate(id, next);
    if (id === "password" && next.confirm) validate("confirm", next);
  };

  const fieldProps = (id: FieldId) => ({
    id,
    value: values[id],
    error: errors[id],
    status: statusOf(id),
    onChange: handleChange(id),
    onBlur: () => validate(id),
  });

  const handleSubmit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const okFields = FIELD_ORDER.map((id) => validate(id)).every(Boolean);
    setAgreeError(agree ? "" : "You must accept the terms to continue.");

    if (okFields && agree) {
      const { name, email, phone, password, confirm } = values;
      setLoading(true);
      setServerError("");
      try {
        const res = await fetch(API_URL, {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ name, email, password, rePassword: confirm, phone }),
        });
        const data = await res.json().catch(() => ({}));
        if (!res.ok) throw new Error(data.message || "Something went wrong. Please try again.");
        setDone(true);
        onSuccess?.(data);
        if (data.token) {
          localStorage.setItem("token", data.token);
          window.dispatchEvent(new Event("auth-changed"));
          window.dispatchEvent(new Event("cart-updated"));
          router.push("/");
        } else {
          router.push("/login");
        }
      } catch (err) {
        setServerError(err instanceof Error ? err.message : "Something went wrong. Please try again.");
      } finally {
        setLoading(false);
      }
    } else {
      const firstBad = FIELD_ORDER.find((id) => rules[id](values[id], values) !== true);
      if (firstBad) document.getElementById(firstBad)?.focus();
    }
  };

  const score = values.password ? Math.max(1, strengthScore(values.password)) : 0;
  const s = STRENGTH[score];

  return (
    <div className="flex min-h-screen flex-col bg-white font-sans text-slate-800">
      <main className="mx-auto grid w-full max-w-4xl flex-1 grid-cols-1 items-start gap-8 px-4 py-8 md:grid-cols-2">
        {/* Left column */}
        <section className="pt-2">
          <h1 className="text-3xl font-bold text-slate-800">
            Welcome to <span className="text-green-600">FreshCart</span>
          </h1>
          <p className="mb-6 mt-2 text-sm leading-snug text-slate-600">
            Join thousands of happy customers who enjoy fresh groceries delivered right to your
            doorstep.
          </p>

          <ul className="mb-6 space-y-4">
            {features.map(([Ico, title, text]) => (
              <li key={title} className="flex items-center gap-3">
                <div className="grid size-9 flex-none place-items-center rounded-full bg-green-100 text-green-600">
                  <Ico className="size-4" />
                </div>
                <div>
                  <p className="text-sm font-semibold leading-tight">{title}</p>
                  <p className="text-xs text-slate-500">{text}</p>
                </div>
              </li>
            ))}
          </ul>

          <div className="rounded-lg border border-slate-100 bg-white p-3 shadow-sm">
            <div className="mb-2 flex items-center gap-2.5">
              <img
                src={AVATAR_SRC}
                alt="Sarah Johnson"
                className="size-9 rounded-full object-cover"
              />
              <div>
                <p className="text-xs font-medium leading-tight">Sarah Johnson</p>
                <div className="flex text-yellow-400">
                  {Array.from({ length: 5 }).map((_, i) => (
                    <StarIcon key={i} className="size-3" />
                  ))}
                </div>
              </div>
            </div>
            <p className="text-xs italic leading-relaxed text-slate-600">
              FreshCart has transformed my shopping experience. The quality of the products is
              outstanding, and the delivery is always on time. Highly recommend!
            </p>
          </div>
        </section>

        {/* Sign-up card */}
        <section className="rounded-xl bg-white p-5 shadow-[0_4px_20px_rgba(15,23,42,0.1)]">
          <h2 className="text-center text-2xl font-bold text-slate-800">Create Your Account</h2>
          <p className="mb-5 mt-1 text-center text-xs text-slate-500">
            Start your fresh journey with us today
          </p>

          <div className="grid grid-cols-2 gap-3">
            <button
              type="button"
              className="flex items-center justify-center gap-2 rounded-md border border-slate-200 bg-white py-2 text-xs font-medium transition hover:bg-slate-50"
            >
              <GoogleLogo /> Google
            </button>
            <button
              type="button"
              className="flex items-center justify-center gap-2 rounded-md border border-slate-200 bg-white py-2 text-xs font-medium transition hover:bg-slate-50"
            >
              <FacebookLogo /> Facebook
            </button>
          </div>

          <div className="my-4 flex items-center gap-3 text-[10px] text-slate-500">
            <span className="h-px flex-1 bg-slate-200" />
            or
            <span className="h-px flex-1 bg-slate-200" />
          </div>

          <form onSubmit={handleSubmit} noValidate>
            <Field {...fieldProps("name")} label="Name" placeholder="Ali" autoComplete="name" />
            <Field
              {...fieldProps("email")}
              label="Email"
              type="email"
              placeholder="ali@example.com"
              autoComplete="email"
            />

            <Field
              {...fieldProps("password")}
              label="Password"
              type="password"
              placeholder="create a strong password"
              autoComplete="new-password"
            >
              <div className="mt-2 flex items-center gap-2">
                <div className="h-1 flex-1 overflow-hidden rounded-full bg-slate-200">
                  <div className={`h-full transition-all duration-300 ${s.width} ${s.color}`} />
                </div>
                <span className="text-[10px] text-slate-500">{s.label}</span>
              </div>
              <p className="mt-1 text-[10px] text-slate-500">
                Must be at least 8 characters with numbers and symbols
              </p>
            </Field>

            <Field
              {...fieldProps("confirm")}
              label="Confirm Password"
              type="password"
              placeholder="confirm your password"
              autoComplete="new-password"
            />
            <Field
              {...fieldProps("phone")}
              label="Phone Number"
              type="tel"
              placeholder="+1 234 567 8900"
              autoComplete="tel"
            />

            <label htmlFor="agree" className="mb-4 flex items-center gap-2 text-xs text-slate-700">
              <input
                id="agree"
                type="checkbox"
                className="size-3.5 rounded border-slate-300 accent-green-600"
                checked={agree}
                onChange={(e) => {
                  setAgree(e.target.checked);
                  if (e.target.checked) setAgreeError("");
                }}
              />
              <span>
                I agree to the{" "}
                <a href="#" className="text-green-600 hover:underline">Terms of Service</a> and{" "}
                <a href="#" className="text-green-600 hover:underline">Privacy Policy</a> *
              </span>
            </label>
            {agreeError && <p className="-mt-2 mb-3 text-[11px] text-red-500">{agreeError}</p>}

            {serverError && (
              <p className="mb-3 rounded-md border border-red-100 bg-red-50 p-2.5 text-center text-xs text-red-600">
                {serverError}
              </p>
            )}

            <button
              type="submit"
              disabled={done || loading}
              className="flex w-full items-center justify-center gap-2 rounded-md bg-green-600 py-2 text-xs font-semibold text-white transition hover:bg-green-700 disabled:cursor-not-allowed disabled:opacity-60"
            >
              <UserPlusIcon className="size-3.5" />
              {loading ? "Creating..." : "Create My Account"}
            </button>

            {done && (
              <div className="mt-3 rounded-md border border-green-100 bg-green-50 p-2.5 text-center text-xs text-green-700">
                Account created successfully. Welcome to FreshCart!
              </div>
            )}
          </form>

          <p className="mt-8 text-center text-xs text-slate-600">
            Already have an account?{" "}
            <Link href="/login" className="font-medium text-green-600 hover:underline">Sign In</Link>
          </p>
        </section>
      </main>

      {/* Footer perks */}
      <footer className="bg-green-50 px-4 py-4">
        <div className="mx-auto grid max-w-4xl grid-cols-2 gap-4 md:grid-cols-4">
          {perks.map(([Ico, title, text]) => (
            <div key={title} className="flex items-center gap-2.5">
              <div className="grid size-8 flex-none place-items-center rounded-lg bg-green-100 text-green-600">
                <Ico className="size-3.5" />
              </div>
              <div>
                <p className="text-[11px] font-semibold leading-tight">{title}</p>
                <p className="text-[10px] text-slate-500">{text}</p>
              </div>
            </div>
          ))}
        </div>
      </footer>
    </div>
  );
}