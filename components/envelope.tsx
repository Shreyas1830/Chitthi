"use client"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Card } from "@/components/ui/card"
import { Heart } from "lucide-react"

export function Envelope() {
  const [isOpen, setIsOpen] = useState(false)

  return (
    <div className="min-h-screen flex items-center justify-center p-4 bg-gradient-to-br from-background via-accent/30 to-background">
      <div className="relative w-full max-w-2xl">
        {!isOpen ? (
          // Closed Envelope
          <Button
            onClick={() => setIsOpen(true)}
            className="relative w-full h-auto p-0 overflow-hidden group"
            variant="ghost"
          >
            <div className="relative w-full aspect-[3/2] flex items-center justify-center">
              {/* Envelope body */}
              <div className="absolute inset-0 bg-accent border-2 border-destructive/20 rounded-lg shadow-2xl transition-transform group-hover:scale-105">
                {/* Envelope flap */}
                <div className="absolute top-0 left-0 right-0 h-1/2 bg-destructive/5 border-b-2 border-destructive/20 rounded-t-lg" />

                {/* Envelope triangle flap */}
                <div className="absolute top-0 left-1/2 -translate-x-1/2 w-0 h-0 border-l-[200px] border-l-transparent border-r-[200px] border-r-transparent border-t-[150px] border-t-destructive/80" />

                <div className="absolute top-1/3 left-1/2 -translate-x-1/2 w-20 h-20 bg-destructive rounded-full flex items-center justify-center shadow-lg">
                  <Heart className="w-10 h-10 text-destructive-foreground fill-destructive-foreground" />
                </div>
              </div>

              {/* Click instruction */}
              <div className="absolute bottom-8 left-1/2 -translate-x-1/2 text-destructive font-medium animate-bounce">
                Click to open
              </div>
            </div>
          </Button>
        ) : (
          // Opened Letter
          <div className="animate-in fade-in zoom-in duration-700">
            <Card className="w-full p-8 md:p-12 bg-card shadow-2xl border-2 border-destructive/20">
              <div className="space-y-6">
                <div className="text-center space-y-2">
                  <h1 className="text-4xl md:text-6xl font-serif text-destructive font-bold text-balance">
                    Happy New Year, My Love
                  </h1>
                  <div className="flex items-center justify-center gap-2">
                    <Heart className="w-6 h-6 text-destructive fill-destructive" />
                    <p className="text-xl text-muted-foreground font-serif italic">2026</p>
                    <Heart className="w-6 h-6 text-destructive fill-destructive" />
                  </div>
                </div>

                <div className="w-full aspect-video rounded-lg overflow-hidden border-2 border-border shadow-lg">
                  <img
                    src="/kuchu puchuu.jpg"
                    alt="Romantic celebration"
                    className="w-full h-full object-cover"
                  />
                </div>

                <div className="space-y-4 text-foreground">
                  <p className="text-lg leading-relaxed text-balance font-serif">My Dearest Kuchuu Puchuu,</p>
                  <p className="text-lg leading-relaxed text-pretty">
                    I didnt even realised that 2025 is going we are welcoming this new year together, I wanted to tell you just how much you mean to me and how grateful i am to god to have you in my life.
                    You've made
                    every moment of the past year brighter, and I can't wait to create even more beautiful memories with
                    you in all the coming years.
                  </p>
                  <p className="text-lg leading-relaxed text-pretty">
                    Thank you for your love, your laughter, and for being the most amazing person I know. Here's to
                    another year of adventures, cozy moments, inside jokes, and falling even more in love with you every
                    single day.
                  </p>
                  <p className="text-lg leading-relaxed text-balance">
                    May this year bring us closer, fill our hearts with joy, and make all our dreams come true and i look on to spend a thousand more new years with you.
                  </p>
                  <p className="text-lg font-serif italic text-destructive mt-6">
                    Always and forever yours,
                    <br />
                    <span className="text-2xl">Shreyas</span>
                  </p>
                </div>

                <div className="flex justify-center gap-4 pt-4">
                  <Heart className="w-8 h-8 text-destructive/60 fill-destructive/60" />
                  <Heart className="w-8 h-8 text-destructive fill-destructive" />
                  <Heart className="w-8 h-8 text-destructive/60 fill-destructive/60" />
                </div>
              </div>
            </Card>
          </div>
        )}
      </div>
    </div>
  )
}
