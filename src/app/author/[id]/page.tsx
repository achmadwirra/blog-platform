import { prisma } from '@/lib/prisma';
import { notFound } from 'next/navigation';
import { PostCard } from '@/components/PostCard';
import type { Metadata } from 'next';

export const dynamic = 'force-dynamic';

export async function generateMetadata({
  params,
}: {
  params: { id: string };
}): Promise<Metadata> {
  const user = await prisma.user.findUnique({
    where: { id: params.id },
    select: { name: true },
  });
  if (!user) return { title: 'Author Not Found' };
  return {
    title: user.name || 'Author',
    description: `Posts by ${user.name}`,
  };
}

export default async function AuthorPage({
  params,
}: {
  params: { id: string };
}) {
  const user = await prisma.user.findUnique({
    where: { id: params.id },
    select: { id: true, name: true, image: true, bio: true, createdAt: true },
  });

  if (!user) notFound();

  const posts = await prisma.post.findMany({
    where: { authorId: user.id, published: true },
    include: {
      author: { select: { id: true, name: true, image: true } },
      category: { select: { name: true, slug: true } },
      tags: { select: { name: true, slug: true } },
      _count: { select: { comments: true } },
    },
    orderBy: { createdAt: 'desc' },
  });

  return (
    <div className="max-w-6xl mx-auto px-4 sm:px-6 py-12">
      {/* Author Header */}
      <div className="text-center mb-12">
        <div className="w-20 h-20 mx-auto mb-4 rounded-full bg-gradient-to-br from-primary-400 to-primary-600 flex items-center justify-center text-white text-3xl font-bold">
          {user.name?.[0]?.toUpperCase() || 'U'}
        </div>
        <h1 className="text-3xl font-bold mb-2">{user.name || 'Anonymous'}</h1>
        {user.bio && (
          <p className="text-dark-500 dark:text-dark-400 max-w-lg mx-auto">
            {user.bio}
          </p>
        )}
        <p className="text-sm text-dark-400 mt-2">
          {posts.length} {posts.length === 1 ? 'post' : 'posts'} published
        </p>
      </div>

      {/* Posts */}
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
            No published posts yet.
          </p>
        </div>
      )}
    </div>
  );
}
