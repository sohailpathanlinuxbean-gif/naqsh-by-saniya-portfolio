import Link from "next/link"
import { ArrowRight } from "lucide-react"
import { ImageCarousel } from "@/components/image-carousel"

export default function Home() {
  const carouselImages = [
    {
      src: "https://hebbkx1anhila5yf.public.blob.vercel-storage.com/cover_photo-vHqgrSFGAxaBqlh7XdWVtkOuazzunc.jpg",
      alt: "Handcrafted resin frames with Islamic calligraphy",
    },
    {
      src: "IMG_20251021_104431.jpg",
      alt: "Handcrafted resin frames with Islamic calligraphy",
    },
    {
      src: "https://hebbkx1anhila5yf.public.blob.vercel-storage.com/cover2-dtY7e1FeSl14byH0T9DHoZk74iLqMo.jpg",
      alt: "Custom framed Islamic calligraphy with decorative lights",
    },
    
    
  ]

  const categories = [
    {
      title: "Resin Art",
      description: "Beautiful handcrafted resin pieces with unique designs and colors",
      href: "/resin-art",
      color: "from-primary to-accent",
    },
    {
      title: "Birthday Frames",
      description: "Custom frames perfect for celebrating special moments",
      href: "/birthday-frames",
      color: "from-accent to-primary",
    },
    {
      title: "Wedding Frames",
      description: "Elegant frames to cherish your most precious memories",
      href: "/wedding-frames",
      color: "from-secondary to-primary",
    },
  ]

  return (
    <main className="pt-24 pb-16">
      {/* Hero Section */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mb-20">
        <div className="text-center space-y-6">
          <h1 className="text-5xl sm:text-6xl font-bold text-foreground text-balance">Welcome to Naqsh by Saniya </h1>
          <p className="text-xl text-muted-foreground max-w-2xl mx-auto text-balance">
            Certified Calligraphy And Resin Artist | Handmade with Heart 💞
          </p>
          <ImageCarousel images={carouselImages} />
        </div>
      </section>

      {/* Brand Story Section */}
      <section className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 mb-20 bg-muted/50 rounded-xl p-8 sm:p-12">
        <div className="space-y-6 text-center">
          <h2 className="text-4xl sm:text-5xl font-bold text-foreground text-balance">
            We create and customize everything that makes your moments memorable 💝
          </h2>
          <p className="text-lg text-muted-foreground leading-relaxed">
            Discover unique, artisan-made pieces that bring beauty and elegance to your space ✨
          </p>

          <div className="grid sm:grid-cols-2 gap-8 mt-8 text-left">
            <div>
              <h3 className="font-semibold text-foreground mb-4 text-lg">🕊️ Our Creations Include:</h3>
              <ul className="space-y-2 text-muted-foreground">
                <li>• Arabic & English Calligraphy Frames</li>
                <li>• Nikah Frames</li>
                <li>• Birthday Anniversary Gift Items</li>
                <li>• Islamic Wall Art & Home Décor</li>
                <li>• Resin Art Gifts & Customisation</li>
                <li>• Personalized Hampers</li>
                <li>• Nikah Hampers & Bride Trousseau Packing</li>
                <li>• Bride Jewellery Sets & Bridal Veils</li>
                <li>• Prayer mat set</li>
                <li>• Greeting Cards & Handwritten Letters</li>
                <li>• And many more customized keepsakes 💝</li>
              </ul>
            </div>

            <div>
              <h3 className="font-semibold text-foreground mb-4 text-lg">💫 Why Choose Us?</h3>
              <ul className="space-y-2 text-muted-foreground">
                <li>✔ 200+ Successful Orders Across India 🇮🇳</li>
                <li>✔ Honest Reviews & Happy Customers</li>
                <li>✔ 100% Customizable Creations</li>
                <li>✔ Affordable | Elegant | Trusted Small Business</li>
              </ul>
            </div>
          </div>

          <div className="mt-8 pt-8 border-t border-border space-y-4">
            <p className="text-muted-foreground leading-relaxed">We create memories that last forever 🌙</p>
            <p className="text-lg font-semibold text-foreground">✨ Your imagination — our creation ✨</p>
          </div>
        </div>
      </section>

      {/* Categories Grid */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mb-20">
        <div className="grid md:grid-cols-3 gap-8">
          {categories.map((category) => (
            <Link key={category.href} href={category.href} className="group">
              <div className="bg-card rounded-xl overflow-hidden shadow-sm hover:shadow-lg transition-shadow h-full">
                {/* Image Placeholder */}
                <div
                  className={`h-48 bg-gradient-to-br ${category.color} opacity-80 group-hover:opacity-100 transition-opacity`}
                />

                {/* Content */}
                <div className="p-6 space-y-3">
                  <h3 className="text-2xl font-semibold text-card-foreground group-hover:text-primary transition-colors">
                    {category.title}
                  </h3>
                  <p className="text-muted-foreground">{category.description}</p>
                  <div className="flex items-center gap-2 text-primary font-medium pt-2">
                    View Collection
                    <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
                  </div>
                </div>
              </div>
            </Link>
          ))}
        </div>
      </section>

      {/* CTA Section */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="bg-secondary rounded-xl p-8 sm:p-12 text-center space-y-4">
          <h2 className="text-3xl sm:text-4xl font-bold text-secondary-foreground">Custom Orders Welcome</h2>
          <p className="text-secondary-foreground/80 max-w-2xl mx-auto">
            Have a special request? We create custom pieces tailored to your vision. Contact us on WhatsApp to discuss
            your project.
          </p>
        </div>
      </section>
    </main>
  )
}
