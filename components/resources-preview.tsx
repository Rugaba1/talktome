import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { BookOpen, Video, Headphones, FileText } from "lucide-react"
import Image from "next/image"

export function ResourcesPreview() {
  const resources = [
    {
      icon: BookOpen,
      title: "Understanding Depression",
      description: "Learn about the signs, symptoms, and ways to cope with depression.",
      image: "/person-reading-mental-health-book-in-peaceful-sett.jpg",
      category: "Article",
      readTime: "5 min read",
    },
    {
      icon: Video,
      title: "Breathing Exercises",
      description: "Guided meditation and breathing techniques for anxiety relief.",
      image: "/peaceful-meditation-and-breathing-exercise-scene.jpg",
      category: "Video",
      readTime: "10 min",
    },
    {
      icon: Headphones,
      title: "Sleep Better Tonight",
      description: "Calming audio guides to help you relax and improve sleep quality.",
      image: "/person-sleeping-peacefully-with-calm-atmosphere.jpg",
      category: "Audio",
      readTime: "15 min",
    },
  ]

  return (
    <section className="py-20 bg-background">
      <div className="container mx-auto px-4">
        <div className="text-center mb-12">
          <h2 className="text-4xl md:text-5xl font-bold mb-4 text-balance">Free Mental Wellness Resources</h2>
          <p className="text-xl text-muted-foreground max-w-2xl mx-auto text-pretty">
            Access our library of helpful guides, videos, and tools designed to support your mental health journey.
          </p>
        </div>

        <div className="grid md:grid-cols-3 gap-8 mb-12">
          {resources.map((resource, index) => (
            <Card key={index} className="overflow-hidden group hover:shadow-lg transition-shadow duration-300">
              <div className="relative h-48 overflow-hidden">
                <Image
                  src={resource.image || "/placeholder.svg"}
                  alt={resource.title}
                  fill
                  className="object-cover group-hover:scale-105 transition-transform duration-300"
                />
                <div className="absolute top-4 left-4 bg-primary text-primary-foreground px-3 py-1 rounded-full text-sm font-medium">
                  {resource.category}
                </div>
              </div>
              <CardHeader>
                <div className="flex items-center gap-2 mb-2">
                  <resource.icon className="w-5 h-5 text-primary" />
                  <span className="text-sm text-muted-foreground">{resource.readTime}</span>
                </div>
                <CardTitle className="text-xl">{resource.title}</CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-muted-foreground mb-4">{resource.description}</p>
                <Button variant="link" className="p-0 h-auto">
                  Access Resource →
                </Button>
              </CardContent>
            </Card>
          ))}
        </div>

        <div className="text-center">
          <Button size="lg" variant="outline">
            <FileText className="mr-2 w-5 h-5" />
            View All Resources
          </Button>
        </div>
      </div>
    </section>
  )
}
