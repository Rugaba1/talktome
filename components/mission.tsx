import { Target, Eye } from "lucide-react"
import Image from "next/image"

export function Mission() {
  return (
    <section id="mission" className="py-24 px-4 bg-secondary/30">
      <div className="max-w-7xl mx-auto">
        <div className="grid lg:grid-cols-2 gap-12 items-center mb-16">
          <div className="space-y-8">
            <div className="space-y-6">
              <div className="inline-flex items-center gap-2 px-4 py-2 bg-primary/10 text-primary rounded-full text-sm font-medium">
                <Target className="w-4 h-4" />
                <span>Our Mission</span>
              </div>
              <h3 className="text-3xl md:text-4xl font-bold text-balance">Creating a Healing Platform</h3>
              <p className="text-lg text-muted-foreground leading-relaxed">
                To create a healing platform where people facing emotional struggles can be heard, supported, and
                inspired to reclaim their lives through open conversation and encouragement.
              </p>
            </div>

            <div className="space-y-6">
              <div className="inline-flex items-center gap-2 px-4 py-2 bg-accent/20 text-accent-foreground rounded-full text-sm font-medium">
                <Eye className="w-4 h-4" />
                <span>Our Vision</span>
              </div>
              <h3 className="text-3xl md:text-4xl font-bold text-balance">No One Suffers in Silence</h3>
              <p className="text-lg text-muted-foreground leading-relaxed">
                A world where no one suffers in silence — where speaking up is a sign of strength and support is always
                within reach.
              </p>
            </div>
          </div>

          <div className="relative h-[500px] rounded-2xl overflow-hidden shadow-xl">
            <Image
              src="/black-person-finding-peace-and-hope.jpg"
              alt="Finding hope through support"
              fill
              className="object-cover"
            />
          </div>
        </div>
      </div>
    </section>
  )
}
