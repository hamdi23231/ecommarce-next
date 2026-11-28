"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { FaCartShopping } from "react-icons/fa6";
import { getCart } from "@/lib/cartApi"
import {
  LuChevronDown,
  LuCircleUser,
  LuHeadset,
  LuHeart,
  LuLogOut,
  LuMenu,
  LuSearch,
  LuUser,
  LuX,
} from "react-icons/lu";
import { FaShoppingCart } from "react-icons/fa";

const links = [
  { label: "Home", href: "/" },
  { label: "Shop", href: "/shop" },
  {
    label: "Categories",
    href: "/categories",
    dropdown: [
      { label: "All Categories", href: "/categories/allcategories" },
      { label: "Electronics", href: "/categories/electronics" },
      { label: "Women's Fashion", href: "/categories/women" },
      { label: "Men's Fashion", href: "/categories/men" },
      { label: "Beauty&Health", href: "/categories/beauty-health" },
    ],
  },
  { label: "Brands", href: "/brands" },
];

const quick = [
  { label: "Wishlist", href: "/wishlist", Icon: LuHeart, style: "bg-red-50 text-red-500" },
  { label: "Cart", href: "/cart", Icon: FaShoppingCart, style: "bg-green-50 text-green-600" },
];

// reads the user's name from the token payload
const readName = (token: string) => {
  try {
    const base64 = token.split(".")[1].replace(/-/g, "+").replace(/_/g, "/");
    const bytes = Uint8Array.from(atob(base64), (c) => c.charCodeAt(0));
    return String(JSON.parse(new TextDecoder().decode(bytes)).name ?? "Account");
  } catch {
    return "Account";
  }
};

