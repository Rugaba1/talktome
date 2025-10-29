"use client"

import { Button } from "@/components/ui/button"
import { MessageCircle, Phone } from "lucide-react"
import Image from "next/image"
import { useEffect, useState } from "react"

const heroImages = [
  {
    src: "/person-in-distress-contemplating.jpg",
    alt: "Person seeking support and understanding",
  },
  {
    src: "/person-on-call-seeking-help.jpg",
    alt: "Person reaching out for help",
  },
  {
    src: "/person-finding-hope-through-support.jpg",
    alt: "Person finding hope and healing",
  },
]

export function Hero() {
  const [currentImageIndex, setCurrentImageIndex] = useState(0)

  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentImageIndex((prev) => (prev + 1) % heroImages.length)
    }, 5000) // Change image every 5 seconds

    return () => clearInterval(interval)
  }, [])

  return (
    <section className="relative min-h-[85vh] flex items-center justify-center px-4 py-12 overflow-hidden">
      <div className="absolute inset-0 -z-10">
        {heroImages.map((image, index) => (
          <div
            key={image.src}
            className={`absolute inset-0 transition-opacity duration-1000 ${
              index === currentImageIndex ? "opacity-100" : "opacity-0"
            }`}
          >
            <Image
              src={image.src || "/placeholder.svg"}
              alt={image.alt}
              fill
              className="object-cover"
              priority={index === 0}
            />
          </div>
        ))}
        <div className="absolute inset-0 bg-gradient-to-b from-background/95 via-background/80 to-background/95" />
      </div>

      <div className="max-w-5xl mx-auto text-center space-y-8 relative z-10">
        <div className="inline-flex items-center gap-2 px-4 py-2 bg-primary/10 text-primary rounded-full text-sm font-medium mb-4 border border-primary/20 animate-in fade-in slide-in-from-top-3 duration-700">
          <MessageCircle className="w-4 h-4" />
          <span>You're not alone</span>
        </div>

        <h1 className="text-5xl md:text-7xl font-bold tracking-tight text-balance animate-in fade-in slide-in-from-bottom-4 duration-700 delay-100">
          Talk To Me
        </h1>

        <p className="text-xl md:text-2xl text-muted-foreground max-w-3xl mx-auto text-balance leading-relaxed animate-in fade-in slide-in-from-bottom-4 duration-700 delay-200">
          A safe, non-judgmental space where you can express yourself freely and receive support, guidance, and hope.
        </p>

        <div className="flex flex-col sm:flex-row gap-4 justify-center items-center pt-4 animate-in fade-in slide-in-from-bottom-4 duration-700 delay-300">
          <Button
            size="lg"
            className="text-lg px-8 py-6 shadow-lg hover:shadow-xl transition-all hover:scale-105"
            asChild
          >
            <a href="#connect">
              <MessageCircle className="w-5 h-5 mr-2" />
              Start a Conversation
            </a>
          </Button>
          <Button
            size="lg"
            variant="outline"
            className="text-lg px-8 py-6 bg-background/80 backdrop-blur hover:bg-background transition-all"
            asChild
          >
            <a href="#about">Learn More</a>
          </Button>
        </div>

        <div className="pt-8 space-y-2 animate-in fade-in duration-700 delay-500">
          <p className="text-sm text-muted-foreground italic">Feeling low? Overwhelmed? Don't carry it alone.</p>
          <div className="flex items-center justify-center gap-2 text-sm text-accent font-medium">
            <Phone className="w-4 h-4" />
            <span>Crisis Support Available 24/7</span>
          </div>
        </div>

        <div className="flex justify-center gap-2 pt-4">
          {heroImages.map((_, index) => (
            <button
              key={index}
              onClick={() => setCurrentImageIndex(index)}
              className={`w-2 h-2 rounded-full transition-all duration-300 ${
                index === currentImageIndex ? "bg-primary w-8" : "bg-primary/30 hover:bg-primary/50"
              }`}
              aria-label={`Go to image ${index + 1}`}
            />
          ))}
        </div>
      </div>
    </section>
  )
}
