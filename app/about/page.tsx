import Image from 'next/image'
import { Metadata } from 'next'
import { teamMembers } from '@/resources/team'
import { coreValues } from '@/resources/values'

export const metadata: Metadata = {
  title: 'About - Vin Resort',
  description: 'Learn about Vin Resort - A luxury resort with world-class service',
}

export default function AboutPage() {
  return (
    <div className="pt-20">
      {/* Hero Section */}
      <section className="relative h-[60vh] flex items-center justify-center">
        <div className="absolute inset-0 z-0">
          <Image
            src="/images/about-hero.jpg"
            alt="About us"
            fill
            priority
            className="object-cover"
            sizes="100vw"
          />
          <div className="absolute inset-0 bg-black/50" />
        </div>
        <div className="relative z-10 container-custom text-center text-white">
          <h1 className="heading-primary mb-4">About Vin Resort</h1>
          <p className="text-xl max-w-2xl mx-auto">
            Our story begins with a passion for delivering exceptional vacation experiences
          </p>
        </div>
      </section>

      {/* Story Section */}
      <section className="section-padding">
        <div className="container-custom">
          <div className="max-w-4xl mx-auto">
            <div className="prose prose-lg max-w-none">
              <h2 className="heading-secondary mb-6">Our Story</h2>
              <p className="text-gray-600 mb-6 leading-relaxed">
                Vin Resort was founded with the vision of becoming a premier vacation destination, 
                where every guest experiences dedicated care and premium service. From the very beginning, 
                we have placed service quality and guest satisfaction at the forefront.
              </p>
              <p className="text-gray-600 mb-6 leading-relaxed">
                With a professional team, well-trained and always committed to service excellence, 
                we promise to deliver memorable moments throughout your stay. Every detail, from room 
                design to restaurant menus, is carefully crafted with attention to excellence.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Values Section */}
      <section className="section-padding bg-gray-50">
        <div className="container-custom">
          <div className="text-center mb-12">
            <h2 className="heading-secondary mb-4">Core Values</h2>
            <p className="text-gray-600 max-w-2xl mx-auto">
              The values that guide all our activities and decisions
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {coreValues.map((value, index) => (
              <div key={index} className="bg-white p-8 rounded-xl shadow-md">
                <h3 className="text-2xl font-bold mb-4 text-primary-600">{value.title}</h3>
                <p className="text-gray-600 leading-relaxed">{value.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Team Section */}
      <section className="section-padding">
        <div className="container-custom">
          <div className="text-center mb-12">
            <h2 className="heading-secondary mb-4">Our Team</h2>
            <p className="text-gray-600 max-w-2xl mx-auto">
              The talented and passionate people behind Vin Resort's success
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {teamMembers.map((member, index) => (
              <div key={index} className="text-center">
                <div className="relative w-64 h-64 mx-auto mb-4 rounded-full overflow-hidden shadow-lg">
                  <Image
                    src={member.image}
                    alt={member.name}
                    fill
                    className="object-cover"
                    sizes="256px"
                  />
                </div>
                <h3 className="text-xl font-bold mb-2">{member.name}</h3>
                <p className="text-primary-600">{member.role}</p>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  )
}

