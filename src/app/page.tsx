import Link from 'next/link';
import { prisma } from '@/lib/prisma';
import { PostCard } from '@/components/PostCard';
import { HiOutlineArrowRight, HiOutlineSparkles } from 'react-icons/hi2';

export const dynamic = 'force-dynamic';

export default async function HomePage() {
  const posts = await prisma.post.findMany({
    where: { published: true },
    include: {
      author: { select: { id: true, name: true, image: true } },
      category: { select: { name: true, slug: true } },
      tags: { select: { name: true, slug: true } },
      _count: { select: { comments: true } },
    },
    orderBy: { createdAt: 'desc' },
    take: 6,
  });

  const categories = await prisma.category.findMany({
    include: { _count: { select: { posts: true } } },
    orderBy: { name: 'asc' },
  });

  return (
    <div>
      {/* Hero */}
      <section className="relative overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-br from-primary-600/10 via-transparent to-purple-600/10 dark:from-primary-600/5 dark:to-purple-600/5" />
        <div className="relative max-w-6xl mx-auto px-4 sm:px-6 py-20 sm:py-32">
          <div className="max-w-3xl">
            <div className="inline-flex items-center gap-2 px-3 py-1.5 bg-primary-100 dark:bg-primary-900/30 text-primary-700 dark:text-primary-300 rounded-full text-sm font-medium mb-6">
              <HiOutlineSparkles className="w-4 h-4" />
              Modern Blog Platform
            </div>
            <h1 className="text-4xl sm:text-5xl lg:text-6xl font-extrabold tracking-tight mb-6">
              Write, Share &{' '}
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-primary-600 to-purple-600">
                Discover
              </span>{' '}
              Amazing Content
            </h1>
            <p className="text-lg sm:text-xl text-dark-500 dark:text-dark-400 mb-8 max-w-2xl">
              A beautifully crafted blog platform for developers and writers.
              Share your knowledge, tell your stories, and connect with readers.
            </p>
            <div className="flex flex-wrap gap-4">
              <Link href="/blog" className="btn-primary text-base gap-2">
                Explore Posts
                <HiOutlineArrowRight className="w-4 h-4" />
              </Link>
              <Link href="/auth/register" className="btn-secondary text-base">
                Start Writing
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Latest Posts */}
      <section className="max-w-6xl mx-auto px-4 sm:px-6 py-16">
        <div className="flex items-center justify-between mb-8">
          <h2 className="text-2xl sm:text-3xl font-bold">Latest Posts</h2>
          <Link
            href="/blog"
            className="text-primary-600 dark:text-primary-400 hover:underline text-sm font-medium flex items-center gap-1"
          >
            View all <HiOutlineArrowRight className="w-4 h-4" />
          </Link>
        </div>

        {posts.length > 0 ? (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {posts.map((post, index) => (
              <PostCard
                key={post.id}
                post={{
                  ...post,
                  createdAt: post.createdAt.toISOString(),
                }}
                index={index}
              />
            ))}
          </div>
        ) : (
          <div className="text-center py-16">
            <p className="text-dark-500 dark:text-dark-400 text-lg">
              No posts yet. Be the first to write something!
            </p>
            <Link href="/auth/register" className="btn-primary mt-4 inline-flex">
              Get Started
            </Link>
          </div>
        )}
      </section>

      {/* Categories */}
      {categories.length > 0 && (
        <section className="max-w-6xl mx-auto px-4 sm:px-6 py-16">
          <h2 className="text-2xl sm:text-3xl font-bold mb-8">Categories</h2>
          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-4">
            {categories.map((cat) => (
              <Link
                key={cat.id}
                href={`/categories/${cat.slug}`}
                className="card p-6 text-center hover:border-primary-500 dark:hover:border-primary-500 group"
              >
                <h3 className="font-semibold group-hover:text-primary-600 dark:group-hover:text-primary-400 transition-colors">
                  {cat.name}
                </h3>
                <p className="text-sm text-dark-500 dark:text-dark-400 mt-1">
                  {cat._count.posts} {cat._count.posts === 1 ? 'post' : 'posts'}
                </p>
              </Link>
            ))}
          </div>
        </section>
      )}
    </div>
  );
}
