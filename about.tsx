"use client"

import { motion } from "framer-motion"
import { TrendingUp, Users, Target, Zap } from "lucide-react"

const skills = [
  "Meta Ads",
  "Google Ads",
  "Canva",
  "CapCut",
  "VN",
  "Content Strategy",
  "Lead Generation",
  "Creative Design",
  "Analytics",
  "Funnel Optimization",
]

const highlights = [
  { icon: Users, number: "30,000+", label: "Qualified Leads Generated" },
  { icon: TrendingUp, number: "₹30L+", label: "Monthly Ad Spend Managed" },
  { icon: Target, number: "35M+", label: "Reel Views Achieved" },
  { icon: Zap, number: "5+", label: "Brands Scaled" },
]

export function About() {
  return (
    <section id="about" className="py-20 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <h2 className="text-4xl font-bold text-gray-900 mb-4">About Me</h2>
          <div className="w-24 h-1 bg-gradient-to-r from-blue-600 to-purple-600 mx-auto mb-8"></div>
        </motion.div>

        <div className="grid lg:grid-cols-2 gap-12 items-center mb-16">
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
          >
            <div className="bg-gradient-to-br from-blue-50 to-purple-50 rounded-2xl p-8">
              <p className="text-lg text-gray-700 leading-relaxed">
                A <span className="font-semibold text-blue-600">performance-driven marketing professional</span> with
                hands-on experience in social media strategy, paid advertising, content creation, and design.
              </p>
              <p className="text-lg text-gray-700 leading-relaxed mt-4">
                I've worked with{" "}
                <span className="font-semibold text-purple-600">
                  fast-growing startups, real estate brands, and ed-tech companies
                </span>{" "}
                — scaling reach from scratch, reviving dead social accounts, and generating over{" "}
                <span className="font-bold text-green-600">25,000+ qualified leads</span>.
              </p>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 50 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
          >
            <div className="grid grid-cols-2 gap-6">
              {highlights.map((highlight, index) => (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  transition={{ delay: index * 0.1, duration: 0.5 }}
                  viewport={{ once: true }}
                  className="text-center p-6 bg-white rounded-xl shadow-lg hover:shadow-xl transition-shadow duration-300"
                >
                  <highlight.icon className="h-8 w-8 text-blue-600 mx-auto mb-3" />
                  <div className="text-2xl font-bold text-gray-900 mb-1">{highlight.number}</div>
                  <div className="text-sm text-gray-600">{highlight.label}</div>
                </motion.div>
              ))}
            </div>
          </motion.div>
        </div>

        <motion.div
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
          className="text-center"
        >
          <h3 className="text-2xl font-bold text-gray-900 mb-8">Skills & Expertise</h3>
          <div className="flex flex-wrap justify-center gap-3">
            {skills.map((skill, index) => (
              <motion.span
                key={skill}
                initial={{ opacity: 0, scale: 0.8 }}
                whileInView={{ opacity: 1, scale: 1 }}
                transition={{ delay: index * 0.1, duration: 0.5 }}
                viewport={{ once: true }}
                whileHover={{ scale: 1.05 }}
                className="px-4 py-2 bg-gradient-to-r from-blue-100 to-purple-100 text-gray-800 rounded-full font-medium hover:from-blue-200 hover:to-purple-200 transition-all duration-300 cursor-default"
              >
                {skill}
              </motion.span>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  )
}
