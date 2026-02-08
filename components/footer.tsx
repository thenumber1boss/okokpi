import { Instagram, Twitter, Facebook } from "lucide-react"

export default function Footer() {
  return (
    <footer className="bg-white text-[#4a3f35] py-12">
      <div className="container mx-auto px-6">
        <div className="flex flex-col md:flex-row items-center justify-between">
          {/* Logo and Brand */}
          <div className="flex items-center mb-8 md:mb-0">
            <div className="w-10 h-10 bg-gray-200 rounded-full mr-3"></div>
            <a className="text-2xl font-bold text-[#4a3f35]" href="#">
              Okopi Foods
            </a>
          </div>

          {/* Navigation Links */}
          <div className="flex items-center space-x-6 mb-8 md:mb-0">
            <a className="text-[#7d6e61] hover:text-[#f27f0c] transition-colors duration-300" href="#products">
              Products
            </a>
            <a className="text-[#7d6e61] hover:text-[#f27f0c] transition-colors duration-300" href="#about">
              About Us
            </a>
            <a className="text-[#7d6e61] hover:text-[#f27f0c] transition-colors duration-300" href="#contact">
              Contact
            </a>
          </div>

          {/* Social Media Links */}
          <div className="flex space-x-5">
            <a
              className="text-[#7d6e61] hover:text-[#f27f0c] transition-all duration-300 hover:scale-110"
              href="#"
              aria-label="Instagram"
            >
              <Instagram className="h-6 w-6" />
            </a>
            <a
              className="text-[#7d6e61] hover:text-[#f27f0c] transition-all duration-300 hover:scale-110"
              href="#"
              aria-label="Twitter"
            >
              <Twitter className="h-6 w-6" />
            </a>
            <a
              className="text-[#7d6e61] hover:text-[#f27f0c] transition-all duration-300 hover:scale-110"
              href="#"
              aria-label="Facebook"
            >
              <Facebook className="h-6 w-6" />
            </a>
          </div>
        </div>

        {/* Copyright */}
        <div className="border-t border-gray-200 mt-8 pt-8 flex flex-col md:flex-row justify-between items-center text-sm text-[#7d6e61]">
          <p>© 2024 Okopi Foods. All rights reserved.</p>
          <p className="mt-4 md:mt-0">
            Built by{" "}
            <a className="hover:text-[#f27f0c] font-semibold transition-colors" href="#">
              Grit
            </a>
          </p>
        </div>
      </div>
    </footer>
  )
}
