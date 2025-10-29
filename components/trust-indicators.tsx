import { Shield, Award, Users, Clock } from "lucide-react"

export function TrustIndicators() {
  const indicators = [
    {
      icon: Shield,
      title: "100% Confidential",
      description: "Your privacy is our priority",
    },
    {
      icon: Award,
      title: "Certified Support",
      description: "Trained mental health advocates",
    },
    {
      icon: Users,
      title: "10,000+ Helped",
      description: "Lives touched and supported",
    },
    {
      icon: Clock,
      title: "24/7 Available",
      description: "Support when you need it most",
    },
  ]

  return (
    <section className="py-12 bg-muted/30">
      <div className="container mx-auto px-4">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
          {indicators.map((item, index) => (
            <div key={index} className="flex flex-col items-center text-center group">
              <div className="w-16 h-16 rounded-full bg-primary/10 flex items-center justify-center mb-4 group-hover:bg-primary/20 transition-colors duration-300">
                <item.icon className="w-8 h-8 text-primary" />
              </div>
              <h3 className="font-semibold text-lg mb-1">{item.title}</h3>
              <p className="text-sm text-muted-foreground">{item.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
