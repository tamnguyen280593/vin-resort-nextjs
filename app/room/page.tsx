import Image from 'next/image'
import { Metadata } from 'next'
import React from 'react'
import Card from '@/components/ui/Card'
import Button from '@/components/ui/Button'
import { FiUsers } from 'react-icons/fi'
import { rooms } from '@/resources/rooms'
import { amenityIcons } from '@/resources/amenities'

export const metadata: Metadata = {
  title: 'Rooms - Vin Resort',
  description: 'Discover luxurious rooms at Vin Resort',
}

export default function RoomPage() {
  return (
    <div className="pt-20">
      {/* Hero Section */}
      <section className="relative h-[50vh] flex items-center justify-center">
        <div className="absolute inset-0 z-0">
          <Image
            src="/images/room-deluxe.jpg"
            alt="Rooms"
            fill
            priority
            className="object-cover"
            sizes="100vw"
          />
          <div className="absolute inset-0 bg-black/50" />
        </div>
        <div className="relative z-10 container-custom text-center text-white">
          <h1 className="heading-primary mb-4">Our Rooms</h1>
          <p className="text-xl max-w-2xl mx-auto">
            Discover elegantly designed rooms with modern amenities
          </p>
        </div>
      </section>

      {/* Rooms Section */}
      <section className="section-padding">
        <div className="container-custom">
          <div className="space-y-12">
            {rooms.map((room) => (
              <Card key={room.id} className="overflow-hidden">
                <div className="grid grid-cols-1 lg:grid-cols-2 gap-0">
                  {/* Image */}
                  <div className="relative h-[400px] lg:h-auto">
                    <Image
                      src={room.image}
                      alt={room.name}
                      fill
                      className="object-cover"
                      sizes="(max-width: 1024px) 100vw, 50vw"
                    />
                  </div>

                  {/* Content */}
                  <div className="p-8 lg:p-12 flex flex-col justify-between">
                    <div>
                      <h2 className="text-3xl font-bold mb-4">{room.name}</h2>
                      <p className="text-gray-600 mb-6 leading-relaxed">{room.description}</p>

                      {/* Amenities */}
                      <div className="mb-6">
                        <h3 className="font-semibold mb-3">Amenities:</h3>
                        <div className="grid grid-cols-2 gap-3">
                          {room.amenities.map((amenity) => {
                            const Icon = amenityIcons[amenity] ?? FiUsers
                            if (!Icon) return null
                            return (
                              <div key={amenity} className="flex items-center gap-2 text-gray-700">
                                <Icon className="w-5 h-5 text-primary-600" />
                                <span className="text-sm">{amenity}</span>
                              </div>
                            )
                          })}
                        </div>
                      </div>

                      {/* Capacity */}
                      <div className="flex items-center gap-2 mb-6 text-gray-700">
                        <FiUsers className="w-5 h-5 text-primary-600" />
                        <span>Capacity: {room.capacity} guests</span>
                      </div>
                    </div>

                    {/* Price and Booking */}
                    <div className="flex items-center justify-between pt-6 border-t">
                      <div>
                        <p className="text-2xl font-bold text-primary-600">
                          ${room.price}
                        </p>
                        <p className="text-sm text-gray-500">/ night</p>
                      </div>
                      <Button variant="primary">Book Now</Button>
                    </div>
                  </div>
                </div>
              </Card>
            ))}
          </div>
        </div>
      </section>
    </div>
  )
}

