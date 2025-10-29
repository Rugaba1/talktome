import { Card } from "@/components/ui/card"
import { Heart, Users, Sparkles, MessageCircle } from "lucide-react"
import Image from "next/image"

export function About() {
  const uniquePoints = [
    {
      icon: Heart,
      title: "Heart-to-Heart",
      description: "One-on-one conversations that truly matter",
    },
    {
      icon: MessageCircle,
      title: "Dialogue Over Diagnosis",
      description: "Healing through conversation, not clinical labels",
    },
    {
      icon: Users,
      title: "Personalized Support",
      description: "Tailored emotional guidance, not generic advice",
    },
    {
      icon: Sparkles,
      title: "Listen First",
      description: "We hear you before we guide you",
    },
  ]

  return (
    <section id="about" className="py-24 px-4">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-16 space-y-4">
          <h2 className="text-4xl md:text-5xl font-bold text-balance">Who We Are</h2>
          <p className="text-lg md:text-xl text-muted-foreground max-w-3xl mx-auto leading-relaxed">
            Talk To Me is a mental wellness project dedicated to helping individuals struggling with depression and
            emotional distress.
          </p>
        </div>

        <div className="grid lg:grid-cols-2 gap-12 items-center mb-16">
          <div className="relative h-[400px] rounded-2xl overflow-hidden shadow-xl">
            <Image
              src="/black-woman-counselor-listening-with-empathy.jpg"
              alt="Supportive listening"
              fill
              className="object-cover"
            />
          </div>
          <div className="space-y-6">
            <h3 className="text-3xl font-bold">Our Uniqueness</h3>
            <p className="text-lg text-muted-foreground leading-relaxed">
              We believe in the power of genuine human connection. Our approach is built on empathy, understanding, and
              the belief that everyone deserves to be heard without judgment.
            </p>
            <p className="text-lg text-muted-foreground leading-relaxed">
              Unlike traditional clinical settings, we focus on creating a warm, welcoming environment where you can be
              yourself and share your struggles freely.
            </p>
          </div>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
          {uniquePoints.map((point, index) => (
            <Card key={index} className="p-6 space-y-4 hover:shadow-lg transition-all hover:-translate-y-1">
              <div className="w-12 h-12 rounded-full bg-primary/10 flex items-center justify-center">
                <point.icon className="w-6 h-6 text-primary" />
              </div>
              <h3 className="text-xl font-semibold">{point.title}</h3>
              <p className="text-muted-foreground leading-relaxed">{point.description}</p>
            </Card>
          ))}
        </div>
      </div>
    </section>
  )
}
