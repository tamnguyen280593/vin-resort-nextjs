import Hero from '@/components/sections/Hero'
import Features from '@/components/sections/Features'
import Image from 'next/image'
import Button from '@/components/ui/Button'
import Link from 'next/link'
import Swiper from '@/components/ui/Swiper'
import { roomPreviews } from '@/resources/rooms'
import { testimonials } from '@/resources/testimonials'

export default function HomePage() {
  return (
    <>
      <Hero />
      
      <Features />

      {/* About Preview */}
      <section className="section-padding">
        <div className="container-custom">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <div>
              <h2 className="heading-secondary mb-6">
                Experience <span className="text-gradient">Luxury</span> Getaway
              </h2>
              <p className="text-gray-600 mb-4 leading-relaxed">
                Vin Resort is the ideal destination for those seeking relaxation and a premium 
                vacation experience. With a prime location, modern architecture, and professional 
                service, we are committed to creating unforgettable moments for you.
              </p>
              <p className="text-gray-600 mb-6 leading-relaxed">
                From luxurious rooms to fine dining restaurants, from relaxing spa treatments to 
                diverse entertainment activities, everything at Vin Resort is designed to meet 
                all your needs.
              </p>
              <Button href="/about" variant="primary" className="md:!px-6 md:!py-3 md:!text-base">
                Learn More About Us
              </Button>
            </div>
            <div className="relative h-[500px] rounded-2xl overflow-hidden shadow-xl">
              <Image
                src="/images/about-preview.jpg"
                alt="Resort interior"
                fill
                className="object-cover"
                sizes="(max-width: 1024px) 100vw, 50vw"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Rooms Preview */}
      <section className="section-padding bg-gray-50">
        <div className="container-custom">
          <div className="text-center mb-12">
            <h2 className="heading-secondary mb-4">Luxurious Rooms</h2>
            <p className="text-gray-600 max-w-2xl mx-auto">
              Discover elegantly designed rooms with modern amenities
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-8">
            {roomPreviews.map((room) => (
              <Link
                key={room.id}
                href="/room"
                className="group relative h-[400px] rounded-xl overflow-hidden shadow-lg hover:shadow-2xl transition-all duration-300"
              >
                <Image
                  src={room.image}
                  alt={room.title}
                  fill
                  className="object-cover group-hover:scale-110 transition-transform duration-500"
                  sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/20 to-transparent" />
                <div className="absolute bottom-0 left-0 right-0 p-6 text-white">
                  <h3 className="text-2xl font-bold mb-2">{room.title}</h3>
                  <p className="text-sm opacity-90">From ${room.price}/night</p>
                </div>
              </Link>
            ))}
          </div>

          <div className="text-center">
            <Button href="/room" variant="primary" size="md" className="md:!px-8 md:!py-4 md:!text-lg">
              View All Rooms
            </Button>
          </div>
        </div>
      </section>

      {/* Testimonials Section */}
      <section className="section-padding">
        <div className="container-custom">
          <div className="text-center mb-12">
            <h2 className="heading-secondary mb-4">
              What Our <span className="text-gradient">Guests</span> Say
            </h2>
            <p className="text-gray-600 max-w-2xl mx-auto">
              Experience the luxury and comfort that our guests have enjoyed
            </p>
          </div>

          <div className="relative px-4 md:px-8">
            <Swiper
              showArrows={true}
              slidesPerView={1}
              spaceBetween={24}
              breakpoints={{
                768: {
                  slidesPerView: 3,
                  spaceBetween: 32,
                },
              }}
              loop={true}
              slideClassName="!pb-4"
            >
              {testimonials.map((testimonial) => (
                <div
                  key={testimonial.id}
                  className="bg-white rounded-xl shadow-md p-6 md:p-8 hover:shadow-lg transition-all duration-300 h-full"
                >
                  <div className="flex items-center mb-4">
                    {[...Array(testimonial.rating)].map((_, i) => (
                      <svg
                        key={i}
                        className="w-5 h-5 text-yellow-400"
                        fill="currentColor"
                        viewBox="0 0 20 20"
                      >
                        <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
                      </svg>
                    ))}
                  </div>
                  <p className="text-gray-600 mb-6 leading-relaxed italic line-clamp-3">
                    "{testimonial.comment}"
                  </p>
                  <div className="flex items-center">
                    <div className="relative w-12 h-12 rounded-full overflow-hidden mr-4 flex-shrink-0">
                      <Image
                        src={testimonial.avatar}
                        alt={testimonial.name}
                        fill
                        className="object-cover"
                        sizes="48px"
                      />
                    </div>
                    <div>
                      <h4 className="font-semibold text-gray-900">{testimonial.name}</h4>
                      <p className="text-sm text-gray-500">{testimonial.location}</p>
                    </div>
                  </div>
                </div>
              ))}
            </Swiper>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="section-padding bg-gradient-to-r from-primary-600 to-primary-800">
        <div className="container-custom text-center text-white">
          <h2 className="heading-secondary mb-6 text-white">
            Ready for Your Perfect Getaway?
          </h2>
          <p className="text-xl mb-8 max-w-2xl mx-auto opacity-90">
            Book your stay today and experience the luxury you deserve
          </p>
          <div className="flex flex-col sm:flex-row gap-3 md:gap-4 justify-center">
            <Button href="/room" variant="secondary" size="md" className="md:!px-8 md:!py-4 md:!text-lg">
              Book Now
            </Button>
            <Button href="/contact" variant="outline" size="md" className="bg-white/10 backdrop-blur-sm border-white text-white hover:bg-white/20 md:!px-8 md:!py-4 md:!text-lg">
              Contact Us
            </Button>
          </div>
        </div>
      </section>
    </>
  )
}