export default function Navbar() {
  const [open, setOpen] = useState(false);
  const [catOpen, setCatOpen] = useState(false);
  const pathname = usePathname();
  const router = useRouter();

  const [loggedIn, setLoggedIn] = useState(false);
  const [userName, setUserName] = useState("");
  const [wishCount, setWishCount] = useState(0);

useEffect(() => {
  const check = () => {
    const token = localStorage.getItem("token");
    setLoggedIn(Boolean(token));
    setUserName(token ? readName(token) : "");
    if (!token) return setWishCount(0);
    fetch("https://ecommerce.routemisr.com/api/v1/wishlist", { headers: { token } })
      .then((res) => res.json())
      .then((data) => setWishCount(data.count ?? 0))
      .catch(() => setWishCount(0));
  };
  const timer = setTimeout(check);
  window.addEventListener("auth-changed", check);
  return () => {
    clearTimeout(timer);
    window.removeEventListener("auth-changed", check);
  };
}, [pathname]);

  const [cartCount, setCartCount] = useState(0);

useEffect(() => {
  const load = () =>
    getCart()
      .then((res) => {
        const products: { count: number }[] = res.data.products;
        setCartCount(products.reduce((sum, p) => sum + p.count, 0));
      })
      .catch(() => setCartCount(0));

  load();
  window.addEventListener("cart-updated", load);
  return () => window.removeEventListener("cart-updated", load);
}, [pathname]);

  const signOut = () => {
    localStorage.removeItem("token");
    window.dispatchEvent(new Event("auth-changed"));
    window.dispatchEvent(new Event("cart-updated"));
    setOpen(false);
    router.push("/login");
  };

  return (
    <header className="sticky top-0 z-50 border-b border-gray-100 bg-white">
      {/* Top bar */}
      <div className="mx-auto flex h-20 items-center gap-4 px-4 lg:px-6">
        <Link href="/" className="flex shrink-0 items-center gap-2 text-2xl font-extrabold text-slate-800">
          <FaCartShopping className="text-green-600" />
          FreshCart
        </Link>

        {/* Desktop search */}
        <div className="hidden h-12 w-[400px] items-center justify-between rounded-full border border-gray-200 bg-white ps-6 pe-1.5 lg:flex">
          <input
            type="search"
            placeholder="Search for products, brands and more..."
            className="min-w-0 flex-1 bg-transparent text-sm text-gray-700 outline-none placeholder:text-gray-400"
          />
          <button
            type="button"
            aria-label="Search"
            className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-green-600 text-white transition hover:bg-green-700"
          >
            <LuSearch className="h-4 w-4" />
          </button>
        </div>

        {/* Desktop links */}
        <nav className="ms-auto hidden items-center gap-8 lg:flex">
          {links.map((item) => (
            <div key={item.label} className="group relative">
              <Link
                href={item.href}
                className={`flex items-center gap-1 text-[18px] transition hover:text-green-600 ${
                  pathname === item.href ? "text-green-600" : "text-gray-800"
                }`}
              >
                {item.label}
                {item.dropdown && (
                  <LuChevronDown className="h-4 w-4 transition group-hover:rotate-180" />
                )}
              </Link>
              {item.dropdown && (
                <div className="invisible absolute left-0 top-full z-50 min-w-48 pt-3 opacity-0 transition group-hover:visible group-hover:opacity-100">
                  <ul className="rounded-lg border bg-white py-2 shadow-lg">
                    {item.dropdown.map((sub) => (
                      <li key={sub.label}>
                        <Link
                          href={sub.href}
                          className="block px-4 py-2 text-base text-gray-800 hover:bg-gray-100 hover:text-green-600"
                        >
                          {sub.label}
                        </Link>
                      </li>
                    ))}
                  </ul>
                </div>
              )}
            </div>
          ))}
        </nav>

        {/* Support */}
        <div className="hidden items-center gap-3 border-e border-gray-200 pe-5 xl:flex">
          <span className="flex h-12 w-12 items-center justify-center rounded-full bg-green-50 text-green-600">
            <LuHeadset className="h-5 w-5" />
          </span>
          <div className="leading-tight">
            <p className="text-xs text-gray-500">Support</p>
            <p className="text-sm font-semibold text-gray-800">24/7 Help</p>
          </div>
        </div>

        {/* Actions */}
        <div className="ms-auto flex items-center gap-4 lg:ms-0">
          <div className={`items-center gap-4 lg:flex ${open ? "hidden" : "flex"}`}>
         <Link
  href="/wishlist"
  aria-label="Wishlist"
  className="relative hidden p-2 text-gray-600 hover:rounded-full hover:bg-gray-100 hover:text-green-600 lg:block"
>
  <LuHeart className="h-6 w-6" />
  {wishCount > 0 && (
    <span className="absolute -end-1 -top-1 flex h-5 min-w-5 items-center justify-center rounded-full bg-red-500 px-1 text-[11px] font-semibold text-white">
      {wishCount}
    </span>
  )}
</Link>

         <Link
  href="/cart"
  aria-label="Cart"
  className="relative p-2 text-gray-600 hover:rounded-full hover:bg-gray-100 hover:text-green-600"
>
  <FaShoppingCart className="h-7 w-7" />
  {cartCount > 0 && (
    <span className="absolute -end-2 -top-2 flex h-5 min-w-5 items-center justify-center rounded-full bg-green-600 px-1 text-[11px] font-semibold text-white">
      {cartCount}
    </span>
  )}
</Link>

          {loggedIn ? (
            <Link
              href="/profile"
              aria-label="My Account"
              title="My Account"
              className="p-2 text-gray-500 hover:rounded-full hover:bg-gray-100 hover:text-green-600"
            >
              <LuCircleUser className="h-7 w-7" />
            </Link>
          ) : (
            <Link
              href="/login"
              className="hidden h-12 w-[120px] items-center gap-2 rounded-full bg-green-600 px-6 text-sm font-semibold text-white transition hover:bg-green-700 lg:flex"
            >
              <LuUser className="h-4 w-4" />
              Sign in
            </Link>
          )}

          </div>

          {/* Mobile toggle */}
          <button
            type="button"
            onClick={() => setOpen(!open)}
            aria-label="Toggle menu"
            className="text-gray-800 lg:hidden"
          >
            {open ? <LuX className="h-7 w-7" /> : <LuMenu className="h-7 w-7" />}
          </button>
        </div>
      </div>

      {/* Mobile menu */}
      {open && (
        <div className="max-h-[calc(100dvh-5rem)] overflow-y-auto border-t border-gray-100 px-4 pb-6 pt-4 lg:hidden">
          <div className="flex h-12 items-center rounded-full border border-gray-200 bg-gray-50 ps-5 pe-1.5">
            <input
              type="search"
              placeholder="Search products..."
              className="min-w-0 flex-1 bg-transparent text-sm text-gray-700 outline-none placeholder:text-gray-400"
            />
            <button
              type="button"
              aria-label="Search"
              className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-green-600 text-white"
            >
              <LuSearch className="h-4 w-4" />
            </button>
          </div>

      
          <div className="mt-4 flex flex-col gap-1 border-t border-gray-100 pt-4">
            {links.map((item) => (
              <div key={item.label}>
                <div className="flex items-center">
                  <Link
                    href={item.href}
                    onClick={() => setOpen(false)}
                    className={`flex-1 rounded-xl px-5 py-4 text-base font-medium ${
                      pathname === item.href ? "bg-green-50 text-green-600" : "text-gray-800"
                    }`}
                  >
                    {item.label}
                  </Link>

                  {item.dropdown && (
                    <button
                      type="button"
                      aria-label="Toggle categories"
                      onClick={() => setCatOpen(!catOpen)}
                      className="p-4 text-gray-600"
                    >
                      <LuChevronDown
                        className={`h-5 w-5 transition ${catOpen ? "rotate-180" : ""}`}
                      />
                    </button>
                  )}
                </div>

                {item.dropdown && catOpen && (
                  <div className="ms-6 flex flex-col border-s border-gray-200">
                    {item.dropdown.map((sub) => (
                      <Link
                        key={sub.label}
                        href={sub.href}
                        onClick={() => {
                          setOpen(false);
                          setCatOpen(false);
                        }}
                        className="px-5 py-2 text-sm text-gray-600 hover:text-green-600"
                      >
                        {sub.label}
                      </Link>
                    ))}
                  </div>
                )}
              </div>
            ))}
          </div>

          <div className="mt-4 flex flex-col gap-1 border-t border-gray-100 pt-4">
            {quick.map(({ label, href, Icon, style }) => (
              <Link
                key={label}
                href={href}
                onClick={() => setOpen(false)}
                className="flex items-center gap-4 px-5 py-2 text-base font-medium text-gray-800"
              >
                <span className={`flex h-12 w-12 items-center justify-center rounded-full ${style}`}>
                  <Icon className="h-5 w-5" />
                </span>
                <span className="flex-1">{label}</span>
                {(href === "/cart" ? cartCount : wishCount) > 0 && (
                  <span
                    className={`rounded-full px-2.5 py-0.5 text-xs font-bold text-white ${
                      href === "/cart" ? "bg-green-600" : "bg-red-500"
                    }`}
                  >
                    {href === "/cart" ? cartCount : wishCount}
                  </span>
                )}
              </Link>
            ))}
          </div>

          {loggedIn ? (
            <div className="mt-4 flex flex-col gap-1 border-t border-gray-100 pt-4">
              <Link
                href="/profile"
                onClick={() => setOpen(false)}
                className="flex items-center gap-4 px-5 py-2 text-base font-medium text-gray-800"
              >
                <span className="flex h-12 w-12 items-center justify-center rounded-full bg-gray-100 text-gray-500">
                  <LuUser className="h-5 w-5" />
                </span>
                {userName.split(" ")[0]}
              </Link>
              <button
                type="button"
                onClick={signOut}
                className="flex items-center gap-4 px-5 py-2 text-base font-medium text-red-500"
              >
                <span className="flex h-12 w-12 items-center justify-center rounded-full bg-red-50">
                  <LuLogOut className="h-5 w-5" />
                </span>
                Sign Out
              </button>
            </div>
          ) : (
            <div className="mt-4 grid grid-cols-2 gap-4 border-t border-gray-100 pt-5">
              <Link
                href="/login"
                onClick={() => setOpen(false)}
                className="rounded-xl bg-green-600 py-4 text-center text-lg font-bold text-white"
              >
                Sign In
              </Link>
              <Link
                href="/register"
                onClick={() => setOpen(false)}
                className="rounded-xl border-2 border-green-600 py-4 text-center text-lg font-bold text-green-600"
              >
                Sign Up
              </Link>
            </div>
          )}

          <div className="mt-5 flex items-center gap-4 rounded-xl border border-gray-100 bg-gray-50 p-4">
            <span className="flex h-12 w-12 items-center justify-center rounded-full bg-green-100 text-green-600">
              <LuHeadset className="h-5 w-5" />
            </span>
            <div className="leading-tight">
              <p className="font-bold text-gray-800">Need Help?</p>
              <p className="text-sm text-green-600">Contact Support</p>
            </div>
          </div>
        </div>
      )}
    </header>
  );
}