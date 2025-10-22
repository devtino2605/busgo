"use client";

import { Swiper, SwiperSlide } from "swiper/react";
import {
  Navigation as SwiperNavigation,
  Pagination,
  Autoplay,
} from "swiper/modules";
import "swiper/css";
import "swiper/css/navigation";
import "swiper/css/pagination";

interface BusImageGalleryProps {
  images: string[];
}

const BusImageGallery: React.FC<BusImageGalleryProps> = ({ images }) => {
  return (
    <div className="bg-card rounded-lg border border-border p-6">
      <h3 className="font-bold text-lg mb-4">Hình ảnh xe</h3>
      <Swiper
        modules={[SwiperNavigation, Pagination, Autoplay]}
        spaceBetween={10}
        slidesPerView={1}
        navigation
        pagination={{ clickable: true }}
        autoplay={{ delay: 3000, disableOnInteraction: false }}
        loop={true}
        className="rounded-lg overflow-hidden"
        style={
          {
            "--swiper-navigation-color": "hsl(var(--primary))",
            "--swiper-pagination-color": "hsl(var(--primary))",
          } as any
        }
      >
        {images.map((img, idx) => (
          <SwiperSlide key={idx}>
            <img
              src={img}
              alt={`Xe ${idx + 1}`}
              className="w-full h-80 object-cover"
            />
          </SwiperSlide>
        ))}
      </Swiper>

      {/* Thumbnails */}
      <div className="grid grid-cols-3 gap-2 mt-3">
        {images.map((img, idx) => (
          <img
            key={idx}
            src={img}
            alt={`Thumbnail ${idx + 1}`}
            className="w-full h-20 object-cover rounded border-2 border-border hover:border-primary cursor-pointer transition-all"
          />
        ))}
      </div>
    </div>
  );
};

export default BusImageGallery;
