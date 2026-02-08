"use client"

import { useState } from "react"
import { Menu, X } from "lucide-react"
import Link from "next/link"

export default function Header() {
  const [isMenuOpen, setIsMenuOpen] = useState(false)

  return (
    <header className="absolute top-0 left-0 right-0 z-10 p-4">
      <div className="container mx-auto flex items-center justify-between">
        <a className="text-2xl font-bold text-white" href="#">
          Okopi Foods
        </a>

        {/* Desktop Navigation */}
        <nav className="hidden md:flex items-center space-x-8">
          <a className="text-white hover:text-[#f27f0c] transition-colors" href="#products">
            Products
          </a>
          <Link className="text-white hover:text-[#f27f0c] transition-colors" href="/about">
            About Us
          </Link>
          <a className="text-white hover:text-[#f27f0c] transition-colors" href="#contact">
            Contact
          </a>
        </nav>

        {/* Mobile Menu Button */}
        <button className="md:hidden text-white" onClick={() => setIsMenuOpen(!isMenuOpen)}>
          {isMenuOpen ? <X size={24} /> : <Menu size={24} />}
        </button>

        {/* Mobile Navigation */}
        {isMenuOpen && (
          <div className="absolute top-full left-0 right-0 bg-black bg-opacity-90 md:hidden">
            <nav className="flex flex-col items-center space-y-4 py-4">
              <a
                className="text-white hover:text-[#f27f0c] transition-colors"
                href="#products"
                onClick={() => setIsMenuOpen(false)}
              >
                Products
              </a>
              <Link
                className="text-white hover:text-[#f27f0c] transition-colors"
                href="/about"
                onClick={() => setIsMenuOpen(false)}
              >
                About Us
              </Link>
              <a
                className="text-white hover:text-[#f27f0c] transition-colors"
                href="#contact"
                onClick={() => setIsMenuOpen(false)}
              >
                Contact
              </a>
            </nav>
          </div>
        )}
      </div>
    </header>
  )
}
