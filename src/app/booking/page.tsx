import Image from "next/image";

export default function BookingPage() {
  return (
    <div className="font-sans">
      <section className="section">
        <div className="mx-auto max-w-6xl px-6">
          <div className="mb-8 text-center md:text-left">
            <h1 className="text-4xl sm:text-5xl font-semibold tracking-tight">Booking</h1>
            <p className="mt-3 text-white/75 text-base sm:text-lg">Reserve your grooming session with our expert barbers.</p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-10 md:gap-16 items-start">
            <div>
              <h2 className="text-xl font-medium">Appointment Details</h2>
              <div className="mt-4 rounded-xl border border-white/10 bg-white/5 shadow-[inset_0_1px_0_rgba(255,255,255,0.06)] p-6">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div className="h-12 rounded-md border border-white/10 bg-black/20" />
                  <div className="h-12 rounded-md border border-white/10 bg-black/20" />
                  <div className="h-12 rounded-md border border-white/10 bg-black/20 sm:col-span-2" />
                  <div className="h-12 rounded-md border border-white/10 bg-black/20 sm:col-span-2" />
                </div>
                <div className="mt-6 flex justify-end">
                  <button className="inline-flex items-center justify-center rounded-full border border-white/15 bg-white text-black px-5 py-2.5 text-sm font-medium hover:bg-white/90 transition-colors">Continue</button>
                </div>
              </div>
            </div>
            <div>
              <h2 className="text-xl font-medium">What to Expect</h2>
              <p className="mt-4 text-white/75 leading-relaxed">
                Choose your service, barber, and preferred time. We&apos;ll confirm your booking and make sure everything is prepared for a seamless experience.
              </p>
              <div className="mt-6 relative w-full aspect-[4/3] rounded-xl overflow-hidden border border-white/10 shadow-[inset_0_1px_0_rgba(255,255,255,0.06)]">
                <Image
                  src="/images/img_0554-A1aJqorVnrTLVKK3.jpg"
                  alt="Barber prepping tools for a booking at Facelook"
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

