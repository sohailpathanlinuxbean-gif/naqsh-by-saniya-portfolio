import { Mail, Phone, Instagram, MapPin } from "lucide-react"

export default function ContactPage() {
  return (
    <main className="min-h-screen bg-background pt-24 pb-12">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center mb-12">
          <h1 className="text-4xl md:text-5xl font-bold text-foreground mb-4">Get In Touch</h1>
          <p className="text-lg text-muted-foreground">
            Have questions? We'd love to hear from you. Reach out to us anytime!
          </p>
        </div>

        {/* Contact Information Cards */}
        <div className="grid md:grid-cols-2 gap-8 mb-12">
          {/* Name Card */}
          <div className="bg-card border border-border rounded-lg p-8 hover:shadow-lg transition-shadow">
            <div className="flex items-start gap-4">
              <div className="w-12 h-12 bg-primary/10 rounded-lg flex items-center justify-center flex-shrink-0">
                <span className="text-2xl">👤</span>
              </div>
              <div>
                <h3 className="text-xl font-semibold text-foreground mb-2">Artist</h3>
                <p className="text-foreground text-lg font-medium">Saniya Shaikh</p>
                <p className="text-muted-foreground text-sm mt-1">Founder & Creator</p>
              </div>
            </div>
          </div>

          {/* WhatsApp Card */}
          <div className="bg-card border border-border rounded-lg p-8 hover:shadow-lg transition-shadow">
            <div className="flex items-start gap-4">
              <div className="w-12 h-12 bg-primary/10 rounded-lg flex items-center justify-center flex-shrink-0">
                <Phone className="w-6 h-6 text-primary" />
              </div>
              <div>
                <h3 className="text-xl font-semibold text-foreground mb-2">WhatsApp</h3>
                <a
                  href="https://wa.me/919876543210"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-primary hover:underline font-medium text-lg"
                >
                  +91 9876543210
                </a>
                <p className="text-muted-foreground text-sm mt-1">Chat with us directly</p>
              </div>
            </div>
          </div>

          {/* Instagram Card */}
          <div className="bg-card border border-border rounded-lg p-8 hover:shadow-lg transition-shadow">
            <div className="flex items-start gap-4">
              <div className="w-12 h-12 bg-primary/10 rounded-lg flex items-center justify-center flex-shrink-0">
                <Instagram className="w-6 h-6 text-primary" />
              </div>
              <div>
                <h3 className="text-xl font-semibold text-foreground mb-2">Instagram</h3>
                <a
                  href="https://instagram.com/naqsh_by_saniya"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-primary hover:underline font-medium text-lg"
                >
                  @naqsh_by_saniya
                </a>
                <p className="text-muted-foreground text-sm mt-1">Follow for updates & inspiration</p>
              </div>
            </div>
          </div>

          {/* Address Card */}
          <div className="bg-card border border-border rounded-lg p-8 hover:shadow-lg transition-shadow">
            <div className="flex items-start gap-4">
              <div className="w-12 h-12 bg-primary/10 rounded-lg flex items-center justify-center flex-shrink-0">
                <MapPin className="w-6 h-6 text-primary" />
              </div>
              <div>
                <h3 className="text-xl font-semibold text-foreground mb-2">Address</h3>
                <p className="text-foreground text-lg font-medium">Khargone</p>
                <p className="text-muted-foreground text-sm mt-1">Madhya Pradesh, India</p>
              </div>
            </div>
          </div>

          {/* Email Card */}
          <div className="bg-card border border-border rounded-lg p-8 hover:shadow-lg transition-shadow">
            <div className="flex items-start gap-4">
              <div className="w-12 h-12 bg-primary/10 rounded-lg flex items-center justify-center flex-shrink-0">
                <Mail className="w-6 h-6 text-primary" />
              </div>
              <div>
                <h3 className="text-xl font-semibold text-foreground mb-2">Email</h3>
                <a href="mailto:naqsh.by.saniya@gmail.com" className="text-primary hover:underline font-medium text-lg">
                  naqsh.by.saniya@gmail.com
                </a>
                <p className="text-muted-foreground text-sm mt-1">Send us an email</p>
              </div>
            </div>
          </div>
        </div>

        {/* Quick Contact Section */}
        <div className="bg-gradient-to-r from-primary/5 to-primary/10 border border-primary/20 rounded-lg p-8 text-center">
          <h2 className="text-2xl font-bold text-foreground mb-4">Ready to Order?</h2>
          <p className="text-muted-foreground mb-6">
            Connect with us on WhatsApp for custom orders, inquiries, and special requests.
          </p>
          <a
            href="https://wa.me/919876543210"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-block bg-primary text-primary-foreground px-8 py-3 rounded-lg font-semibold hover:opacity-90 transition-opacity"
          >
            Chat on WhatsApp
          </a>
        </div>

        {/* Hours Section */}
        <div className="mt-12 text-center">
          <h3 className="text-xl font-semibold text-foreground mb-4">Response Time</h3>
          <p className="text-muted-foreground">
            We typically respond to messages within 24 hours. For urgent inquiries, please call or WhatsApp us directly.
          </p>
        </div>
      </div>
    </main>
  )
}
