'use client';

import { useState } from 'react';
import { PostCard } from '@/components/PostCard';
import { motion } from 'framer-motion';
import { HiOutlineMagnifyingGlass } from 'react-icons/hi2';

interface Post {
  id: string;
  title: string;
  slug: string;
  excerpt: string | null;
  content: string;
  coverImage: string | null;
  createdAt: string;
  author: { id: string; name: string | null; image: string | null };
  category: { name: string; slug: string } | null;
  tags: { name: string; slug: string }[];
  _count?: { comments: number };
}

export default function SearchPage() {
  const [query, setQuery] = useState('');
  const [posts, setPosts] = useState<Post[]>([]);
  const [loading, setLoading] = useState(false);
  const [searched, setSearched] = useState(false);

  const handleSearch = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!query.trim()) return;

    setLoading(true);
    setSearched(true);

    try {
      const res = await fetch(`/api/posts?search=${encodeURIComponent(query.trim())}&limit=20`);
      const data = await res.json();
      setPosts(data.posts || []);
    } catch {
      setPosts([]);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="max-w-6xl mx-auto px-4 sm:px-6 py-12">
      <div className="max-w-2xl mx-auto text-center mb-12">
        <h1 className="text-3xl sm:text-4xl font-bold mb-4">Search</h1>
        <p className="text-dark-500 dark:text-dark-400 mb-8">
          Find posts by title or content
        </p>

        <form onSubmit={handleSearch} className="relative">
          <HiOutlineMagnifyingGlass className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-dark-400" />
          <input
            type="text"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            className="input-field pl-12 pr-24 py-3 text-lg"
            placeholder="Search posts..."
          />
          <button
            type="submit"
            disabled={loading}
            className="absolute right-2 top-1/2 -translate-y-1/2 btn-primary text-sm py-2"
          >
            {loading ? 'Searching...' : 'Search'}
          </button>
        </form>
      </div>

      {searched && (
        <motion.div
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
        >
          {posts.length > 0 ? (
            <>
              <p className="text-sm text-dark-500 dark:text-dark-400 mb-6">
                Found {posts.length} {posts.length === 1 ? 'result' : 'results'} for &ldquo;{query}&rdquo;
              </p>
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                {posts.map((post, index) => (
                  <PostCard key={post.id} post={post} index={index} />
                ))}
              </div>
            </>
          ) : (
            <div className="text-center py-16">
              <p className="text-dark-500 dark:text-dark-400 text-lg">
                No posts found for &ldquo;{query}&rdquo;
              </p>
            </div>
          )}
        </motion.div>
      )}
    </div>
  );
}
