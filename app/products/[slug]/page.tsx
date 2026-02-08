import { ArrowLeft, Star, Shield, Truck, Award } from "lucide-react"
import Link from "next/link"
import { notFound } from "next/navigation"

// The missing products data object
const products = {
  "peanut-cookies": {
    name: "Peanut Cookies (Kuli-Kuli)",
    price: "₦2,500",
    description:
      "Crunchy, chewy, and nutty, our peanut cookies are a masterclass in texture and flavor. Made with love and care, these tender treats combine peanuts' richness with sweet organic flavors from honey, all wrapped up in a crispy, golden-brown package.",
    images: [
      "https://lh3.googleusercontent.com/aida-public/AB6AXuBDhuFadr32t8zZXQtw1iFSddOIqmJg40jKh_5QnCHXR6p469hNyxul7KFwttqKVdfOzL5v_6LtD0YFyi9ZLvehhebqkg6ozmLXeykeqxghvFmQzOs76I-9_eu4ruvz92z0gbDp8uXq9of-CmoFz2sm7C2bg1WrzhuFz1U8V7TnfUfI2P9jPsN70t7lxsnIbJMxOhYze4J48MLjxNQmgn1fIOiG8j11LPd5QiYYg5BJOFL6pZ-ehK37b5DmkpP6ecj5IoR1WskdauA",
      "/placeholder.svg?height=400&width=400",
      "/placeholder.svg?height=400&width=400",
      "/placeholder.svg?height=400&width=400",
    ],
    features: [
      "Made with premium quality peanuts",
      "Sweetened with organic honey",
      "Perfect balance of crunch and chew",
      "Rich in protein and healthy fats",
      "No artificial preservatives",
      "Traditional Nigerian recipe",
    ],
    nutritionalInfo: {
      "Serving Size": "30g (about 6 cookies)",
      Calories: "150",
      Protein: "6g",
      "Total Fat": "9g",
      Carbohydrates: "12g",
      Fiber: "2g",
      Sugar: "8g",
    },
    ingredients: "Peanuts, Honey, Salt, Natural Spices",
  },
  "peanut-oil": {
    name: "Pure Peanut Oil",
    price: "₦3,500",
    description:
      "Pure, refined, and full of flavor, our peanut oil is the perfect addition to any culinary creation. Extracted from carefully selected peanuts and processed with precision, this golden oil boasts a mild, nutty aroma and a silky smooth texture.",
    images: [
      "https://lh3.googleusercontent.com/aida-public/AB6AXuDIzmFkDzdAEERysjI1EuZxMbBilaTEb29lW4s9fJ9coZAGb9j82oOJbxg7C0q2zyy0wl3jxxPxDPeZW65lHGASP4x8A1afDSTQqCoM04ozZrsGhDeO0clrMWwNX53GYFxbUAFbViSv9LWD_zgYW-NFsXIpAUtXYlpgdL4FO5ftsL2m4gwtNMLwafNhRwO-HRD4hE4m9YZUlP-zUDsEo6kn31uvMzJShD3sM2zAIkJYwAm-ou-bMa31pawncMaCnk7UUnqdmbYhsvo",
      "/placeholder.svg?height=400&width=400",
      "/placeholder.svg?height=400&width=400",
      "/placeholder.svg?height=400&width=400",
    ],
    features: [
      "100% pure peanut oil",
      "High smoke point (450°F/232°C)",
      "Neutral flavor profile",
      "Cold-pressed extraction",
      "Rich in vitamin E",
      "Perfect for all cooking methods",
    ],
    nutritionalInfo: {
      "Serving Size": "1 tablespoon (14g)",
      Calories: "120",
      "Total Fat": "14g",
      "Saturated Fat": "2.5g",
      "Monounsaturated Fat": "6g",
      "Polyunsaturated Fat": "4g",
      "Vitamin E": "15% DV",
    },
    ingredients: "100% Pure Peanut Oil",
  },
  "suya-spice": {
    name: "Suya Spice (Yaji)",
    price: "₦1,800",
    description:
      "Experience the bold, aromatic flavors of West Africa with our expertly blended suya spice. Carefully crafted from a secret blend of premium spices, herbs, and peppers, our suya spice is the perfect seasoning for grilled meats, vegetables, and snacks.",
    images: [
      "https://lh3.googleusercontent.com/aida-public/AB6AXuDJfeiufvqZuobXIZaZU202lj1q2cSG50lpfN0IsGavacjLK90Bzc4noy2Pa8b6yRjWtvaphhrCQhB_xlEd_cp4cIeTnCRZV08G70H4ECpRJpfzYQDdCddzTj_FrNpUn1-u3Qk9zlBRX9DL67QA8gvYCrOukGybwHCRwnVn684QJrtJY2O4fD0mwO-MOtzfPY2o9uZ9vvOvvKioWQm_K98wc508ue04lpNIfQuDA-A9Pckri4Pn96cQNiaHJ9muNYfhmd1CWmdIgZk",
      "/placeholder.svg?height=400&width=400",
      "/placeholder.svg?height=400&width=400",
      "/placeholder.svg?height=400&width=400",
    ],
    features: [
      "Authentic West African blend",
      "Secret family recipe",
      "Perfect heat level",
      "Smoky and aromatic",
      "Versatile seasoning",
      "Premium quality spices",
    ],
    nutritionalInfo: {
      "Serving Size": "1 teaspoon (2g)",
      Calories: "5",
      Protein: "0.2g",
      "Total Fat": "0.2g",
      Carbohydrates: "1g",
      Sodium: "200mg",
      Iron: "2% DV",
    },
    ingredients: "Peanuts, Ginger, Garlic, Onion, Chili Pepper, Cloves, Salt, Natural Spices",
  },
  "beef-jerky": {
    name: "Premium Beef Jerky (Kilishi)",
    price: "₦4,200",
    description:
      "Tender and packed with flavor, our premium beef jerky is the perfect snack for adventurous foodies and meat lovers alike. Treat your taste buds with Kilishi made from carefully selected cuts of beef, marinated in a rich blend of spices and herbs.",
    images: [
      "https://lh3.googleusercontent.com/aida-public/AB6AXuCbsfWxpEaAAJwCkrkol0rrWHXgG0hjXTQZ0Xfsx8dHem3wwvzLRGfzAm-XDLPTkNYEUc777UrgJovj-uznXx3zF7u8NMXJ8KaGwxSBJw9v9-mPE2F1tmGgz9b5cBaJyUJcjPuQ1-9FNjc0LOjTW2w0JFliuTFbUKTPqXrT3bNSid_YqU25tPCsqrLD-ndQ1CxS6GWQbMas0SL_NcRsOOeqqIdluBG77xuIMstooU2fPzS8nSiBQk7RUm2ahxa6yvAZHStfp6blQbg",
      "/placeholder.svg?height=400&width=400",
      "/placeholder.svg?height=400&width=400",
      "/placeholder.svg?height=400&width=400",
    ],
    features: [
      "Premium cuts of beef",
      "Traditional Kilishi preparation",
      "Rich spice marinade",
      "Slow-cooked to perfection",
      "High protein content",
      "Perfect portable snack",
    ],
    nutritionalInfo: {
      "Serving Size": "28g (1 oz)",
      Calories: "80",
      Protein: "14g",
      "Total Fat": "2g",
      Carbohydrates: "3g",
      Sodium: "590mg",
      Iron: "8% DV",
    },
    ingredients: "Beef, Salt, Spices, Natural Flavoring",
  },
}

