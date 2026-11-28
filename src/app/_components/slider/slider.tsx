"use client";

import { Swiper, SwiperSlide } from "swiper/react";
import { Navigation, Pagination, Autoplay } from "swiper/modules";

import "swiper/css";
import "swiper/css/navigation";
import "swiper/css/pagination";

export default function Slider({
  spaceBetween = 0,
  slidePreview = 1,
  listOfImage,
}: {
  spaceBetween?: number;
  slidePreview?: number;
  listOfImage: string[];
}) {
  return (
   <Swiper
  style={
    {
      height: "300px",
      width: "100%",
      "--swiper-pagination-color": "#16a34a",
      "--swiper-pagination-bullet-inactive-color": "#ffffff",
      "--swiper-pagination-bullet-inactive-opacity": "0.6",
      "--swiper-navigation-color": "#ffffff",
    } as React.CSSProperties
  }
 
  modules={[Navigation, Pagination, Autoplay]}
  spaceBetween={spaceBetween}
  slidesPerView={slidePreview}
  navigation
  pagination={{ clickable: true 
   }}
  autoplay={{ delay:3000, disableOnInteraction: false }}
  loop
>
  {listOfImage.map((src, i) => (
    <SwiperSlide key={`${i}-${src}`}>
      <img
        src={src}
        alt={`slide ${i + 1}`}
        style={{ width: "100%", height: "100%", objectFit: "cover", display: "block" }}
      />
    </SwiperSlide>
  ))}
</Swiper>
  );
}