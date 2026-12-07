'use client';

import Link from 'next/link';
import { useState } from 'react';
import { usePathname } from 'next/navigation';
import { useMember } from '@/components/MemberContext';
import SearchDialog from '@/components/SearchDialog';
import Logo from '@/components/Logo';

const publicNavLinks = [
  { name: 'Benefits', href: '/benefits-programs' },
  { name: 'Membership', href: '/membership' },
  { name: 'Resources', href: '/resources' },
  { name: 'Briefings', href: '/briefings' },
  { name: 'AI Tools', href: '/tools' },
  { name: 'About', href: '/about' },
  { name: 'Contact', href: '/contact' },
];

const memberNavLinks = [
  { name: 'Member Portal', href: '/member-portal' },
  { name: 'AI Tools', href: '/tools' },
  { name: 'Risk Radar', href: '/tools/risk-radar' },
  { name: 'Briefings', href: '/briefings' },
  { name: 'Resources', href: '/resources' },
  { name: 'Outlook', href: '/outlook' },
];

export default function Header() {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [searchOpen, setSearchOpen] = useState(false);
  const { member, isMember, logout } = useMember();
  const pathname = usePathname();
  const isActive = (href: string) => pathname === href || pathname.startsWith(`${href}/`);

  const navLinks = isMember ? memberNavLinks : publicNavLinks;

  return (
    <>
    <header className="bg-white sticky top-0 z-50 border-b border-ink-100">
      {/* Top bar */}
      <div className="bg-ink-900">
        <div className="container-wide flex items-center justify-between h-8">
          <p className="text-xs text-ink-400 hidden sm:block">
            National Employee Benefits Association - Est. 2013
          </p>
          <div className="flex items-center gap-4 ml-auto">
            {isMember ? (
              <>
                <span className="text-xs text-green-400 font-medium">
                  {member?.name} {member?.company ? `(${member.company})` : ''}
                </span>
                <button
                  onClick={logout}
                  className="text-xs text-ink-400 hover:text-white transition-colors"
                >
                  Logout
                </button>
              </>
            ) : (
              <>
                <Link
                  href="/member-login"
                  className="text-xs text-ink-400 hover:text-white transition-colors"
                >
                  Member Login
                </Link>
                <Link
                  href="/membership"
                  className="text-xs font-semibold text-brand-accent hover:text-white transition-colors"
                >
                  Become a Member
                </Link>
              </>
            )}
          </div>
        </div>
      </div>

      {/* Main nav */}
      <div className="container-wide">
        <div className="flex items-center justify-between h-[4.5rem]">
          <Link href="/" className="flex items-center shrink-0" aria-label="BenSync Association home">
            <Logo variant="light" height={26} />
          </Link>

          {/* Desktop Nav */}
          <nav className="hidden lg:flex items-center gap-1 self-stretch" aria-label="Main">
            {navLinks.map((link) => (
              <Link
                key={link.name}
                href={link.href}
                aria-current={isActive(link.href) ? 'page' : undefined}
                className={`relative flex items-center self-stretch px-3 text-sm font-medium transition-colors after:absolute after:inset-x-3 after:bottom-0 after:h-[3px] ${
                  isActive(link.href)
                    ? 'text-ink-900 after:bg-brand-green'
                    : 'text-ink-600 hover:text-ink-900 after:bg-transparent hover:after:bg-ink-200'
                }`}
              >
                {link.name}
              </Link>
            ))}
            <button
              onClick={() => setSearchOpen(true)}
              className="p-2 text-ink-400 hover:text-ink-900 transition-colors ml-1"
              aria-label="Search"
            >
              <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
              </svg>
            </button>
          </nav>

          {/* Mobile toggle */}
          <button
            className="lg:hidden p-2 text-ink-600 hover:text-ink-900"
            onClick={() => setMobileOpen(!mobileOpen)}
            aria-label="Toggle menu"
          >
            {mobileOpen ? (
              <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
              </svg>
            ) : (
              <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
              </svg>
            )}
          </button>
        </div>
      </div>

      {/* Mobile Menu */}
      {mobileOpen && (
        <div className="lg:hidden border-t border-ink-100 bg-white">
          <div className="container-wide py-4 space-y-1">
            {navLinks.map((link) => (
              <Link
                key={link.name}
                href={link.href}
                className="block px-3 py-3 text-base font-medium text-ink-700 hover:text-ink-900 hover:bg-ink-50 rounded"
                onClick={() => setMobileOpen(false)}
              >
                {link.name}
              </Link>
            ))}
            <div className="pt-3">
              {isMember ? (
                <div className="px-3 py-2 text-sm text-green-700 font-medium">
                  Logged in as {member?.name}
                </div>
              ) : (
                <Link
                  href="/member-login"
                  className="btn-primary w-full text-center"
                  onClick={() => setMobileOpen(false)}
                >
                  Member Login
                </Link>
              )}
            </div>
          </div>
        </div>
      )}
    </header>

    {searchOpen && <SearchDialog onClose={() => setSearchOpen(false)} />}
    </>
  );
}
