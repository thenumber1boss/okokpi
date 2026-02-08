import { ChevronRight } from "lucide-react"
import Link from "next/link"

const products = [
  {
    name: "Okopi Peanut Cookies",
    description: "Delicious peanut cookies made with high-quality peanuts.",
    slug: "peanut-cookies",
    image:
      "https://lh3.googleusercontent.com/aida-public/AB6AXuBDhuFadr32t8zZXQtw1iFSddOIqmJg40jKh_5QnCHXR6p469hNyxul7KFwttqKVdfOzL5v_6LtD0YFyi9ZLvehhebqkg6ozmLXeykeqxghvFmQzOs76I-9_eu4ruvz92z0gbDp8uXq9of-CmoFz2sm7C2bg1WrzhuFz1U8V7TnfUfI2P9jPsN70t7lxsnIbJMxOhYze4J48MLjxNQmgn1fIOiG8j11LPd5QiYYg5BJOFL6pZ-ehK37b5DmkpP6ecj5IoR1WskdauA",
  },
  {
    name: "Okopi Peanut Oil",
    description: "Pure and natural peanut oil, perfect for cooking and baking.",
    slug: "peanut-oil",
    image:
      "https://lh3.googleusercontent.com/aida-public/AB6AXuDIzmFkDzdAEERysjI1EuZxMbBilaTEb29lW4s9fJ9coZAGb9j82oOJbxg7C0q2zyy0wl3jxxPxDPeZW65lHGASP4x8A1afDSTQqCoM04ozZrsGhDeO0clrMWwNX53GYFxbUAFbViSv9LWD_zgYW-NFsXIpAUtXYlpgdL4FO5ftsL2m4gwtNMLwafNhRwO-HRD4hE4m9YZUlP-zUDsEo6kn31uvMzJShD3sM2zAIkJYwAm-ou-bMa31pawncMaCnk7UUnqdmbYhsvo",
  },
  {
    name: "Okopi Suya Spices",
    description: "Authentic suya spices for grilling and seasoning.",
    slug: "suya-spice",
    image:
      "https://lh3.googleusercontent.com/aida-public/AB6AXuDJfeiufvqZuobXIZaZU202lj1q2cSG50lpfN0IsGavacjLK90Bzc4noy2Pa8b6yRjWtvaphhrCQhB_xlEd_cp4cIeTnCRZV08G70H4ECpRJpfzYQDdCddzTj_FrNpUn1-u3Qk9zlBRX9DL67QA8gvYCrOukGybwHCRwnVn684QJrtJY2O4fD0mwO-MOtzfPY2o9uZ9vvOvvKioWQm_K98wc508ue04lpNIfQuDA-A9Pckri4Pn96cQNiaHJ9muNYfhmd1CWmdIgZk",
  },
  {
    name: "Okopi Beef Jerky",
    description: "Savory beef jerky made with premium cuts of beef.",
    slug: "beef-jerky",
    image:
      "https://lh3.googleusercontent.com/aida-public/AB6AXuCbsfWxpEaAAJwCkrkol0rrWHXgG0hjXTQZ0Xfsx8dHem3wwvzLRGfzAm-XDLPTkNYEUc777UrgJovj-uznXx3zF7u8NMXJ8KaGwxSBJw9v9-mPE2F1tmGgz9b5cBaJyUJcjPuQ1-9FNjc0LOjTW2w0JFliuTFbUKTPqXrT3bNSid_YqU25tPCsqrLD-ndQ1CxS6GWQbMas0SL_NcRsOOeqqIdluBG77xuIMstooU2fPzS8nSiBQk7RUm2ahxa6yvAZHStfp6blQbg",
  },
]

export default function ProductsSection() {
  return (
    <section id="products" className="bg-stone-50 py-16 sm:py-20 md:py-24 lg:py-28">
      <div className="flex flex-1 justify-center">
        <div className="flex flex-col max-w-6xl flex-1 px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col items-center gap-4 text-center">
            <h2 className="text-3xl font-bold tracking-tighter text-stone-900 sm:text-4xl md:text-5xl">
              Our Delicious Products
            </h2>
            <p className="max-w-xl text-stone-600 md:text-lg">
              Discover the authentic taste of our peanut-based snacks and ingredients, crafted with passion.
            </p>
          </div>
          <div className="grid grid-cols-1 gap-8 pt-12 sm:grid-cols-2 lg:grid-cols-4 md:gap-10 md:pt-16">
            {products.map((product, index) => (
              <div
                key={index}
                className="flex flex-col overflow-hidden rounded-xl bg-white shadow-md transition-all duration-300 hover:shadow-xl"
              >
                <div className="relative aspect-[4/3] w-full">
                  <img
                    alt={product.name}
                    className="h-full w-full object-cover"
                    src={product.image || "/placeholder.svg"}
                  />
                </div>
                <div className="flex flex-1 flex-col justify-between p-5">
                  <div>
                    <h3 className="text-lg font-semibold text-stone-900">{product.name}</h3>
                    <p className="mt-1 text-sm text-stone-600">{product.description}</p>
                  </div>
                  <Link
                    href={`/products/${product.slug}`}
                    className="mt-4 flex w-full items-center justify-center rounded-full bg-[#f27f0c] px-4 py-2 text-sm font-semibold text-white transition-colors hover:bg-[#d1680a]"
                  >
                    <span>View Details</span>
                    <ChevronRight className="ml-2 h-4 w-4" />
                  </Link>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
