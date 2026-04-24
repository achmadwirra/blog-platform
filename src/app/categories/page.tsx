import { prisma } from '@/lib/prisma';
import Link from 'next/link';
import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'Categories',
  description: 'Browse posts by category.',
};

export const dynamic = 'force-dynamic';

export default async function CategoriesPage() {
  const categories = await prisma.category.findMany({
    include: {
      _count: { select: { posts: true } },
    },
    orderBy: { name: 'asc' },
  });

  return (
    <div className="max-w-6xl mx-auto px-4 sm:px-6 py-12">
      <div className="mb-8">
        <h1 className="text-3xl sm:text-4xl font-bold mb-2">Categories</h1>
        <p className="text-dark-500 dark:text-dark-400">
          Browse posts organized by topic.
        </p>
      </div>

      {categories.length > 0 ? (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {categories.map((cat) => (
            <Link
              key={cat.id}
              href={`/categories/${cat.slug}`}
              className="card p-8 text-center hover:border-primary-500 dark:hover:border-primary-500 group"
            >
              <div className="w-12 h-12 mx-auto mb-4 bg-gradient-to-br from-primary-400 to-primary-600 rounded-xl flex items-center justify-center text-white text-xl font-bold group-hover:scale-110 transition-transform">
                {cat.name[0]}
              </div>
              <h2 className="text-xl font-semibold group-hover:text-primary-600 dark:group-hover:text-primary-400 transition-colors">
                {cat.name}
              </h2>
              <p className="text-sm text-dark-500 dark:text-dark-400 mt-2">
                {cat._count.posts} {cat._count.posts === 1 ? 'post' : 'posts'}
              </p>
            </Link>
          ))}
        </div>
      ) : (
        <div className="text-center py-16">
          <p className="text-dark-500 dark:text-dark-400 text-lg">
            No categories yet.
          </p>
        </div>
      )}
    </div>
  );
}
