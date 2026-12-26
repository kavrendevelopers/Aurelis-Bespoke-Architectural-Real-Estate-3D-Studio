import { ArrowRight, Box, Compass } from 'lucide-react';

export function Hero() {
  return (
    <section className="relative overflow-hidden border-b border-[#DFD8CC] bg-[#171614] text-[#FAF8F5]">
      {/* Background Hero Image */}
      <div className="absolute inset-0">
        <img
          src="/images/hero-villa.jpg"
          alt="Solis Ridge luxury limestone and glass architectural villa at golden hour"
          className="h-full w-full object-cover object-center opacity-70"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-[#141311]/90 via-[#141311]/65 to-[#141311]/30" />
        <div className="absolute inset-0 bg-gradient-to-t from-[#141311]/85 via-transparent to-[#141311]/40" />
      </div>

      {/* Content */}
      <div className="relative mx-auto max-w-7xl px-4 pb-24 pt-16 sm:px-6 sm:py-28 lg:px-8 lg:py-32">
        <div className="max-w-2xl">
          <div className="mb-5 inline-flex items-center gap-2 rounded-full border border-[#FAF8F5]/20 bg-[#FAF8F5]/10 px-3.5 py-1.5 backdrop-blur-sm">
            <span className="h-1.5 w-1.5 rounded-full bg-[#D8B46A]" />
            <span className="text-xs font-medium tracking-wide text-[#FAF8F5]">
              Aurelis Bespoke Residences &amp; Live 3D Studio
            </span>
          </div>

          <h1 className="font-serif text-4xl font-medium leading-[1.06] tracking-tight text-[#FAF8F5] sm:text-5xl lg:text-6xl">
            Architecture You Can Shape Before It&apos;s Built.
          </h1>

          <p className="mt-5 max-w-xl text-base leading-relaxed text-[#E3DDD2] sm:text-lg">
            Discover curated modern estates across iconic landscapes—and customize facades, glazing,
            rooflines, and outdoor pavilions in real time with our interactive 3D residence studio.
          </p>

          <div className="mt-8 flex flex-col gap-3.5 sm:flex-row sm:items-center">
            <a
              href="#configurator"
              className="inline-flex items-center justify-center gap-2.5 rounded-full bg-[#B68D40] px-6 py-3.5 text-sm font-semibold text-[#171614] shadow-lg transition-all hover:bg-[#C9A050]"
            >
              <Box className="h-4 w-4" />
              <span>Launch 3D Configurator</span>
            </a>
            <a
              href="#properties"
              className="inline-flex items-center justify-center gap-2 rounded-full border border-[#FAF8F5]/35 bg-[#FAF8F5]/10 px-6 py-3.5 text-sm font-semibold text-[#FAF8F5] backdrop-blur-sm transition-all hover:bg-[#FAF8F5]/20"
            >
              <span>Explore Residences</span>
              <ArrowRight className="h-4 w-4" />
            </a>
          </div>
        </div>

        {/* Metrics Strip */}
        <div className="mt-14 grid grid-cols-2 gap-4 border-t border-[#FAF8F5]/15 pt-8 sm:grid-cols-4 sm:gap-8">
          <div>
            <p className="font-serif text-2xl font-semibold text-[#FAF8F5] sm:text-3xl">$2.4B+</p>
            <p className="mt-1 text-xs uppercase tracking-wider text-[#C7C0B4]">
              Curated Portfolio
            </p>
          </div>
          <div>
            <p className="font-serif text-2xl font-semibold text-[#FAF8F5] sm:text-3xl">48</p>
            <p className="mt-1 text-xs uppercase tracking-wider text-[#C7C0B4]">
              Architectural Estates
            </p>
          </div>
          <div>
            <p className="font-serif text-2xl font-semibold text-[#FAF8F5] sm:text-3xl">3D Live</p>
            <p className="mt-1 text-xs uppercase tracking-wider text-[#C7C0B4]">
              Material &amp; Massing Studio
            </p>
          </div>
          <div className="flex items-start gap-2.5">
            <Compass className="mt-1 h-5 w-5 shrink-0 text-[#D8B46A]" />
            <div>
              <p className="font-serif text-lg font-medium text-[#FAF8F5]">14 Markets</p>
              <p className="text-xs text-[#C7C0B4]">Coastal, Desert &amp; Alpine</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
