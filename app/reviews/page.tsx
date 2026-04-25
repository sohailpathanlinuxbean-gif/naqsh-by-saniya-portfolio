"use client"

import { useState } from "react"
import { ChevronLeft, ChevronRight } from "lucide-react"

export default function ReviewsPage() {
  const customerReviews = [
    {
      id: 1,
      image: "/customer-resin-art-frame-1.jpg",
      name: "Priya Sharma",
      review: "Absolutely stunning! The calligraphy frame is perfect for my room.",
    },
    {
      id: 2,
      image: "/customer-resin-art-frame-2.jpg",
      name: "Aisha Khan",
      review: "Best wedding gift ever! The quality is exceptional.",
    },
    {
      id: 3,
      image: "/customer-resin-art-frame-3.jpg",
      name: "Fatima Ali",
      review: "Love the personalized touch. Highly recommended!",
    },
    {
      id: 4,
      image: "/customer-resin-art-frame-4.jpg",
      name: "Zainab Hassan",
      review: "The craftsmanship is incredible. Worth every penny!",
    },
    {
      id: 5,
      image: "/customer-resin-art-frame-5.jpg",
      name: "Hana Malik",
      review: "Perfect for my Nikah! Everyone loved it.",
    },
    {
      id: 6,
      image: "/customer-resin-art-frame-6.jpg",
      name: "Sara Ahmed",
      review: "Beautiful packaging and amazing quality. Thank you!",
    },
  ]

  const [currentIndex, setCurrentIndex] = useState(0)
  const itemsPerPage = 3

  const nextSlide = () => {
    setCurrentIndex((prev) => (prev + itemsPerPage) % customerReviews.length)
  }

  const prevSlide = () => {
    setCurrentIndex((prev) => (prev - itemsPerPage + customerReviews.length) % customerReviews.length)
  }

  const visibleReviews = customerReviews.slice(currentIndex, currentIndex + itemsPerPage)

  return (
    <main className="pt-24 pb-16">
      {/* Header */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mb-16">
        <div className="text-center space-y-4">
          <h1 className="text-5xl sm:text-6xl font-bold text-foreground text-balance">Customer Reviews 💝</h1>
          <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
            See what our happy customers have to say about their handcrafted pieces
          </p>
        </div>
      </section>

      {/* Reviews Gallery */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="relative">
          {/* Reviews Grid */}
          <div className="grid md:grid-cols-3 gap-8 mb-8">
            {visibleReviews.map((review) => (
              <div
                key={review.id}
                className="bg-card rounded-xl overflow-hidden shadow-sm hover:shadow-lg transition-shadow"
              >
                {/* Image */}
                <div className="h-64 bg-muted overflow-hidden">
                  <img
                    src={review.image || "/placeholder.svg"}
                    alt={review.name}
                    className="w-full h-full object-cover hover:scale-105 transition-transform duration-300"
                  />
                </div>

                {/* Review Content */}
                <div className="p-6 space-y-3">
                  <h3 className="text-lg font-semibold text-card-foreground">{review.name}</h3>
                  <p className="text-muted-foreground italic">"{review.review}"</p>
                  <div className="flex gap-1 pt-2">
                    {[...Array(5)].map((_, i) => (
                      <span key={i} className="text-yellow-400">
                        ★
                      </span>
                    ))}
                  </div>
                </div>
              </div>
            ))}
          </div>

          {/* Navigation Buttons */}
          <div className="flex justify-center items-center gap-4">
            <button
              onClick={prevSlide}
              className="p-2 rounded-full bg-primary text-primary-foreground hover:bg-primary/90 transition-colors"
              aria-label="Previous reviews"
            >
              <ChevronLeft className="w-6 h-6" />
            </button>

            {/* Dots Indicator */}
            <div className="flex gap-2">
              {[...Array(Math.ceil(customerReviews.length / itemsPerPage))].map((_, i) => (
                <button
                  key={i}
                  onClick={() => setCurrentIndex(i * itemsPerPage)}
                  className={`w-2 h-2 rounded-full transition-colors ${
                    i === Math.floor(currentIndex / itemsPerPage) ? "bg-primary" : "bg-muted"
                  }`}
                  aria-label={`Go to review set ${i + 1}`}
                />
              ))}
            </div>

            <button
              onClick={nextSlide}
              className="p-2 rounded-full bg-primary text-primary-foreground hover:bg-primary/90 transition-colors"
              aria-label="Next reviews"
            >
              <ChevronRight className="w-6 h-6" />
            </button>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mt-20">
        <div className="bg-secondary rounded-xl p-8 sm:p-12 text-center space-y-4">
          <h2 className="text-3xl sm:text-4xl font-bold text-secondary-foreground">Join Our Happy Customers! 🌟</h2>
          <p className="text-secondary-foreground/80 max-w-2xl mx-auto">
            Order your custom piece today and become part of our growing family of satisfied customers.
          </p>
        </div>
      </section>
    </main>
  )
}
