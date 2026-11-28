"use client";

import { ProductType } from "@/api/types/product.type";
import { useState } from "react";

export default function ImageDetails({ myProduct } : { myProduct?: ProductType }){
  const images = [myProduct?.imageCover, ...(myProduct?.images ?? [])].filter(
  (src): src is string => Boolean(src)
);
const [selected, setSelected] = useState<string | null>(null);
const active = selected ?? myProduct?.imageCover ?? images[0];

  return (
    <div className="p-5 w-full md:w-1/4 shadow-xl rounded-xl">
      
     {active && <img src={active} alt={myProduct?.title} className="w-full" />}


      <div className="flex gap-2 mt-3 overflow-x-auto snap-x snap-mandatory pb-2 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden">
        {images.map((src) => (
          <button
            key={src}
            type="button"
           onClick={() => setSelected(src)}
            className={`shrink-0 w-1/3 snap-start border-4 transition ${
              active === src ? "border-blue-600" : "border-transparent"
            }`}
          >
            <img src={src} alt={myProduct?.title} className="w-full" />
          </button>
        ))}
      </div>
    </div>
  );
}