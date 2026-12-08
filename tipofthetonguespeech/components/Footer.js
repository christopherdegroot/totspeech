'use client'

import Image from 'next/image'

export default function Footer() {
  return (
    <footer className="w-full bg-[#AFC7A5] border-t border-gray-200 mt-auto">

      <div className="max-w-7xl mx-auto px-6 py-14 grid grid-cols-1 md:grid-cols-2 gap-10 items-end">

        {/* LEFT SIDE: ORIGINAL TEXT + CTA */}
        <div className="flex flex-col items-start justify-end space-y-4">

          <p className="text-gray-700 text-sm leading-6 max-w-2xl">
            All Speech-Language Pathologists are licensed by and are registrants of the College of Health and Care Professionals of British Columbia. Any unresolved concerns about a registrant’s practice may be reported to{' '}
            <a
              href="https://chcpbc.org/"
              target="_blank"
              rel="noopener noreferrer"
              className="text-blue-600 hover:text-blue-800 underline"
            >
              The College of Health and Care Professionals of BC
            </a>.
          </p>

          <div>
            <p className="text-gray-800 text-lg mb-3">
              Questions or referrals?
            </p>

            <a
              href="/contact"
              className="bg-white text-gray-800 px-6 py-3 rounded-full shadow-sm hover:shadow-md transition inline-block"
            >
              Contact Us
            </a>
          </div>

        </div>

        {/* RIGHT SIDE: SMALLER LOGO */}
        <div className="relative w-full h-40 md:h-44 flex justify-end items-end">

          <Image
            src="/logo.webp"
            alt="Tip of the Tongue Logo"
            fill
            className="object-contain object-right-bottom"
            priority
          />

        </div>

      </div>

      {/* BOTTOM BAR */}
      <div className="border-t border-gray-200 py-4 text-center text-xs text-gray-600">
        © {new Date().getFullYear()} Tip of the Tongue Speech & Language Therapy
        {' · '}
        <a href="/privacy" className="underline">Privacy</a>
      </div>

    </footer>
  )
}