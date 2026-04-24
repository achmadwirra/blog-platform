'use client';

import Link from 'next/link';
import { motion } from 'framer-motion';
import { formatDate, readingTime, truncate } from '@/lib/utils';
import { HiOutlineClock, HiOutlineChatBubbleLeft } from 'react-icons/hi2';

interface PostCardProps {
  post: {
    id: string;
    title: string;
    slug: string;
    excerpt: string | null;
    content: string;
    coverImage: string | null;
    createdAt: string | Date;
    author: {
      id: string;
      name: string | null;
      image: string | null;
    };
    category: {
      name: string;
      slug: string;
    } | null;
    tags: { name: string; slug: string }[];
    _count?: { comments: number };
  };
  index?: number;
}

export function PostCard({ post, index = 0 }: PostCardProps) {
  return (
    <motion.article
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.4, delay: index * 0.1 }}
      className="card group overflow-hidden"
    >
      {/* Cover Image */}
      {post.coverImage && (
        <Link href={`/blog/${post.slug}`} className="block overflow-hidden">
          <div
            className="h-48 bg-cover bg-center group-hover:scale-105 transition-transform duration-500"
            style={{ backgroundImage: `url(${post.coverImage})` }}
          />
        </Link>
      )}

      <div className="p-6">
        {/* Category & Tags */}
        <div className="flex items-center gap-2 mb-3 flex-wrap">
          {post.category && (
            <Link
              href={`/categories/${post.category.slug}`}
              className="text-xs font-medium px-2.5 py-1 bg-primary-100 dark:bg-primary-900/30 text-primary-700 dark:text-primary-300 rounded-full hover:bg-primary-200 dark:hover:bg-primary-900/50 transition-colors"
            >
              {post.category.name}
            </Link>
          )}
          {post.tags.slice(0, 2).map((tag) => (
            <span
              key={tag.slug}
              className="text-xs font-medium px-2.5 py-1 bg-dark-100 dark:bg-dark-800 text-dark-600 dark:text-dark-400 rounded-full"
            >
              #{tag.name}
            </span>
          ))}
        </div>

        {/* Title */}
        <Link href={`/blog/${post.slug}`}>
          <h2 className="text-xl font-bold mb-2 group-hover:text-primary-600 dark:group-hover:text-primary-400 transition-colors line-clamp-2">
            {post.title}
          </h2>
        </Link>

        {/* Excerpt */}
        <p className="text-dark-500 dark:text-dark-400 text-sm mb-4 line-clamp-3">
          {post.excerpt || truncate(post.content, 150)}
        </p>

        {/* Meta */}
        <div className="flex items-center justify-between text-xs text-dark-500 dark:text-dark-400">
          <div className="flex items-center gap-3">
            <Link
              href={`/author/${post.author.id}`}
              className="flex items-center gap-2 hover:text-primary-600 dark:hover:text-primary-400 transition-colors"
            >
              <div className="w-6 h-6 rounded-full bg-gradient-to-br from-primary-400 to-primary-600 flex items-center justify-center text-white text-[10px] font-medium">
                {post.author.name?.[0]?.toUpperCase() || 'U'}
              </div>
              <span className="font-medium">{post.author.name || 'Anonymous'}</span>
            </Link>
            <span>{formatDate(post.createdAt)}</span>
          </div>
          <div className="flex items-center gap-3">
            <span className="flex items-center gap-1">
              <HiOutlineClock className="w-3.5 h-3.5" />
              {readingTime(post.content)}
            </span>
            {post._count && (
              <span className="flex items-center gap-1">
                <HiOutlineChatBubbleLeft className="w-3.5 h-3.5" />
                {post._count.comments}
              </span>
            )}
          </div>
        </div>
      </div>
    </motion.article>
  );
}
