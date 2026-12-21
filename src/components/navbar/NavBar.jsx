import React from 'react'
import { Menu, X, ArrowRight } from 'lucide-react'
import { Link, NavLink, useLocation } from 'react-router-dom'

const WHATSAPP_URL = 'https://wa.me/918879355057'
const LINKEDIN_POST_URL =
  'https://www.linkedin.com/feed/update/urn:li:activity:7437168456405401600/'

const menuItems = [
  { name: 'Home', href: '/' },
  { name: 'Curriculum', href: '/Curriculum' },
  { name: 'Top Achievers', href: '/achiver' },
  { name: 'Details', href: '/Details' },
]

const desktopLinkClass = ({ isActive }) =>
  [
    'relative px-3 py-2 text-sm font-medium transition-colors duration-200',
    isActive
      ? 'text-slate-900 after:absolute after:inset-x-3 after:-bottom-[17px] after:h-0.5 after:bg-red-600'
      : 'text-slate-600 hover:text-slate-900',
  ].join(' ')

const mobileLinkClass = ({ isActive }) =>
  [
    'block rounded-md px-3 py-2.5 text-base font-medium transition-colors',
    isActive
      ? 'bg-slate-100 text-slate-900'
      : 'text-slate-600 hover:bg-slate-50 hover:text-slate-900',
  ].join(' ')

export function Navbar() {
  const [isMenuOpen, setIsMenuOpen] = React.useState(false)
  const [showBanner, setShowBanner] = React.useState(true)
  const location = useLocation()

  // Close the mobile menu whenever the route changes
  React.useEffect(() => {
    setIsMenuOpen(false)
  }, [location.pathname])

  return (
    <>
      {/* Announcement bar */}
      {showBanner && (
        <div className="bg-slate-900 text-slate-100">
          <div className="mx-auto flex max-w-7xl items-center justify-center gap-4 px-4 py-2 text-sm sm:px-6 lg:px-8">
            <p className="text-center">
              Every day, a student cracks a{' '}
              <a
                href={LINKEDIN_POST_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="font-semibold text-white underline underline-offset-4 hover:text-red-300"
              >
                20+ LPA SDE offer
              </a>{' '}
              through our program.
            </p>
            <a
              href={WHATSAPP_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="hidden shrink-0 items-center gap-1 text-sm font-semibold text-white hover:text-red-300 sm:inline-flex"
            >
              Enroll now <ArrowRight className="h-4 w-4" />
            </a>
            <button
              type="button"
              onClick={() => setShowBanner(false)}
              aria-label="Dismiss announcement"
              className="shrink-0 rounded p-1 text-slate-400 hover:bg-slate-800 hover:text-white"
            >
              <X className="h-4 w-4" />
            </button>
          </div>
        </div>
      )}

      {/* Main navbar */}
      <header className="sticky top-0 z-40 w-full border-b border-slate-200 bg-white/90 backdrop-blur">
        <nav
          className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8"
          aria-label="Main navigation"
        >
          <div className="flex h-16 items-center justify-between">
            {/* Logo */}
            <Link to="/" className="flex items-center gap-2.5">
              <span className="flex h-9 w-9 items-center justify-center rounded-lg bg-red-600 text-lg font-bold text-white">
                D
              </span>
              <span className="text-xl font-semibold tracking-tight text-slate-900">
                DesiQna
              </span>
            </Link>

            {/* Desktop menu */}
            <div className="hidden items-center gap-1 lg:flex">
              {menuItems.map((item) => (
                <NavLink
                  key={item.name}
                  to={item.href}
                  end={item.href === '/'}
                  className={desktopLinkClass}
                >
                  {item.name}
                </NavLink>
              ))}
            </div>

            {/* Desktop CTA */}
            <div className="hidden lg:block">
              <a
                href={WHATSAPP_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center rounded-lg bg-red-600 px-5 py-2 text-sm font-semibold text-white shadow-sm transition-colors hover:bg-red-700 focus:outline-none focus-visible:ring-2 focus-visible:ring-red-600 focus-visible:ring-offset-2"
              >
                Get Started
              </a>
            </div>

            {/* Mobile menu button */}
            <button
              type="button"
              onClick={() => setIsMenuOpen((open) => !open)}
              aria-expanded={isMenuOpen}
              aria-controls="mobile-menu"
              aria-label={isMenuOpen ? 'Close menu' : 'Open menu'}
              className="rounded-md p-2 text-slate-700 hover:bg-slate-100 lg:hidden"
            >
              {isMenuOpen ? (
                <X className="h-6 w-6" />
              ) : (
                <Menu className="h-6 w-6" />
              )}
            </button>
          </div>
        </nav>

        {/* Mobile menu */}
        {isMenuOpen && (
          <div
            id="mobile-menu"
            className="border-t border-slate-200 bg-white lg:hidden"
          >
            <div className="space-y-1 px-4 py-4">
              {menuItems.map((item) => (
                <NavLink
                  key={item.name}
                  to={item.href}
                  end={item.href === '/'}
                  className={mobileLinkClass}
                >
                  {item.name}
                </NavLink>
              ))}
              <a
                href={WHATSAPP_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="mt-3 block rounded-lg bg-red-600 px-4 py-3 text-center text-sm font-semibold text-white hover:bg-red-700"
              >
                Get Started
              </a>
            </div>
          </div>
        )}
      </header>
    </>
  )
}