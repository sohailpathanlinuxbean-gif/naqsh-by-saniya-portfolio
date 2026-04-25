import ProductGallery from "@/components/product-gallery"

const WHATSAPP_NUMBER = "919876543210" // Replace with your WhatsApp number

const products = [
  {
    id: "1",
    image: "/colorful-birthday-frame-with-balloons.jpg",
    title: "Rainbow Birthday Frame",
    description: "Vibrant multi-colored frame perfect for celebrations",
  },
  {
    id: "2",
    image: "/gold-birthday-frame-elegant.jpg",
    title: "Gold Elegance Frame",
    description: "Sophisticated gold-accented frame",
  },
  {
    id: "3",
    image: "/pastel-birthday-frame-cute.jpg",
    title: "Pastel Dreams Frame",
    description: "Soft pastel colors for a gentle touch",
  },
  {
    id: "4",
    image: "/glitter-birthday-frame-sparkly.jpg",
    title: "Sparkle Frame",
    description: "Glittery frame that catches the light",
  },
  {
    id: "5",
    image: "/floral-birthday-frame-flowers.jpg",
    title: "Floral Birthday Frame",
    description: "Beautiful floral design frame",
  },
  {
    id: "6",
    image: "/personalized-birthday-frame-custom.jpg",
    title: "Custom Birthday Frame",
    description: "Personalized with name and date",
  },
]

export default function BirthdayFramesPage() {
  return (
    <main className="pt-24 pb-16">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="mb-12 text-center space-y-4">
          <h1 className="text-4xl sm:text-5xl font-bold text-foreground">Birthday Frames Collection</h1>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            Celebrate special moments with our custom birthday frames
          </p>
        </div>

        {/* Gallery */}
        <ProductGallery products={products} whatsappNumber={WHATSAPP_NUMBER} categoryName="Birthday Frame" />
      </div>
    </main>
  )
}
