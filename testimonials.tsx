"use client"

import { motion } from "framer-motion"
import { Star, Quote } from "lucide-react"
import { Card, CardContent } from "@/components/ui/card"
import Image from "next/image"

const testimonials = [
  {
    id: 1,
    name: "Sarah Johnson",
    role: "CEO, TechStartup Inc.",
    company: "TechStartup Inc.",
    image: "/placeholder.svg?height=80&width=80",
    rating: 5,
    text: "Madhav transformed our marketing completely. Our lead quality improved by 300% and CAC dropped by 70%. His strategic approach and creative execution are unmatched.",
  },
  {
    id: 2,
    name: "Michael Chen",
    role: "Marketing Director",
    company: "E-commerce Giant",
    image: "/placeholder.svg?height=80&width=80",
    rating: 5,
    text: "Working with Madhav was a game-changer. His viral content strategy increased our social reach by 400% and boosted sales significantly. Highly recommend!",
  },
  {
    id: 3,
    name: "Emily Rodriguez",
    role: "Founder",
    company: "Local Restaurant Chain",
    image: "/placeholder.svg?height=80&width=80",
    rating: 5,
    text: "Madhav helped us build our entire digital presence from scratch. We went from zero online presence to 50K+ followers and 800% increase in online orders.",
  },
]

export function Testimonials() {
  return (
    <section className="py-20 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <h2 className="text-4xl font-bold text-gray-900 mb-4">What Clients Say</h2>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            Don't just take my word for it. Here's what my clients have to say about working with me.
          </p>
        </motion.div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {testimonials.map((testimonial, index) => (
            <motion.div
              key={testimonial.id}
              initial={{ opacity: 0, y: 50 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.2, duration: 0.6 }}
              viewport={{ once: true }}
              whileHover={{ y: -5 }}
            >
              <Card className="h-full hover:shadow-xl transition-all duration-300">
                <CardContent className="p-6">
                  <div className="flex items-center mb-4">
                    <Quote className="h-8 w-8 text-blue-600 mb-4" />
                  </div>

                  <p className="text-gray-700 mb-6 italic">"{testimonial.text}"</p>

                  <div className="flex items-center mb-4">
                    {[...Array(testimonial.rating)].map((_, i) => (
                      <Star key={i} className="h-5 w-5 text-yellow-400 fill-current" />
                    ))}
                  </div>

                  <div className="flex items-center">
                    <Image
                      src={testimonial.image || "/placeholder.svg"}
                      alt={testimonial.name}
                      width={50}
                      height={50}
                      className="rounded-full mr-4"
                    />
                    <div>
                      <p className="font-semibold text-gray-900">{testimonial.name}</p>
                      <p className="text-sm text-gray-600">{testimonial.role}</p>
                      <p className="text-sm text-blue-600">{testimonial.company}</p>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}
