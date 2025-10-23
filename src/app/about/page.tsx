import Image from "next/image";

export default function AboutPage() {
  return (
    <div className="font-sans">
      <section className="section">
        <div className="mx-auto max-w-6xl px-6">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-10 md:gap-16 items-center">
            <div>
              <h1 className="text-4xl sm:text-5xl font-semibold tracking-tight">About Us</h1>
              <p className="mt-4 text-white/75 text-base sm:text-lg leading-relaxed">
                Facelook blends Italian-inspired grooming with Karachi&apos;s modern edge. Our team focuses on precision, comfort, and timeless style.
              </p>
              <p className="mt-4 text-white/70 leading-relaxed">
                From classic cuts to contemporary looks, we tailor every service to you. Step into a minimal, well-considered space designed for focus and calm.
              </p>
            </div>
            <div className="w-full md:justify-self-end">
              <div className="relative w-full aspect-[4/3] rounded-xl overflow-hidden border border-white/10 shadow-[inset_0_1px_0_rgba(255,255,255,0.06)]">
                <Image
                  src="/images/img_1029-AR0b8OwqN6sXlb3V.jpg"
                  alt="Inside Facelook barbershop in Karachi"
                  fill
                  sizes="(min-width: 768px) 50vw, 100vw"
                  className="object-cover"
                />
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}

