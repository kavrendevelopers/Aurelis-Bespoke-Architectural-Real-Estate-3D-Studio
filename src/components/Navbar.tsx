import { useState } from 'react';
import { Bookmark, Menu, X, Box } from 'lucide-react';

interface NavbarProps {
  savedCount: number;
  showSavedOnly: boolean;
  onToggleSavedOnly: () => void;
  onOpenInquiry: () => void;
}

export function Navbar({
  savedCount,
  showSavedOnly,
  onToggleSavedOnly,
  onOpenInquiry,
}: NavbarProps) {
  const [mobileOpen, setMobileOpen] = useState(false);

  const navLinks = [
    { label: 'Residences', href: '#properties' },
    { label: '3D Studio', href: '#configurator' },
    { label: 'Advisory', href: '#advisory' },
  ];

  const handleSavedClick = () => {
    onToggleSavedOnly();
    const el = document.getElementById('properties');
    if (el) el.scrollIntoView({ behavior: 'smooth' });
    setMobileOpen(false);
  };

  return (
    <header className="sticky top-0 z-40 border-b border-[#DFD8CC]/80 bg-[#FAF8F5]/90 backdrop-blur-md">
      <div className="mx-auto flex max-w-7xl items-center justify-between px-4 py-3.5 sm:px-6 lg:px-8">
        {/* Brand */}
        <a href="#" className="group flex items-center gap-2.5 focus:outline-none">
          <div className="flex h-9 w-9 items-center justify-center rounded-sm bg-[#171614] text-[#FAF8F5] transition-colors group-hover:bg-[#B68D40]">
            <span className="font-serif text-lg font-semibold tracking-wider">A</span>
          </div>
          <div className="flex flex-col">
            <span className="font-serif text-xl font-semibold tracking-tight text-[#171614] leading-none">
              Aurelis
            </span>
            <span className="text-[10px] font-medium uppercase tracking-[0.2em] text-[#5E5951]">
              Architectural Estates
            </span>
          </div>
        </a>

        {/* Desktop Nav */}
        <nav className="hidden items-center gap-7 lg:flex">
          {navLinks.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="whitespace-nowrap text-sm font-medium text-[#5E5951] transition-colors hover:text-[#171614]"
            >
              {link.label}
            </a>
          ))}
        </nav>

        {/* Actions */}
        <div className="hidden items-center gap-2.5 lg:flex">
          <button
            type="button"
            onClick={handleSavedClick}
            className={`inline-flex shrink-0 items-center gap-2 whitespace-nowrap rounded-full border px-3.5 py-2 text-xs font-medium transition-all ${
              showSavedOnly
                ? 'border-[#171614] bg-[#171614] text-[#FAF8F5]'
                : 'border-[#DFD8CC] bg-white text-[#171614] hover:border-[#B68D40]'
            }`}
          >
            <Bookmark className="h-3.5 w-3.5 shrink-0" />
            <span>Saved ({savedCount})</span>
          </button>

          <a
            href="#configurator"
            className="inline-flex shrink-0 items-center gap-2 whitespace-nowrap rounded-full bg-[#171614] px-4 py-2 text-xs font-semibold text-[#FAF8F5] transition-colors hover:bg-[#B68D40]"
          >
            <Box className="h-3.5 w-3.5 shrink-0" />
            <span>3D Configurator</span>
          </a>

          <button
            type="button"
            onClick={onOpenInquiry}
            className="shrink-0 whitespace-nowrap rounded-full border border-[#171614] px-4 py-2 text-xs font-semibold text-[#171614] transition-colors hover:bg-[#171614] hover:text-[#FAF8F5]"
          >
            Private Tour
          </button>
        </div>

        {/* Mobile / Tablet Menu Button */}
        <button
          type="button"
          onClick={() => setMobileOpen((prev) => !prev)}
          aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
          className="inline-flex h-10 w-10 items-center justify-center rounded-lg border border-[#DFD8CC] bg-white text-[#171614] lg:hidden"
        >
          {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
        </button>
      </div>

      {/* Mobile / Tablet Drawer */}
      {mobileOpen && (
        <div className="border-t border-[#DFD8CC] bg-[#FAF8F5] px-4 py-4 lg:hidden">
          <div className="flex flex-col gap-3">
            {navLinks.map((link) => (
              <a
                key={link.href}
                href={link.href}
                onClick={() => setMobileOpen(false)}
                className="rounded-lg px-3 py-2 text-sm font-medium text-[#171614] hover:bg-[#EFEBE3]"
              >
                {link.label}
              </a>
            ))}
            <div className="mt-2 flex flex-col gap-2 border-t border-[#DFD8CC] pt-3">
              <button
                type="button"
                onClick={handleSavedClick}
                className="flex w-full items-center justify-center gap-2 rounded-full border border-[#DFD8CC] bg-white px-4 py-2.5 text-xs font-semibold text-[#171614]"
              >
                <Bookmark className="h-3.5 w-3.5" />
                <span>{showSavedOnly ? 'Showing Saved Only' : `Saved Residences (${savedCount})`}</span>
              </button>
              <a
                href="#configurator"
                onClick={() => setMobileOpen(false)}
                className="flex w-full items-center justify-center gap-2 rounded-full bg-[#171614] px-4 py-2.5 text-xs font-semibold text-[#FAF8F5]"
              >
                <Box className="h-3.5 w-3.5" />
                <span>Launch 3D Configurator</span>
              </a>
              <button
                type="button"
                onClick={() => {
                  setMobileOpen(false);
                  onOpenInquiry();
                }}
                className="w-full rounded-full border border-[#171614] px-4 py-2.5 text-xs font-semibold text-[#171614]"
              >
                Schedule Private Tour
              </button>
            </div>
          </div>
        </div>
      )}
    </header>
  );
}
