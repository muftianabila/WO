import React, { useEffect, useRef, useState } from 'react';
import { CheckCircle2, ArrowUp, MessageCircle, Send, X } from 'lucide-react';
import { Navbar } from './components/common/Navbar';
import { Footer } from './components/common/Footer';
import { FloatingWhatsapp } from './components/common/FloatingWhatsapp';
import { RevealOnScroll } from './components/common/RevealOnScroll';

// Public Storefront Components (WhatsApp-First & Meta Ads Ready)
import { HeroBanner } from './components/storefront/HeroBanner';
import {
  AdvantagesSection,
  FeaturedCatalogSection,
  FaqAndLocationSection
} from './components/storefront/HomeSections';
import { HowToBookView } from './components/storefront/HowToBookView';
import { CatalogView } from './components/storefront/CatalogView';
import { ProductDetailModal } from './components/storefront/ProductDetailModal';
import { ClientTrackerModal } from './components/storefront/ClientTrackerModal';
import {
  PortfolioSection,
  VendorAndVenueSection
} from './components/storefront/PortfolioVendorVenueSection';

// 6-Menu Wedding Organizer Admin Backoffice Components
import { AdminLoginView } from './components/admin/AdminLoginView';
import { AdminLayout } from './components/admin/AdminLayout';
import { AdminDashboardView } from './components/admin/AdminDashboardView';
import { PackageCatalogAdmin } from './components/admin/PackageCatalogAdmin';
import { ContentDirectoryAdmin } from './components/admin/ContentDirectoryAdmin';
import { BookingScheduleView } from './components/admin/BookingScheduleView';
import { FinancialReportView } from './components/admin/FinancialReportView';
import { SettingsView } from './components/admin/SettingsView';

// Initial WO Data
import {
  INITIAL_PACKAGES,
  INITIAL_ADDONS,
  INITIAL_PORTFOLIO,
  INITIAL_VENDORS,
  INITIAL_ATTIRES,
  INITIAL_VENUES,
  INITIAL_BOOKINGS,
  INITIAL_FINANCE_ENTRIES
} from './data/packageData';
import {
  WO_CONFIG,
  INITIAL_TESTIMONIALS,
  INITIAL_FAQS
} from './data/woConfigData';

const STORAGE_KEYS = {
  settings: 'wo_settings_pesona_v2',
  packages: 'wo_packages_pesona_v2',
  addons: 'wo_addons_pesona_v2',
  portfolio: 'wo_portfolio_pesona_v1',
  venues: 'wo_venues_pesona_v1',
  vendors: 'wo_vendors_pesona_v1',
  attires: 'wo_attires_pesona_v1',
  testimonials: 'wo_testimonials_pesona_v1',
  faqs: 'wo_faqs_pesona_v1',
  bookings: 'wo_bookings_pesona_v4',
  finance: 'wo_finance_pesona_v2',
  auth: 'wo_admin_auth_v1'
};

function readJsonStorage(key, fallback) {
  try {
    const raw = localStorage.getItem(key);
    return raw ? JSON.parse(raw) : fallback;
  } catch {
    return fallback;
  }
}

function writeJsonStorage(key, value) {
  try {
    localStorage.setItem(key, JSON.stringify(value));
  } catch {
    // ignore quota / storage errors
  }
}

function animateWindowScrollTo(targetY, duration = 680) {
  const startY = window.scrollY;
  const distance = Math.max(0, targetY) - startY;
  if (Math.abs(distance) < 4) return;

  const startTime = performance.now();
  const easeInOutCubic = (t) =>
    t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2;

  const step = (now) => {
    const elapsed = now - startTime;
    const progress = Math.min(1, elapsed / duration);
    const nextY = startY + distance * easeInOutCubic(progress);
    window.scrollTo({ top: nextY, behavior: 'auto' });
    if (progress < 1) {
      requestAnimationFrame(step);
    }
  };
  requestAnimationFrame(step);
}

function findInitialSharedPackage(packageList) {
  try {
    const params = new URLSearchParams(window.location.search);
    const codeParam = params.get('paket');
    if (!codeParam) return null;
    const normalized = codeParam.trim().toLowerCase();
    return (
      packageList.find(
        (p) =>
          (p.code || '').toLowerCase() === normalized ||
          (p.id || '').toLowerCase() === normalized
      ) || null
    );
  } catch {
    return null;
  }
}

function syncPackageUrlParam(pkg) {
  try {
    const url = new URL(window.location.href);
    if (pkg) {
      url.searchParams.set('paket', pkg.code || pkg.id);
    } else {
      url.searchParams.delete('paket');
    }
    window.history.replaceState({}, '', url.toString());
  } catch {
    // ignore history errors
  }
}