export default async function ProductPage({ params }: { params: Promise<{ slug: string }> }) {
  // Awaiting params for Next.js 16 compatibility
  const { slug } = await params;
  
  const product = products[slug as keyof typeof products]

  if (!product) {
    notFound()
  }

  return (
    <div className="min-h-screen bg-white">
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

      <div className="container mx-auto px-4 py-8">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
          {/* Product Images */}
          <div className="space-y-4">
            <div className="aspect-square rounded-2xl overflow-hidden bg-gray-100">
              <img
                src={product.images[0] || "/placeholder.svg"}
                alt={product.name}
                className="w-full h-full object-cover"
              />
            </div>
            <div className="grid grid-cols-4 gap-4">
              {product.images.slice(1).map((image, index) => (
                <div
                  key={index}
                  className="aspect-square rounded-lg overflow-hidden bg-gray-100 cursor-pointer hover:opacity-80 transition-opacity"
                >
                  <img
                    src={image || "/placeholder.svg"}
                    alt={`${product.name} ${index + 2}`}
                    className="w-full h-full object-cover"
                  />
                </div>
              ))}
            </div>
          </div>

          {/* Product Info */}
          <div className="space-y-6">
            <div>
              <h1 className="text-3xl md:text-4xl font-bold text-[#181411] mb-2">{product.name}</h1>
              <div className="flex items-center gap-2 mb-4">
                <div className="flex items-center">
                  {[...Array(5)].map((_, i) => (
                    <Star key={i} className="h-5 w-5 fill-[#f27f0c] text-[#f27f0c]" />
                  ))}
                </div>
                <span className="text-[#8a7560]">(4.9/5 - 127 reviews)</span>
              </div>
              <p className="text-2xl font-bold text-[#f27f0c]">{product.price}</p>
            </div>

            <p className="text-lg text-[#8a7560] leading-relaxed">{product.description}</p>

            <div>
              <h3 className="text-xl font-bold text-[#181411] mb-4">Key Features</h3>
              <ul className="grid grid-cols-1 md:grid-cols-2 gap-2">
                {product.features.map((feature, index) => (
                  <li key={index} className="flex items-center gap-2 text-[#8a7560]">
                    <div className="w-2 h-2 bg-[#f27f0c] rounded-full flex-shrink-0"></div>
                    {feature}
                  </li>
                ))}
              </ul>
            </div>

            <div className="space-y-4">
              <a
                href={`https://wa.me/2348031234567?text=Hello! I'm interested in ordering ${product.name}`}
                target="_blank"
                rel="noopener noreferrer"
                className="w-full bg-[#f27f0c] text-white py-4 px-8 rounded-full font-bold text-lg hover:bg-[#d1680a] transition-colors duration-300 flex items-center justify-center"
              >
                Order Now via WhatsApp
              </a>

              <div className="grid grid-cols-3 gap-4 text-center text-sm text-[#8a7560]">
                <div className="flex flex-col items-center gap-1">
                  <Shield className="h-5 w-5 text-[#f27f0c]" />
                  <span>Quality Guaranteed</span>
                </div>
                <div className="flex flex-col items-center gap-1">
                  <Truck className="h-5 w-5 text-[#f27f0c]" />
                  <span>Fast Delivery</span>
                </div>
                <div className="flex flex-col items-center gap-1">
                  <Award className="h-5 w-5 text-[#f27f0c]" />
                  <span>Premium Quality</span>
                </div>
              </div>
            </div>
          </div>
        </div>

        <div className="mt-16">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            <div className="bg-[#fff8f1] p-6 rounded-2xl">
              <h3 className="text-2xl font-bold text-[#181411] mb-4">Nutritional Information</h3>
              <div className="space-y-2">
                {Object.entries(product.nutritionalInfo).map(([key, value]) => (
                  <div key={key} className="flex justify-between py-2 border-b border-[#fedcae] last:border-b-0">
                    <span className="font-medium text-[#181411]">{key}:</span>
                    <span className="text-[#8a7560]">{value}</span>
                  </div>
                ))}
              </div>
            </div>

            <div className="bg-[#fff8f1] p-6 rounded-2xl">
              <h3 className="text-2xl font-bold text-[#181411] mb-4">Ingredients</h3>
              <p className="text-[#8a7560] leading-relaxed">{product.ingredients}</p>
              <div className="mt-6">
                <h4 className="font-bold text-[#181411] mb-2">Storage Instructions:</h4>
                <p className="text-[#8a7560] text-sm">
                  Store in a cool, dry place away from direct sunlight. Once opened, consume within 30 days for best quality.
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}