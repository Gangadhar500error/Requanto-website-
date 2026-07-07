'use client';

import { useEffect, useState } from 'react';
import {
  Menu,
  ChevronDown,
  X,
  ArrowRight,
} from 'lucide-react';
import { Logo } from './Logo';
import { useRoute, registerMegaClose } from '../lib/router';

type HeaderNavItem = {
  label: string;
  to: string;
  dropdown?: { label: string; to: string }[];
};

const HEADER_NAV: HeaderNavItem[] = [
  { label: 'Solutions', to: '/solutions' },
  { label: 'Products', to: '/products' },
  { label: 'Services', to: '/services' },
  { label: 'Industries', to: '/industries' },
  {
    label: 'AI',
    to: '/innovation-lab',
    dropdown: [
      { label: 'AI Innovation Lab', to: '/innovation-lab' },
      { label: 'AI Agents', to: '/agents' },
    ],
  },
  { label: 'Resource', to: '/resources' },
  {
    label: 'About',
    to: '/about',
  },
];

export function Header() {
  const { navigate, path } = useRoute();
  const [openMenu, setOpenMenu] = useState<string | null>(null);
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    return registerMegaClose(() => {
      setOpenMenu(null);
      setMobileOpen(false);
    });
  }, []);

  const isActive = (to: string) => {
    const base = to.split('#')[0];
    if (base === '/' && path === '/') return true;
    return base !== '/' && path.startsWith(base);
  };

  const go = (to: string) => {
    setOpenMenu(null);
    setMobileOpen(false);
    navigate(to);
  };

  return (
    <>
      <header
        className="fixed inset-x-0 top-0 z-[100] h-[80px] border-b border-[#E7ECF3] bg-white shadow-[0_4px_20px_rgba(15,23,42,0.06)]"
        onMouseLeave={() => setOpenMenu(null)}
      >
        <div className="mx-auto grid h-full w-full max-w-[1440px] grid-cols-[auto_1fr_auto] items-center gap-4 px-5 sm:px-7 lg:px-10 xl:gap-6">
          <div className="flex shrink-0 items-center">
            <Logo tall />
          </div>

          <nav className="hidden items-center justify-start gap-1.5 pl-4 lg:pl-6 xl:flex">
            {HEADER_NAV.map((item) => (
              <div key={item.label} className="relative" onMouseEnter={() => setOpenMenu(item.dropdown ? item.label : null)}>
                <button
                  onClick={() => go(item.to)}
                  className={`group relative flex items-center gap-1.5 whitespace-nowrap rounded-lg px-2.5 py-2 text-[15px] font-medium transition-all ${
                    isActive(item.to)
                      ? 'font-semibold text-[#ff6900]'
                      : 'text-[#0B1633] hover:bg-[#ff6900]/8 hover:text-[#ff6900]'
                  }`}
                >
                  {item.label}
                  {item.dropdown && (
                    <ChevronDown
                      size={16}
                      className={`transition-all ${openMenu === item.label ? 'rotate-180 text-[#ff6900]' : 'text-[#0B1633]/70 group-hover:text-[#ff6900]'}`}
                    />
                  )}
                  <span
                    className={`pointer-events-none absolute inset-x-2 bottom-0 h-[2px] rounded-full bg-[#ff6900] transition-opacity ${
                      isActive(item.to) ? 'opacity-100' : 'opacity-0 group-hover:opacity-100'
                    }`}
                  />
                </button>

                {item.dropdown && openMenu === item.label && <NavDropdown item={item} onNavigate={go} isActive={isActive} />}
              </div>
            ))}
          </nav>

          <div className="hidden shrink-0 items-center justify-end xl:flex">
            <button
              onClick={() => go('/contact')}
              className="inline-flex h-11 items-center justify-center whitespace-nowrap rounded-full bg-[#ff6900] px-6 text-[15px] font-semibold text-white transition-all hover:bg-[#e55d00] hover:shadow-[0_8px_20px_rgba(255,105,0,0.28)]"
            >
              Connect <span aria-hidden>→</span>
            </button>
          </div>

          <button
            className="col-start-3 grid h-10 w-10 place-items-center justify-self-end rounded-lg border border-[#E7ECF3] text-[#0B1633] transition-all hover:bg-[#F8FAFC] xl:hidden"
            onClick={() => setMobileOpen((s) => !s)}
            aria-label="Menu"
          >
            {mobileOpen ? <X size={20} /> : <Menu size={20} />}
          </button>
        </div>

        {mobileOpen && <MobileMenu onNavigate={go} isActive={isActive} />}
      </header>
      <div className="h-[80px]" aria-hidden />
    </>
  );
}

