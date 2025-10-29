import { Heart, Lock, Users, Sun, CheckCircle } from "lucide-react"

export function CoreValues() {
  const values = [
    {
      icon: Heart,
      title: "Empathy",
      description: "We understand with the heart",
    },
    {
      icon: Lock,
      title: "Confidentiality",
      description: "Your story is safe with us",
    },
    {
      icon: Users,
      title: "Respect",
      description: "Every voice matters",
    },
    {
      icon: Sun,
      title: "Hope",
      description: "There is always a way forward",
    },
    {
      icon: CheckCircle,
      title: "Authenticity",
      description: "We keep it real, always",
    },
  ]

  return (
    <section id="values" className="py-24 px-4">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-16 space-y-4">
          <h2 className="text-4xl md:text-5xl font-bold text-balance">Our Core Values</h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">The principles that guide everything we do</p>
        </div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-5 gap-8">
          {values.map((value, index) => (
            <div key={index} className="text-center space-y-4">
              <div className="w-16 h-16 mx-auto rounded-full bg-primary/10 flex items-center justify-center">
                <value.icon className="w-8 h-8 text-primary" />
              </div>
              <h3 className="text-xl font-semibold">{value.title}</h3>
              <p className="text-muted-foreground leading-relaxed">{value.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
