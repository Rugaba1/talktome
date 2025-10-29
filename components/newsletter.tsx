"use client"

import type React from "react"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Mail } from "lucide-react"

export function Newsletter() {
  const [email, setEmail] = useState("")
  const [status, setStatus] = useState<"idle" | "loading" | "success">("idle")

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setStatus("loading")

    // Simulate API call
    await new Promise((resolve) => setTimeout(resolve, 1000))

    setStatus("success")
    setEmail("")

    setTimeout(() => setStatus("idle"), 3000)
  }

  return (
    <section className="py-20 bg-primary text-primary-foreground">
      <div className="container mx-auto px-4">
        <div className="max-w-2xl mx-auto text-center">
          <Mail className="w-12 h-12 mx-auto mb-6" />
          <h2 className="text-3xl md:text-4xl font-bold mb-4 text-balance">Stay Connected with Hope</h2>
          <p className="text-lg mb-8 text-primary-foreground/90 text-pretty">
            Subscribe to receive mental wellness tips, inspiring stories, and resources delivered to your inbox.
          </p>

          <form onSubmit={handleSubmit} className="flex flex-col sm:flex-row gap-4 max-w-md mx-auto">
            <Input
              type="email"
              placeholder="Enter your email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              required
              className="bg-primary-foreground text-foreground flex-1"
            />
            <Button type="submit" variant="secondary" disabled={status === "loading"} className="whitespace-nowrap">
              {status === "loading" ? "Subscribing..." : status === "success" ? "Subscribed!" : "Subscribe"}
            </Button>
          </form>

          {status === "success" && (
            <p className="mt-4 text-sm text-primary-foreground/90">
              Thank you for subscribing! Check your inbox for a welcome message.
            </p>
          )}

          <p className="mt-6 text-sm text-primary-foreground/70">We respect your privacy. Unsubscribe at any time.</p>
        </div>
      </div>
    </section>
  )
}
