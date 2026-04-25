import ProductGallery from "@/components/product-gallery"

const WHATSAPP_NUMBER = "919876543210" // Replace with your WhatsApp number

const products = [
  {
    id: "1",
    image: "/blue-resin-art-with-gold-flakes.jpg",
    title: "Ocean Blue Resin",
    description: "Deep blue resin with gold leaf accents",
  },
  {
    id: "2",
    image: "/pink-resin-art-with-flowers.jpg",
    title: "Floral Pink Resin",
    description: "Soft pink with pressed flowers",
  },
  {
    id: "3",
    image: "/purple-resin-art-with-glitter.jpg",
    title: "Glitter Purple Resin",
    description: "Vibrant purple with holographic glitter",
  },
  {
    id: "4",
    image: "/green-resin-art-with-moss.jpg",
    title: "Forest Green Resin",
    description: "Natural green with moss and wood",
  },
  {
    id: "5",
    image: "/amber-resin-art-with-insects.jpg",
    title: "Amber Resin",
    description: "Warm amber with decorative elements",
  },
  {
    id: "6",
    image: "/clear-resin-art-with-colorful-layers.jpg",
    title: "Rainbow Layers Resin",
    description: "Clear resin with colorful layered design",
  },
]

export default function ResinArtPage() {
  return (
    <main className="pt-24 pb-16">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="mb-12 text-center space-y-4">
          <h1 className="text-4xl sm:text-5xl font-bold text-foreground">Resin Art Collection</h1>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            Explore our handcrafted resin pieces, each one unique and made with care
          </p>
        </div>

        {/* Gallery */}
        <ProductGallery products={products} whatsappNumber={WHATSAPP_NUMBER} categoryName="Resin Art" />
      </div>
    </main>
  )
}
