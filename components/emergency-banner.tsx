import { AlertCircle, Phone } from "lucide-react"
import { Button } from "@/components/ui/button"

export function EmergencyBanner() {
  return (
    <div className="bg-destructive text-destructive-foreground py-3 px-4">
      <div className="container mx-auto flex flex-col sm:flex-row items-center justify-between gap-4">
        <div className="flex items-center gap-3">
          <AlertCircle className="w-5 h-5 flex-shrink-0" />
          <p className="text-sm font-medium">
            If you're in crisis or having thoughts of suicide, please call the National Suicide Prevention Lifeline
          </p>
        </div>
        <Button variant="secondary" size="sm" className="flex-shrink-0 font-semibold">
          <Phone className="w-4 h-4 mr-2" />
          112
        </Button>
      </div>
    </div>
  )
}
