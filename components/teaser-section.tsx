"use client"

import type React from "react"

import { ArrowRight, Mail } from "lucide-react"
import { useState } from "react"

export default function TeaserSection() {
  const [email, setEmail] = useState("")
  const [isSubscribed, setIsSubscribed] = useState(false)

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    // Handle newsletter subscription
    setIsSubscribed(true)
    setTimeout(() => setIsSubscribed(false), 3000)
    setEmail("")
  }

  return (
    <section className="relative bg-gradient-to-r from-[#f27f0c] to-[#ff982d] py-16 lg:py-24 overflow-hidden">
      {/* Background Pattern */}
      <div className="absolute inset-0 opacity-10">
        <div className="absolute top-10 left-10 w-20 h-20 bg-white rounded-full"></div>
        <div className="absolute top-32 right-20 w-16 h-16 bg-white rounded-full"></div>
        <div className="absolute bottom-20 left-1/4 w-12 h-12 bg-white rounded-full"></div>
        <div className="absolute bottom-32 right-10 w-24 h-24 bg-white rounded-full"></div>
      </div>

      <div className="container mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          {/* Content Side */}
          <div className="text-center lg:text-left">
            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-white mb-6 leading-tight">
              Ready to Taste the Difference?
            </h2>
            <p className="text-lg sm:text-xl text-white/90 mb-8 leading-relaxed">
              Join thousands of satisfied customers who have made Okopi Foods their go-to choice for premium peanut
              products. Subscribe to our newsletter and be the first to know about new products, special offers, and
              delicious recipes.
            </p>

            {/* Newsletter Signup */}
            <form onSubmit={handleSubmit} className="flex flex-col sm:flex-row gap-4 max-w-md mx-auto lg:mx-0">
              <div className="relative flex-1">
                <Mail className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 h-5 w-5" />
                <input
                  type="email"
                  placeholder="Enter your email address"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  className="w-full pl-10 pr-4 py-3 rounded-full border-0 focus:ring-2 focus:ring-white focus:outline-none text-gray-800 placeholder-gray-500"
                  required
                />
              </div>
              <button
                type="submit"
                className="bg-white text-[#f27f0c] px-6 py-3 rounded-full font-semibold hover:bg-gray-100 transition-colors duration-300 flex items-center justify-center gap-2 whitespace-nowrap"
              >
                Subscribe
                <ArrowRight className="h-4 w-4" />
              </button>
            </form>

            {isSubscribed && (
              <p className="text-white mt-4 font-medium">
                🎉 Thank you for subscribing! Check your email for exclusive offers.
              </p>
            )}

            {/* Call to Action Buttons */}
            <div className="flex flex-col sm:flex-row gap-4 mt-8 justify-center lg:justify-start">
              <a
                href="https://wa.me/2348031234567?text=Hello! I'm interested in your products"
                target="_blank"
                rel="noopener noreferrer"
                className="bg-white text-[#f27f0c] px-8 py-3 rounded-full font-bold hover:bg-gray-100 transition-all duration-300 hover:scale-105 shadow-lg text-center"
              >
                Shop Now
              </a>
            </div>
          </div>

          {/* Image Side */}
          <div className="relative">
            <div className="relative mx-auto max-w-lg">
              {/* Main Image */}
              <div className="relative z-10">
                <img
                  src="https://lh3.googleusercontent.com/aida-public/AB6AXuBDhuFadr32t8zZXQtw1iFSddOIqmJg40jKh_5QnCHXR6p469hNyxul7KFwttqKVdfOzL5v_6LtD0YFyi9ZLvehhebqkg6ozmLXeykeqxghvFmQzOs76I-9_eu4ruvz92z0gbDp8uXq9of-CmoFz2sm7C2bg1WrzhuFz1U8V7TnfUfI2P9jPsN70t7lxsnIbJMxOhYze4J48MLjxNQmgn1fIOiG8j11LPd5QiYYg5BJOFL6pZ-ehK37b5DmkpP6ecj5IoR1WskdauA"
                  alt="Okopi Foods Products"
                  className="w-full h-auto rounded-3xl shadow-2xl transform hover:scale-105 transition-transform duration-300"
                />
              </div>

              {/* Floating Elements */}
              <div className="absolute -top-6 -right-6 bg-white/20 backdrop-blur-sm p-4 rounded-2xl shadow-lg z-20">
                <p className="text-white text-sm font-semibold">Premium Quality</p>
              </div>

              <div className="absolute -bottom-6 -left-6 bg-white/20 backdrop-blur-sm p-4 rounded-2xl shadow-lg z-20">
                <p className="text-white text-sm font-semibold">100% Natural</p>
              </div>

              {/* Background Decoration */}
              <div className="absolute -top-8 -left-8 w-full h-full bg-white/10 rounded-3xl transform rotate-3 -z-10"></div>
            </div>
          </div>
        </div>

        {/* Bottom Stats */}
        <div className="mt-16 pt-8 border-t border-white/20">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8 text-center">
            <div>
              <p className="text-2xl sm:text-3xl font-bold text-white">50K+</p>
              <p className="text-white/80 text-sm">Products Sold</p>
            </div>
            <div>
              <p className="text-2xl sm:text-3xl font-bold text-white">18K+</p>
              <p className="text-white/80 text-sm">Happy Customers</p>
            </div>
            <div>
              <p className="text-2xl sm:text-3xl font-bold text-white">2K+</p>
              <p className="text-white/80 text-sm">5-Star Reviews</p>
            </div>
            <div>
              <p className="text-2xl sm:text-3xl font-bold text-white">2</p>
              <p className="text-white/80 text-sm">Locations</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
