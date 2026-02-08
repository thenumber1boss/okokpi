import { Star } from "lucide-react"

const stats = [
  { number: "50K+", label: "Products Produced" },
  { number: "18K+", label: "Orders Processed" },
  { number: "2K+", label: "Happy Customers" },
]

const testimonials = [
  {
    name: "Adunni Okafor",
    timeAgo: "2 months ago",
    rating: 5,
    text: "I absolutely love the peanut butter from Okopi Foods! It's so creamy and delicious, and I appreciate that it's made with natural ingredients. Highly recommend!",
    avatar:
      "https://lh3.googleusercontent.com/aida-public/AB6AXuA1hTKdwc4qBZZD_a9dh2SDAbHcmW1FytbUnNO8Wp9NI5RUHGVany9YU8AHV-CHpZAdn7tabcs4BU7ppLB4gTDLfIg0SCSGexFOsli5DSEWKEXJy0nO-UAAKK9P4QmkdjnCVJj568Z9j2KR0yZxaBY07jZ3ZFN6OgZ4Dt6kUKaCrPY5hfc16D7lzDM0OaHyn0WiIFx8r2s0QMaIynCiHGqbhB48WBzY4Mhz4SXi-ESEAR_U1YVtU17n1R_Ozemh_Pjpm7uPfhfPXSs",
  },
  {
    name: "Chinedu Okoro",
    timeAgo: "3 months ago",
    rating: 4,
    text: "The peanut snacks are a great on-the-go option. They're tasty and provide a good source of protein. I've tried a few flavors and enjoyed them all.",
    avatar:
      "https://lh3.googleusercontent.com/aida-public/AB6AXuA2YkHxU4YV6YHuJixsJx1yG9OOV7CJDe_0OMCFac_JdEuX-TL-oYtjGY_7UTGeHV-YO0F0N1u_-C3LY9Uak4d3xBQmhz1YqM6Ht1G6rqRzQAfOVVngydooGMR13636RbBFwjJoq75f_DHTGenPyx6X_7Y_oeSKGlI6DZZIlrVKgJWmN7JE9HWWsjNjN80ygX-5sEE55aEzFJdNMwxc4i9Vs5m1Ohtl9oEM0M8VT_F8-v_uxCSObKx9n2s5NVvsTSdeFq9L-pMLObs",
  },
  {
    name: "Fatima Abdullahi",
    timeAgo: "4 months ago",
    rating: 5,
    text: "Okopi Foods has become a staple in my pantry. Their products are not only delicious but also made with care. I feel good about supporting a company that values quality.",
    avatar:
      "https://lh3.googleusercontent.com/aida-public/AB6AXuCuwLf5KE_TbcSkOMXRaApHmNqMUXwxfLS8E7hlMbSOa5ABlMn2weEXfcpuuGDUTeCSs1PirSjL6fVHVsy3mOzJj0_7alj96DFlx86-Enmc04W3HRxuaQz0GIBrvPeZKB5BWizmXCLKKw1q8e2a9GFifHW0OrWj_VsrgSZKByMLdl8rudmcykz7I4Bs-V4o8UqXNFDEsLipzndXYZxo3GPc1THnpgfSNpCdIn8_gOYtQfDYO_u9jYtlTX2OsjBvN4pAjeo5qInYCvU",
  },
]

function StarRating({ rating }: { rating: number }) {
  return (
    <div className="flex gap-1 text-[#f27f0c]">
      {[...Array(5)].map((_, i) => (
        <Star key={i} className={`h-5 w-5 ${i < rating ? "fill-current" : "text-gray-300 fill-current"}`} />
      ))}
    </div>
  )
}

export default function StatsTestimonialsSection() {
  return (
    <section className="bg-white py-10 lg:py-20">
      <div className="px-4 lg:px-20 flex flex-1 justify-center">
        <div className="flex flex-col w-full max-w-6xl">
          {/* Stats Section */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-12">
            {stats.map((stat, index) => (
              <div
                key={index}
                className="flex flex-col items-center justify-center gap-2 rounded-xl p-8 bg-[#fef9f2] text-center"
              >
                <p className="text-[#181411] text-5xl font-bold tracking-tighter">{stat.number}</p>
                <p className="text-[#8a7560] text-lg font-medium">{stat.label}</p>
              </div>
            ))}
          </div>

          {/* Testimonials Section */}
          <h2 className="text-[#181411] text-4xl font-bold tracking-tight text-center mb-12">What Our Customers Say</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {testimonials.map((testimonial, index) => (
              <div
                key={index}
                className="flex flex-col gap-4 rounded-xl border border-gray-200 p-6 bg-white shadow-sm hover:shadow-lg transition-shadow duration-300"
              >
                <div className="flex items-center gap-4">
                  <div
                    className="bg-center bg-no-repeat aspect-square bg-cover rounded-full size-12"
                    style={{ backgroundImage: `url("${testimonial.avatar}")` }}
                  ></div>
                  <div className="flex-1">
                    <p className="text-[#181411] text-base font-bold">{testimonial.name}</p>
                    <p className="text-[#8a7560] text-sm">{testimonial.timeAgo}</p>
                  </div>
                </div>
                <StarRating rating={testimonial.rating} />
                <p className="text-[#181411] text-base leading-relaxed">{testimonial.text}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
