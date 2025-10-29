import { Users, MessageCircle, Heart, Clock } from "lucide-react"

export function Statistics() {
  const stats = [
    {
      icon: Users,
      value: "500+",
      label: "People Supported",
      description: "Lives touched through compassionate care",
    },
    {
      icon: MessageCircle,
      value: "1,000+",
      label: "Conversations",
      description: "Meaningful dialogues that made a difference",
    },
    {
      icon: Heart,
      value: "95%",
      label: "Satisfaction Rate",
      description: "Feel heard and supported after reaching out",
    },
    {
      icon: Clock,
      value: "24/7",
      label: "Availability",
      description: "Support when you need it most",
    },
  ]

  return (
    <section className="py-24 px-4 bg-primary/5">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-16 space-y-4">
          <h2 className="text-4xl md:text-5xl font-bold text-balance">Our Impact</h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            Making a real difference in people's lives, one conversation at a time
          </p>
        </div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-8">
          {stats.map((stat, index) => (
            <div key={index} className="text-center space-y-4">
              <div className="w-16 h-16 mx-auto rounded-full bg-primary/10 flex items-center justify-center">
                <stat.icon className="w-8 h-8 text-primary" />
              </div>
              <div className="text-4xl md:text-5xl font-bold text-primary">{stat.value}</div>
              <div className="text-xl font-semibold">{stat.label}</div>
              <p className="text-sm text-muted-foreground">{stat.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
