"use client"

import type React from "react"

import { MapPin } from "lucide-react"
import { useState } from "react"

const branches = [
  {
    name: "Minna Branch",
    address: "123 Main Street, Minna, NG",
    phone: "+234 803 123 4567",
    email: "minna@okopifoods.com",
  },
  {
    name: "Portharcourt Branch",
    address: "456 Market Road, Portharcourt, NG",
    phone: "+234 803 987 6543",
    email: "portharcourt@okopifoods.com",
  },
]

export default function ContactSection() {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    subject: "",
    message: "",
  })

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    // Handle form submission here
    console.log("Form submitted:", formData)
  }

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    })
  }

  return (
    <section id="contact" className="bg-white py-12 lg:py-24">
      <div className="container mx-auto flex h-full grow flex-col px-4 md:px-8">
        <div className="grid grid-cols-1 gap-12 lg:grid-cols-2">
          {/* Contact Information */}
          <div className="flex flex-col">
            <h1 className="text-4xl font-bold tracking-tight text-[#181411] sm:text-5xl">Contact Us</h1>
            <p className="mt-4 text-lg leading-8 text-gray-600">
              We'd love to hear from you! Whether you have a question about our products, need assistance with an order,
              or just want to share your feedback, please reach out.
            </p>

            <div className="mt-10 space-y-8">
              {branches.map((branch, index) => (
                <div key={index} className="flex items-start gap-4">
                  <div className="flex h-12 w-12 flex-shrink-0 items-center justify-center rounded-full bg-[#f27f0c] text-white">
                    <MapPin className="h-6 w-6" />
                  </div>
                  <div>
                    <h3 className="text-xl font-semibold text-[#181411]">{branch.name}</h3>
                    <p className="mt-1 text-gray-600">{branch.address}</p>
                    <p className="mt-1 text-gray-600">
                      <a className="hover:text-[#f27f0c] transition-colors" href={`tel:${branch.phone}`}>
                        {branch.phone}
                      </a>
                    </p>
                    <p className="mt-1 text-gray-600">
                      <a className="hover:text-[#f27f0c] transition-colors" href={`mailto:${branch.email}`}>
                        {branch.email}
                      </a>
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Contact Form */}
          <div className="rounded-2xl bg-white p-8 shadow-2xl lg:p-12">
            <h2 className="text-3xl font-bold tracking-tight text-[#181411]">Send us a message</h2>
            <form onSubmit={handleSubmit} className="mt-8 space-y-6">
              <div>
                <label className="sr-only" htmlFor="name">
                  Your Name
                </label>
                <input
                  autoComplete="name"
                  className="w-full rounded-xl border border-gray-300 bg-[#f5f2f0] p-4 text-[#181411] placeholder:text-[#8a7560] focus:border-[#f27f0c] focus:ring-[#f27f0c] focus:outline-none focus:ring-2"
                  id="name"
                  name="name"
                  placeholder="Your Name"
                  type="text"
                  value={formData.name}
                  onChange={handleChange}
                  required
                />
              </div>
              <div>
                <label className="sr-only" htmlFor="email">
                  Your Email
                </label>
                <input
                  autoComplete="email"
                  className="w-full rounded-xl border border-gray-300 bg-[#f5f2f0] p-4 text-[#181411] placeholder:text-[#8a7560] focus:border-[#f27f0c] focus:ring-[#f27f0c] focus:outline-none focus:ring-2"
                  id="email"
                  name="email"
                  placeholder="Your Email"
                  type="email"
                  value={formData.email}
                  onChange={handleChange}
                  required
                />
              </div>
              <div>
                <label className="sr-only" htmlFor="subject">
                  Subject
                </label>
                <input
                  className="w-full rounded-xl border border-gray-300 bg-[#f5f2f0] p-4 text-[#181411] placeholder:text-[#8a7560] focus:border-[#f27f0c] focus:ring-[#f27f0c] focus:outline-none focus:ring-2"
                  id="subject"
                  name="subject"
                  placeholder="Subject"
                  type="text"
                  value={formData.subject}
                  onChange={handleChange}
                  required
                />
              </div>
              <div>
                <label className="sr-only" htmlFor="message">
                  Your Message
                </label>
                <textarea
                  className="w-full rounded-xl border border-gray-300 bg-[#f5f2f0] p-4 text-[#181411] placeholder:text-[#8a7560] focus:border-[#f27f0c] focus:ring-[#f27f0c] focus:outline-none focus:ring-2 min-h-[144px] resize-y"
                  id="message"
                  name="message"
                  placeholder="Your Message"
                  rows={6}
                  value={formData.message}
                  onChange={handleChange}
                  required
                />
              </div>
              <div>
                <button
                  className="flex w-full justify-center rounded-full bg-[#f27f0c] px-8 py-4 text-lg font-bold text-white hover:bg-[#d1680a] transition-colors duration-300"
                  type="submit"
                >
                  Submit
                </button>
              </div>
            </form>
          </div>
        </div>
      </div>
    </section>
  )
}
