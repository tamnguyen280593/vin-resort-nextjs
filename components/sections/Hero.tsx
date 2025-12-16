'use client'

import Image from 'next/image'
import Button from '@/components/ui/Button'
import Swiper from '@/components/ui/Swiper'
import { heroSlides } from '@/resources/hero'

export default function Hero() {
  return (
    <section className="relative h-[70vh] md:h-screen overflow-hidden">
      <Swiper
        showArrows={true}
        autoplay={{ delay: 5000, disableOnInteraction: false }}
        effect="fade"
        loop={true}
        className="h-full"
      >
        {heroSlides.map((slide, index) => (
          <div key={index} className="relative h-[70vh] md:h-screen flex items-center justify-center">
            {/* Background Image */}
            <div className="absolute inset-0 z-0">
              <Image
                src={slide.image}
                alt={slide.title}
                fill
                priority={index === 0}
                className="object-cover"
                sizes="100vw"
              />
              <div className="absolute inset-0 bg-black/40" />
            </div>

            {/* Content */}
            <div className="relative z-10 container-custom text-center text-white">
              <h1 className="text-3xl md:text-5xl lg:text-6xl font-bold tracking-tight mb-4 md:mb-6 animate-fade-in">
                {slide.title}
              </h1>
              <p className="text-base md:text-xl lg:text-2xl mb-6 md:mb-8 max-w-2xl mx-auto opacity-90 px-4">
                {slide.description}
              </p>
              <div className="flex flex-col sm:flex-row gap-3 md:gap-4 justify-center px-4">
                <Button href={slide.primaryButton.href} size="md" variant="primary" className="md:!px-8 md:!py-4 md:!text-lg">
                  {slide.primaryButton.text}
                </Button>
                <Button 
                  href={slide.secondaryButton.href} 
                  size="md" 
                  variant="outline" 
                  className="bg-white/10 backdrop-blur-sm border-white text-white hover:bg-white/20 md:!px-8 md:!py-4 md:!text-lg"
                >
                  {slide.secondaryButton.text}
                </Button>
              </div>
            </div>
          </div>
        ))}
      </Swiper>

      {/* Scroll Indicator */}
      <div className="absolute bottom-8 left-1/2 transform -translate-x-1/2 z-10 animate-bounce">
        <div className="w-6 h-10 border-2 border-white rounded-full flex justify-center">
          <div className="w-1 h-3 bg-white rounded-full mt-2" />
        </div>
      </div>
    </section>
  )
}
