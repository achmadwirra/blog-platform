'use client';

import Link from 'next/link';
import { motion } from 'framer-motion';
import { HiOutlineHome, HiOutlineMagnifyingGlass } from 'react-icons/hi2';

export default function NotFound() {
  return (
    <div className="min-h-[70vh] flex items-center justify-center px-4">
      <div className="text-center max-w-lg">
        {/* Animated 404 */}
        <motion.div
          initial={{ scale: 0.5, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          transition={{ duration: 0.5, type: 'spring', bounce: 0.4 }}
          className="mb-8"
        >
          <div className="relative inline-block">
            <span className="text-[10rem] sm:text-[12rem] font-extrabold leading-none text-transparent bg-clip-text bg-gradient-to-br from-primary-400 via-primary-600 to-purple-600 select-none">
              404
            </span>
            <motion.div
              animate={{ y: [0, -10, 0] }}
              transition={{ duration: 2, repeat: Infinity, ease: 'easeInOut' }}
              className="absolute -top-4 -right-4 text-4xl"
            >
              🚀
            </motion.div>
          </div>
        </motion.div>

        <motion.div
          initial={{ y: 20, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ delay: 0.2, duration: 0.4 }}
        >
          <h1 className="text-2xl sm:text-3xl font-bold mb-3">
            Oops! Page not found
          </h1>
          <p className="text-dark-500 dark:text-dark-400 mb-8 text-lg">
            The page you&apos;re looking for doesn&apos;t exist or has been moved.
            Let&apos;s get you back on track!
          </p>
        </motion.div>

        <motion.div
          initial={{ y: 20, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ delay: 0.4, duration: 0.4 }}
          className="flex flex-wrap items-center justify-center gap-4"
        >
          <Link href="/" className="btn-primary gap-2">
            <HiOutlineHome className="w-4 h-4" />
            Go Home
          </Link>
          <Link href="/search" className="btn-secondary gap-2">
            <HiOutlineMagnifyingGlass className="w-4 h-4" />
            Search Posts
          </Link>
        </motion.div>

        {/* Decorative dots */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.6, duration: 0.5 }}
          className="mt-16 flex justify-center gap-2"
        >
          {[0, 1, 2].map((i) => (
            <motion.div
              key={i}
              animate={{ scale: [1, 1.3, 1] }}
              transition={{ duration: 1.5, repeat: Infinity, delay: i * 0.2 }}
              className="w-2 h-2 rounded-full bg-primary-400"
            />
          ))}
        </motion.div>
      </div>
    </div>
  );
}
