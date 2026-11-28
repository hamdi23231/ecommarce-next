"use client";
import { useRef, type ReactNode } from "react";
import { FaChevronLeft, FaChevronRight } from "react-icons/fa6";

export default function ProductsSlider({
  title,
  children,
}: {
  title: ReactNode;
  children: ReactNode;
}) {
  const rowRef = useRef<HTMLDivElement>(null);

  const scroll = (dir: 1 | -1) => {
    const row = rowRef.current;
    if (!row) return;
    row.scrollBy({ left: dir * row.clientWidth * 0.8, behavior: "smooth" });
  };

  return (
    <section className="mx-auto my-8 w-[90%]">
      <div className="mb-4 flex items-center justify-between">
        <h2 className="border-s-4 border-[#16A34A] ps-3 text-xl font-bold md:text-2xl">{title}</h2>

        <div className="flex gap-2">
          <button
            type="button"
            aria-label="Previous"
            onClick={() => scroll(-1)}
            className="grid size-10 cursor-pointer place-items-center rounded-full bg-gray-100 text-gray-600 transition hover:bg-[#16A34A] hover:text-white"
          >
            <FaChevronLeft className="text-sm" />
          </button>
          <button
            type="button"
            aria-label="Next"
            onClick={() => scroll(1)}
            className="grid size-10 cursor-pointer place-items-center rounded-full bg-gray-100 text-gray-600 transition hover:bg-[#16A34A] hover:text-white"
          >
            <FaChevronRight className="text-sm" />
          </button>
        </div>
      </div>

      <div
        ref={rowRef}
        className="flex snap-x snap-mandatory overflow-x-auto scroll-smooth py-4 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden"
      >
        {children}
      </div>
    </section>
  );
}