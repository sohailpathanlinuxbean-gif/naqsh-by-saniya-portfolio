import ProductGallery from "@/components/product-gallery"

const WHATSAPP_NUMBER = "919876543210" // Replace with your WhatsApp number

const products = [
  {
    id: "1",
    image: "/elegant-white-wedding-frame.jpg",
    title: "Classic White Frame",
    description: "Timeless white frame for wedding memories",
  },
  {
    id: "2",
    image: "/gold-wedding-frame-luxury.jpg",
    title: "Gold Luxury Frame",
    description: "Luxurious gold-trimmed frame",
  },
  {
    id: "3",
    image: "/rose-gold-wedding-frame-romantic.jpg",
    title: "Rose Gold Romance",
    description: "Romantic rose gold frame",
  },
  {
    id: "4",
    image: "/placeholder.svg?height=300&width=300",
    title: "Modern Silver Frame",
    description: "Contemporary silver design",
  },
  {
    id: "5",
    image: "/placeholder.svg?height=300&width=300",
    title: "Blush Pink Frame",
    description: "Soft blush pink for romantic moments",
  },
  {
    id: "6",
    image: "/placeholder.svg?height=300&width=300",
    title: "Custom Wedding Frame",
    description: "Personalized with names and date",
  },
]

export default function WeddingFramesPage() {
  return (
    <main className="pt-24 pb-16">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="mb-12 text-center space-y-4">
          <h1 className="text-4xl sm:text-5xl font-bold text-foreground">Wedding Frames Collection</h1>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            Preserve your most precious moments with our elegant wedding frames
          </p>
        </div>

        {/* Gallery */}
        <ProductGallery products={products} whatsappNumber={WHATSAPP_NUMBER} categoryName="Wedding Frame" />
      </div>
    </main>
  )
}
