import { Card } from "@/components/ui/card"
import { Quote } from "lucide-react"
import Image from "next/image"

export function Testimonials() {
  const testimonials = [
    {
      quote:
        "I was at my lowest point and didn't know where to turn. Talk To Me gave me a safe space to express myself without judgment. They truly listened and helped me find hope again.",
      author: "Sarah M.",
      role: "Community Member",
      image: "/black-woman-therapist-smiling-warmly.jpg",
    },
    {
      quote:
        "The support I received was life-changing. For the first time in months, I felt heard and understood. The team's empathy and guidance helped me navigate through my darkest days.",
      author: "James K.",
      role: "Community Member",
      image: "/black-man-counselor-professional.jpg",
    },
    {
      quote:
        "I was hesitant to reach out, but I'm so glad I did. The conversations were genuine, compassionate, and exactly what I needed. They helped me realize I'm not alone in this journey.",
      author: "Maria L.",
      role: "Community Member",
      image: "/young-black-woman-hopeful-expression.jpg",
    },
  ]

  return (
    <section className="py-24 px-4 bg-secondary/30">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-16 space-y-4">
          <h2 className="text-4xl md:text-5xl font-bold text-balance">Stories of Hope</h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            Real experiences from people who found support and healing through Talk To Me
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {testimonials.map((testimonial, index) => (
            <Card key={index} className="p-8 space-y-6 hover:shadow-lg transition-shadow">
              <div className="flex items-center gap-4">
                <div className="relative w-16 h-16 rounded-full overflow-hidden">
                  <Image
                    src={testimonial.image || "/placeholder.svg"}
                    alt={testimonial.author}
                    fill
                    className="object-cover"
                  />
                </div>
                <div>
                  <p className="font-semibold">{testimonial.author}</p>
                  <p className="text-sm text-muted-foreground">{testimonial.role}</p>
                </div>
              </div>
              <Quote className="w-10 h-10 text-primary/30" />
              <p className="text-muted-foreground leading-relaxed italic">"{testimonial.quote}"</p>
            </Card>
          ))}
        </div>
      </div>
    </section>
  )
}
