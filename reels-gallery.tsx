"use client"

import { motion } from "framer-motion"
import { Play, Eye, Heart, Share, TrendingUp } from "lucide-react"
import { Card, CardContent } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import Image from "next/image"

const viralReels = [
  {
    id: 1,
    title: "Legal Consultation Made Simple",
    company: "Counsel India",
    thumbnail: "/placeholder.svg?height=400&width=300",
    views: "1.2M",
    likes: "85K",
    shares: "12K",
    description: "Simplified complex legal processes into digestible content",
    whatWorked: "Clear problem-solution format + relatable scenarios + strong CTA",
    results: "Generated 2,500+ consultation bookings",
    tags: ["Legal", "Educational", "Problem-Solution"],
  },
  {
    id: 2,
    title: "Dream Home Reality Check",
    company: "BOP Realty",
    thumbnail: "/placeholder.svg?height=400&width=300",
    views: "800K",
    likes: "45K",
    shares: "8K",
    description: "Showcased luxury properties with emotional storytelling",
    whatWorked: "Aspirational content + before/after reveals + trending audio",
    results: "150+ property inquiries, 25 site visits booked",
    tags: ["Real Estate", "Luxury", "Aspirational"],
  },
  {
    id: 3,
    title: "Skill Up in 30 Days",
    company: "Upskillab",
    thumbnail: "/placeholder.svg?height=400&width=300",
    views: "650K",
    likes: "38K",
    shares: "6K",
    description: "30-day skill transformation journey showcase",
    whatWorked: "Transformation story + student testimonials + quick tips",
    results: "500+ course enrollments in 48 hours",
    tags: ["Ed-Tech", "Transformation", "Student Success"],
  },
  {
    id: 4,
    title: "Marketing Myths Busted",
    company: "Social Banana",
    thumbnail: "/placeholder.svg?height=400&width=300",
    views: "500K",
    likes: "32K",
    shares: "5K",
    description: "Debunked common marketing misconceptions with humor",
    whatWorked: "Myth vs Reality format + humor + actionable insights",
    results: "Established thought leadership, 1K+ new followers",
    tags: ["Marketing", "Educational", "Myth-busting"],
  },
  {
    id: 5,
    title: "Mental Health Awareness",
    company: "We Avec U",
    thumbnail: "/placeholder.svg?height=400&width=300",
    views: "400K",
    likes: "28K",
    shares: "4K",
    description: "Sensitive mental health awareness with positive messaging",
    whatWorked: "Empathetic storytelling + hope-focused message + community building",
    results: "300+ workshop registrations, increased awareness",
    tags: ["Mental Health", "Awareness", "Community"],
  },
  {
    id: 6,
    title: "Behind the Scenes Magic",
    company: "Social Banana",
    thumbnail: "/placeholder.svg?height=400&width=300",
    views: "350K",
    likes: "22K",
    shares: "3K",
    description: "BTS of creating viral content using CapCut and VN",
    whatWorked: "BTS content + tool tutorials + personality-driven approach",
    results: "Positioned as content creation expert",
    tags: ["BTS", "Content Creation", "Tools"],
  },
]

export function ReelsGallery() {
  return (
    <section id="reels" className="py-20 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <h2 className="text-4xl font-bold text-gray-900 mb-4">Viral Reels Gallery</h2>
          <div className="w-24 h-1 bg-gradient-to-r from-blue-600 to-purple-600 mx-auto mb-8"></div>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            Content that doesn't just get views—it drives real business results. Here are my top-performing reels.
          </p>
        </motion.div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {viralReels.map((reel, index) => (
            <motion.div
              key={reel.id}
              initial={{ opacity: 0, y: 50 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.1, duration: 0.6 }}
              viewport={{ once: true }}
              whileHover={{ y: -10 }}
            >
              <Card className="overflow-hidden hover:shadow-xl transition-all duration-300 group h-full">
                <div className="relative">
                  <Image
                    src={reel.thumbnail || "/placeholder.svg"}
                    alt={reel.title}
                    width={300}
                    height={400}
                    className="w-full h-64 object-cover"
                  />
                  <div className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center">
                    <Play className="h-12 w-12 text-white" />
                  </div>
                  <div className="absolute top-4 right-4">
                    <Badge className="bg-red-500 text-white">
                      <TrendingUp className="h-3 w-3 mr-1" />
                      Viral
                    </Badge>
                  </div>
                  <div className="absolute top-4 left-4">
                    <Badge variant="outline" className="bg-white/90 text-gray-900">
                      {reel.company}
                    </Badge>
                  </div>
                </div>

                <CardContent className="p-6 flex-1 flex flex-col">
                  <h3 className="font-bold text-lg mb-2 line-clamp-2">{reel.title}</h3>
                  <p className="text-gray-600 text-sm mb-4 line-clamp-2">{reel.description}</p>

                  <div className="flex justify-between items-center mb-4 text-sm text-gray-500">
                    <div className="flex items-center space-x-1">
                      <Eye className="h-4 w-4" />
                      <span className="font-semibold">{reel.views}</span>
                    </div>
                    <div className="flex items-center space-x-1">
                      <Heart className="h-4 w-4" />
                      <span className="font-semibold">{reel.likes}</span>
                    </div>
                    <div className="flex items-center space-x-1">
                      <Share className="h-4 w-4" />
                      <span className="font-semibold">{reel.shares}</span>
                    </div>
                  </div>

                  <div className="space-y-3 mb-4 flex-1">
                    <div>
                      <p className="text-xs font-semibold text-blue-600 mb-1">What Worked:</p>
                      <p className="text-xs text-gray-600">{reel.whatWorked}</p>
                    </div>
                    <div>
                      <p className="text-xs font-semibold text-green-600 mb-1">Results:</p>
                      <p className="text-xs text-gray-600">{reel.results}</p>
                    </div>
                  </div>

                  <div className="flex flex-wrap gap-1">
                    {reel.tags.map((tag) => (
                      <Badge key={tag} variant="outline" className="text-xs">
                        {tag}
                      </Badge>
                    ))}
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
