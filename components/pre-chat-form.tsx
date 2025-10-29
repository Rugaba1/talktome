"use client"

import type React from "react"

import { Button } from "@/components/ui/button"
import { Card } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Textarea } from "@/components/ui/textarea"
import { Shield, Lock, X } from "lucide-react"
import { useState } from "react"

interface PreChatFormProps {
  onSubmit: (data: FormData) => void
  onClose: () => void
  type: "chat" | "call"
}

interface FormData {
  name: string
  age: string
  concern: string
  previousSupport: string
}

export function PreChatForm({ onSubmit, onClose, type }: PreChatFormProps) {
  const [formData, setFormData] = useState<FormData>({
    name: "",
    age: "",
    concern: "",
    previousSupport: "",
  })

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    onSubmit(formData)
  }

  return (
    <div className="fixed inset-0 bg-black/50 backdrop-blur-sm z-50 flex items-center justify-center p-4 animate-in fade-in duration-300">
      <Card className="w-full max-w-2xl max-h-[90vh] overflow-y-auto shadow-2xl">
        <div className="p-6 space-y-6">
          {/* Header */}
          <div className="flex items-start justify-between">
            <div className="space-y-2">
              <h2 className="text-2xl font-bold font-serif">Before We Connect</h2>
              <p className="text-muted-foreground">Please fill out this brief form so we can better support you.</p>
            </div>
            <Button variant="ghost" size="icon" onClick={onClose}>
              <X className="w-5 h-5" />
            </Button>
          </div>

          {/* Privacy Assurance */}
          <div className="bg-primary/5 border border-primary/20 rounded-lg p-4 space-y-3">
            <div className="flex items-center gap-2 text-primary font-semibold">
              <Shield className="w-5 h-5" />
              <span>Your Privacy is Our Priority</span>
            </div>
            <div className="space-y-2 text-sm">
              <div className="flex items-start gap-2">
                <Lock className="w-4 h-4 mt-0.5 text-primary flex-shrink-0" />
                <p>Your story is secured and it's not recorded</p>
              </div>
              <div className="flex items-start gap-2">
                <Lock className="w-4 h-4 mt-0.5 text-primary flex-shrink-0" />
                <p>Your story will never be shared to anybody</p>
              </div>
            </div>
          </div>

          {/* Form */}
          <form onSubmit={handleSubmit} className="space-y-5">
            <div className="space-y-2">
              <Label htmlFor="name">Name or Nickname (Optional)</Label>
              <Input
                id="name"
                placeholder="What should we call you?"
                value={formData.name}
                onChange={(e) => setFormData({ ...formData, name: e.target.value })}
              />
              <p className="text-xs text-muted-foreground">You can use a nickname if you prefer to remain anonymous</p>
            </div>

            <div className="space-y-2">
              <Label htmlFor="age">Age Range</Label>
              <Input
                id="age"
                placeholder="e.g., 18-25, 26-35"
                value={formData.age}
                onChange={(e) => setFormData({ ...formData, age: e.target.value })}
                required
              />
            </div>

            <div className="space-y-2">
              <Label htmlFor="concern">What brings you here today?</Label>
              <Textarea
                id="concern"
                placeholder="Share briefly what you'd like to talk about..."
                rows={4}
                value={formData.concern}
                onChange={(e) => setFormData({ ...formData, concern: e.target.value })}
                required
              />
            </div>

            <div className="space-y-2">
              <Label htmlFor="previousSupport">Have you sought support before?</Label>
              <Textarea
                id="previousSupport"
                placeholder="This helps us understand your journey (Optional)"
                rows={3}
                value={formData.previousSupport}
                onChange={(e) => setFormData({ ...formData, previousSupport: e.target.value })}
              />
            </div>

            <div className="bg-muted/50 rounded-lg p-4 text-sm text-muted-foreground">
              <p className="leading-relaxed">
                By continuing, you acknowledge that this service provides emotional support and is not a substitute for
                professional medical or psychiatric care. In case of emergency, please contact local emergency services.
              </p>
            </div>

            <Button type="submit" size="lg" className="w-full shadow-md">
              Continue to {type === "chat" ? "Chat" : "Audio Call"}
            </Button>
          </form>
        </div>
      </Card>
    </div>
  )
}
