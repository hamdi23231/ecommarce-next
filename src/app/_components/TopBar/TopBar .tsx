"use client";

import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { useSyncExternalStore } from "react";
import { LuGift, LuLogOut, LuMail, LuPhone, LuTruck, LuUser } from "react-icons/lu";

const subscribe = (onChange: () => void) => {
  window.addEventListener("storage", onChange);
  window.addEventListener("auth-changed", onChange);
  return () => {
    window.removeEventListener("storage", onChange);
    window.removeEventListener("auth-changed", onChange);
  };
};

// reads the user's name from the token payload
const getName = () => {
  const token = localStorage.getItem("token");
  if (!token) return "";
  try {
    const base64 = token.split(".")[1].replace(/-/g, "+").replace(/_/g, "/");
    const bytes = Uint8Array.from(atob(base64), (c) => c.charCodeAt(0));
    return String(JSON.parse(new TextDecoder().decode(bytes)).name ?? "Account");
  } catch {
    return "";
  }
};

export default function TopBar() {
  usePathname(); // re-render on navigation, so a new login shows up
  const router = useRouter();
  const name = useSyncExternalStore(subscribe, getName, () => "");

  const signOut = () => {
    localStorage.removeItem("token");
    window.dispatchEvent(new Event("auth-changed"));
    window.dispatchEvent(new Event("cart-updated"));
    router.push("/login");
  };

  return (
    <div className="hidden border-b border-gray-100 bg-white text-sm text-gray-500 lg:block">
      <div className="mx-auto flex h-10 items-center justify-between px-6">
        <div className="flex items-center gap-6">
          <span className="flex items-center gap-2">
            <LuTruck className="text-green-600" /> Free Shipping on Orders 500 EGP
          </span>
          <span className="flex items-center gap-2">
            <LuGift className="text-green-600" /> New Arrivals Daily
          </span>
        </div>

        <div className="flex items-center gap-4">
          <a href="tel:+18001234567" className="flex items-center gap-2 hover:text-green-600">
            <LuPhone /> +1 (800) 123-4567
          </a>
          <a href="mailto:support@freshcart.com" className="flex items-center gap-2 hover:text-green-600">
            <LuMail /> support@freshcart.com
          </a>
          <span className="h-4 w-px bg-gray-200" />
          {name ? (
            <>
              <span className="flex items-center gap-2">
                <LuUser /> {name.split(" ")[0]}
              </span>
              <button onClick={signOut} className="flex items-center gap-2 hover:text-red-500">
                <LuLogOut /> Sign Out
              </button>
            </>
          ) : (
            <>
              <Link href="/login" className="hover:text-green-600">Sign In</Link>
              <Link href="/register" className="hover:text-green-600">Sign Up</Link>
            </>
          )}
        </div>
      </div>
    </div>
  );
}