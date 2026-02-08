import { ArrowLeft, Award, Users, Leaf, Target } from "lucide-react"
import Link from "next/link"

export default function AboutPage() {
  return (
    <div className="min-h-screen bg-white">
      {/* Header */}
      <header className="bg-white shadow-sm sticky top-0 z-50">
        <div className="container mx-auto px-4 py-4 flex items-center justify-between">
          <Link href="/" className="flex items-center gap-2 text-[#f27f0c] hover:text-[#d1680a] transition-colors">
            <ArrowLeft className="h-5 w-5" />
            <span className="font-semibold">Back to Home</span>
          </Link>
          <Link href="/" className="text-2xl font-bold text-[#181411]">
            Okopi Foods
          </Link>
        </div>
      </header>

      {/* Hero Section */}
      <section className="relative bg-gradient-to-r from-[#f27f0c] to-[#ff982d] py-20">
        <div className="container mx-auto px-4 text-center">
          <h1 className="text-4xl md:text-6xl font-bold text-white mb-6">About Okopi Foods</h1>
          <p className="text-xl text-white/90 max-w-3xl mx-auto leading-relaxed">
            Crafting premium peanut-based products with passion, tradition, and innovation since our inception.
          </p>
        </div>
      </section>

      {/* Our Story */}
      <section className="py-20 bg-[#fff8f1]">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <div>
              <h2 className="text-3xl md:text-4xl font-bold text-[#181411] mb-6">Our Story</h2>
              <p className="text-lg text-[#8a7560] mb-6 leading-relaxed">
                Okopi Foods was born from a simple yet powerful vision: to bring the authentic taste of premium
                peanut-based products to families across Nigeria and beyond. Founded with a deep appreciation for
                traditional Nigerian flavors and modern food processing techniques, we've dedicated ourselves to
                creating products that honor our heritage while meeting contemporary quality standards.
              </p>
              <p className="text-lg text-[#8a7560] mb-6 leading-relaxed">
                Our journey began with a commitment to sourcing the finest peanuts from local farmers, supporting our
                communities while ensuring the highest quality ingredients. Today, we're proud to offer a range of
                products that celebrate the rich, nutty flavors that have been cherished in Nigerian cuisine for
                generations.
              </p>
              <p className="text-lg text-[#8a7560] leading-relaxed">
                Every product that bears the Okopi Foods name is crafted with meticulous attention to detail, combining
                time-honored recipes with state-of-the-art processing equipment to deliver consistent quality and
                exceptional taste.
              </p>
            </div>
            <div className="relative">
              <img
                src="https://lh3.googleusercontent.com/aida-public/AB6AXuBX1oUcI4XgJcHxkACcGTPFcQ1ktE94AoYvobyZmcFY28MVp3yyJDOH--EPbooQRSsbCbxtnEBbDDjYKVplcAO4iM7RLCiuEKx54KvaOtqyTQwFO_TF7N1BOmToIY_Msv6hpksA2Y2QPPuBlG7oOzVRg862yDu-qsc8C97WKnw9M_h-HdwPzvNs_bfYDolTEBP0JE51W_F5LEohSZrceN16G_KYl8-VIKVNf3icaoh5szVCELRMkQlgojPpb9HpQGHJ85RFk3gwOpQ"
                alt="Okopi Foods Processing Facility"
                className="w-full rounded-3xl shadow-2xl"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Our Values */}
      <section className="py-20 bg-white">
        <div className="container mx-auto px-4">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold text-[#181411] mb-6">Our Core Values</h2>
            <p className="text-lg text-[#8a7560] max-w-2xl mx-auto">
              These principles guide everything we do, from sourcing ingredients to delivering the final product.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            <div className="text-center p-6 rounded-xl bg-[#fff8f1] hover:shadow-lg transition-shadow">
              <div className="w-16 h-16 bg-[#f27f0c] rounded-full flex items-center justify-center mx-auto mb-4">
                <Award className="h-8 w-8 text-white" />
              </div>
              <h3 className="text-xl font-bold text-[#181411] mb-3">Quality Excellence</h3>
              <p className="text-[#8a7560]">
                We never compromise on quality, using only the finest ingredients and maintaining rigorous standards.
              </p>
            </div>

            <div className="text-center p-6 rounded-xl bg-[#fff8f1] hover:shadow-lg transition-shadow">
              <div className="w-16 h-16 bg-[#f27f0c] rounded-full flex items-center justify-center mx-auto mb-4">
                <Users className="h-8 w-8 text-white" />
              </div>
              <h3 className="text-xl font-bold text-[#181411] mb-3">Community Focus</h3>
              <p className="text-[#8a7560]">
                Supporting local farmers and communities is at the heart of our business model.
              </p>
            </div>

            <div className="text-center p-6 rounded-xl bg-[#fff8f1] hover:shadow-lg transition-shadow">
              <div className="w-16 h-16 bg-[#f27f0c] rounded-full flex items-center justify-center mx-auto mb-4">
                <Leaf className="h-8 w-8 text-white" />
              </div>
              <h3 className="text-xl font-bold text-[#181411] mb-3">Natural Ingredients</h3>
              <p className="text-[#8a7560]">
                We believe in the power of natural, wholesome ingredients without artificial additives.
              </p>
            </div>

            <div className="text-center p-6 rounded-xl bg-[#fff8f1] hover:shadow-lg transition-shadow">
              <div className="w-16 h-16 bg-[#f27f0c] rounded-full flex items-center justify-center mx-auto mb-4">
                <Target className="h-8 w-8 text-white" />
              </div>
              <h3 className="text-xl font-bold text-[#181411] mb-3">Innovation</h3>
              <p className="text-[#8a7560]">
                Combining traditional methods with modern technology to create exceptional products.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Our Mission & Vision */}
      <section className="py-20 bg-[#fff8f1]">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
            <div className="bg-white p-8 rounded-3xl shadow-lg">
              <h3 className="text-2xl font-bold text-[#181411] mb-4">Our Mission</h3>
              <p className="text-lg text-[#8a7560] leading-relaxed">
                To provide premium, authentic peanut-based products that celebrate Nigerian culinary heritage while
                meeting international quality standards. We strive to nourish families, support local communities, and
                preserve traditional flavors for future generations.
              </p>
            </div>

            <div className="bg-white p-8 rounded-3xl shadow-lg">
              <h3 className="text-2xl font-bold text-[#181411] mb-4">Our Vision</h3>
              <p className="text-lg text-[#8a7560] leading-relaxed">
                To become the leading brand for premium peanut-based products across West Africa and beyond, recognized
                for our commitment to quality, authenticity, and community development. We envision a future where Okopi
                Foods is synonymous with trust, taste, and tradition.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Call to Action */}
      <section className="py-20 bg-gradient-to-r from-[#f27f0c] to-[#ff982d]">
        <div className="container mx-auto px-4 text-center">
          <h2 className="text-3xl md:text-4xl font-bold text-white mb-6">Ready to Experience Our Products?</h2>
          <p className="text-xl text-white/90 mb-8 max-w-2xl mx-auto">
            Join thousands of satisfied customers who have made Okopi Foods their trusted choice for premium peanut
            products.
          </p>
          <a
            href="https://wa.me/2348031234567?text=Hello! I'd like to learn more about your products"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-block bg-white text-[#f27f0c] px-8 py-4 rounded-full font-bold text-lg hover:bg-gray-100 transition-all duration-300 hover:scale-105 shadow-lg"
          >
            Shop Now
          </a>
        </div>
      </section>
    </div>
  )
}
