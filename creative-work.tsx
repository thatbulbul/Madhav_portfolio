"use client"

import { motion } from "framer-motion"
import { ExternalLink, Palette, Video, FileImage } from "lucide-react"
import { Card, CardContent } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import Image from "next/image"

const creativeWork = [
  {
    id: 1,
    title: "Meta Ads Creative Suite",
    type: "Ad Creatives",
    tool: "Canva",
    image: "/placeholder.svg?height=300&width=400",
    description: "High-converting ad creatives for B2B SaaS campaign",
    results: "4.2x ROAS, 25% CTR improvement",
    icon: FileImage,
  },
  {
    id: 2,
    title: "Product Launch Video",
    type: "Video Content",
    tool: "CapCut",
    image: "/placeholder.svg?height=300&width=400",
    description: "Engaging product launch video with motion graphics",
    results: "2M+ views, 15% conversion rate",
    icon: Video,
  },
  {
    id: 3,
    title: "Brand Identity Package",
    type: "Branding",
    tool: "Canva",
    image: "/placeholder.svg?height=300&width=400",
    description: "Complete brand identity for tech startup",
    results: "Increased brand recognition by 300%",
    icon: Palette,
  },
  {
    id: 4,
    title: "Social Media Templates",
    type: "Templates",
    tool: "Canva",
    image: "/placeholder.svg?height=300&width=400",
    description: "Consistent social media template system",
    results: "50% faster content creation",
    icon: FileImage,
  },
  {
    id: 5,
    title: "Explainer Video Series",
    type: "Video Content",
    tool: "VN Editor",
    image: "/placeholder.svg?height=300&width=400",
    description: "Educational video series for complex products",
    results: "80% completion rate, 500+ leads",
    icon: Video,
  },
  {
    id: 6,
    title: "E-commerce Banners",
    type: "Web Graphics",
    tool: "Canva",
    image: "/placeholder.svg?height=300&width=400",
    description: "Conversion-optimized website banners",
    results: "35% increase in click-through rate",
    icon: FileImage,
  },
]

const categories = ["All", "Ad Creatives", "Video Content", "Branding", "Templates", "Web Graphics"]

export function CreativeWork() {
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
          <h2 className="text-4xl font-bold text-gray-900 mb-4">Creative Work</h2>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            From ad creatives to video content, here's a showcase of my design and creative work that drives engagement
            and conversions.
          </p>
        </motion.div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {creativeWork.map((work, index) => (
            <motion.div
              key={work.id}
              initial={{ opacity: 0, y: 50 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.1, duration: 0.6 }}
              viewport={{ once: true }}
              whileHover={{ y: -10 }}
            >
              <Card className="overflow-hidden hover:shadow-xl transition-all duration-300 group">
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
                  <div className="absolute top-4 left-4">
                    <Badge className="bg-white text-gray-900">
                      <work.icon className="h-3 w-3 mr-1" />
                      {work.type}
                    </Badge>
                  </div>
                  <div className="absolute top-4 right-4">
                    <Badge variant="outline" className="bg-white/90">
                      {work.tool}
                    </Badge>
                  </div>
                </div>

                <CardContent className="p-6">
                  <h3 className="font-bold text-xl mb-2">{work.title}</h3>
                  <p className="text-gray-600 mb-4">{work.description}</p>

                  <div className="bg-green-50 border border-green-200 rounded-lg p-3">
                    <p className="text-sm font-semibold text-green-800 mb-1">Results:</p>
                    <p className="text-sm text-green-700">{work.results}</p>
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
