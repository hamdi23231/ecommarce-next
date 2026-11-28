"use client";
import { useState } from "react";
import type { ProductType } from "@/api/types/product.type";
import { FaBox, FaCheck, FaRegStar, FaStar, FaTruck } from "react-icons/fa6";

type Product = Pick<
  ProductType,
  "description" | "category" | "subcategory" | "brand" | "sold" | "ratingsAverage" | "ratingsQuantity"
>;

const features = [
  "Premium Quality Product",
  "100% Authentic Guarantee",
  "Fast & Secure Packaging",
  "Quality Tested",
];

const shipping: [string, string][] = [
  ["Shipping", "Free delivery on orders over 500 EGP. Same-day delivery is available in most areas."],
  ["Returns", "30-day return policy. If you are not satisfied, you get your money back."],
  ["Payment", "100% secure checkout. Your data and payments are completely protected."],
];

export default function ProductTabs({ product }: { product?: Product | null }) {
  const [tab, setTab] = useState<"details" | "reviews" | "shipping">("details");

  const rating = product?.ratingsAverage ?? 0;
  const count = product?.ratingsQuantity ?? 0;

  const tabs = [
    { id: "details", label: "Product Details", Icon: FaBox },
    { id: "reviews", label: `Reviews (${count})`, Icon: FaStar },
    { id: "shipping", label: "Shipping & Returns", Icon: FaTruck },
  ] as const;

  const rows: [string, string | undefined][] = [
    ["Category", product?.category?.name],
    ["Subcategory", product?.subcategory?.[0]?.name],
    ["Brand", product?.brand?.name],
    ["Items Sold", product?.sold != null ? `${product.sold}+ sold` : undefined],
  ];

  return (
    <div className="mx-auto my-4 w-full rounded-xl shadow-xl md:w-[90%]">
      {/* Tab bar */}
      <div className="flex overflow-x-auto border-b border-gray-200 px-2">
        {tabs.map(({ id, label, Icon }) => (
          <button
            key={id}
            type="button"
            onClick={() => setTab(id)}
            className={`flex cursor-pointer items-center gap-2 whitespace-nowrap border-b-2 px-5 py-4 text-sm font-medium transition ${
              tab === id
                ? "border-[#16A34A] text-[#16A34A]"
                : "border-transparent text-gray-600 hover:text-gray-900"
            }`}
          >
            <Icon className="text-xs" />
            {label}
          </button>
        ))}
      </div>

      <div className="p-5">
        {/* Product Details */}
        {tab === "details" && (
          <>
            <h3 className="mb-2 text-lg font-bold">About this Product</h3>
            <p className="mb-5 text-sm text-gray-600">{product?.description}</p>

            <div className="grid gap-4 md:grid-cols-2">
              <div className="rounded-lg bg-gray-50 p-4">
                <h4 className="mb-3 text-sm font-bold">Product Information</h4>
                <dl className="space-y-2 text-sm">
                  {rows.map(([label, value]) => (
                    <div key={label} className="flex justify-between gap-4">
                      <dt className="text-gray-500">{label}</dt>
                      <dd className="font-semibold">{value ?? "—"}</dd>
                    </div>
                  ))}
                </dl>
              </div>

              <div className="rounded-lg bg-gray-50 p-4">
                <h4 className="mb-3 text-sm font-bold">Key Features</h4>
                <ul className="space-y-2 text-sm">
                  {features.map((f) => (
                    <li key={f} className="flex items-center gap-2 text-gray-700">
                      <FaCheck className="text-xs text-[#16A34A]" /> {f}
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </>
        )}

        {/* Reviews */}
        {tab === "reviews" && (
          <div className="flex flex-col items-center gap-2 py-6 text-center">
            <p className="text-5xl font-bold">{rating.toFixed(1)}</p>
            <div className="flex text-xl text-yellow-400">
              {Array.from({ length: 5 }).map((_, i) =>
                i < Math.round(rating) ? <FaStar key={i} /> : <FaRegStar key={i} />
              )}
            </div>
            <p className="text-sm text-gray-500">Based on {count} reviews</p>
          </div>
        )}

        {/* Shipping & Returns */}
        {tab === "shipping" && (
          <div className="grid gap-4 md:grid-cols-3">
            {shipping.map(([title, text]) => (
              <div key={title} className="rounded-lg bg-gray-50 p-4">
                <h4 className="mb-2 text-sm font-bold">{title}</h4>
                <p className="text-sm text-gray-600">{text}</p>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}