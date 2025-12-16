'use client'

import { Swiper as SwiperComponent, SwiperSlide } from 'swiper/react'
import { Navigation, Autoplay, EffectFade } from 'swiper/modules'
import { ReactNode } from 'react'
import { FiChevronLeft, FiChevronRight } from 'react-icons/fi'

// Import Swiper styles
import 'swiper/css'
import 'swiper/css/navigation'
import 'swiper/css/effect-fade'

interface SwiperProps {
  children: ReactNode[]
  className?: string
  slideClassName?: string
  showArrows?: boolean
  autoplay?: boolean | { delay?: number; disableOnInteraction?: boolean }
  effect?: 'slide' | 'fade' | 'cube' | 'coverflow' | 'flip'
  loop?: boolean
  slidesPerView?: number | 'auto'
  spaceBetween?: number
  breakpoints?: {
    [width: number]: {
      slidesPerView?: number
      spaceBetween?: number
    }
  }
}

export default function Swiper({
  children,
  className = '',
  slideClassName = '',
  showArrows = true,
  autoplay = false,
  effect = 'slide',
  loop = true,
  slidesPerView = 1,
  spaceBetween = 0,
  breakpoints,
}: SwiperProps) {
  const modules = [Navigation]
  
  if (autoplay) {
    modules.push(Autoplay)
  }
  
  if (effect === 'fade') {
    modules.push(EffectFade)
  }

  const autoplayConfig = typeof autoplay === 'object' 
    ? autoplay 
    : autoplay 
      ? { delay: 5000, disableOnInteraction: false }
      : false

  return (
    <div className={`relative ${className}`}>
      <SwiperComponent
        modules={modules}
        navigation={showArrows ? {
          nextEl: '.swiper-button-next-custom',
          prevEl: '.swiper-button-prev-custom',
        } : false}
        autoplay={autoplayConfig}
        effect={effect}
        loop={loop}
        slidesPerView={slidesPerView}
        spaceBetween={spaceBetween}
        breakpoints={breakpoints}
        className="w-full h-full"
      >
        {children.map((child, index) => (
          <SwiperSlide key={index} className={slideClassName}>
            {child}
          </SwiperSlide>
        ))}
      </SwiperComponent>

      {/* Custom Navigation Arrows */}
      {showArrows && (
        <>
          <button
            className="swiper-button-prev-custom absolute left-2 md:left-4 top-1/2 -translate-y-1/2 z-20 w-6 h-6 md:w-12 md:h-12 bg-white/80 hover:bg-white rounded-full flex items-center justify-center shadow-lg transition-all duration-200 hover:scale-110"
            aria-label="Previous slide"
          >
            <FiChevronLeft className="w-3 h-3 md:w-6 md:h-6 text-gray-800" />
          </button>
          <button
            className="swiper-button-next-custom absolute right-2 md:right-4 top-1/2 -translate-y-1/2 z-20 w-6 h-6 md:w-12 md:h-12 bg-white/80 hover:bg-white rounded-full flex items-center justify-center shadow-lg transition-all duration-200 hover:scale-110"
            aria-label="Next slide"
          >
            <FiChevronRight className="w-3 h-3 md:w-6 md:h-6 text-gray-800" />
          </button>
        </>
      )}

    </div>
  )
}

