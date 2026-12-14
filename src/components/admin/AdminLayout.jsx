import React, { useState } from 'react';
import {
  LayoutDashboard,
  Package,
  CalendarHeart,
  Wallet,
  Settings,
  ExternalLink,
  LogOut,
  Menu,
  X,
  Palette,
  Layers
} from 'lucide-react';
import { WO_CONFIG } from '../../data/woConfigData';

const ADMIN_THEMES = [
  { id: 'sage-ivory', label: 'Sage Ivory', dot: 'bg-[#3F5E4D]' },
  { id: 'champagne-silk', label: 'Champagne', dot: 'bg-[#B5945B]' },
  { id: 'botanical-dark', label: 'Botanical Dark', dot: 'bg-[#1C221E]' }
];

export function AdminLayout({
  activePage,
  setActivePage,
  onExitToClient,
  onLogoutAdmin,
  woConfig = WO_CONFIG,
  upcomingCount = 0,
  children
}) {
  const [mobileSidebarOpen, setMobileSidebarOpen] = useState(false);
  const [adminTheme, setAdminTheme] = useState(() => {
    try {
      return localStorage.getItem('wo_admin_theme') || 'sage-ivory';
    } catch {
      return 'sage-ivory';
    }
  });

  const handleChangeTheme = (themeId) => {
    setAdminTheme(themeId);
    try {
      localStorage.setItem('wo_admin_theme', themeId);
    } catch {
      // ignore
    }
  };

  const navItems = [
    { id: 'dashboard', label: 'Ringkasan & Monitor', icon: LayoutDashboard },
    { id: 'bookings', label: 'Proyek Pernikahan', icon: CalendarHeart, badge: upcomingCount },
    { id: 'packages', label: 'Katalog Paket', icon: Package },
    { id: 'content-cms', label: 'Portofolio, Vendor & Venue', icon: Layers },
    { id: 'finance', label: 'Laporan Keuangan', icon: Wallet },
    { id: 'settings', label: 'Pengaturan Web & WA', icon: Settings }
  ];

  const isDark = adminTheme === 'botanical-dark';

  const handleSelectNav = (id) => {
    setActivePage(id);
    setMobileSidebarOpen(false);
  };

  return (
    <div
      data-admin-theme={adminTheme}
      className="admin-themed-root min-h-screen flex flex-col lg:flex-row transition-colors duration-200"
    >
      {/* Mobile Top Header */}
      <div
        className={`lg:hidden sticky top-0 z-30 px-4 py-3 flex items-center justify-between border-b no-print ${
          isDark
            ? 'bg-[#1C221E] border-white/10 text-white'
            : 'bg-white/95 backdrop-blur-md border-[#E6D7B9]/70 text-[#1F2421]'
        }`}
      >
        <div className="flex items-center gap-2.5 min-w-0">
          <img
            src={woConfig.logoUrl || '/images/logo-pesona-wedding.png'}
            alt={woConfig.name}
            className="w-9 h-9 rounded-full bg-black object-cover ring-1 ring-[#B5945B]/70"
          />
          <div className="min-w-0">
            <p className="font-serif text-base font-bold truncate leading-tight">
              {woConfig.name}
            </p>
            <p className="text-[10px] text-[#9A7B43] font-semibold uppercase tracking-wider">
              Admin Backoffice
            </p>
          </div>
        </div>

        <button
          type="button"
          onClick={() => setMobileSidebarOpen(true)}
          className="p-2 rounded-xl border border-stone-200/70 hover:bg-[#EEF3EF] cursor-pointer"
          aria-label="Buka menu admin"
        >
          <Menu className="w-5 h-5" />
        </button>
      </div>

      {/* Mobile Overlay */}
      {mobileSidebarOpen && (
        <div
          onClick={() => setMobileSidebarOpen(false)}
          className="lg:hidden fixed inset-0 z-40 bg-black/50 backdrop-blur-xs no-print"
        />
      )}

      {/* Sidebar */}
      <aside
        className={`fixed lg:sticky top-0 left-0 z-50 lg:z-20 h-screen w-72 flex-shrink-0 flex flex-col border-r transition-transform duration-200 no-print ${
          mobileSidebarOpen ? 'translate-x-0' : '-translate-x-full lg:translate-x-0'
        } ${
          isDark
            ? 'bg-[#181F1B] border-white/10 text-stone-200'
            : 'bg-white border-[#E6D7B9]/75 text-[#1F2421]'
        }`}
      >
        {/* Brand */}
        <div className="p-5 border-b border-stone-200/60 flex items-center justify-between gap-2">
          <div className="flex items-center gap-3 min-w-0">
            <img
              src={woConfig.logoUrl || '/images/logo-pesona-wedding.png'}
              alt={woConfig.name}
              className="w-11 h-11 rounded-full bg-black object-cover ring-2 ring-[#B5945B]/60 flex-shrink-0"
            />
            <div className="min-w-0">
              <p className="font-serif text-lg font-bold leading-tight truncate">
                {woConfig.name}
              </p>
              <p className="text-[10px] font-bold uppercase tracking-widest text-[#9A7B43]">
                WO Backoffice
              </p>
            </div>
          </div>

          <button
            type="button"
            onClick={() => setMobileSidebarOpen(false)}
            className="lg:hidden p-1.5 rounded-lg hover:bg-stone-100 text-stone-500 cursor-pointer"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        {/* Navigation 5 Menus */}
        <nav className="flex-1 p-4 space-y-1.5 overflow-y-auto">
          <p className="px-3 pb-1 text-[10px] font-bold uppercase tracking-widest text-stone-400">
            Menu Operasional
          </p>
          {navItems.map((item) => {
            const Icon = item.icon;
            const isActive = activePage === item.id;
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => handleSelectNav(item.id)}
                className={`w-full px-3.5 py-2.5 rounded-2xl text-xs font-semibold flex items-center justify-between gap-2 transition-all cursor-pointer ${
                  isActive
                    ? 'bg-[#3F5E4D] text-white shadow-sm'
                    : isDark
                      ? 'text-stone-300 hover:bg-white/10'
                      : 'text-stone-600 hover:bg-[#EEF3EF] hover:text-[#3F5E4D]'
                }`}
              >
                <span className="flex items-center gap-2.5">
                  <Icon className="w-4 h-4 flex-shrink-0" />
                  <span>{item.label}</span>
                </span>
                {item.badge > 0 && (
                  <span
                    className={`px-2 py-0.5 rounded-full text-[10px] font-bold ${
                      isActive
                        ? 'bg-white/20 text-white'
                        : 'bg-[#EEF3EF] text-[#3F5E4D]'
                    }`}
                  >
                    {item.badge}
                  </span>
                )}
              </button>
            );
          })}
        </nav>

        {/* Theme Switcher & Actions */}
        <div className="p-4 border-t border-stone-200/60 space-y-3">
          <div className="space-y-1.5">
            <div className="flex items-center gap-1.5 text-[10px] font-bold uppercase tracking-wider text-stone-400 px-1">
              <Palette className="w-3 h-3" />
              <span>Tema Dashboard</span>
            </div>
            <div className="grid grid-cols-3 gap-1.5">
              {ADMIN_THEMES.map((t) => (
                <button
                  key={t.id}
                  type="button"
                  onClick={() => handleChangeTheme(t.id)}
                  className={`px-2 py-1.5 rounded-xl text-[10px] font-semibold flex items-center justify-center gap-1 border transition-all cursor-pointer ${
                    adminTheme === t.id
                      ? 'border-[#3F5E4D] bg-[#EEF3EF] text-[#3F5E4D]'
                      : isDark
                        ? 'border-white/10 text-stone-400 hover:bg-white/5'
                        : 'border-stone-200 text-stone-500 hover:bg-stone-50'
                  }`}
                >
                  <span className={`w-2 h-2 rounded-full ${t.dot}`} />
                  <span className="truncate">{t.label.split(' ')[0]}</span>
                </button>
              ))}
            </div>
          </div>

          <div className="space-y-1.5 pt-1">
            <button
              type="button"
              onClick={onExitToClient}
              className="w-full py-2.5 px-3.5 rounded-xl border border-[#CBD9CF] bg-[#EEF3EF]/80 hover:bg-[#EEF3EF] text-[#3F5E4D] text-xs font-semibold flex items-center justify-center gap-2 transition-colors cursor-pointer"
            >
              <ExternalLink className="w-3.5 h-3.5" />
              <span>Lihat Web Publik</span>
            </button>

            <button
              type="button"
              onClick={onLogoutAdmin}
              className="w-full py-2 px-3.5 rounded-xl text-rose-600 hover:bg-rose-50 text-xs font-semibold flex items-center justify-center gap-2 transition-colors cursor-pointer"
            >
              <LogOut className="w-3.5 h-3.5" />
              <span>Keluar Admin</span>
            </button>
          </div>
        </div>
      </aside>

      {/* Main Content */}
      <main className="flex-1 min-w-0 p-4 sm:p-6 lg:p-8 max-w-6xl w-full mx-auto">
        {children}
      </main>
    </div>
  );
}
