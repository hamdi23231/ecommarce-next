"use client";

import { MouseEvent, useState } from "react";
import { FaHeart } from "react-icons/fa6";
import { FiCheck, FiEye, FiHeart, FiPlus, FiRefreshCw } from "react-icons/fi";
import { Button } from "@/components/ui/button";
import { addToCart } from "@/lib/cartApi";

const WISHLIST = "https://ecommerce.routemisr.com/api/v1/wishlist";
const round = "w-8 h-8 rounded-full bg-white shadow-xl flex items-center justify-center text-gray-600";

// stops the click from reaching the card's Link
const stop = (e: MouseEvent) => {
  e.preventDefault();
  e.stopPropagation();
};

const message = (err: unknown) => (err instanceof Error ? err.message : "Something went wrong");

/* ---------- Add to cart (+) ---------- */
export default function AddBtn({ productId }: { productId: string }) {
  const [loading, setLoading] = useState(false);
  const [added, setAdded] = useState(false);

  const handleClick = async (e: MouseEvent) => {
    stop(e);
    setLoading(true);
    try {
      await addToCart(productId);
      setAdded(true);
      setTimeout(() => setAdded(false), 1500);
    } catch (err) {
      alert(message(err));
    } finally {
      setLoading(false);
    }
  };

  return (
    <Button
      onClick={handleClick}
      disabled={loading}
      aria-label="Add to cart"
      className="size-10 rounded-full bg-[#16A34A] text-white text-3xl cursor-pointer flex items-center justify-center"
    >
      {added ? <FiCheck className="text-xl sm:text-2xl" /> : <FiPlus className="text-xl sm:text-2xl" />}
    </Button>
  );
}

/* ---------- Wishlist, compare, quick view ---------- */
export function CardActions({ productId }: { productId: string }) {
  const [liked, setLiked] = useState(false);
  const [loading, setLoading] = useState(false);

  const toggleWishlist = async (e: MouseEvent) => {
    stop(e);
    const token = localStorage.getItem("token");
    if (!token) return alert("Please sign in first");

    setLoading(true);
    try {
      const res = await fetch(liked ? `${WISHLIST}/${productId}` : WISHLIST, {
        method: liked ? "DELETE" : "POST",
        headers: { "Content-Type": "application/json", token },
        body: liked ? undefined : JSON.stringify({ productId }),
      });
      const data = await res.json();
      if (!res.ok) throw new Error(data.message);
      setLiked(!liked);
      window.dispatchEvent(new Event("auth-changed")); // refresh the navbar count
    } catch (err) {
      alert(message(err));
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="absolute top-2 right-2 z-10 flex flex-col gap-2">
      <button type="button" aria-label="Add to wishlist" aria-pressed={liked}
        onClick={toggleWishlist} disabled={loading} className={round}>
        {liked ? <FaHeart size={18} className="text-red-600" /> : <FiHeart size={19} className="hover:text-red-600" />}
      </button>
      <button type="button" aria-label="Compare" onClick={stop} className={round}>
        <FiRefreshCw size={19} className="hover:text-[#16A34A]" />
      </button>
      <button type="button" aria-label="Quick view" onClick={stop} className={round}>
        <FiEye size={19} className="hover:text-[#16A34A]" />
      </button>
    </div>
  );
}