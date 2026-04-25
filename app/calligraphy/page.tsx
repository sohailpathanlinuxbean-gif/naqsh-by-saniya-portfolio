"use client"

import { useState } from "react"
import Link from "next/link"
import Image from "next/image"

export default function CalligraphyPage() {
  const [showMoreBirthday, setShowMoreBirthday] = useState(false)
  const [showMoreWedding, setShowMoreWedding] = useState(false)

  const birthdayFrames = [
    {
      id: "1",
      image: "/colorful-birthday-frame-with-balloons.jpg",
      title: "Rainbow Birthday Frame",
    },
    {
      id: "2",
      image: "/gold-birthday-frame-elegant.jpg",
      title: "Gold Elegance Frame",
    },
    {
      id: "3",
      image: "/pastel-birthday-frame-cute.jpg",
      title: "Pastel Dreams Frame",
    },
  ]

  const weddingFrames = [
    {
      id: "1",
      image: "/elegant-white-wedding-frame.jpg",
      title: "Classic White Frame",
    },
    {
      id: "2",
      image: "/gold-wedding-frame-luxury.jpg",
      title: "Gold Luxury Frame",
    },
    {
      id: "3",
      image: "/rose-gold-wedding-frame-romantic.jpg",
      title: "Rose Gold Romance",
    },
  ]

  return (
    <main className="pt-24 pb-16">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="mb-16 text-center space-y-4">
          <h1 className="text-4xl sm:text-5xl font-bold text-foreground">Calligraphy Collection</h1>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            Explore our beautiful calligraphy frames for every occasion
          </p>
        </div>

        {/* Birthday Frames Section */}
        <section className="mb-16">
          <h2 className="text-3xl font-bold text-foreground mb-8">Birthday Frames</h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 mb-8">
            {birthdayFrames.map((frame) => (
              <div key={frame.id} className="rounded-lg overflow-hidden shadow-lg hover:shadow-xl transition-shadow">
                <Image
                  src={frame.image || "/placeholder.svg"}
                  alt={frame.title}
                  width={300}
                  height={300}
                  className="w-full h-64 object-cover"
                />
                <div className="p-4 bg-muted">
                  <h3 className="font-semibold text-foreground">{frame.title}</h3>
                </div>
              </div>
            ))}
          </div>
          <div className="flex justify-center">
            <Link
              href="/birthday-frames"
              className="px-8 py-3 bg-primary text-primary-foreground rounded-lg font-semibold hover:bg-primary/90 transition-colors"
            >
              View More Birthday Frames
            </Link>
          </div>
        </section>

        {/* Wedding Frames Section */}
        <section>
          <h2 className="text-3xl font-bold text-foreground mb-8">Wedding Frames</h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 mb-8">
            {weddingFrames.map((frame) => (
              <div key={frame.id} className="rounded-lg overflow-hidden shadow-lg hover:shadow-xl transition-shadow">
                <Image
                  src={frame.image || "/placeholder.svg"}
                  alt={frame.title}
                  width={300}
                  height={300}
                  className="w-full h-64 object-cover"
                />
                <div className="p-4 bg-muted">
                  <h3 className="font-semibold text-foreground">{frame.title}</h3>
                </div>
              </div>
            ))}
          </div>
          <div className="flex justify-center">
            <Link
              href="/wedding-frames"
              className="px-8 py-3 bg-primary text-primary-foreground rounded-lg font-semibold hover:bg-primary/90 transition-colors"
            >
              View More Wedding Frames
            </Link>
          </div>
        </section>
      </div>
    </main>
  )
}
