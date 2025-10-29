"use client"

import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion"

export function FAQ() {
  const faqs = [
    {
      question: "Is this service really confidential?",
      answer:
        "Absolutely. Your privacy is our top priority. All conversations are kept strictly confidential. We do not share your information with anyone unless you give us explicit permission or there is an immediate risk to your safety or the safety of others.",
    },
    {
      question: "Do I need to be diagnosed with a mental health condition to reach out?",
      answer:
        "Not at all. Talk To Me is for anyone who needs emotional support, whether you're dealing with a diagnosed condition, going through a difficult time, or simply need someone to talk to. You don't need a formal diagnosis to deserve support.",
    },
    {
      question: "How quickly will someone respond to my message?",
      answer:
        "We aim to respond to all messages within 24 hours. For urgent situations, we provide crisis support information and encourage you to contact emergency services or a crisis hotline immediately.",
    },
    {
      question: "Is this a replacement for professional therapy?",
      answer:
        "No, Talk To Me is not a substitute for professional medical or psychiatric care. We provide emotional support and a listening ear, but we encourage anyone dealing with serious mental health issues to seek professional help from licensed therapists or counselors.",
    },
    {
      question: "What if I'm not comfortable sharing my real name?",
      answer:
        "That's completely fine. You can use any name you're comfortable with when reaching out to us. What matters most is that you feel safe and supported.",
    },
    {
      question: "Can I talk about anything?",
      answer:
        "Yes, we're here to listen without judgment. Whether you're dealing with depression, anxiety, relationship issues, work stress, or just need to vent, we're here for you. Our goal is to provide a safe space for you to express yourself.",
    },
  ]

  return (
    <section id="faq" className="py-24 px-4 bg-secondary/20">
      <div className="max-w-4xl mx-auto">
        <div className="text-center mb-16 space-y-4">
          <h2 className="text-4xl md:text-5xl font-bold text-balance">Frequently Asked Questions</h2>
          <p className="text-lg md:text-xl text-muted-foreground max-w-2xl mx-auto leading-relaxed">
            Find answers to common questions about our support services
          </p>
        </div>

        <Accordion type="single" collapsible className="space-y-4">
          {faqs.map((faq, index) => (
            <AccordionItem
              key={index}
              value={`item-${index}`}
              className="bg-card border rounded-lg px-6 shadow-sm hover:shadow-md transition-shadow"
            >
              <AccordionTrigger className="text-left font-semibold hover:no-underline py-6">
                {faq.question}
              </AccordionTrigger>
              <AccordionContent className="text-muted-foreground leading-relaxed pb-6">{faq.answer}</AccordionContent>
            </AccordionItem>
          ))}
        </Accordion>
      </div>
    </section>
  )
}
