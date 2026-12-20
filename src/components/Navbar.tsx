import { useEffect, useRef, useState } from 'react';
import {
  ArrowUpRight,
  ChevronDown,
  Cpu,
  Download,
  FolderKanban,
  GraduationCap,
  Images,
  Mail,
  Menu,
  User,
  X,
} from 'lucide-react';
import { PROFILE } from '../data/zulhamData';

interface NavbarProps {
  onOpenCv: () => void;
}

const NAV_LINKS = [
  { href: '#tentang', id: 'tentang', label: 'Tentang', icon: User },
  { href: '#pendidikan', id: 'pendidikan', label: 'Pendidikan', icon: GraduationCap },
  { href: '#keahlian', id: 'keahlian', label: 'Keahlian', icon: Cpu },
  { href: '#proyek', id: 'proyek', label: 'Proyek', icon: FolderKanban },
  { href: '#galeri', id: 'galeri', label: 'Galeri', icon: Images },
];

export function Navbar({ onOpenCv }: NavbarProps) {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);
  const [isHovered, setIsHovered] = useState(false);
  const [activeSection, setActiveSection] = useState<string>('');
  const leaveTimerRef = useRef<number | null>(null);
  const navContainerRef = useRef<HTMLDivElement | null>(null);

  const isCollapsed = isScrolled && !isHovered;

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 64);

      const scrollPos = window.scrollY + 180;
      let current = '';
      for (const link of NAV_LINKS) {
        const el = document.getElementById(link.id);
        if (el && el.offsetTop <= scrollPos) {
          current = link.id;
        }
      }
      setActiveSection(current);
    };

    handleScroll();
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  useEffect(() => {
    if (!mobileMenuOpen) return;
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setMobileMenuOpen(false);
    };
    const handleClickOutside = (e: MouseEvent) => {
      if (navContainerRef.current && !navContainerRef.current.contains(e.target as Node)) {
        setMobileMenuOpen(false);
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    document.addEventListener('mousedown', handleClickOutside);
    return () => {
      window.removeEventListener('keydown', handleKeyDown);
      document.removeEventListener('mousedown', handleClickOutside);
    };
  }, [mobileMenuOpen]);

  useEffect(() => {
    return () => {
      if (leaveTimerRef.current !== null) {
        window.clearTimeout(leaveTimerRef.current);
      }
    };
  }, []);

  const handleMouseEnter = () => {
    if (leaveTimerRef.current !== null) {
      window.clearTimeout(leaveTimerRef.current);
      leaveTimerRef.current = null;
    }
    setIsHovered(true);
  };

  const handleMouseLeave = () => {
    if (leaveTimerRef.current !== null) {
      window.clearTimeout(leaveTimerRef.current);
    }
    leaveTimerRef.current = window.setTimeout(() => {
      setIsHovered(false);
    }, 200);
  };

  const closeMenu = () => setMobileMenuOpen(false);

  return (
    <div
      ref={navContainerRef}
      className="fixed top-4 md:top-5 inset-x-0 z-40 flex flex-col items-center px-4 pointer-events-none"
    >
      {/* DESKTOP FLOATING DYNAMIC NAVBAR */}
      <header
        onMouseEnter={handleMouseEnter}
        onMouseLeave={handleMouseLeave}
        onFocus={handleMouseEnter}
        onBlur={(e) => {
          if (!e.currentTarget.contains(e.relatedTarget as Node | null)) {
            setIsHovered(false);
          }
        }}
        className={`hidden md:flex items-center pointer-events-auto rounded-full border backdrop-blur-xl transition-all duration-300 ease-[cubic-bezier(0.16,1,0.3,1)] ${
          isCollapsed
            ? 'px-4 py-2.5 bg-white/90 border-slate-200/90 shadow-[0_8px_28px_rgba(15,17,21,0.1)] gap-2 cursor-pointer'
            : 'px-3 py-2 bg-white/85 border-slate-200/80 shadow-[0_12px_40px_rgba(15,17,21,0.09)] gap-4'
        }`}
      >
        {/* Zone 1: Brand Monogram + Name (always visible) */}
        <a
          href="#beranda"
          className={`inline-flex items-center gap-2.5 whitespace-nowrap shrink-0 transition-all duration-300 ${
            isCollapsed ? 'px-1' : 'pl-2.5 pr-1'
          }`}
          aria-label={PROFILE.fullName}
        >
          <span className="font-extrabold text-[17px] tracking-tighter leading-none select-none">
            <span className="text-[#dc1c28]">Z</span>
            <span className="text-[#0f1115]">A</span>
          </span>
          <span className="text-sm font-bold tracking-tight text-[#0f1115]">
            {PROFILE.fullName}
          </span>
          {isCollapsed && (
            <ChevronDown
              className="w-3.5 h-3.5 text-slate-400 ml-0.5 transition-transform duration-300"
              strokeWidth={2.2}
              aria-hidden="true"
            />
          )}
        </a>

        {/* Collapsible Center Nav + Action Container */}
        <div
          aria-hidden={isCollapsed}
          className={`grid transition-[grid-template-columns,opacity] duration-300 ease-[cubic-bezier(0.16,1,0.3,1)] ${
            isCollapsed
              ? 'grid-cols-[0fr] opacity-0 pointer-events-none'
              : 'grid-cols-[1fr] opacity-100 pointer-events-auto'
          }`}
        >
          <div className="overflow-hidden flex items-center gap-4">
            {/* Zone 2: Modern Segmented Pill Navigation */}
            <nav
              aria-label="Navigasi utama"
              className="flex items-center gap-0.5 p-1 rounded-full bg-slate-100/85 border border-slate-200/60"
            >
              {NAV_LINKS.map((link) => {
                const isActive = activeSection === link.id;
                return (
                  <a
                    key={link.href}
                    href={link.href}
                    tabIndex={isCollapsed ? -1 : 0}
                    className={`px-3.5 py-1.5 text-[13px] font-semibold rounded-full transition-all duration-200 whitespace-nowrap shrink-0 ${
                      isActive
                        ? 'bg-white text-[#dc1c28] shadow-[0_1px_4px_rgba(15,17,21,0.08)]'
                        : 'text-slate-600 hover:text-[#0f1115] hover:bg-white/60'
                    }`}
                  >
                    {link.label}
                  </a>
                );
              })}
            </nav>

            {/* Zone 3: Single Primary Action */}
            <button
              type="button"
              onClick={onOpenCv}
              tabIndex={isCollapsed ? -1 : 0}
              className="inline-flex items-center gap-1.5 px-4 py-2 text-[13px] font-semibold text-white bg-[#dc1c28] hover:bg-[#b91520] rounded-full transition-colors whitespace-nowrap shrink-0 shadow-xs"
            >
              Unduh CV
              <Download className="w-3.5 h-3.5" strokeWidth={2.2} />
            </button>
          </div>
        </div>
      </header>

      {/* MOBILE FLOATING CAPSULE */}
      <header
        className={`md:hidden w-full flex items-center justify-between pointer-events-auto rounded-full border bg-white/92 backdrop-blur-xl transition-all duration-300 ease-[cubic-bezier(0.16,1,0.3,1)] ${
          isScrolled && !mobileMenuOpen
            ? 'max-w-[232px] pl-4 pr-1.5 py-1.5 border-slate-200/90 shadow-[0_8px_28px_rgba(15,17,21,0.12)]'
            : 'max-w-md pl-4 pr-2 py-2 border-slate-200/80 shadow-[0_10px_32px_rgba(15,17,21,0.09)]'
        }`}
      >
        <a
          href="#beranda"
          onClick={closeMenu}
          className="inline-flex items-center gap-2 whitespace-nowrap shrink-0"
          aria-label={PROFILE.fullName}
        >
          <span className="font-extrabold text-[17px] tracking-tighter leading-none select-none">
            <span className="text-[#dc1c28]">Z</span>
            <span className="text-[#0f1115]">A</span>
          </span>
          <span className="text-sm font-bold tracking-tight text-[#0f1115]">
            {PROFILE.fullName}
          </span>
        </a>

        <button
          type="button"
          onClick={() => setMobileMenuOpen((prev) => !prev)}
          aria-label={mobileMenuOpen ? 'Tutup menu navigasi' : 'Buka menu navigasi'}
          aria-expanded={mobileMenuOpen}
          className={`inline-flex items-center justify-center w-9 h-9 rounded-full transition-colors shrink-0 ${
            mobileMenuOpen
              ? 'bg-[#0f1115] text-white'
              : 'bg-slate-100 text-[#0f1115] hover:bg-slate-200/80'
          }`}
        >
          {mobileMenuOpen ? <X className="w-4 h-4" /> : <Menu className="w-4 h-4" />}
        </button>
      </header>

      {/* MODERN MOBILE FLOATING MENU PANEL */}
      {mobileMenuOpen && (
        <nav
          aria-label="Navigasi seluler"
          className="md:hidden w-full max-w-md mt-2.5 p-2.5 rounded-[24px] bg-white/95 backdrop-blur-xl border border-slate-200/85 shadow-[0_20px_50px_rgba(15,17,21,0.16)] pointer-events-auto"
        >
          <div className="space-y-1">
            {NAV_LINKS.map((link) => {
              const Icon = link.icon;
              const isActive = activeSection === link.id;
              return (
                <a
                  key={link.href}
                  href={link.href}
                  onClick={closeMenu}
                  className={`group flex items-center justify-between px-3 py-2.5 rounded-2xl transition-colors ${
                    isActive
                      ? 'bg-[#fff1f2] text-[#dc1c28]'
                      : 'text-slate-700 hover:bg-slate-100/80 hover:text-[#0f1115]'
                  }`}
                >
                  <span className="inline-flex items-center gap-3">
                    <span
                      className={`w-9 h-9 rounded-xl flex items-center justify-center transition-colors ${
                        isActive
                          ? 'bg-[#dc1c28] text-white'
                          : 'bg-slate-100 text-slate-600 group-hover:bg-white group-hover:text-[#dc1c28]'
                      }`}
                    >
                      <Icon className="w-4 h-4" strokeWidth={2} />
                    </span>
                    <span className="text-sm font-semibold">{link.label}</span>
                  </span>
                  <ArrowUpRight
                    className={`w-4 h-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5 ${
                      isActive ? 'text-[#dc1c28]' : 'text-slate-400'
                    }`}
                  />
                </a>
              );
            })}
          </div>

          <div className="grid grid-cols-2 gap-2 mt-2.5 pt-2.5 border-t border-slate-100">
            <a
              href="#kontak"
              onClick={closeMenu}
              className="inline-flex items-center justify-center gap-1.5 px-4 py-2.5 text-xs font-semibold text-[#0f1115] bg-slate-100 hover:bg-slate-200/80 rounded-full transition-colors whitespace-nowrap"
            >
              <Mail className="w-3.5 h-3.5" />
              Hubungi
            </a>
            <button
              type="button"
              onClick={() => {
                closeMenu();
                onOpenCv();
              }}
              className="inline-flex items-center justify-center gap-1.5 px-4 py-2.5 text-xs font-semibold text-white bg-[#dc1c28] hover:bg-[#b91520] rounded-full transition-colors whitespace-nowrap"
            >
              Unduh CV
              <Download className="w-3.5 h-3.5" strokeWidth={2.2} />
            </button>
          </div>
        </nav>
      )}
    </div>
  );
}
