export interface Testimonial {
  id: number
  name: string
  location: string
  rating: number
  comment: string
  avatar: string
}

export const testimonials: Testimonial[] = [
  {
    id: 1,
    name: 'Sarah Johnson',
    location: 'New York, USA',
    rating: 5,
    comment: 'Absolutely stunning resort! The rooms are luxurious, the service is impeccable, and the views are breathtaking. We had an unforgettable stay.',
    avatar: '/images/testimonial-sarah.jpg',
  },
  {
    id: 2,
    name: 'Michael Chen',
    location: 'Singapore',
    rating: 5,
    comment: 'The perfect getaway destination. From the spa treatments to the fine dining, everything exceeded our expectations. Highly recommended!',
    avatar: '/images/testimonial-michael.jpg',
  },
  {
    id: 3,
    name: 'Emma Williams',
    location: 'London, UK',
    rating: 5,
    comment: 'Vin Resort truly lives up to its reputation. The staff went above and beyond to make our anniversary special. We will definitely return!',
    avatar: '/images/testimonial-emma.jpg',
  },
  {
    id: 4,
    name: 'David Martinez',
    location: 'Barcelona, Spain',
    rating: 5,
    comment: 'An exceptional experience from start to finish. The attention to detail and personalized service made our vacation truly memorable.',
    avatar: '/images/testimonial-david.jpg',
  },
  {
    id: 5,
    name: 'Lisa Anderson',
    location: 'Sydney, Australia',
    rating: 5,
    comment: 'The perfect blend of luxury and relaxation. The resort facilities are world-class and the staff are incredibly attentive and friendly.',
    avatar: '/images/testimonial-lisa.jpg',
  },
]

