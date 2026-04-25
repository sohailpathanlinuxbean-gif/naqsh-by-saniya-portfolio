import Image from "next/image"

export default function OtherPage() {
  const nikaahNamaProducts = [
    {
      id: "1",
      image: "/nikaah-nama-calligraphy-frame.jpg",
      title: "Traditional Nikaah Nama",
      description: "Beautiful Islamic calligraphy nikaah nama frame",
    },
    {
      id: "2",
      image: "/nikaah-nama-embroidery.jpg",
      title: "Embroidered Nikaah Nama",
      description: "Elegant embroidered nikaah nama design",
    },
    {
      id: "3",
      image: "/nikaah-nama-gold-frame.jpg",
      title: "Gold Nikaah Nama",
      description: "Luxurious gold-accented nikaah nama",
    },
    {
      id: "4",
      image: "/nikaah-nama-custom.jpg",
      title: "Custom Nikaah Nama",
      description: "Personalized nikaah nama frame",
    },
  ]

  const embroideryHoops = [
    {
      id: "1",
      image: "/embroidery-hoop-calligraphy.jpg",
      title: "Islamic Calligraphy Hoop",
      description: "Beautiful embroidered Islamic calligraphy hoop",
    },
    {
      id: "2",
      image: "/embroidery-hoop-floral.jpg",
      title: "Floral Embroidery Hoop",
      description: "Delicate floral embroidery design",
    },
    {
      id: "3",
      image: "/embroidery-hoop-quotes.jpg",
      title: "Quote Embroidery Hoop",
      description: "Inspirational quotes in embroidery",
    },
    {
      id: "4",
      image: "/embroidery-hoop-custom.jpg",
      title: "Custom Embroidery Hoop",
      description: "Personalized embroidery hoop design",
    },
  ]

  return (
    <main className="pt-24 pb-16">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="mb-16 text-center space-y-4">
          <h1 className="text-4xl sm:text-5xl font-bold text-foreground">Other Collections</h1>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            Discover our unique nikaah nama and embroidery hoop designs
          </p>
        </div>

        {/* Nikaah Nama Section */}
        <section className="mb-16">
          <h2 className="text-3xl font-bold text-foreground mb-8">Nikaah Nama</h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {nikaahNamaProducts.map((product) => (
              <div key={product.id} className="rounded-lg overflow-hidden shadow-lg hover:shadow-xl transition-shadow">
                <Image
                  src={product.image || "/placeholder.svg"}
                  alt={product.title}
                  width={300}
                  height={300}
                  className="w-full h-64 object-cover"
                />
                <div className="p-4 bg-muted">
                  <h3 className="font-semibold text-foreground">{product.title}</h3>
                  <p className="text-sm text-muted-foreground mt-1">{product.description}</p>
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* Embroidery Hoops Section */}
        <section>
          <h2 className="text-3xl font-bold text-foreground mb-8">Embroidery Hoops</h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {embroideryHoops.map((product) => (
              <div key={product.id} className="rounded-lg overflow-hidden shadow-lg hover:shadow-xl transition-shadow">
                <Image
                  src={product.image || "/placeholder.svg"}
                  alt={product.title}
                  width={300}
                  height={300}
                  className="w-full h-64 object-cover"
                />
                <div className="p-4 bg-muted">
                  <h3 className="font-semibold text-foreground">{product.title}</h3>
                  <p className="text-sm text-muted-foreground mt-1">{product.description}</p>
                </div>
              </div>
            ))}
          </div>
        </section>
      </div>
    </main>
  )
}
