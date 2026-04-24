import { prisma } from '@/lib/prisma';
import { PostCard } from '@/components/PostCard';
import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'Blog',
  description: 'Read the latest posts from our community of writers.',
};

export const dynamic = 'force-dynamic';

export default async function BlogPage({
  searchParams,
}: {
  searchParams: { page?: string; category?: string; tag?: string };
}) {
  const page = parseInt(searchParams.page || '1');
  const limit = 10;

  const where: Record<string, unknown> = { published: true };

  if (searchParams.category) {
    where.category = { slug: searchParams.category };
  }

  if (searchParams.tag) {
    where.tags = { some: { slug: searchParams.tag } };
  }

  const [posts, total] = await Promise.all([
    prisma.post.findMany({
      where,
      include: {
        author: { select: { id: true, name: true, image: true } },
        category: { select: { name: true, slug: true } },
        tags: { select: { name: true, slug: true } },
        _count: { select: { comments: true } },
      },
      orderBy: { createdAt: 'desc' },
      skip: (page - 1) * limit,
      take: limit,
    }),
    prisma.post.count({ where }),
  ]);

  const totalPages = Math.ceil(total / limit);

  return (
    <div className="max-w-6xl mx-auto px-4 sm:px-6 py-12">
      <div className="mb-8">
        <h1 className="text-3xl sm:text-4xl font-bold mb-2">Blog</h1>
        <p className="text-dark-500 dark:text-dark-400">
          Discover stories, thinking, and expertise from writers on any topic.
        </p>
      </div>

      {posts.length > 0 ? (
        <>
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

          {/* Pagination */}
          {totalPages > 1 && (
            <div className="flex flex-col items-center gap-4 mt-12">
              <p className="text-sm text-dark-500 dark:text-dark-400">
                Page {page} of {totalPages}
              </p>
              <div className="flex items-center gap-2">
                {page > 1 && (
                  <a
                    href={`/blog?page=${page - 1}${searchParams.category ? `&category=${searchParams.category}` : ''}${searchParams.tag ? `&tag=${searchParams.tag}` : ''}`}
                    className="px-4 py-2 rounded-lg text-sm font-medium hover:bg-dark-100 dark:hover:bg-dark-800 text-dark-600 dark:text-dark-400 transition-colors"
                  >
                    ← Previous
                  </a>
                )}
                {Array.from({ length: totalPages }, (_, i) => i + 1)
                  .filter((p) => p === 1 || p === totalPages || Math.abs(p - page) <= 1)
                  .reduce<(number | string)[]>((acc, p, i, arr) => {
                    if (i > 0 && p - (arr[i - 1] as number) > 1) acc.push('...');
                    acc.push(p);
                    return acc;
                  }, [])
                  .map((p, i) =>
                    typeof p === 'string' ? (
                      <span key={`ellipsis-${i}`} className="px-2 text-dark-400">
                        …
                      </span>
                    ) : (
                      <a
                        key={p}
                        href={`/blog?page=${p}${searchParams.category ? `&category=${searchParams.category}` : ''}${searchParams.tag ? `&tag=${searchParams.tag}` : ''}`}
                        className={`w-10 h-10 flex items-center justify-center rounded-lg text-sm font-medium transition-colors ${
                          p === page
                            ? 'bg-primary-600 text-white'
                            : 'hover:bg-dark-100 dark:hover:bg-dark-800 text-dark-600 dark:text-dark-400'
                        }`}
                      >
                        {p}
                      </a>
                    )
                  )}
                {page < totalPages && (
                  <a
                    href={`/blog?page=${page + 1}${searchParams.category ? `&category=${searchParams.category}` : ''}${searchParams.tag ? `&tag=${searchParams.tag}` : ''}`}
                    className="px-4 py-2 rounded-lg text-sm font-medium hover:bg-dark-100 dark:hover:bg-dark-800 text-dark-600 dark:text-dark-400 transition-colors"
                  >
                    Next →
                  </a>
                )}
              </div>
            </div>
          )}
        </>
      ) : (
        <div className="text-center py-16">
          <p className="text-dark-500 dark:text-dark-400 text-lg">
            No posts found.
          </p>
        </div>
      )}
    </div>
  );
}
