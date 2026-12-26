import { type FormEvent, useState } from 'react';
import { X, MapPin, BedDouble, Bath, Maximize2, CheckCircle2, Box, Calendar } from 'lucide-react';
import type { Property } from '../data/properties';

interface PropertyModalProps {
  property: Property | null;
  onClose: () => void;
  onCustomizeIn3D: (property: Property) => void;
}

export function PropertyModal({ property, onClose, onCustomizeIn3D }: PropertyModalProps) {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [preferredDate, setPreferredDate] = useState('');
  const [submitted, setSubmitted] = useState(false);

  if (!property) return null;

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    if (!name.trim() || !email.trim()) return;
    setSubmitted(true);
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-[#171614]/70 p-4 backdrop-blur-sm"
      role="dialog"
      aria-modal="true"
      aria-labelledby="property-modal-title"
    >
      <div className="relative max-h-[90vh] w-full max-w-4xl overflow-y-auto rounded-2xl border border-[#DFD8CC] bg-[#FAF8F5] shadow-2xl">
        <button
          type="button"
          onClick={onClose}
          aria-label="Close property details"
          className="absolute right-4 top-4 z-10 flex h-9 w-9 items-center justify-center rounded-full bg-white/90 text-[#171614] shadow-md transition-colors hover:bg-[#171614] hover:text-white"
        >
          <X className="h-4 w-4" />
        </button>

        <div className="grid grid-cols-1 md:grid-cols-2">
          {/* Left: Photo + Specs */}
          <div className="bg-[#EFEBE3]">
            <div className="aspect-[4/3] w-full overflow-hidden">
              <img
                src={property.image}
                alt={property.title}
                className="h-full w-full object-cover"
              />
            </div>

            <div className="p-6">
              <div className="flex items-center justify-between">
                <span className="text-xs font-semibold uppercase tracking-wider text-[#936F2D]">
                  {property.architect}
                </span>
                <span className="rounded-full bg-[#171614] px-3 py-1 text-[11px] font-semibold text-[#FAF8F5]">
                  {property.status}
                </span>
              </div>

              <h3
                id="property-modal-title"
                className="mt-2 font-serif text-3xl font-medium text-[#171614]"
              >
                {property.title}
              </h3>

              <div className="mt-1.5 flex items-center gap-1.5 text-sm text-[#5E5951]">
                <MapPin className="h-4 w-4 text-[#B68D40]" />
                <span>{property.location}</span>
              </div>

              <p className="mt-4 font-serif text-2xl font-semibold text-[#171614]">
                ${property.price.toLocaleString()}
              </p>

              <div className="mt-4 grid grid-cols-3 gap-3 rounded-xl border border-[#DFD8CC] bg-white p-3.5 text-xs">
                <div className="flex items-center gap-1.5">
                  <BedDouble className="h-4 w-4 text-[#936F2D]" />
                  <span>{property.beds} Beds</span>
                </div>
                <div className="flex items-center gap-1.5">
                  <Bath className="h-4 w-4 text-[#936F2D]" />
                  <span>{property.baths} Baths</span>
                </div>
                <div className="flex items-center gap-1.5">
                  <Maximize2 className="h-4 w-4 text-[#936F2D]" />
                  <span>{property.sqft.toLocaleString()} sf</span>
                </div>
              </div>

              <button
                type="button"
                onClick={() => {
                  onCustomizeIn3D(property);
                  onClose();
                }}
                className="mt-4 flex w-full items-center justify-center gap-2 rounded-full bg-[#171614] px-5 py-3 text-xs font-semibold text-[#FAF8F5] transition-colors hover:bg-[#B68D40]"
              >
                <Box className="h-4 w-4" />
                <span>Load Preset in 3D Configurator</span>
              </button>
            </div>
          </div>

          {/* Right: Description + Booking Form */}
          <div className="flex flex-col justify-between p-6 sm:p-8">
            <div>
              <h4 className="text-xs font-semibold uppercase tracking-[0.18em] text-[#936F2D]">
                Architectural Overview
              </h4>
              <p className="mt-2.5 text-sm leading-relaxed text-[#5E5951]">
                {property.description}
              </p>

              <h4 className="mt-6 text-xs font-semibold uppercase tracking-[0.18em] text-[#936F2D]">
                Key Features
              </h4>
              <ul className="mt-2.5 space-y-2">
                {property.highlights.map((item) => (
                  <li key={item} className="flex items-start gap-2 text-sm text-[#171614]">
                    <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-[#B68D40]" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="mt-8 border-t border-[#DFD8CC] pt-6">
              {submitted ? (
                <div className="rounded-xl border border-[#B68D40]/40 bg-[#B68D40]/10 p-4 text-center">
                  <CheckCircle2 className="mx-auto h-7 w-7 text-[#936F2D]" />
                  <p className="mt-2 font-serif text-xl font-medium text-[#171614]">
                    Private Viewing Requested
                  </p>
                  <p className="mt-1 text-xs text-[#5E5951]">
                    Our senior Aurelis advisor will reach out to {email} with dossier access and
                    tour confirmation.
                  </p>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="space-y-3">
                  <div className="flex items-center gap-2">
                    <Calendar className="h-4 w-4 text-[#936F2D]" />
                    <h4 className="text-sm font-semibold text-[#171614]">
                      Schedule a Private Viewing
                    </h4>
                  </div>
                  <input
                    type="text"
                    required
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    placeholder="Your full name"
                    className="w-full rounded-lg border border-[#DFD8CC] bg-white px-3.5 py-2.5 text-sm text-[#171614] focus:border-[#B68D40] focus:outline-none"
                  />
                  <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
                    <input
                      type="email"
                      required
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      placeholder="Email address"
                      className="w-full rounded-lg border border-[#DFD8CC] bg-white px-3.5 py-2.5 text-sm text-[#171614] focus:border-[#B68D40] focus:outline-none"
                    />
                    <input
                      type="date"
                      value={preferredDate}
                      onChange={(e) => setPreferredDate(e.target.value)}
                      aria-label="Preferred viewing date"
                      className="w-full rounded-lg border border-[#DFD8CC] bg-white px-3.5 py-2.5 text-sm text-[#171614] focus:border-[#B68D40] focus:outline-none"
                    />
                  </div>
                  <button
                    type="submit"
                    className="w-full rounded-full bg-[#B68D40] px-5 py-3 text-xs font-semibold text-[#171614] transition-colors hover:bg-[#936F2D] hover:text-white"
                  >
                    Request Private Tour &amp; Dossier
                  </button>
                </form>
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
