'use client'

import Link from 'next/link'
import { usePathname } from 'next/navigation'
import { useState } from 'react'

const navLinks = [
  { name: 'Home', href: '/' },
  { name: 'Services', href: '/services' },
  { name: 'Team', href: '/team' },
  { name: 'Funding', href: '/funding' },
  { name: 'FAQs', href: '/faqs' },
  { name: 'Testimonials', href: '/testimonials' },
  { name: 'Contact', href: '/contact' },
]

export default function Header() {
  const pathname = usePathname()
  const [open, setOpen] = useState(false)

  return (
    <header className="w-full px-4 py-3 bg-[#f6b1cb] shadow-md sticky top-0 z-50">
      <div className="max-w-7xl mx-auto flex items-center justify-between gap-3">

        {/* LEFT: BRAND */}
        <Link
          href="/"
          className="text-base md:text-xl font-bold text-gray-800 leading-tight"
        >
          Tip of the Tongue Speech & Language Therapy
        </Link>

        {/* MENU BUTTON (phones) */}
        <button
          type="button"
          className="md:hidden shrink-0 p-2 text-gray-800 cursor-pointer"
          aria-label={open ? 'Close menu' : 'Open menu'}
          aria-expanded={open}
          aria-controls="site-menu"
          onClick={() => setOpen(!open)}
        >
          <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" aria-hidden="true">
            <path d={open ? 'M6 6l12 12M18 6L6 18' : 'M4 6h16M4 12h16M4 18h16'} />
          </svg>
        </button>

        {/* NAV (wider screens) */}
        <nav className="hidden md:flex items-center gap-6 text-sm font-medium text-gray-700">
          {navLinks.map((link) => {
            const isActive = pathname === link.href

            return (
              <Link
                key={link.href}
                href={link.href}
                className={`relative transition ${
                  isActive
                    ? 'text-gray-900 font-semibold'
                    : 'text-gray-700 hover:text-gray-900'
                }`}
              >
                {link.name}

                {isActive && (
                  <span className="absolute -bottom-1 left-0 w-full h-[2px] bg-gray-800 rounded-full" />
                )}
              </Link>
            )
          })}
        </nav>
      </div>

      {/* DROPDOWN (phones) */}
      {open && (
        <nav id="site-menu" className="md:hidden mt-3 flex flex-col border-t border-white/60 pt-2">
          {navLinks.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              onClick={() => setOpen(false)}
              className={`py-3 px-2 rounded-lg text-gray-900 ${
                pathname === link.href ? 'bg-white/60 font-semibold' : ''
              }`}
            >
              {link.name}
            </Link>
          ))}
        </nav>
      )}
    </header>
  )
}
