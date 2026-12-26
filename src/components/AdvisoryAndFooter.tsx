import { Compass, Layers, ShieldCheck, ArrowRight } from 'lucide-react';

interface AdvisoryAndFooterProps {
  onOpenInquiry: () => void;
}

const STEPS = [
  {
    icon: Compass,
    title: '01 · Site & Acquisition',
    description:
      'Select from turnkey architectural estates or prime pre-construction parcels across coastal, desert, and alpine enclaves.',
  },
  {
    icon: Layers,
    title: '02 · Real-Time 3D Tailoring',
    description:
      'Customize stone cladding, charred timber, glazing specs, and outdoor pavilions directly with our studio architects.',
  },
  {
    icon: ShieldCheck,
    title: '03 · Fixed-Timeline Delivery',
    description:
      'Transparent milestone budgeting, engineering sign-off, and white-glove handover managed end-to-end by Aurelis.',
  },
];

export function AdvisoryAndFooter({ onOpenInquiry }: AdvisoryAndFooterProps) {
  return (
    <>
      {/* Advisory Section */}
      <section id="advisory" className="mx-auto max-w-7xl px-4 py-16 sm:px-6 sm:py-24 lg:px-8">
        <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:items-center">
          <div className="lg:col-span-5">
            <span className="text-xs font-semibold uppercase tracking-[0.2em] text-[#936F2D]">
              Bespoke Advisory
            </span>
            <h2 className="mt-2 font-serif text-3xl font-medium tracking-tight text-[#171614] sm:text-4xl">
              From Digital Twin to Move-In Day
            </h2>
            <p className="mt-3 text-sm leading-relaxed text-[#5E5951] sm:text-base">
              Aurelis bridges luxury brokerage and architectural design-build. Every material
              selection you make in our 3D studio translates directly into our construction
              specification.
            </p>
            <button
              type="button"
              onClick={onOpenInquiry}
              className="mt-6 inline-flex items-center gap-2 rounded-full bg-[#171614] px-6 py-3 text-xs font-semibold text-[#FAF8F5] transition-colors hover:bg-[#B68D40]"
            >
              <span>Speak With an Advisor</span>
              <ArrowRight className="h-3.5 w-3.5" />
            </button>
          </div>

          <div className="grid grid-cols-1 gap-5 sm:grid-cols-3 lg:col-span-7">
            {STEPS.map(({ icon: Icon, title, description }) => (
              <div
                key={title}
                className="rounded-2xl border border-[#DFD8CC] bg-white p-6 shadow-sm"
              >
                <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-[#EFEBE3] text-[#936F2D]">
                  <Icon className="h-5 w-5" />
                </div>
                <h3 className="mt-4 font-serif text-xl font-medium text-[#171614]">{title}</h3>
                <p className="mt-2 text-xs leading-relaxed text-[#5E5951] sm:text-sm">
                  {description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="border-t border-[#DFD8CC] bg-[#171614] text-[#FAF8F5]">
        <div className="mx-auto max-w-7xl px-4 pb-20 pt-12 sm:px-6 sm:pb-16 lg:px-8">
          <div className="flex flex-col justify-between gap-8 md:flex-row md:items-center">
            <div>
              <div className="flex items-center gap-2.5">
                <div className="flex h-8 w-8 items-center justify-center rounded-sm bg-[#B68D40] text-[#171614]">
                  <span className="font-serif text-base font-bold">A</span>
                </div>
                <span className="font-serif text-xl font-semibold tracking-tight">Aurelis</span>
              </div>
              <p className="mt-2 max-w-sm text-xs text-[#A9A296]">
                Curated architectural residences &amp; interactive 3D customization studio.
                Serving Paradise Valley, Beverly Hills, Miami Beach, Carmel &amp; Aspen.
              </p>
            </div>

            <div className="flex flex-wrap gap-6 text-xs text-[#C7C0B4]">
              <a href="#properties" className="hover:text-white">
                Residences
              </a>
              <a href="#configurator" className="hover:text-white">
                3D Studio
              </a>
              <a href="#advisory" className="hover:text-white">
                Advisory
              </a>
              <button type="button" onClick={onOpenInquiry} className="hover:text-white">
                Private Tour
              </button>
            </div>
          </div>

          <div className="mt-8 flex flex-col justify-between gap-2 border-t border-white/10 pt-6 text-[11px] text-[#8E877B] sm:flex-row">
            <span>© 2026 Aurelis Architectural Estates. All rights reserved.</span>
            <span>Interactive 3D Studio powered by WebGL</span>
          </div>
        </div>
      </footer>
    </>
  );
}
