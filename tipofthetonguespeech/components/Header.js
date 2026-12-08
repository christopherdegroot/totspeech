'use client'

import Link from 'next/link'
import { usePathname } from 'next/navigation'

const navLinks = [
  { name: 'Home', href: '/' },
  { name: 'Services', href: '/services' },
  { name: 'Team', href: '/team' },
  { name: 'Funding', href: '/funding' },
  { name: 'Testimonials', href: '/testimonials' },
  { name: 'Contact', href: '/contact' },
]

export default function Header() {
  const pathname = usePathname()

  return (
    <header className="w-full px-4 py-3 bg-[#f6b1cb] shadow-md sticky top-0 z-50">
      <div className="max-w-7xl mx-auto flex flex-col md:flex-row items-center justify-between gap-2">

        {/* LEFT: LOGO + BRAND */}
        <div className="flex items-center gap-3">

          <Link
            href="/"
            className="text-base md:text-xl font-bold text-gray-800 leading-tight text-center md:text-left"
          >
            Tip of the Tongue Speech & Language Therapy
          </Link>
        </div>

        {/* NAV */}
        <nav className="flex flex-wrap justify-center items-center gap-x-4 md:gap-x-6 gap-y-1 text-sm font-medium text-gray-700">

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
    </header>
  )
}