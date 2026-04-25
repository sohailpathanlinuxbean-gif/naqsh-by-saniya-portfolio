"use client"

import Image from "next/image"
import { MessageCircle } from "lucide-react"

interface Product {
  id: string
  image: string
  title: string
  description?: string
}

interface ProductGalleryProps {
  products: Product[]
  whatsappNumber: string
  categoryName: string
}

export default function ProductGallery({ products, whatsappNumber, categoryName }: ProductGalleryProps) {
  const handleWhatsAppClick = (productTitle: string) => {
    const message = `Hi, I'm interested in this ${categoryName.toLowerCase()} - ${productTitle}!`
    const encodedMessage = encodeURIComponent(message)
    window.open(`https://wa.me/${whatsappNumber}?text=${encodedMessage}`, "_blank")
  }

  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
      {products.map((product) => (
        <div
          key={product.id}
          className="bg-card rounded-lg overflow-hidden shadow-sm hover:shadow-lg transition-shadow"
        >
          {/* Image */}
          <div className="relative h-64 bg-muted overflow-hidden">
            <Image
              src={product.image || "/placeholder.svg"}
              alt={product.title}
              fill
              className="object-cover hover:scale-105 transition-transform duration-300"
            />
          </div>

          {/* Content */}
          <div className="p-4 space-y-3">
            <h3 className="font-semibold text-lg text-card-foreground">{product.title}</h3>
            {product.description && <p className="text-sm text-muted-foreground">{product.description}</p>}

            {/* WhatsApp Button */}
            <button
              onClick={() => handleWhatsAppClick(product.title)}
              className="w-full bg-primary text-primary-foreground py-2 px-4 rounded-lg font-medium hover:opacity-90 transition-opacity flex items-center justify-center gap-2"
            >
              <MessageCircle className="w-4 h-4" />
              Order on WhatsApp
            </button>
          </div>
        </div>
      ))}
    </div>
  )
}