export default function App() {
  // Mode: 'client' (Public Web) vs 'admin' (WO Admin Backoffice)
  const [currentMode, setCurrentMode] = useState('client');
  const [isAdminAuthenticated, setIsAdminAuthenticated] = useState(() => {
    try {
      return sessionStorage.getItem(STORAGE_KEYS.auth) === 'true';
    } catch {
      return false;
    }
  });

  // Client view: 'home' vs 'catalog'
  const [activeClientTab, setActiveClientTab] = useState('home');
  const [activeHomeSection, setActiveHomeSection] = useState('hero');

  // 5-Menu Admin page: 'dashboard' | 'packages' | 'bookings' | 'finance' | 'settings'
  const [activeAdminPage, setActiveAdminPage] = useState('dashboard');

  // Persisted Core State
  const [woConfig, setWoConfig] = useState(() => ({
    ...WO_CONFIG,
    ...readJsonStorage(STORAGE_KEYS.settings, {})
  }));
  const [packages, setPackages] = useState(() =>
    readJsonStorage(STORAGE_KEYS.packages, INITIAL_PACKAGES)
  );
  const [addons, setAddons] = useState(() =>
    readJsonStorage(STORAGE_KEYS.addons, INITIAL_ADDONS)
  );
  const [bookings, setBookings] = useState(() =>
    readJsonStorage(STORAGE_KEYS.bookings, INITIAL_BOOKINGS)
  );
  const [financeEntries, setFinanceEntries] = useState(() =>
    readJsonStorage(STORAGE_KEYS.finance, INITIAL_FINANCE_ENTRIES)
  );
  const [portfolio, setPortfolio] = useState(() =>
    readJsonStorage(STORAGE_KEYS.portfolio, INITIAL_PORTFOLIO)
  );
  const [venues, setVenues] = useState(() =>
    readJsonStorage(STORAGE_KEYS.venues, INITIAL_VENUES)
  );
  const [vendors, setVendors] = useState(() =>
    readJsonStorage(STORAGE_KEYS.vendors, INITIAL_VENDORS)
  );
  const [attires, setAttires] = useState(() =>
    readJsonStorage(STORAGE_KEYS.attires, INITIAL_ATTIRES)
  );
  const [testimonials, setTestimonials] = useState(() =>
    readJsonStorage(STORAGE_KEYS.testimonials, INITIAL_TESTIMONIALS)
  );
  const [faqs, setFaqs] = useState(() =>
    readJsonStorage(STORAGE_KEYS.faqs, INITIAL_FAQS)
  );

  // Active Package Detail Modal (auto-opens if URL contains ?paket=WO-01)
  const [detailPackage, setDetailPackage] = useState(() =>
    findInitialSharedPackage(readJsonStorage(STORAGE_KEYS.packages, INITIAL_PACKAGES))
  );

  // 2-Admin WhatsApp Chooser Modal (for Hero & Consultation CTAs)
  const [waPickerContext, setWaPickerContext] = useState(null);

  // Quick-Record Booking Shortcut from Package Catalog Admin -> Booking Schedule
  const [quickBookingPackageId, setQuickBookingPackageId] = useState(null);

  // Quick-Record Payment Shortcut from Booking Schedule -> Finance
  const [quickFinanceBookingId, setQuickFinanceBookingId] = useState(null);

  // Public Client Booking Tracker Modal
  const [trackerOpen, setTrackerOpen] = useState(false);
  const [trackerInitialCode, setTrackerInitialCode] = useState('');

  const [showBackToTop, setShowBackToTop] = useState(false);
  const scrollSpyLockUntilRef = useRef(0);

  const handleSelectPackage = (pkg) => {
    setDetailPackage(pkg);
    syncPackageUrlParam(pkg);
  };

  const handleClosePackageDetail = () => {
    setDetailPackage(null);
    syncPackageUrlParam(null);
  };

  // Smooth scroll-spy for active Navbar indicator + Back-to-Top button
  useEffect(() => {
    if (currentMode !== 'client') return undefined;

    const handleScroll = () => {
      const y = window.scrollY;
      setShowBackToTop(y > 420);

      if (activeClientTab !== 'home') return;
      if (Date.now() < scrollSpyLockUntilRef.current) return;

      const sections = [
        { key: 'faq-lokasi', id: 'faq-lokasi-section' },
        { key: 'cara-booking', id: 'cara-booking-section' },
        { key: 'vendor-venue', id: 'vendor-venue-section' },
        { key: 'portofolio', id: 'portofolio-section' },
        { key: 'paket', id: 'paket-preview-section' }
      ];

      let matched = 'hero';
      for (const sec of sections) {
        const el = document.getElementById(sec.id);
        if (el) {
          const rect = el.getBoundingClientRect();
          if (rect.top <= 180) {
            matched = sec.key;
            break;
          }
        }
      }
      setActiveHomeSection((prev) => (prev === matched ? prev : matched));
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, [currentMode, activeClientTab]);

  // Toast feedback
  const [toastMessage, setToastMessage] = useState(null);
  const showToast = (msg) => {
    setToastMessage(msg);
    setTimeout(() => setToastMessage(null), 3200);
  };

  // Storefront Navigation Helpers
  const handleNavigateHomeSection = (sectionId, navKey = 'hero') => {
    const switchingFromCatalog = activeClientTab !== 'home';
    setActiveClientTab('home');
    setActiveHomeSection(navKey);
    scrollSpyLockUntilRef.current = Date.now() + 900;

    const performScroll = () => {
      if (!sectionId) {
        animateWindowScrollTo(0, 650);
        return;
      }
      const el = document.getElementById(sectionId);
      if (el) {
        const headerOffset = 84;
        const targetY = el.getBoundingClientRect().top + window.scrollY - headerOffset;
        animateWindowScrollTo(targetY, 680);
      }
    };

    if (switchingFromCatalog) {
      requestAnimationFrame(() => requestAnimationFrame(performScroll));
    } else {
      performScroll();
    }
  };

  const handleOpenFullCatalog = () => {
    setActiveClientTab('catalog');
    setActiveHomeSection('paket');
    scrollSpyLockUntilRef.current = Date.now() + 700;
    animateWindowScrollTo(0, 500);
  };

  const buildPickerWaUrl = (phone, adminLabel, contextType) => {
    const text =
      contextType === 'consultation'
        ? `Halo ${adminLabel} ${woConfig.name},\nSaya ingin menjadwalkan *Free Konsultasi 1-on-1* untuk rencana pernikahan kami.\n\n*Rencana Tanggal Acara:* \n*Perkiraan Jumlah Tamu (Pax):* \n*Lokasi / Venue:* \n\nMohon info jadwal konsultasi yang tersedia ya. Terima kasih!`
        : `Halo ${adminLabel} ${woConfig.name},\nSaya ingin cek ketersediaan tanggal dan konsultasi seputar paket Wedding Organizer.\n\n*Rencana Tanggal Acara:* \n*Lokasi / Venue:* \n\nMohon infonya ya. Terima kasih!`;
    return `https://api.whatsapp.com/send?phone=${phone}&text=${encodeURIComponent(text)}`;
  };

  // Admin Auth Handlers
  const handleAdminLoginSuccess = () => {
    setIsAdminAuthenticated(true);
    try {
      sessionStorage.setItem(STORAGE_KEYS.auth, 'true');
    } catch {
      // ignore storage errors
    }
    showToast(`Selamat datang di Dashboard ${woConfig.name}!`);
  };

  const handleAdminLogout = () => {
    setIsAdminAuthenticated(false);
    setCurrentMode('client');
    try {
      sessionStorage.removeItem(STORAGE_KEYS.auth);
    } catch {
      // ignore storage errors
    }
    showToast('Anda telah keluar dari sesi Admin WO.');
  };

  // Settings Handlers
  const handleSaveWoConfig = (nextConfig) => {
    setWoConfig(nextConfig);
    writeJsonStorage(STORAGE_KEYS.settings, nextConfig);
    showToast('Pengaturan website & kontak WA berhasil diperbarui!');
  };

  const handleResetWoConfig = () => {
    setWoConfig(WO_CONFIG);
    try {
      localStorage.removeItem(STORAGE_KEYS.settings);
    } catch {
      // ignore storage errors
    }
    showToast('Pengaturan dikembalikan ke konfigurasi awal.');
  };

  // Package CRUD Handlers
  const handleTogglePackageStatus = (packageId) => {
    setPackages((prev) => {
      const updated = prev.map((p) => {
        if (p.id !== packageId) return p;
        const nextStatus =
          p.status === 'Available'
            ? 'Limited'
            : p.status === 'Limited'
              ? 'Inactive'
              : 'Available';
        return { ...p, status: nextStatus };
      });
      writeJsonStorage(STORAGE_KEYS.packages, updated);
      return updated;
    });
    showToast('Status ketersediaan paket diperbarui.');
  };

  const handleAddPackage = (newPkg) => {
    setPackages((prev) => {
      const updated = [newPkg, ...prev];
      writeJsonStorage(STORAGE_KEYS.packages, updated);
      return updated;
    });
    showToast(`Paket ${newPkg.code} berhasil ditambahkan ke katalog publik!`);
  };

  const handleUpdatePackage = (updatedPkg) => {
    setPackages((prev) => {
      const updated = prev.map((p) => (p.id === updatedPkg.id ? updatedPkg : p));
      writeJsonStorage(STORAGE_KEYS.packages, updated);
      return updated;
    });
    showToast(`Paket ${updatedPkg.code} berhasil diperbarui!`);
  };

  const handleDeletePackage = (packageId) => {
    setPackages((prev) => {
      const updated = prev.filter((p) => p.id !== packageId);
      writeJsonStorage(STORAGE_KEYS.packages, updated);
      return updated;
    });
    showToast('Paket WO dihapus dari katalog.');
  };

  // Add-on CRUD Handlers
  const handleAddAddon = (addon) => {
    setAddons((prev) => {
      const updated = [...prev, addon];
      writeJsonStorage(STORAGE_KEYS.addons, updated);
      return updated;
    });
    showToast(`Add-on "${addon.name}" ditambahkan!`);
  };

  const handleUpdateAddon = (updatedAddon) => {
    setAddons((prev) => {
      const updated = prev.map((a) => (a.id === updatedAddon.id ? updatedAddon : a));
      writeJsonStorage(STORAGE_KEYS.addons, updated);
      return updated;
    });
    showToast(`Add-on "${updatedAddon.name}" diperbarui!`);
  };

  const handleDeleteAddon = (addonId) => {
    setAddons((prev) => {
      const updated = prev.filter((a) => a.id !== addonId);
      writeJsonStorage(STORAGE_KEYS.addons, updated);
      return updated;
    });
    showToast('Layanan add-on dihapus.');
  };

  // Booking Schedule Handlers
  const handleQuickRecordBooking = (pkg) => {
    setQuickBookingPackageId(pkg.id);
    setActiveAdminPage('bookings');
  };

  const handleAddBooking = (booking, options = {}) => {
    setBookings((prev) => {
      const updated = [booking, ...prev];
      writeJsonStorage(STORAGE_KEYS.bookings, updated);
      return updated;
    });
    if (booking.packageId && options.incrementBooked !== false) {
      setPackages((prev) => {
        const updated = prev.map((p) =>
          p.id === booking.packageId ? { ...p, timesBooked: (p.timesBooked || 0) + 1 } : p
        );
        writeJsonStorage(STORAGE_KEYS.packages, updated);
        return updated;
      });
    }
    showToast(
      options.toastText || `Jadwal acara ${booking.coupleName} berhasil disimpan!`
    );
  };

  const handleUpdateBookingStatus = (bookingId, nextStatus) => {
    setBookings((prev) => {
      const updated = prev.map((b) =>
        b.id === bookingId ? { ...b, status: nextStatus } : b
      );
      writeJsonStorage(STORAGE_KEYS.bookings, updated);
      return updated;
    });
    showToast(`Status booking diperbarui menjadi ${nextStatus}.`);
  };

  const handleUpdateBookingProject = (bookingId, patch) => {
    setBookings((prev) => {
      const updated = prev.map((b) => (b.id === bookingId ? { ...b, ...patch } : b));
      writeJsonStorage(STORAGE_KEYS.bookings, updated);
      return updated;
    });
  };

  // CMS Handlers (Portfolio, Venues, Vendors, Testimonials, FAQs)
  const handleAddPortfolio = (item) => {
    setPortfolio((prev) => {
      const updated = [item, ...prev];
      writeJsonStorage(STORAGE_KEYS.portfolio, updated);
      return updated;
    });
    showToast('Portofolio acara berhasil ditambahkan!');
  };
  const handleDeletePortfolio = (id) => {
    setPortfolio((prev) => {
      const updated = prev.filter((x) => x.id !== id);
      writeJsonStorage(STORAGE_KEYS.portfolio, updated);
      return updated;
    });
    showToast('Portofolio dihapus.');
  };

  const handleAddVenue = (item) => {
    setVenues((prev) => {
      const updated = [item, ...prev];
      writeJsonStorage(STORAGE_KEYS.venues, updated);
      return updated;
    });
    showToast('Venue rekanan berhasil ditambahkan!');
  };
  const handleDeleteVenue = (id) => {
    setVenues((prev) => {
      const updated = prev.filter((x) => x.id !== id);
      writeJsonStorage(STORAGE_KEYS.venues, updated);
      return updated;
    });
    showToast('Venue dihapus.');
  };

  const handleAddVendor = (item) => {
    setVendors((prev) => {
      const updated = [item, ...prev];
      writeJsonStorage(STORAGE_KEYS.vendors, updated);
      return updated;
    });
    showToast('Vendor berhasil ditambahkan!');
  };
  const handleDeleteVendor = (id) => {
    setVendors((prev) => {
      const updated = prev.filter((x) => x.id !== id);
      writeJsonStorage(STORAGE_KEYS.vendors, updated);
      return updated;
    });
    showToast('Vendor dihapus.');
  };

  const handleAddAttire = (item) => {
    setAttires((prev) => {
      const updated = [item, ...prev];
      writeJsonStorage(STORAGE_KEYS.attires, updated);
      return updated;
    });
    showToast('Koleksi attire @pesona_attire berhasil ditambahkan!');
  };
  const handleDeleteAttire = (id) => {
    setAttires((prev) => {
      const updated = prev.filter((x) => x.id !== id);
      writeJsonStorage(STORAGE_KEYS.attires, updated);
      return updated;
    });
    showToast('Koleksi attire dihapus.');
  };

  const handleAddTestimonial = (item) => {
    setTestimonials((prev) => {
      const updated = [item, ...prev];
      writeJsonStorage(STORAGE_KEYS.testimonials, updated);
      return updated;
    });
    showToast('Testimoni baru ditambahkan!');
  };
  const handleDeleteTestimonial = (id) => {
    setTestimonials((prev) => {
      const updated = prev.filter((x) => x.id !== id);
      writeJsonStorage(STORAGE_KEYS.testimonials, updated);
      return updated;
    });
    showToast('Testimoni dihapus.');
  };

  const handleAddFaq = (item) => {
    setFaqs((prev) => {
      const updated = [...prev, item];
      writeJsonStorage(STORAGE_KEYS.faqs, updated);
      return updated;
    });
    showToast('FAQ baru ditambahkan!');
  };
  const handleDeleteFaq = (id) => {
    setFaqs((prev) => {
      const updated = prev.filter((x) => x.id !== id);
      writeJsonStorage(STORAGE_KEYS.faqs, updated);
      return updated;
    });
    showToast('FAQ dihapus.');
  };

  const handleToggleBookingChecklist = (bookingId, divisionKey) => {
    setBookings((prev) => {
      const updated = prev.map((b) => {
        if (b.id !== bookingId) return b;
        const current = b.checklist || {};
        return {
          ...b,
          checklist: {
            ...current,
            [divisionKey]: !current[divisionKey]
          }
        };
      });
      writeJsonStorage(STORAGE_KEYS.bookings, updated);
      return updated;
    });
  };

  const handleQuickRecordPayment = (booking) => {
    setQuickFinanceBookingId(booking.id);
    setActiveAdminPage('finance');
  };

  const handleDeleteBooking = (bookingId) => {
    setBookings((prev) => {
      const updated = prev.filter((b) => b.id !== bookingId);
      writeJsonStorage(STORAGE_KEYS.bookings, updated);
      return updated;
    });
    showToast('Jadwal acara dihapus.');
  };

  // Financial Report Handlers (Income + Expense)
  const handleAddFinanceEntry = (entry) => {
    setFinanceEntries((prev) => {
      const updated = [entry, ...prev];
      writeJsonStorage(STORAGE_KEYS.finance, updated);
      return updated;
    });
    if (entry.type === 'income' && entry.packageId) {
      setPackages((prev) => {
        const updated = prev.map((p) =>
          p.id === entry.packageId ? { ...p, timesBooked: (p.timesBooked || 0) + 1 } : p
        );
        writeJsonStorage(STORAGE_KEYS.packages, updated);
        return updated;
      });
    }
    const label = entry.type === 'expense' ? 'Pengeluaran' : 'Pemasukan';
    showToast(`${label} Rp${(entry.amount || 0).toLocaleString('id-ID')} tercatat di laporan!`);
  };

  const handleDeleteFinanceEntry = (entryId) => {
    setFinanceEntries((prev) => {
      const updated = prev.filter((e) => e.id !== entryId);
      writeJsonStorage(STORAGE_KEYS.finance, updated);
      return updated;
    });
    showToast('Catatan keuangan dihapus.');
  };

  const activePublicPackages = packages.filter((p) => p.status !== 'Inactive');
  const pricedPackages = activePublicPackages.filter((p) => (p.basePrice || 0) > 0);
  const startingPrice = pricedPackages.length
    ? Math.min(...pricedPackages.map((p) => p.basePrice))
    : 0;

  const admin1Phone = woConfig.whatsappNumber || WO_CONFIG.whatsappNumber;
  const admin2Phone = woConfig.whatsappNumber2 || WO_CONFIG.whatsappNumber2 || admin1Phone;
  const admin1Name = woConfig.admin1Name || 'Admin Planner 1';
  const admin1Role = woConfig.admin1Role || 'Cek Tanggal & Booking Paket';
  const admin2Name = woConfig.admin2Name || 'Admin Planner 2';
  const admin2Role = woConfig.admin2Role || 'Konsultasi Custom & Vendor';

  return (
    <div className="min-h-screen flex flex-col font-sans bg-[#FAF8F3] text-stone-800">
      {/* Toast Notification */}
      {toastMessage && (
        <div className="fixed bottom-6 left-1/2 -translate-x-1/2 z-50 bg-[#1C221E]/95 backdrop-blur-md text-white px-5 py-3 rounded-full shadow-2xl flex items-center gap-2.5 text-xs font-semibold border border-[#E6D7B9]/30">
          <CheckCircle2 className="w-4 h-4 text-emerald-400 flex-shrink-0" />
          <span>{toastMessage}</span>
        </div>
      )}

      {/* PUBLIC STOREFRONT (WHATSAPP-FIRST & META ADS READY) */}
      {currentMode === 'client' && (
        <>
          <Navbar
            activeTab={activeClientTab}
            activeSection={activeHomeSection}
            onNavigateHomeSection={handleNavigateHomeSection}
            onOpenTracker={() => {
              setTrackerInitialCode('');
              setTrackerOpen(true);
            }}
            currentMode={currentMode}
            setCurrentMode={setCurrentMode}
            woConfig={woConfig}
          />

          <main className="flex-1">
            {activeClientTab === 'home' && (
              <>
                <HeroBanner
                  woConfig={woConfig}
                  packagesCount={activePublicPackages.length}
                  startingPrice={startingPrice}
                  onExploreCatalog={() => handleNavigateHomeSection('paket-preview-section', 'paket')}
                  onOpenConsultation={() => setWaPickerContext('general')}
                />

                <RevealOnScroll>
                  <AdvantagesSection
                    woConfig={woConfig}
                    onOpenConsultation={() => setWaPickerContext('consultation')}
                  />
                </RevealOnScroll>

                <RevealOnScroll>
                  <FeaturedCatalogSection
                    packages={activePublicPackages}
                    onSelectPackage={handleSelectPackage}
                    onOpenFullCatalog={handleOpenFullCatalog}
                  />
                </RevealOnScroll>

                <RevealOnScroll>
                  <PortfolioSection portfolio={portfolio} />
                </RevealOnScroll>

                <RevealOnScroll>
                  <VendorAndVenueSection
                    venues={venues}
                    vendors={vendors}
                    attires={attires}
                    packages={activePublicPackages}
                    woConfig={woConfig}
                    onSelectPackage={handleSelectPackage}
                  />
                </RevealOnScroll>

                <RevealOnScroll>
                  <HowToBookView woConfig={woConfig} />
                </RevealOnScroll>

                <RevealOnScroll>
                  <FaqAndLocationSection
                    woConfig={woConfig}
                    faqs={faqs}
                    testimonials={testimonials}
                  />
                </RevealOnScroll>
              </>
            )}

            {activeClientTab === 'catalog' && (
              <CatalogView
                packages={activePublicPackages}
                onSelectPackage={handleSelectPackage}
                onBackToHome={() => handleNavigateHomeSection(null, 'hero')}
              />
            )}
          </main>

          <Footer woConfig={woConfig} />
          <FloatingWhatsapp woConfig={woConfig} />

          {/* Smooth Back-to-Top Button */}
          <button
            type="button"
            onClick={() => {
              scrollSpyLockUntilRef.current = Date.now() + 800;
              setActiveHomeSection('hero');
              animateWindowScrollTo(0, 650);
            }}
            aria-label="Kembali ke atas"
            className={`fixed bottom-20 right-4 sm:bottom-22 sm:right-6 z-40 w-9 h-9 sm:w-10 sm:h-10 rounded-full bg-white/90 backdrop-blur-md border border-[#CBD9CF] text-[#3F5E4D] shadow-md hover:bg-[#EEF3EF] flex items-center justify-center transition-all duration-300 cursor-pointer ${
              showBackToTop
                ? 'opacity-100 translate-y-0 pointer-events-auto'
                : 'opacity-0 translate-y-3 pointer-events-none'
            }`}
          >
            <ArrowUp className="w-4 h-4" />
          </button>

          {/* Package Detail Modal (Pax, Crew, Inclusions, Add-on Simulator, Cek Tanggal & Pengajuan Booking) */}
          {detailPackage && (
            <ProductDetailModal
              pkg={detailPackage}
              addons={addons}
              attires={attires}
              vendors={vendors}
              bookings={bookings}
              woConfig={woConfig}
              onSubmitBooking={(newBooking) =>
                handleAddBooking(newBooking, {
                  incrementBooked: false,
                  toastText: `Pengajuan ${newBooking.coupleName} (${newBooking.id}) tersimpan & siap dikonfirmasi via WA!`
                })
              }
              onOpenTrackerWithCode={(code) => {
                setTrackerInitialCode(code);
                setTrackerOpen(true);
              }}
              onClose={handleClosePackageDetail}
            />
          )}

          {/* Public Client Booking Tracker Portal */}
          {trackerOpen && (
            <ClientTrackerModal
              bookings={bookings}
              financeEntries={financeEntries}
              woConfig={woConfig}
              initialCode={trackerInitialCode}
              onClose={() => setTrackerOpen(false)}
            />
          )}

          {/* 2-Admin WhatsApp Chooser Modal */}
          {waPickerContext && (
            <div
              onClick={() => setWaPickerContext(null)}
              className="fixed inset-0 z-50 bg-stone-900/55 backdrop-blur-xs flex items-center justify-center p-4 animate-fadeIn"
            >
              <div
                onClick={(e) => e.stopPropagation()}
                className="bg-white rounded-3xl max-w-md w-full overflow-hidden shadow-2xl border border-[#CBD9CF]"
              >
                <div className="bg-[#EEF3EF] text-[#1F2421] border-b border-[#CBD9CF] px-5 py-4 flex items-center justify-between">
                  <div className="flex items-center gap-2.5">
                    <MessageCircle className="w-5 h-5 text-[#1FA855]" />
                    <div>
                      <h3 className="font-serif text-lg font-bold leading-tight">
                        Pilih Admin WhatsApp
                      </h3>
                      <p className="text-[11px] text-[#3F5E4D]">
                        {waPickerContext === 'consultation'
                          ? 'Jadwalkan sesi Free Konsultasi 1-on-1 bersama planner kami'
                          : `Hubungi tim ${woConfig.name} untuk cek tanggal & paket`}
                      </p>
                    </div>
                  </div>
                  <button
                    type="button"
                    onClick={() => setWaPickerContext(null)}
                    className="p-1.5 rounded-full hover:bg-white/70 text-[#3F5E4D] transition-colors cursor-pointer"
                  >
                    <X className="w-4 h-4" />
                  </button>
                </div>

                <div className="p-5 space-y-3 text-xs">
                  <a
                    href={buildPickerWaUrl(admin1Phone, admin1Name, waPickerContext)}
                    target="_blank"
                    rel="noreferrer"
                    onClick={() => setWaPickerContext(null)}
                    className="flex items-center justify-between gap-3 p-4 rounded-2xl bg-emerald-50/75 hover:bg-emerald-100/85 text-emerald-950 border border-emerald-200/90 shadow-2xs transition-all"
                  >
                    <div>
                      <p className="font-bold text-sm">{admin1Name}</p>
                      <p className="text-[11px] text-emerald-800/85">{admin1Role}</p>
                      <p className="text-[10.5px] font-mono text-emerald-700/80 mt-0.5">
                        {woConfig.whatsappDisplay || admin1Phone}
                      </p>
                    </div>
                    <span className="w-9 h-9 rounded-full bg-white text-[#1FA855] border border-emerald-200 flex items-center justify-center flex-shrink-0">
                      <Send className="w-4 h-4" />
                    </span>
                  </a>

                  <a
                    href={buildPickerWaUrl(admin2Phone, admin2Name, waPickerContext)}
                    target="_blank"
                    rel="noreferrer"
                    onClick={() => setWaPickerContext(null)}
                    className="flex items-center justify-between gap-3 p-4 rounded-2xl bg-white hover:bg-emerald-50/80 text-emerald-950 border border-emerald-200/90 shadow-2xs transition-all"
                  >
                    <div>
                      <p className="font-bold text-sm">{admin2Name}</p>
                      <p className="text-[11px] text-emerald-800/85">{admin2Role}</p>
                      <p className="text-[10.5px] font-mono text-emerald-700/80 mt-0.5">
                        {woConfig.whatsappDisplay2 || admin2Phone}
                      </p>
                    </div>
                    <span className="w-9 h-9 rounded-full bg-emerald-50 text-[#1FA855] border border-emerald-200 flex items-center justify-center flex-shrink-0">
                      <Send className="w-4 h-4" />
                    </span>
                  </a>
                </div>
              </div>
            </div>
          )}
        </>
      )}

      {/* ADMIN LOGIN GATE */}
      {currentMode === 'admin' && !isAdminAuthenticated && (
        <AdminLoginView
          woConfig={woConfig}
          onLoginSuccess={handleAdminLoginSuccess}
          onBackToClient={() => setCurrentMode('client')}
        />
      )}

      {/* 5-MENU WEDDING ORGANIZER ADMIN BACKOFFICE */}
      {currentMode === 'admin' && isAdminAuthenticated && (
        <AdminLayout
          activePage={activeAdminPage}
          setActivePage={setActiveAdminPage}
          onExitToClient={() => setCurrentMode('client')}
          onLogoutAdmin={handleAdminLogout}
          woConfig={woConfig}
          upcomingCount={
            bookings.filter((b) => b.status === 'DP' || b.status === 'Lunas').length
          }
        >
          {activeAdminPage === 'dashboard' && (
            <AdminDashboardView
              packages={packages}
              bookings={bookings}
              financeEntries={financeEntries}
              woConfig={woConfig}
              onNavigate={setActiveAdminPage}
              onOpenPublicWeb={() => setCurrentMode('client')}
            />
          )}

          {activeAdminPage === 'packages' && (
            <PackageCatalogAdmin
              packages={packages}
              addons={addons}
              onToggleStatus={handleTogglePackageStatus}
              onAddPackage={handleAddPackage}
              onUpdatePackage={handleUpdatePackage}
              onDeletePackage={handleDeletePackage}
              onAddAddon={handleAddAddon}
              onUpdateAddon={handleUpdateAddon}
              onDeleteAddon={handleDeleteAddon}
              onQuickRecordBooking={handleQuickRecordBooking}
            />
          )}

          {activeAdminPage === 'content-cms' && (
            <ContentDirectoryAdmin
              portfolio={portfolio}
              venues={venues}
              vendors={vendors}
              attires={attires}
              testimonials={testimonials}
              faqs={faqs}
              packages={packages}
              onAddPortfolio={handleAddPortfolio}
              onDeletePortfolio={handleDeletePortfolio}
              onAddVenue={handleAddVenue}
              onDeleteVenue={handleDeleteVenue}
              onAddVendor={handleAddVendor}
              onDeleteVendor={handleDeleteVendor}
              onAddAttire={handleAddAttire}
              onDeleteAttire={handleDeleteAttire}
              onAddTestimonial={handleAddTestimonial}
              onDeleteTestimonial={handleDeleteTestimonial}
              onAddFaq={handleAddFaq}
              onDeleteFaq={handleDeleteFaq}
            />
          )}

          {activeAdminPage === 'bookings' && (
            <BookingScheduleView
              key={quickBookingPackageId || 'bookings-view'}
              bookings={bookings}
              packages={packages}
              vendors={vendors}
              attires={attires}
              financeEntries={financeEntries}
              woConfig={woConfig}
              initialPackageId={quickBookingPackageId}
              onClearInitialPackage={() => setQuickBookingPackageId(null)}
              onAddBooking={handleAddBooking}
              onUpdateBookingStatus={handleUpdateBookingStatus}
              onUpdateBookingProject={handleUpdateBookingProject}
              onToggleChecklist={handleToggleBookingChecklist}
              onQuickRecordPayment={handleQuickRecordPayment}
              onDeleteBooking={handleDeleteBooking}
            />
          )}

          {activeAdminPage === 'finance' && (
            <FinancialReportView
              key={quickFinanceBookingId || 'finance-view'}
              entries={financeEntries}
              packages={packages}
              bookings={bookings}
              woConfig={woConfig}
              initialBookingId={quickFinanceBookingId}
              onClearInitialBooking={() => setQuickFinanceBookingId(null)}
              onAddEntry={handleAddFinanceEntry}
              onDeleteEntry={handleDeleteFinanceEntry}
            />
          )}

          {activeAdminPage === 'settings' && (
            <SettingsView
              woConfig={woConfig}
              onSaveConfig={handleSaveWoConfig}
              onResetConfig={handleResetWoConfig}
            />
          )}
        </AdminLayout>
      )}
    </div>
  );
}
