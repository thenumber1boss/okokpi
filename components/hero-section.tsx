export default function HeroSection() {
  return (
    <div className="relative w-full">
      <div
        className="flex min-h-screen flex-col items-center justify-center bg-cover bg-center bg-no-repeat p-4"
        style={{
          backgroundImage: `linear-gradient(rgba(0, 0, 0, 0.5) 0%, rgba(0, 0, 0, 0.7) 100%), url("https://lh3.googleusercontent.com/aida-public/AB6AXuCIRKFCTINsYh6xqtg8UqLH9EWBcTZ6-ZYno_KvEpbZh1YEXg5Rf9BfvPoUvKsRuCDW0ja6uQp9aIhQI70sCvvDRZC8fLb_rItrNTDzKLE4rozq1yMklkjn08SOZ7YrVyZ3gWIuiEbmfbR4AF_F6L6dOEOoer_Xfj0tyiOgyfmFAjHd66itgUeuL4oTg42YlrMIKIsLuHhNnlGskah9hbEEyp1VhGEdtSnABLK-YyJe1gRPDQCRfL2loSH2Ry1-SloDbgijxpzWL-A")`,
        }}
      >
        <div className="container mx-auto max-w-4xl text-center text-white">
          <h1 className="text-4xl font-extrabold leading-tight md:text-6xl">
            Indulge in Freshly Made, Organic Goodness
          </h1>
          <p className="mt-4 text-lg md:text-xl">
            Experience the perfect blend of taste and quality with our Peanut Cookies, Peanut Oil, Suya Spices, and Beef
            Jerky. Give your taste buds a super treat.
          </p>
          <div className="mt-8">
            <a
              href="https://wa.me/2348031234567?text=Hello! I'm interested in your products"
              target="_blank"
              rel="noopener noreferrer"
              className="min-w-[84px] max-w-[480px] transform cursor-pointer items-center justify-center overflow-hidden rounded-full bg-[#f27f0c] px-8 py-3 text-lg font-bold text-[#181411] transition-transform duration-300 ease-in-out hover:scale-105 inline-block text-center"
            >
              <span className="truncate">Shop Now</span>
            </a>
          </div>
          <p className="mt-12 text-sm font-normal leading-normal">
            Available in Minna, Niger State and Portharcourt, Rivers State. We deliver nationwide.
          </p>
        </div>
      </div>
    </div>
  )
}
