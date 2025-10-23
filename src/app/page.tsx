import Image from "next/image";
import Link from "next/link";

export default function Home() {
  return (
    <div className="font-sans">
      {/* Hero Section */}
      <section className="relative flex min-h-[calc(100vh-4rem)] items-center overflow-hidden">
        {/* Background Video */}
        <video
          className="absolute inset-0 h-full w-full object-cover"
          autoPlay
          muted
          loop
          playsInline
        >
          <source src="/videos/banner-video.mp4" type="video/mp4" />
        </video>
        {/* Dark overlay for readability */}
        <div className="absolute inset-0 bg-black/50" />

        {/* Foreground content */}
        <div className="relative z-10 mx-auto max-w-6xl px-6 w-full">
          <div className="flex flex-col items-start text-left gap-6 max-w-2xl">
            <h1 className="text-5xl sm:text-6xl md:text-7xl font-semibold tracking-tight leading-[0.95]">
              <span className="block">Facelook</span>
              <span className="block">Grooming</span>
              <span className="block">Barbershop</span>
              <span className="block">in Karachi</span>
            </h1>
            <p className="text-base sm:text-lg md:text-xl text-white/80">
              Our barbershop offers a premium grooming experience with meticulous attention to detail and a modern aesthetic—delivering sharp, confident looks right here in Karachi.
            </p>
            <div className="pt-2">
              <Link href="/booking" className="inline-flex items-center justify-center rounded-full border border-white/20 bg-black text-white px-6 py-3 text-sm sm:text-base font-medium hover:bg-black/90 transition-colors">
                Book Now
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Modern Barbershop Section */}
      <section className="section">
        <div className="mx-auto max-w-6xl px-6">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-10 md:gap-16 items-center">
            <div>
              <h2 className="text-3xl sm:text-4xl font-semibold tracking-tight">Modern Barbershop in Karachi</h2>
              <p className="mt-4 text-base sm:text-lg text-white/75 leading-relaxed">
                Experience precision cuts, clean shaves, and refined styling that blends classic Italian craftsmanship with modern techniques. Our barbers focus on detail, comfort, and consistency—so you look sharp every time.
              </p>
            </div>
            <div className="md:justify-self-end w-full">
              <div className="relative w-full aspect-[4/3] rounded-xl overflow-hidden border border-white/10 shadow-[inset_0_1px_0_rgba(255,255,255,0.06)]">
                <Image
                  src="/images/img_1029-AR0b8OwqN6sXlb3V.jpg"
                  alt="Modern barbershop interior in Karachi"
                  fill
                  sizes="(min-width: 768px) 50vw, 100vw"
                  className="object-cover"
                  priority
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Minimal and Intuitive Design Section (reversed) */}
      <section className="section">
        <div className="mx-auto max-w-6xl px-6">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-10 md:gap-16 items-center">
            <div className="w-full md:order-1">
              <div className="relative w-full aspect-[4/3] rounded-xl overflow-hidden border border-white/10 shadow-[inset_0_1px_0_rgba(255,255,255,0.06)]">
                <Image
                  src="/images/img_0554-A1aJqorVnrTLVKK3.jpg"
                  alt="Minimal, intuitive grooming space design"
                  fill
                  sizes="(min-width: 768px) 50vw, 100vw"
                  className="object-cover"
                />
              </div>
            </div>
            <div className="md:order-2">
              <h2 className="text-3xl sm:text-4xl font-semibold tracking-tight">Minimal and Intuitive Design</h2>
              <p className="mt-4 text-base sm:text-lg text-white/75 leading-relaxed">
                A clean, distraction-free space designed for comfort and clarity. From the layout to the lighting, everything is intentional—so your experience feels effortless and your style stands out.
              </p>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
