"use client"

import { Button } from "@/components/ui/button"
import { Card } from "@/components/ui/card"
import { MessageCircle, Phone, Clock, Shield, Heart } from "lucide-react"
import Image from "next/image"
import { useState } from "react"
import { ChatInterface } from "@/components/chat-interface"
import { AudioCallInterface } from "@/components/audio-call-interface"
import { PreChatForm } from "@/components/pre-chat-form"
import { WhatsAppButton } from "@/components/whatsapp-button"

export function ConnectNow() {
  const [showPreChatForm, setShowPreChatForm] = useState(false)
  const [showPreCallForm, setShowPreCallForm] = useState(false)
  const [showChat, setShowChat] = useState(false)
  const [showAudioCall, setShowAudioCall] = useState(false)

  const handleChatFormSubmit = (data: any) => {
    console.log("[v0] Chat form submitted:", data)
    setShowPreChatForm(false)
    setShowChat(true)
  }

  const handleCallFormSubmit = (data: any) => {
    console.log("[v0] Call form submitted:", data)
    setShowPreCallForm(false)
    setShowAudioCall(true)
  }

  return (
    <section id="connect" className="py-20 bg-gradient-to-b from-background to-muted/20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <h2 className="text-4xl font-bold font-serif mb-4 text-balance">Connect With a Counselor Now</h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto text-pretty">
            Choose how you'd like to connect. Our trained counselors are here to listen and support you.
          </p>
        </div>

        <div className="bg-primary/5 border border-primary/20 rounded-lg p-6 mb-8 max-w-3xl mx-auto">
          <div className="flex items-start gap-4">
            <Shield className="w-6 h-6 text-primary flex-shrink-0 mt-1" />
            <div className="space-y-2">
              <h3 className="font-semibold text-lg">Your Privacy is Protected</h3>
              <ul className="space-y-1 text-sm text-muted-foreground">
                <li>✓ Your story is secured and it's not recorded</li>
                <li>✓ Your story will never be shared to anybody</li>
                <li>✓ 100% confidential and anonymous support</li>
              </ul>
            </div>
          </div>
        </div>

        <div className="grid md:grid-cols-2 gap-8 mb-16">
          {/* Chat Option */}
          <Card className="p-8 hover:shadow-lg transition-all duration-300 border-2 hover:border-primary/50">
            <div className="flex flex-col items-center text-center space-y-6">
              <div className="relative w-48 h-48 rounded-full overflow-hidden shadow-xl">
                <Image
                  src="/black-woman-therapist-smiling-warmly.jpg"
                  alt="Counselor ready to chat"
                  fill
                  className="object-cover"
                />
              </div>
              <div className="space-y-3">
                <div className="w-16 h-16 rounded-full bg-primary/10 flex items-center justify-center mx-auto">
                  <MessageCircle className="w-8 h-8 text-primary" />
                </div>
                <h3 className="text-2xl font-bold font-serif">Text Chat</h3>
                <p className="text-muted-foreground text-pretty">
                  Connect through secure text messaging. Take your time to express yourself in writing.
                </p>
              </div>
              <div className="flex flex-wrap gap-4 justify-center text-sm text-muted-foreground">
                <div className="flex items-center gap-2">
                  <Clock className="w-4 h-4" />
                  <span>Available 24/7</span>
                </div>
                <div className="flex items-center gap-2">
                  <Shield className="w-4 h-4" />
                  <span>100% Confidential</span>
                </div>
              </div>
              <Button
                size="lg"
                className="w-full shadow-md hover:shadow-lg transition-all"
                onClick={() => setShowPreChatForm(true)}
              >
                <MessageCircle className="w-5 h-5 mr-2" />
                Start Chat Now
              </Button>
            </div>
          </Card>

          {/* Audio Call Option */}
          <Card className="p-8 hover:shadow-lg transition-all duration-300 border-2 hover:border-primary/50">
            <div className="flex flex-col items-center text-center space-y-6">
              <div className="relative w-48 h-48 rounded-full overflow-hidden shadow-xl">
                <Image
                  src="/person-on-call-seeking-help.jpg"
                  alt="Person on call with counselor"
                  fill
                  className="object-cover"
                />
              </div>
              <div className="space-y-3">
                <div className="w-16 h-16 rounded-full bg-primary/10 flex items-center justify-center mx-auto">
                  <Phone className="w-8 h-8 text-primary" />
                </div>
                <h3 className="text-2xl font-bold font-serif">Audio Call</h3>
                <p className="text-muted-foreground text-pretty">
                  Speak directly with a counselor. Sometimes hearing a caring voice makes all the difference.
                </p>
              </div>
              <div className="flex flex-wrap gap-4 justify-center text-sm text-muted-foreground">
                <div className="flex items-center gap-2">
                  <Heart className="w-4 h-4" />
                  <span>Compassionate Listeners</span>
                </div>
                <div className="flex items-center gap-2">
                  <Shield className="w-4 h-4" />
                  <span>Private & Secure</span>
                </div>
              </div>
              <Button
                size="lg"
                className="w-full shadow-md hover:shadow-lg transition-all"
                onClick={() => setShowPreCallForm(true)}
              >
                <Phone className="w-5 h-5 mr-2" />
                Start Audio Call
              </Button>
            </div>
          </Card>
        </div>

        <div className="text-center mb-12">
          <WhatsAppButton />
        </div>

        {/* Why Connect Section */}
        <div className="bg-card rounded-2xl p-8 shadow-lg border">
          <h3 className="text-2xl font-bold font-serif mb-6 text-center">Why Connect With Us?</h3>
          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
            <div className="text-center space-y-2">
              <div className="w-12 h-12 rounded-full bg-primary/10 flex items-center justify-center mx-auto">
                <Shield className="w-6 h-6 text-primary" />
              </div>
              <h4 className="font-semibold">Anonymous</h4>
              <p className="text-sm text-muted-foreground">Your identity is protected</p>
            </div>
            <div className="text-center space-y-2">
              <div className="w-12 h-12 rounded-full bg-primary/10 flex items-center justify-center mx-auto">
                <Heart className="w-6 h-6 text-primary" />
              </div>
              <h4 className="font-semibold">Non-Judgmental</h4>
              <p className="text-sm text-muted-foreground">Safe space to share</p>
            </div>
            <div className="text-center space-y-2">
              <div className="w-12 h-12 rounded-full bg-primary/10 flex items-center justify-center mx-auto">
                <Clock className="w-6 h-6 text-primary" />
              </div>
              <h4 className="font-semibold">Always Available</h4>
              <p className="text-sm text-muted-foreground">24/7 support when you need it</p>
            </div>
            <div className="text-center space-y-2">
              <div className="w-12 h-12 rounded-full bg-primary/10 flex items-center justify-center mx-auto">
                <MessageCircle className="w-6 h-6 text-primary" />
              </div>
              <h4 className="font-semibold">Trained Counselors</h4>
              <p className="text-sm text-muted-foreground">Professional support</p>
            </div>
          </div>
        </div>
      </div>

      {showPreChatForm && (
        <PreChatForm onSubmit={handleChatFormSubmit} onClose={() => setShowPreChatForm(false)} type="chat" />
      )}
      {showPreCallForm && (
        <PreChatForm onSubmit={handleCallFormSubmit} onClose={() => setShowPreCallForm(false)} type="call" />
      )}

      {/* Chat Interface Modal */}
      {showChat && <ChatInterface onClose={() => setShowChat(false)} />}

      {/* Audio Call Interface Modal */}
      {showAudioCall && <AudioCallInterface onClose={() => setShowAudioCall(false)} />}
    </section>
  )
}
