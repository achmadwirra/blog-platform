'use client';

import { useEffect, useState } from 'react';
import { HiOutlineListBullet, HiOutlineChevronDown } from 'react-icons/hi2';

interface TocItem {
  id: string;
  text: string;
  level: number;
}

export function TableOfContents({ content, variant = 'both' }: { content: string; variant?: 'mobile' | 'desktop' | 'both' }) {
  const [headings, setHeadings] = useState<TocItem[]>([]);
  const [activeId, setActiveId] = useState<string>('');
  const [isOpen, setIsOpen] = useState(false);

  useEffect(() => {
    // Parse headings from markdown content
    const lines = content.split('\n');
    const items: TocItem[] = [];

    for (const line of lines) {
      const match = line.match(/^(#{2,3})\s+(.+)/);
      if (match) {
        const level = match[1].length;
        const text = match[2].replace(/[*_`\[\]()#]/g, '').trim();
        const id = text
          .toLowerCase()
          .replace(/[^\w\s-]/g, '')
          .replace(/[\s]+/g, '-')
          .replace(/^-+|-+$/g, '');
        items.push({ id, text, level });
      }
    }

    setHeadings(items);
  }, [content]);

  useEffect(() => {
    if (headings.length === 0) return;

    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            setActiveId(entry.target.id);
          }
        }
      },
      { rootMargin: '-80px 0px -70% 0px', threshold: 0 }
    );

    // Observe all heading elements in the rendered content
    const timer = setTimeout(() => {
      const elements = document.querySelectorAll('.prose-custom h2, .prose-custom h3');
      elements.forEach((el) => observer.observe(el));
    }, 500);

    return () => {
      clearTimeout(timer);
      observer.disconnect();
    };
  }, [headings]);

  if (headings.length < 2) return null;

  const handleClick = (id: string) => {
    const el = document.getElementById(id);
    if (el) {
      const top = el.getBoundingClientRect().top + window.scrollY - 80;
      window.scrollTo({ top, behavior: 'smooth' });
      setIsOpen(false);
    }
  };

  return (
    <>
      {/* Desktop: Sticky sidebar */}
      {(variant === 'desktop' || variant === 'both') && <nav className="hidden xl:block sticky top-24 max-h-[calc(100vh-8rem)] overflow-y-auto">
        <h3 className="text-sm font-semibold text-dark-500 dark:text-dark-400 uppercase tracking-wider mb-3 flex items-center gap-2">
          <HiOutlineListBullet className="w-4 h-4" />
          On this page
        </h3>
        <ul className="space-y-1 border-l-2 border-dark-200 dark:border-dark-800">
          {headings.map((heading) => (
            <li key={heading.id}>
              <button
                onClick={() => handleClick(heading.id)}
                className={`block w-full text-left text-sm py-1.5 transition-all duration-200 border-l-2 -ml-[2px] ${
                  heading.level === 3 ? 'pl-6' : 'pl-4'
                } ${
                  activeId === heading.id
                    ? 'border-primary-500 text-primary-600 dark:text-primary-400 font-medium'
                    : 'border-transparent text-dark-500 dark:text-dark-400 hover:text-dark-700 dark:hover:text-dark-300 hover:border-dark-300 dark:hover:border-dark-600'
                }`}
              >
                {heading.text}
              </button>
            </li>
          ))}
        </ul>
      </nav>}

      {/* Mobile: Collapsible */}
      {(variant === 'mobile' || variant === 'both') && <div className="xl:hidden mb-8">
        <button
          onClick={() => setIsOpen(!isOpen)}
          className="flex items-center justify-between w-full px-4 py-3 bg-dark-50 dark:bg-dark-800/50 border border-dark-200 dark:border-dark-700 rounded-lg text-sm font-medium"
        >
          <span className="flex items-center gap-2">
            <HiOutlineListBullet className="w-4 h-4" />
            Table of Contents
          </span>
          <HiOutlineChevronDown
            className={`w-4 h-4 transition-transform duration-200 ${isOpen ? 'rotate-180' : ''}`}
          />
        </button>
        {isOpen && (
          <ul className="mt-2 p-4 bg-dark-50 dark:bg-dark-800/50 border border-dark-200 dark:border-dark-700 rounded-lg space-y-1">
            {headings.map((heading) => (
              <li key={heading.id}>
                <button
                  onClick={() => handleClick(heading.id)}
                  className={`block w-full text-left text-sm py-1.5 transition-colors ${
                    heading.level === 3 ? 'pl-6' : 'pl-2'
                  } ${
                    activeId === heading.id
                      ? 'text-primary-600 dark:text-primary-400 font-medium'
                      : 'text-dark-500 dark:text-dark-400 hover:text-dark-700 dark:hover:text-dark-300'
                  }`}
                >
                  {heading.text}
                </button>
              </li>
            ))}
          </ul>
        )}
      </div>}
    </>
  );
}
