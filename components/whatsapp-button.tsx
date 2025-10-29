"use client"

import { Button } from "@/components/ui/button"
import { MessageCircle } from "lucide-react"

export function WhatsAppButton() {
  const phoneNumber = "250783439273"
  const message = "Hello, I would like to talk to someone from Talk To Me."

  const handleWhatsAppClick = () => {
    const url = `https://wa.me/${phoneNumber}?text=${encodeURIComponent(message)}`
    window.open(url, "_blank")
  }

  return (
    <Button
      size="lg"
      onClick={handleWhatsAppClick}
      className="bg-[#25D366] hover:bg-[#20BA5A] text-white shadow-lg hover:shadow-xl transition-all"
    >
      <MessageCircle className="w-5 h-5 mr-2" />
      Chat Us on WhatsApp
    </Button>
  )
}
