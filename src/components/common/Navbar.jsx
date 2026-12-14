import React, { useEffect, useLayoutEffect, useRef, useState } from 'react';
import { ShieldCheck, Menu, X, CalendarSearch } from 'lucide-react';
import { WO_CONFIG } from '../../data/woConfigData';

const NAV_ITEMS = [
  { id: 'hero', label: 'Beranda', sectionId: null },
  { id: 'paket', label: 'Paket WO', sectionId: 'paket-preview-section' },
  { id: 'portofolio', label: 'Portofolio', sectionId: 'portofolio-section' },
  { id: 'vendor-venue', label: 'Vendor & Venue', sectionId: 'vendor-venue-section' },
  { id: 'cara-booking', label: 'Alur Booking', sectionId: 'cara-booking-section' },
  { id: 'faq-lokasi', label: 'FAQ & Lokasi', sectionId: 'faq-lokasi-section' }
];

export function Navbar({
  activeTab,
  activeSection,
  onNavigateHomeSection,
  onOpenTracker,
  currentMode,
  setCurrentMode,
  woConfig = WO_CONFIG
}) {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const navRef = useRef(null);
  const itemRefs = useRef({});
  const [indicator, setIndicator] = useState({ left: 0, width: 0, ready: false });

  const resolvedActiveId =
    activeTab === 'catalog' ? 'paket' : activeSection || 'hero';

  const updateIndicator = () => {
    const navEl = navRef.current;
    const btnEl = itemRefs.current[resolvedActiveId];
    if (!navEl || !btnEl) return;
    setIndicator({
      left: btnEl.offsetLeft,
      width: btnEl.offsetWidth,
      ready: true
    });
  };

  useLayoutEffect(() => {
    if (currentMode !== 'client') return;
    updateIndicator();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [resolvedActiveId, currentMode]);

  useEffect(() => {
    window.addEventListener('resize', updateIndicator);
    return () => window.removeEventListener('resize', updateIndicator);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [resolvedActiveId]);

  const handleNavClick = (item) => {
    onNavigateHomeSection(item.sectionId, item.id);
    setMobileMenuOpen(false);
  };

  return (
    <header className="sticky top-0 z-40 bg-[#FAF8F3]/85 backdrop-blur-xl border-b border-[#E6D7B9]/65 shadow-2xs transition-colors">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16 sm:h-20 gap-2">
          {/* Brand Logo & Name */}
          <div
            onClick={() => {
              if (currentMode !== 'client') setCurrentMode('client');
              onNavigateHomeSection(null, 'hero');
            }}
            className="cursor-pointer group flex items-center gap-2.5 sm:gap-3.5 select-none min-w-0"
          >
            <div className="relative flex-shrink-0 w-11 h-11 sm:w-13 sm:h-13 rounded-full overflow-hidden ring-2 ring-[#B5945B]/70 shadow-sm bg-black">
              <img
                src={woConfig.logoUrl || '/images/logo-pesona-wedding.png'}
                alt={woConfig.name}
                className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
              />
            </div>
            <div className="flex flex-col min-w-0">
              <span className="font-serif text-[16px] sm:text-xl lg:text-[23px] font-semibold tracking-normal sm:tracking-wide text-[#1F2421] group-hover:text-[#3F5E4D] transition-colors leading-tight truncate">
                {woConfig.name}
              </span>
              <span className="text-[8.5px] sm:text-[10px] tracking-normal sm:tracking-[0.14em] text-[#9A7B43] font-sans font-medium mt-0.5 truncate uppercase">
                {woConfig.tagline}
              </span>
            </div>
          </div>

          {/* Center Navigation */}
          {currentMode === 'client' && (
            <nav ref={navRef} className="hidden lg:flex items-center gap-7 relative">
              {NAV_ITEMS.map((item) => {
                const isActive = resolvedActiveId === item.id;
                return (
                  <button
                    key={item.id}
                    ref={(el) => {
                      if (el) itemRefs.current[item.id] = el;
                    }}
                    type="button"
                    onClick={() => handleNavClick(item)}
                    className={`py-2 text-[13.5px] tracking-wide transition-colors duration-300 cursor-pointer whitespace-nowrap ${
                      isActive
                        ? 'text-[#3F5E4D] font-semibold'
                        : 'text-stone-700 hover:text-[#3F5E4D] font-medium'
                    }`}
                  >
                    {item.label}
                  </button>
                );
              })}

              <span
                aria-hidden="true"
                style={{
                  transform: `translateX(${indicator.left}px)`,
                  width: `${indicator.width}px`
                }}
                className={`pointer-events-none absolute left-0 -bottom-0.5 h-[2px] rounded-full bg-[#3F5E4D] transition-all duration-350 ease-[cubic-bezier(0.22,1,0.36,1)] ${
                  indicator.ready ? 'opacity-100' : 'opacity-0'
                }`}
              />
            </nav>
          )}

          {/* Right Area - Cek Status & Admin Switch */}
          <div className="flex items-center gap-1.5 sm:gap-2.5 flex-shrink-0">
            {currentMode === 'client' && onOpenTracker && (
              <button
                type="button"
                onClick={onOpenTracker}
                className="hidden sm:inline-flex btn-glass-subtle px-3.5 py-2 rounded-full text-xs font-semibold items-center gap-1.5 cursor-pointer whitespace-nowrap"
                title="Cek status termin pembayaran & progres persiapan acara"
              >
                <CalendarSearch className="w-3.5 h-3.5" />
                <span>Cek Booking</span>
              </button>
            )}

            <button
              type="button"
              onClick={() => setCurrentMode('admin')}
              className="btn-glass px-2.5 sm:px-4 py-1.5 sm:py-2 rounded-full text-[11px] sm:text-xs font-semibold text-stone-700 hover:text-[#3F5E4D] flex items-center gap-1.5 shadow-2xs hover:shadow-xs transition-all cursor-pointer group whitespace-nowrap"
              title="Beralih ke Dashboard Admin WO"
            >
              <ShieldCheck className="w-4 h-4 text-[#3F5E4D] group-hover:scale-110 transition-transform flex-shrink-0" />
              <span><span className="hidden sm:inline">Admin </span>WO</span>
            </button>

            {currentMode === 'client' && (
              <button
                type="button"
                onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
                className="lg:hidden p-2 rounded-full text-stone-600 hover:text-stone-900 hover:bg-[#EEF3EF] transition-colors cursor-pointer"
                aria-label="Toggle menu"
              >
                {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
              </button>
            )}
          </div>
        </div>
      </div>

      {/* Mobile Dropdown Menu */}
      {mobileMenuOpen && currentMode === 'client' && (
        <div className="lg:hidden border-t border-[#E6D7B9]/60 bg-[#FAF8F3]/98 backdrop-blur-xl px-4 py-3 space-y-1 animate-fadeIn">
          {NAV_ITEMS.map((item) => {
            const isActive = resolvedActiveId === item.id;
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => handleNavClick(item)}
                className={`w-full text-left px-4 py-2.5 rounded-xl text-xs font-medium transition-all ${
                  isActive
                    ? 'bg-[#EEF3EF] text-[#3F5E4D] font-semibold border border-[#CBD9CF]'
                    : 'text-stone-700 hover:bg-white/80'
                }`}
              >
                {item.label}
              </button>
            );
          })}

          <div className="pt-2 border-t border-[#E6D7B9]/50 space-y-2">
            {onOpenTracker && (
              <button
                type="button"
                onClick={() => {
                  onOpenTracker();
                  setMobileMenuOpen(false);
                }}
                className="w-full py-2.5 px-4 rounded-xl border border-[#E6D7B9] text-[#1F2421] bg-white text-xs font-semibold flex items-center justify-center gap-2"
              >
                <CalendarSearch className="w-4 h-4 text-[#9A7B43]" />
                <span>Cek Status &amp; Progres Booking</span>
              </button>
            )}
            <button
              type="button"
              onClick={() => {
                setCurrentMode('admin');
                setMobileMenuOpen(false);
              }}
              className="w-full py-2.5 px-4 rounded-xl border border-[#CBD9CF] text-[#3F5E4D] bg-[#EEF3EF] text-xs font-semibold flex items-center justify-center gap-2"
            >
              <ShieldCheck className="w-4 h-4 text-[#3F5E4D]" />
              <span>Buka Dashboard Admin WO</span>
            </button>
          </div>
        </div>
      )}
    </header>
  );
}
