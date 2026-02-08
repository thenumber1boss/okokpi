import Link from "next/link"

export default function AboutSection() {
  return (
    <section id="about" className="bg-[#fff8f1] py-20">
      <div className="px-4 py-20 sm:px-6 lg:px-8 flex flex-1 justify-center items-center">
        <div className="flex flex-col max-w-6xl flex-1">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-12 items-center">
            <div className="flex flex-col gap-6">
              <div className="flex flex-col gap-4">
                <h2 className="text-[#7a3812] text-sm font-bold uppercase tracking-widest">About Us</h2>
                <h1 className="text-[#411a08] text-4xl font-extrabold leading-tight tracking-tighter md:text-5xl">
                  Our Commitment to Quality
                </h1>
              </div>
              <p className="text-[#974313] text-lg font-normal leading-relaxed">
                At Okopi Foods, we are dedicated to delivering the highest quality peanut-based products. Our
                state-of-the-art extraction and processing tools ensure that we maximize the value of our ingredients,
                providing you with the best possible taste and nutritional benefits. We believe in using cutting-edge
                technology to enhance our products and meet the evolving needs of our customers.
              </p>
              <Link
                className="inline-flex items-center justify-center rounded-full bg-[#f27f0c] px-8 py-4 text-base font-bold text-white shadow-lg transition-transform duration-200 hover:scale-105 active:scale-95 w-fit"
                href="/about"
              >
                Learn More
              </Link>
            </div>
            <div className="flex items-center justify-center">
              <div className="relative w-full max-w-md">
                <div className="absolute -top-4 -left-4 w-full h-full bg-[#fedcae] rounded-3xl transform -rotate-3"></div>
                <div
                  className="relative w-full bg-center bg-no-repeat aspect-[4/3] bg-cover rounded-3xl shadow-2xl"
                  style={{
                    backgroundImage: `url("https://lh3.googleusercontent.com/aida-public/AB6AXuBX1oUcI4XgJcHxkACcGTPFcQ1ktE94AoYvobyZmcFY28MVp3yyJDOH--EPbooQRSsbCbxtnEBbDDjYKVplcAO4iM7RLCiuEKx54KvaOtqyTQwFO_TF7N1BOmToIY_Msv6hpksA2Y2QPPuBlG7oOzVRg862yDu-qsc8C97WKnw9M_h-HdwPzvNs_bfYDolTEBP0JE51W_F5LEohSZrceN16G_KYl8-VIKVNf3icaoh5szVCELRMkQlgojPpb9HpQGHJ85RFk3gwOpQ")`,
                  }}
                ></div>
                <div className="absolute -bottom-6 -right-6 bg-[#f27f0c]/80 backdrop-blur-sm p-4 rounded-2xl shadow-lg">
                  <p className="text-white text-base font-semibold leading-normal">Modern Extraction & Processing</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
