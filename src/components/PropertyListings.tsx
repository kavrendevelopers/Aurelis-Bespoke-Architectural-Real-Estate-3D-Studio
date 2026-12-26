import { useMemo, useState } from 'react';
import {
  BedDouble,
  Bath,
  Maximize2,
  MapPin,
  Search,
  Bookmark,
  Box,
  ArrowUpRight,
  RotateCcw,
} from 'lucide-react';
import { PROPERTIES, type Property, type PropertyCategory } from '../data/properties';

interface PropertyListingsProps {
  savedIds: string[];
  showSavedOnly: boolean;
  onToggleSave: (id: string) => void;
  onResetSavedFilter: () => void;
  onSelectProperty: (property: Property) => void;
  onCustomizeIn3D: (property: Property) => void;
}

const CATEGORIES: ('All' | PropertyCategory)[] = [
  'All',
  'Modern Villa',
  'Penthouse',
  'Coastal',
  'Alpine',
];

export function PropertyListings({
  savedIds,
  showSavedOnly,
  onToggleSave,
  onResetSavedFilter,
  onSelectProperty,
  onCustomizeIn3D,
}: PropertyListingsProps) {
  const [selectedCategory, setSelectedCategory] = useState<'All' | PropertyCategory>('All');
  const [searchQuery, setSearchQuery] = useState('');
  const [maxPrice, setMaxPrice] = useState<number>(7000000);

  const filteredProperties = useMemo(() => {
    return PROPERTIES.filter((p) => {
      if (showSavedOnly && !savedIds.includes(p.id)) return false;
      if (selectedCategory !== 'All' && p.category !== selectedCategory) return false;
      if (p.price > maxPrice) return false;
      if (searchQuery.trim()) {
        const q = searchQuery.toLowerCase();
        const match =
          p.title.toLowerCase().includes(q) ||
          p.location.toLowerCase().includes(q) ||
          p.architect.toLowerCase().includes(q);
        if (!match) return false;
      }
      return true;
    });
  }, [selectedCategory, searchQuery, maxPrice, showSavedOnly, savedIds]);

  const handleResetAll = () => {
    setSelectedCategory('All');
    setSearchQuery('');
    setMaxPrice(7000000);
    if (showSavedOnly) onResetSavedFilter();
  };

  return (
    <section id="properties" className="mx-auto max-w-7xl px-4 py-16 sm:px-6 sm:py-24 lg:px-8">
      {/* Header */}
      <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
        <div>
          <span className="text-xs font-semibold uppercase tracking-[0.2em] text-[#936F2D]">
            Curated Portfolio
          </span>
          <h2 className="mt-2 font-serif text-3xl font-medium tracking-tight text-[#171614] sm:text-4xl">
            Signature Residences
          </h2>
          <p className="mt-2 max-w-xl text-sm text-[#5E5951] sm:text-base">
            Every Aurelis residence can be toured privately or loaded directly into our 3D Studio
            to preview custom materials and architectural wings.
          </p>
        </div>

        {/* Search & Price Filter */}
        <div className="flex flex-col gap-3 sm:flex-row sm:items-center">
          <div className="relative">
            <Search className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-[#5E5951]" />
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Search city or residence..."
              aria-label="Search properties"
              className="h-[42px] w-full rounded-full border border-[#DFD8CC] bg-white pl-10 pr-4 text-sm text-[#171614] placeholder:text-[#8B8479] focus:border-[#B68D40] focus:outline-none sm:w-64"
            />
          </div>

          <select
            value={maxPrice}
            onChange={(e) => setMaxPrice(Number(e.target.value))}
            aria-label="Maximum price filter"
            className="h-[42px] shrink-0 whitespace-nowrap rounded-full border border-[#DFD8CC] bg-white px-4 text-sm font-medium text-[#171614] focus:border-[#B68D40] focus:outline-none"
          >
            <option value={7000000}>Any Price</option>
            <option value={4000000}>Up to $4.0M</option>
            <option value={5000000}>Up to $5.0M</option>
            <option value={6000000}>Up to $6.0M</option>
          </select>
        </div>
      </div>

      {/* Category Pills */}
      <div className="mt-8 flex flex-wrap items-center gap-2 border-b border-[#DFD8CC] pb-6">
        {CATEGORIES.map((category) => {
          const active = selectedCategory === category;
          return (
            <button
              key={category}
              type="button"
              onClick={() => setSelectedCategory(category)}
              className={`rounded-full px-4 py-2 text-xs font-semibold transition-all ${
                active
                  ? 'bg-[#171614] text-[#FAF8F5]'
                  : 'border border-[#DFD8CC] bg-white text-[#5E5951] hover:border-[#B68D40] hover:text-[#171614]'
              }`}
            >
              {category}
            </button>
          );
        })}

        {showSavedOnly && (
          <button
            type="button"
            onClick={onResetSavedFilter}
            className="ml-auto inline-flex items-center gap-1.5 rounded-full bg-[#B68D40]/15 px-3.5 py-2 text-xs font-semibold text-[#936F2D]"
          >
            <span>Saved Filter Active</span>
            <span aria-hidden="true">×</span>
          </button>
        )}
      </div>

      {/* Grid or Empty State */}
      {filteredProperties.length === 0 ? (
        <div className="mt-12 flex flex-col items-center justify-center rounded-2xl border border-dashed border-[#DFD8CC] bg-white/70 px-6 py-16 text-center">
          <p className="font-serif text-2xl font-medium text-[#171614]">
            No residences match your current filters
          </p>
          <p className="mt-2 max-w-md text-sm text-[#5E5951]">
            Try widening your price ceiling, clearing the search query, or viewing all property
            categories.
          </p>
          <button
            type="button"
            onClick={handleResetAll}
            className="mt-6 inline-flex items-center gap-2 rounded-full bg-[#171614] px-5 py-2.5 text-xs font-semibold text-[#FAF8F5] transition-colors hover:bg-[#B68D40]"
          >
            <RotateCcw className="h-3.5 w-3.5" />
            <span>Reset All Filters</span>
          </button>
        </div>
      ) : (
        <div className="mt-10 grid grid-cols-1 gap-8 md:grid-cols-2 lg:grid-cols-3">
          {filteredProperties.map((property) => {
            const isSaved = savedIds.includes(property.id);
            return (
              <article
                key={property.id}
                className="group flex flex-col overflow-hidden rounded-2xl border border-[#DFD8CC] bg-white shadow-sm transition-all duration-300 hover:-translate-y-1 hover:shadow-xl"
              >
                {/* Image */}
                <div className="relative aspect-[4/3] overflow-hidden bg-[#EFEBE3]">
                  <img
                    src={property.image}
                    alt={property.title}
                    className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
                  />
                  <div className="absolute inset-x-0 top-0 flex items-center justify-between p-3.5">
                    <span className="rounded-full bg-[#171614]/80 px-3 py-1 text-[11px] font-semibold uppercase tracking-wider text-[#FAF8F5] backdrop-blur-sm">
                      {property.status}
                    </span>
                    <button
                      type="button"
                      onClick={() => onToggleSave(property.id)}
                      aria-label={isSaved ? `Remove ${property.title} from saved` : `Save ${property.title}`}
                      className={`flex h-9 w-9 items-center justify-center rounded-full backdrop-blur-sm transition-colors ${
                        isSaved
                          ? 'bg-[#B68D40] text-white'
                          : 'bg-white/85 text-[#171614] hover:bg-white'
                      }`}
                    >
                      <Bookmark className={`h-4 w-4 ${isSaved ? 'fill-current' : ''}`} />
                    </button>
                  </div>
                </div>

                {/* Body */}
                <div className="flex flex-1 flex-col p-5">
                  <div className="flex items-start justify-between gap-2">
                    <div>
                      <p className="text-[11px] font-semibold uppercase tracking-wider text-[#936F2D]">
                        {property.category}
                      </p>
                      <h3 className="mt-0.5 font-serif text-2xl font-medium text-[#171614]">
                        {property.title}
                      </h3>
                    </div>
                    <p className="font-serif text-xl font-semibold text-[#171614]">
                      ${(property.price / 1000000).toFixed(2)}M
                    </p>
                  </div>

                  <div className="mt-1.5 flex items-center gap-1.5 text-xs text-[#5E5951]">
                    <MapPin className="h-3.5 w-3.5 shrink-0 text-[#B68D40]" />
                    <span>{property.location}</span>
                  </div>

                  <p className="mt-3 line-clamp-2 text-sm leading-relaxed text-[#5E5951]">
                    {property.description}
                  </p>

                  {/* Specs */}
                  <div className="mt-4 grid grid-cols-3 gap-2 border-y border-[#EFEBE3] py-3 text-xs text-[#171614]">
                    <div className="flex items-center gap-1.5">
                      <BedDouble className="h-3.5 w-3.5 text-[#936F2D]" />
                      <span>{property.beds} Beds</span>
                    </div>
                    <div className="flex items-center gap-1.5">
                      <Bath className="h-3.5 w-3.5 text-[#936F2D]" />
                      <span>{property.baths} Baths</span>
                    </div>
                    <div className="flex items-center gap-1.5">
                      <Maximize2 className="h-3.5 w-3.5 text-[#936F2D]" />
                      <span>{property.sqft.toLocaleString()} sf</span>
                    </div>
                  </div>

                  {/* Actions */}
                  <div className="mt-4 flex items-center gap-2 pt-1">
                    <button
                      type="button"
                      onClick={() => onCustomizeIn3D(property)}
                      className="inline-flex flex-1 items-center justify-center gap-1.5 whitespace-nowrap rounded-full bg-[#171614] px-3.5 py-2.5 text-xs font-semibold text-[#FAF8F5] transition-colors hover:bg-[#B68D40]"
                    >
                      <Box className="h-3.5 w-3.5 shrink-0" />
                      <span>Customize in 3D</span>
                    </button>
                    <button
                      type="button"
                      onClick={() => onSelectProperty(property)}
                      className="inline-flex shrink-0 items-center justify-center gap-1 whitespace-nowrap rounded-full border border-[#DFD8CC] px-3.5 py-2.5 text-xs font-semibold text-[#171614] transition-colors hover:border-[#171614]"
                    >
                      <span>Details</span>
                      <ArrowUpRight className="h-3.5 w-3.5" />
                    </button>
                  </div>
                </div>
              </article>
            );
          })}
        </div>
      )}
    </section>
  );
}
