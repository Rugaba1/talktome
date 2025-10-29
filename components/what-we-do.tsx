import { Card } from "@/components/ui/card"
import { MessageSquare, Heart, Lightbulb, Users, LinkIcon, Shield } from "lucide-react"
import Image from "next/image"

export function WhatWeDo() {
  const services = [
    {
      icon: MessageSquare,
      title: "Safe Conversations",
      description: "One-on-one support for anyone who needs to talk, even online",
    },
    {
      icon: Heart,
      title: "Judgment-Free Space",
      description: "Express your pain without fear of judgment or criticism",
    },
    {
      icon: Lightbulb,
      title: "Practical Guidance",
      description: "Motivation, advice, and coping strategies that work",
    },
    {
      icon: Users,
      title: "Community of Hope",
      description: "A supportive environment for healing and emotional growth",
    },
    {
      icon: LinkIcon,
      title: "Professional Connections",
      description: "Referrals to further professional help when needed",
    },
    {
      icon: Shield,
      title: "Complete Confidentiality",
      description: "Your privacy and trust are our top priorities",
    },
  ]

  return (
    <section id="services" className="py-24 px-4">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-16 space-y-4">
          <h2 className="text-4xl md:text-5xl font-bold text-balance">What We Do</h2>
          <p className="text-lg md:text-xl text-muted-foreground max-w-3xl mx-auto leading-relaxed">
            We provide emotional support and a listening ear to individuals dealing with depression, anxiety,
            loneliness, or personal struggles.
          </p>
        </div>

        <div className="grid lg:grid-cols-2 gap-12 items-center mb-16">
          <div className="relative h-[400px] rounded-2xl overflow-hidden shadow-xl order-2 lg:order-1">
            <Image
              src="/black-counselor-compassionate-session.jpg"
              alt="Compassionate support"
              fill
              className="object-cover"
            />
          </div>
          <div className="space-y-6 order-1 lg:order-2">
            <h3 className="text-3xl font-bold">How We Support You</h3>
            <p className="text-lg text-muted-foreground leading-relaxed">
              Whether someone needs to vent, cry, or ask for direction — we are here to walk with them. Our approach
              combines empathy with practical support to help you navigate difficult times.
            </p>
            <p className="text-lg text-muted-foreground leading-relaxed">
              We understand that reaching out is hard. That's why we've created a space where you can feel safe,
              understood, and supported without any pressure or judgment.
            </p>
          </div>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {services.map((service, index) => (
            <Card key={index} className="p-6 space-y-4 hover:shadow-lg transition-all hover:-translate-y-1">
              <div className="w-12 h-12 rounded-full bg-accent/20 flex items-center justify-center">
                <service.icon className="w-6 h-6 text-accent-foreground" />
              </div>
              <h3 className="text-xl font-semibold">{service.title}</h3>
              <p className="text-muted-foreground leading-relaxed">{service.description}</p>
            </Card>
          ))}
        </div>
      </div>
    </section>
  )
}
