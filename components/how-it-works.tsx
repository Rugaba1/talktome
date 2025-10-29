import { MessageCircle, UserCheck, Heart, Sparkles } from "lucide-react"

export function HowItWorks() {
  const steps = [
    {
      icon: MessageCircle,
      title: "Reach Out",
      description: "Send us a message or fill out our contact form. No appointment needed.",
      step: "01",
    },
    {
      icon: UserCheck,
      title: "Connect with a Listener",
      description: "We'll match you with a compassionate listener who understands your needs.",
      step: "02",
    },
    {
      icon: Heart,
      title: "Share Your Story",
      description: "Talk freely in a safe, confidential space. We're here to listen without judgment.",
      step: "03",
    },
    {
      icon: Sparkles,
      title: "Find Your Path Forward",
      description: "Together, we'll explore resources and support to help you move forward.",
      step: "04",
    },
  ]

  return (
    <section className="py-20 bg-muted/30">
      <div className="container mx-auto px-4">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold mb-4 text-balance">How It Works</h2>
          <p className="text-xl text-muted-foreground max-w-2xl mx-auto text-pretty">
            Getting support is simple. Here's how we help you take the first step toward healing.
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
          {steps.map((step, index) => (
            <div key={index} className="relative">
              <div className="text-center">
                <div className="relative inline-block mb-6">
                  <div className="w-20 h-20 rounded-full bg-primary/10 flex items-center justify-center group-hover:bg-primary/20 transition-colors duration-300">
                    <step.icon className="w-10 h-10 text-primary" />
                  </div>
                  <div className="absolute -top-2 -right-2 w-10 h-10 rounded-full bg-accent text-accent-foreground flex items-center justify-center font-bold text-sm">
                    {step.step}
                  </div>
                </div>
                <h3 className="text-xl font-semibold mb-3">{step.title}</h3>
                <p className="text-muted-foreground text-pretty">{step.description}</p>
              </div>
              {index < steps.length - 1 && (
                <div className="hidden lg:block absolute top-10 left-[60%] w-[80%] h-0.5 bg-border" />
              )}
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
