'use client';

import Link from 'next/link';
import { useSession, signOut } from 'next-auth/react';
import { useTheme } from '@/components/ThemeProvider';
import { motion, AnimatePresence } from 'framer-motion';
import { useState } from 'react';
import {
  HiOutlineSun,
  HiOutlineMoon,
  HiOutlinePencilSquare,
  HiOutlineBars3,
  HiOutlineXMark,
} from 'react-icons/hi2';

export function Navbar() {
  const { data: session } = useSession();
  const { theme, toggleTheme } = useTheme();
  const [mobileOpen, setMobileOpen] = useState(false);

  return (
    <nav className="sticky top-0 z-50 bg-white/80 dark:bg-dark-950/80 backdrop-blur-xl border-b border-dark-200 dark:border-dark-800">
      <div className="max-w-6xl mx-auto px-4 sm:px-6">
        <div className="flex items-center justify-between h-16">
          {/* Logo */}
          <Link href="/" className="flex items-center gap-2 group">
            <div className="w-8 h-8 bg-gradient-to-br from-primary-500 to-primary-700 rounded-lg flex items-center justify-center text-white font-bold text-sm group-hover:scale-110 transition-transform">
              B
            </div>
            <span className="font-bold text-lg hidden sm:block">
              Blog<span className="text-primary-600">Platform</span>
            </span>
          </Link>

          {/* Desktop Nav */}
          <div className="hidden md:flex items-center gap-1">
            <Link href="/blog" className="btn-ghost text-sm">
              Blog
            </Link>
            <Link href="/categories" className="btn-ghost text-sm">
              Categories
            </Link>
            <Link href="/search" className="btn-ghost text-sm">
              Search
            </Link>
          </div>

          {/* Actions */}
          <div className="flex items-center gap-2">
            <button
              onClick={toggleTheme}
              className="p-2 rounded-lg hover:bg-dark-100 dark:hover:bg-dark-800 transition-colors"
              aria-label="Toggle theme"
            >
              {theme === 'dark' ? (
                <HiOutlineSun className="w-5 h-5" />
              ) : (
                <HiOutlineMoon className="w-5 h-5" />
              )}
            </button>

            {session ? (
              <div className="hidden md:flex items-center gap-2">
                <Link href="/dashboard/posts/new" className="btn-primary text-sm gap-1.5">
                  <HiOutlinePencilSquare className="w-4 h-4" />
                  Write
                </Link>
                <div className="relative group">
                  <button className="flex items-center gap-2 p-1.5 rounded-lg hover:bg-dark-100 dark:hover:bg-dark-800 transition-colors">
                    <div className="w-8 h-8 rounded-full bg-gradient-to-br from-primary-400 to-primary-600 flex items-center justify-center text-white text-sm font-medium">
                      {session.user?.name?.[0]?.toUpperCase() || 'U'}
                    </div>
                  </button>
                  <div className="absolute right-0 top-full mt-1 w-48 py-2 bg-white dark:bg-dark-900 border border-dark-200 dark:border-dark-700 rounded-xl shadow-xl opacity-0 invisible group-hover:opacity-100 group-hover:visible transition-all duration-200">
                    <Link
                      href="/dashboard"
                      className="block px-4 py-2 text-sm hover:bg-dark-100 dark:hover:bg-dark-800 transition-colors"
                    >
                      Dashboard
                    </Link>
                    <Link
                      href={`/author/${session.user?.id}`}
                      className="block px-4 py-2 text-sm hover:bg-dark-100 dark:hover:bg-dark-800 transition-colors"
                    >
                      Profile
                    </Link>
                    <hr className="my-1 border-dark-200 dark:border-dark-700" />
                    <button
                      onClick={() => signOut()}
                      className="block w-full text-left px-4 py-2 text-sm text-red-600 hover:bg-red-50 dark:hover:bg-red-950/20 transition-colors"
                    >
                      Sign Out
                    </button>
                  </div>
                </div>
              </div>
            ) : (
              <Link href="/auth/signin" className="hidden md:inline-flex btn-primary text-sm">
                Sign In
              </Link>
            )}

            {/* Mobile menu button */}
            <button
              onClick={() => setMobileOpen(!mobileOpen)}
              className="md:hidden p-2 rounded-lg hover:bg-dark-100 dark:hover:bg-dark-800 transition-colors"
            >
              {mobileOpen ? (
                <HiOutlineXMark className="w-5 h-5" />
              ) : (
                <HiOutlineBars3 className="w-5 h-5" />
              )}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Menu */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: 'auto', opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            className="md:hidden border-t border-dark-200 dark:border-dark-800 overflow-hidden"
          >
            <div className="px-4 py-4 space-y-2">
              <Link
                href="/blog"
                className="block px-4 py-2 rounded-lg hover:bg-dark-100 dark:hover:bg-dark-800 transition-colors"
                onClick={() => setMobileOpen(false)}
              >
                Blog
              </Link>
              <Link
                href="/categories"
                className="block px-4 py-2 rounded-lg hover:bg-dark-100 dark:hover:bg-dark-800 transition-colors"
                onClick={() => setMobileOpen(false)}
              >
                Categories
              </Link>
              <Link
                href="/search"
                className="block px-4 py-2 rounded-lg hover:bg-dark-100 dark:hover:bg-dark-800 transition-colors"
                onClick={() => setMobileOpen(false)}
              >
                Search
              </Link>
              {session ? (
                <>
                  <Link
                    href="/dashboard"
                    className="block px-4 py-2 rounded-lg hover:bg-dark-100 dark:hover:bg-dark-800 transition-colors"
                    onClick={() => setMobileOpen(false)}
                  >
                    Dashboard
                  </Link>
                  <Link
                    href="/dashboard/posts/new"
                    className="block btn-primary text-center text-sm"
                    onClick={() => setMobileOpen(false)}
                  >
                    Write Post
                  </Link>
                </>
              ) : (
                <Link
                  href="/auth/signin"
                  className="block btn-primary text-center text-sm"
                  onClick={() => setMobileOpen(false)}
                >
                  Sign In
                </Link>
              )}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </nav>
  );
}
