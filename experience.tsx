"use client"

import { motion } from "framer-motion"
import { TrendingUp, Users, DollarSign, Eye, Target, Zap } from "lucide-react"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import Image from "next/image"

const experiences = [
  {
    company: "Counsel India",
    role: "Digital Marketing Executive",
    period: "Feb,2024 - Oct,2024",
    logo: "/placeholder.svg?height=60&width=60",
    description: "Scaled reels from 1K to 1M+ views, managed ₹20L/month ad budget, generated 20K+ leads",
    achievements: [
      "Scaled reels from 1K to 35M+ views",
      "Managed ₹7-8L/month ad budget",
      "Generated 20,000+ qualified leads",
      "Designed creatives for ads, reels, and landing pages",
    ],
    metrics: [
      { icon: Eye, value: "35M+", label: "Reel Views" },
      { icon: DollarSign, value: "₹7-8L", label: "Monthly Budget" },
      { icon: Users, value: "20K+", label: "Leads Generated" },
    ],
    tags: ["Meta Ads", "Content Creation", "Lead Generation", "Creative Design"],
    color: "from-blue-500 to-blue-600",
  },
  {
    company: "BOP Realty",
    role: " Sr.Digital Marketing Executive",
    period: "Oct,2024 - Present",
    logo: "/placeholder.svg?height=60&width=60",
    description: "Revived dead social media presence, managed ₹10L/month ad budget for premium builders",
    achievements: [
      "Revived dead social media presence",
      "₹10L/month ad budget for builders like Gaurs, Bhutani, Elan, Migsun, Godrej",
      "Created viral reels and full content strategy",
      "In-house design and creative production",
    ],
    metrics: [
      { icon: TrendingUp, value: "300%", label: "Engagement/reach Growth" },
      { icon: DollarSign, value: "₹2-3L", label: "Monthly Budget" },
      { icon: Target, value: "1K+", label: "Leads Generated" },
    ],
    tags: ["Real Estate Marketing", "Content Strategy", "Viral Reels", "Brand Awareness" , "Ad strategy" ],
    color: "from-green-500 to-green-600",
  },
  {
    company: "Upskillab",
    role: " Marketing Consultant ",
    period: " May,2025 - Present ",
    logo: "/placeholder.svg?height=60&width=60",
    description: "Built ed-tech startup from 0 to 1K followers in 2 months, generated 1,000+ leads",
    achievements: [
      "Built from 0 to 1K followers in 2 months",
      "Ran ad campaigns generating 1,000+ leads",
      "Designed brochures, creatives, and landing page visuals",
      "Complete brand building from scratch",
    ],
    metrics: [
      { icon: Users, value: "1K+", label: "Followers Gained" },
      { icon: Target, value: "1K+", label: "Leads Generated" },
      { icon: Zap, value: "2 Months", label: "Timeline" },
    ],
    tags: ["Ed-Tech", "Brand Building", "Lead Generation", "Visual Design"],
    color: "from-purple-500 to-purple-600",
  },
  {
    company: "Social Banana",
    role: "Content Creator & Strategist",
    period: " May,2025 - Present ",
    logo: "/placeholder.svg?height=60&width=60",
    description: "Personal project creating viral reels with 500K+ views using creative storytelling",
    achievements: [
      "Created reels that went viral (500K+ views)",
      "Designed, scripted, and edited using Canva, VN, and CapCut",
      "Built a relatable and fun brand from scratch",
      "Established personal brand in marketing space",
    ],
    metrics: [
      { icon: Eye, value: "500K+", label: "Total Views" },
      { icon: TrendingUp, value: "15%", label: "Engagement Rate" },
      { icon: Users, value: "1K+", label: "Followers" },
    ],
    tags: ["Personal Branding", "Viral Content", "CapCut", "VN Editor"],
    color: "from-orange-500 to-orange-600",
  },
  {
    company: "We Avec U",
    role: "Marketing Consultant",
    period: "2024",
    logo: "/placeholder.svg?height=60&width=60",
    description: "Mental health marketing consultant, generated 1,000+ leads for workshops, events and psychology based programs",
    achievements: [
      "Performance campaigns for events and course inquiries",
      "1,000+ leads generated for workshops and events",
      "Built full funnel from content to registration",
      "Social impact marketing strategies",
    ],
    metrics: [
      { icon: Users, value: "1K+", label: " Leads" },
      { icon: Target, value: "15%", label: "Conversion Rate" },
      { icon: TrendingUp, value: "110%+", label: "Reach/Growth" },
    ],
    tags: ["Ed-tech Marketing", "Event Marketing", "Social Impact", "Funnel Building"],
    color: "from-pink-500 to-pink-600",
  },
]

export function Experience() {
  return (
    <section id="experience" className="py-20 bg-gray-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <h2 className="text-4xl font-bold text-gray-900 mb-4">Experience & Case Studies</h2>
          <div className="w-24 h-1 bg-gradient-to-r from-blue-600 to-purple-600 mx-auto mb-8"></div>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            Real results from real campaigns. Here's how I've helped brands achieve explosive growth.
          </p>
        </motion.div>

        <div className="space-y-8">
          {experiences.map((exp, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 50 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.1, duration: 0.8 }}
              viewport={{ once: true }}
            >
              <Card className="overflow-hidden hover:shadow-2xl transition-all duration-300 border-0 shadow-lg">
                <CardHeader className={`bg-gradient-to-r ${exp.color} text-white`}>
                  <div className="flex items-center space-x-4">
                    <div className="w-16 h-16 bg-white rounded-lg flex items-center justify-center">
                      <Image
                        src={exp.logo || "/placeholder.svg"}
                        alt={`${exp.company} logo`}
                        width={40}
                        height={40}
                        className="rounded-lg"
                      />
                    </div>
                    <div className="flex-1">
                      <CardTitle className="text-2xl text-white">{exp.company}</CardTitle>
                      <p className="text-lg text-white/90 font-semibold">{exp.role}</p>
                      <p className="text-white/80">{exp.period}</p>
                    </div>
                  </div>
                </CardHeader>

                <CardContent className="p-6">
                  <p className="text-gray-700 text-lg mb-6">{exp.description}</p>

                  <div className="grid md:grid-cols-2 gap-6 mb-6">
                    <div>
                      <h4 className="font-semibold text-gray-900 mb-3">Key Achievements:</h4>
                      <ul className="space-y-2">
                        {exp.achievements.map((achievement, i) => (
                          <li key={i} className="flex items-start space-x-2">
                            <div className="w-2 h-2 bg-blue-600 rounded-full mt-2 flex-shrink-0"></div>
                            <span className="text-gray-700">{achievement}</span>
                          </li>
                        ))}
                      </ul>
                    </div>

                    <div className="grid grid-cols-3 gap-4">
                      {exp.metrics.map((metric, i) => (
                        <div key={i} className="text-center p-4 bg-gray-50 rounded-lg">
                          <metric.icon className="h-6 w-6 text-blue-600 mx-auto mb-2" />
                          <div className="text-xl font-bold text-gray-900">{metric.value}</div>
                          <div className="text-xs text-gray-600">{metric.label}</div>
                        </div>
                      ))}
                    </div>
                  </div>

                  <div className="flex flex-wrap gap-2">
                    {exp.tags.map((tag) => (
                      <Badge key={tag} variant="secondary" className="bg-blue-100 text-blue-800">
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
