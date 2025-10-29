"use client"

import { Button } from "@/components/ui/button"
import { Card } from "@/components/ui/card"
import { X, PhoneOff, Mic, MicOff, Volume2, VolumeX } from "lucide-react"
import { useState, useEffect } from "react"
import Image from "next/image"

export function AudioCallInterface({ onClose }: { onClose: () => void }) {
  const [callStatus, setCallStatus] = useState<"connecting" | "connected" | "ended">("connecting")
  const [isMuted, setIsMuted] = useState(false)
  const [isSpeakerOn, setIsSpeakerOn] = useState(true)
  const [callDuration, setCallDuration] = useState(0)

  useEffect(() => {
    // Simulate connecting
    const connectTimer = setTimeout(() => {
      setCallStatus("connected")
    }, 3000)

    return () => clearTimeout(connectTimer)
  }, [])

  useEffect(() => {
    if (callStatus === "connected") {
      const interval = setInterval(() => {
        setCallDuration((prev) => prev + 1)
      }, 1000)
      return () => clearInterval(interval)
    }
  }, [callStatus])

  const formatDuration = (seconds: number) => {
    const mins = Math.floor(seconds / 60)
    const secs = seconds % 60
    return `${mins.toString().padStart(2, "0")}:${secs.toString().padStart(2, "0")}`
  }

  const handleEndCall = () => {
    setCallStatus("ended")
    setTimeout(() => {
      onClose()
    }, 2000)
  }

  return (
    <div className="fixed inset-0 bg-black/80 backdrop-blur-sm z-50 flex items-center justify-center p-4 animate-in fade-in duration-300">
      <Card className="w-full max-w-md p-8 shadow-2xl text-center space-y-6">
        {/* Close Button */}
        <Button variant="ghost" size="icon" onClick={onClose} className="absolute top-4 right-4">
          <X className="w-5 h-5" />
        </Button>

        {/* Counselor Image */}
        <div className="relative w-40 h-40 mx-auto rounded-full overflow-hidden shadow-xl ring-4 ring-primary/20">
          <Image src="/person-finding-hope-through-support.jpg" alt="Counselor" fill className="object-cover" />
        </div>

        {/* Call Status */}
        <div className="space-y-2">
          <h3 className="text-2xl font-bold font-serif">Talk To Me Counselor</h3>
          {callStatus === "connecting" && (
            <div className="space-y-2">
              <p className="text-muted-foreground">Connecting you to a counselor...</p>
              <div className="flex justify-center gap-1">
                <div className="w-2 h-2 bg-primary rounded-full animate-bounce" style={{ animationDelay: "0ms" }}></div>
                <div
                  className="w-2 h-2 bg-primary rounded-full animate-bounce"
                  style={{ animationDelay: "150ms" }}
                ></div>
                <div
                  className="w-2 h-2 bg-primary rounded-full animate-bounce"
                  style={{ animationDelay: "300ms" }}
                ></div>
              </div>
            </div>
          )}
          {callStatus === "connected" && (
            <div className="space-y-2">
              <div className="flex items-center justify-center gap-2 text-green-600">
                <span className="w-3 h-3 bg-green-500 rounded-full animate-pulse"></span>
                <span className="font-semibold">Connected</span>
              </div>
              <p className="text-2xl font-mono font-bold text-primary">{formatDuration(callDuration)}</p>
            </div>
          )}
          {callStatus === "ended" && (
            <div className="space-y-2">
              <p className="text-muted-foreground">Call ended</p>
              <p className="text-sm">Thank you for reaching out. You're not alone.</p>
            </div>
          )}
        </div>

        {/* Call Controls */}
        {callStatus === "connected" && (
          <div className="flex justify-center gap-4">
            <Button
              variant={isMuted ? "destructive" : "outline"}
              size="icon"
              className="w-14 h-14 rounded-full shadow-lg"
              onClick={() => setIsMuted(!isMuted)}
            >
              {isMuted ? <MicOff className="w-6 h-6" /> : <Mic className="w-6 h-6" />}
            </Button>

            <Button
              variant="destructive"
              size="icon"
              className="w-16 h-16 rounded-full shadow-lg"
              onClick={handleEndCall}
            >
              <PhoneOff className="w-7 h-7" />
            </Button>

            <Button
              variant={isSpeakerOn ? "outline" : "secondary"}
              size="icon"
              className="w-14 h-14 rounded-full shadow-lg"
              onClick={() => setIsSpeakerOn(!isSpeakerOn)}
            >
              {isSpeakerOn ? <Volume2 className="w-6 h-6" /> : <VolumeX className="w-6 h-6" />}
            </Button>
          </div>
        )}

        {/* Privacy Notice */}
        <p className="text-xs text-muted-foreground">
          This call is private and confidential. Your wellbeing matters to us.
        </p>
      </Card>
    </div>
  )
}
