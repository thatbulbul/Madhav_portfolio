"use client"

import { motion } from "framer-motion"
import { ExternalLink, Palette, Video, FileImage, Layers } from "lucide-react"
import { Card, CardContent } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import Image from "next/image"

const creativeWork = [
  {
    id: 1,
    title: "Legal Services Ad Campaign",
    category: "Real Estate Ads",
    tool: "Canva",
    image: "/placeholder.svg?height=300&width=400",
    description: "High-converting ad creatives for Counsel India's legal consultation services",
    results: "4.2x ROAS, 25% CTR improvement",
    icon: FileImage,
    company: "Counsel India",
  },
  {
    id: 2,
    title: "Property Showcase Reels",
    category: "Video Content",
    tool: "CapCut",
    image: "/placeholder.svg?height=300&width=400",
    description: "Cinematic property showcase videos for premium real estate projects",
    results: "2M+ views, 15% conversion rate",
    icon: Video,
    company: "BOP Realty",
  },
  {
    id: 3,
    title: "Course Brochure Design",
    category: "Ed-Tech Brochures",
    tool: "Canva",
    image: "/placeholder.svg?height=300&width=400",
    description: "Professional course brochures and marketing materials for Upskillab",
    results: "Increased course inquiries by 300%",
    icon: Palette,
    company: "Upskillab",
  },
  {
    id: 4,
    title: "Social Media Templates",
    category: "Templates",
    tool: "Canva",
    image: "/placeholder.svg?height=300&width=400",
    description: "Consistent brand templates for Social Banana's content strategy",
    results: "50% faster content creation",
    icon: Layers,
    company: "Social Banana",
  },
  {
    id: 5,
    title: "Mental Health Awareness",
    category: "Video Content",
    tool: "VN Editor",
    image: "/placeholder.svg?height=300&width=400",
    description: "Sensitive and impactful mental health awareness video content",
    results: "80% completion rate, 500+ workshop signups",
    icon: Video,
    company: "We Avec U",
  },
  {
    id: 6,
    title: "Real Estate Banners",
    category: "Web Graphics",
    tool: "Canva",
    image: "/placeholder.svg?height=300&width=400",
    description: "Conversion-optimized website banners for property listings",
    results: "35% increase in click-through rate",
    icon: FileImage,
    company: "BOP Realty",
  },
  {
    id: 7,
    title: "Legal Process Explainer",
    category: "Video Content",
    tool: "CapCut",
    image: "/placeholder.svg?height=300&width=400",
    description: "Simplified legal process explanation videos for client education",
    results: "90% client satisfaction, reduced support queries",
    icon: Video,
    company: "Counsel India",
  },
  {
    id: 8,
    title: "Course Landing Pages",
    category: "Web Graphics",
    tool: "Canva",
    image: "/placeholder.svg?height=300&width=400",
    description: "High-converting landing page designs for online courses",
    results: "45% conversion rate improvement",
    icon: FileImage,
    company: "Upskillab",
  },
]

const categories = ["All", "Real Estate Ads", "Video Content", "Ed-Tech Brochures", "Templates", "Web Graphics"]

export function CreativeGallery() {
  return (
    <section id="creative" className="py-20 bg-gray-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <h2 className="text-4xl font-bold text-gray-900 mb-4">Creative Gallery</h2>
          <div className="w-24 h-1 bg-gradient-to-r from-blue-600 to-purple-600 mx-auto mb-8"></div>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            From ad creatives to video content, here's a showcase of my design work that drives engagement and
            conversions across industries.
          </p>
        </motion.div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
          {creativeWork.map((work, index) => (
            <motion.div
              key={work.id}
              initial={{ opacity: 0, y: 50 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.1, duration: 0.6 }}
              viewport={{ once: true }}
              whileHover={{ y: -10 }}
            >
              <Card className="overflow-hidden hover:shadow-xl transition-all duration-300 group h-full">
                <div className="relative">
                  <Image
                    src={work.image || "/placeholder.svg"}
                    alt={work.title}
                    width={400}
                    height={300}
                    className="w-full h-48 object-cover"
                  />
                  <div className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center">
                    <ExternalLink className="h-8 w-8 text-white" />
                  </div>
                  <div className="absolute top-3 left-3">
                    <Badge className="bg-white text-gray-900">
                      <work.icon className="h-3 w-3 mr-1" />
                      {work.category}
                    </Badge>
                  </div>
                  <div className="absolute top-3 right-3">
                    <Badge variant="outline" className="bg-white/90">
                      {work.tool}
                    </Badge>
                  </div>
                </div>

                <CardContent className="p-4 flex-1 flex flex-col">
                  <div className="mb-2">
                    <Badge variant="secondary" className="text-xs mb-2">
                      {work.company}
                    </Badge>
                  </div>
                  <h3 className="font-bold text-lg mb-2 line-clamp-2">{work.title}</h3>
                  <p className="text-gray-600 text-sm mb-4 flex-1">{work.description}</p>

                  <div className="bg-green-50 border border-green-200 rounded-lg p-3">
                    <p className="text-sm font-semibold text-green-800 mb-1">Results:</p>
                    <p className="text-sm text-green-700">{work.results}</p>
                  </div>
                </CardContent>
              </Card>
            </motion.div>
          ))}
        </div>

        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
          className="text-center mt-12"
        >
          <div className="bg-gradient-to-r from-blue-50 to-purple-50 rounded-2xl p-8">
            <h3 className="text-2xl font-bold text-gray-900 mb-4">Tools I Master</h3>
            <div className="flex flex-wrap justify-center gap-4">
              {["Canva", "CapCut", "VN Editor", "Adobe Creative Suite", "Figma"].map((tool) => (
                <Badge key={tool} variant="outline" className="px-4 py-2 text-lg">
                  {tool}
                </Badge>
              ))}
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  )
}