function NavDropdown({
  item,
  onNavigate,
  isActive,
}: {
  item: HeaderNavItem;
  onNavigate: (to: string) => void;
  isActive: (to: string) => boolean;
}) {
  if (!item.dropdown) return null;

  return (
    <div className="absolute left-1/2 top-full z-30 w-max min-w-[200px] -translate-x-1/2 pt-2">
      <div className="rounded-xl border border-[#E7ECF3] bg-white p-1.5 shadow-[0_12px_40px_rgba(15,23,42,0.12)] animate-[fade-in_200ms_ease-out]">
        {item.dropdown.map((child) => (
          <button
            key={child.label}
            onClick={() => onNavigate(child.to)}
            className={`flex w-full items-center justify-between gap-6 rounded-lg px-3 py-2 text-left text-[13px] transition-colors ${
              isActive(child.to)
                ? 'bg-[#FFF4EB] font-semibold text-[#0B1633]'
                : 'text-[#4E6180] hover:bg-[#FFF8F3] hover:text-[#0B1633]'
            }`}
          >
            {child.label}
            <ArrowRight className="h-3.5 w-3.5 shrink-0 text-[#ff6900]" />
          </button>
        ))}
      </div>
    </div>
  );
}

function MobileMenu({
  onNavigate,
  isActive,
}: {
  onNavigate: (to: string) => void;
  isActive: (to: string) => boolean;
}) {
  const [expanded, setExpanded] = useState<string | null>(null);

  return (
    <div className="fixed inset-x-0 bottom-0 top-[80px] z-[99] bg-white xl:hidden">
      <div className="mx-auto flex h-full w-full max-w-[1440px] flex-col px-5 pb-6 pt-4 sm:px-7">
        <div className="flex-1 overflow-y-auto">
          {HEADER_NAV.map((item) => (
            <div key={item.label}>
              {item.dropdown ? (
                <>
                  <button
                    onClick={() => setExpanded(expanded === item.label ? null : item.label)}
                    className={`flex w-full items-center justify-between border-b border-[#E7ECF3] py-4 text-left text-base font-medium transition-colors ${
                      isActive(item.to) ? 'font-semibold text-[#ff6900]' : 'text-[#0B1633] hover:text-[#ff6900]'
                    }`}
                  >
                    {item.label}
                    <ChevronDown size={18} className={`transition-transform ${expanded === item.label ? 'rotate-180 text-[#ff6900]' : 'text-[#0B1633]/70'}`} />
                  </button>
                  {expanded === item.label && (
                    <div className="my-2 rounded-xl border border-[#E7ECF3] bg-white/75 p-3">
                      {item.dropdown?.map((child) => (
                        <button
                          key={child.to}
                          onClick={() => onNavigate(child.to)}
                          className={`block w-full rounded-lg px-2 py-2 text-left text-sm ${
                            isActive(child.to) ? 'bg-[#FFF9DD] font-semibold text-[#0B1633]' : 'text-[#4E6180]'
                          }`}
                        >
                          {child.label}
                        </button>
                      ))}
                    </div>
                  )}
                </>
              ) : (
                <button
                  onClick={() => onNavigate(item.to)}
                  className={`block w-full border-b border-[#E7ECF3] py-4 text-left text-base font-medium transition-colors ${
                    isActive(item.to) ? 'font-semibold text-[#ff6900]' : 'text-[#0B1633] hover:text-[#ff6900]'
                  }`}
                >
                  {item.label}
                </button>
              )}
            </div>
          ))}
        </div>
        <div className="pt-4">
          <button
            onClick={() => onNavigate('/contact')}
            className="inline-flex h-12 w-full items-center justify-center rounded-full bg-[#ff6900] px-4 text-base font-semibold text-white transition-all hover:bg-[#e55d00]"
          >
            Connect <span aria-hidden>→</span>
          </button>
        </div>
      </div>
    </div>
  );
}
