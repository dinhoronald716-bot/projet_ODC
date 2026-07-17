import React from "react";
import { Swiper, SwiperSlide } from "swiper/react";
import { Autoplay, Pagination, Navigation, EffectFade } from "swiper/modules";
import "swiper/css";
import "swiper/css/pagination";
import "swiper/css/navigation";
import "swiper/css/effect-fade";
import "./Carousel.css";

export default function Carousel({
  items,
  renderItem,
  slidesPerView = 1,
  spaceBetween = 24,
  autoplay = true,
  loop = true,
  effect = "slide",
  breakpoints,
  className = ""
}) {
  return (
    <Swiper
      modules={[Autoplay, Pagination, Navigation, EffectFade]}
      slidesPerView={slidesPerView}
      spaceBetween={spaceBetween}
      loop={loop}
      effect={effect}
      speed={800}
      autoplay={autoplay ? { delay: 4200, disableOnInteraction: false } : false}
      pagination={{ clickable: true }}
      navigation
      breakpoints={breakpoints}
      className={`lumina-carousel ${className}`}
    >
      {items.map((item, i) => (
        <SwiperSlide key={item.id || i}>{renderItem(item, i)}</SwiperSlide>
      ))}
    </Swiper>
  );
}
