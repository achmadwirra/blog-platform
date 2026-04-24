import { prisma } from '@/lib/prisma';
import { notFound } from 'next/navigation';
import { PostCard } from '@/components/PostCard';
import Link from 'next/link';
import type { Metadata } from 'next';
import { HiOutlineArrowLeft } from 'react-icons/hi2';

export const dynamic = 'force-dynamic';

export async function generateMetadata({
  params,
}: {
  params: { slug: string };
}): Promise<Metadata> {
  const category = await prisma.category.findUnique({
    where: { slug: params.slug },
  });
  if (!category) return { title: 'Category Not Found' };
  return {
    title: category.name,
    description: `Browse posts in ${category.name}`,
  };
}

export default async function CategoryPage({
  params,
}: {
  params: { slug: string };
}) {
  const category = await prisma.category.findUnique({
    where: { slug: params.slug },
  });

  if (!category) notFound();

  const posts = await prisma.post.findMany({
    where: { published: true, categoryId: category.id },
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
      <Link
        href="/categories"
        className="inline-flex items-center gap-1.5 text-sm text-dark-500 dark:text-dark-400 hover:text-primary-600 dark:hover:text-primary-400 transition-colors mb-6"
      >
        <HiOutlineArrowLeft className="w-4 h-4" />
        All Categories
      </Link>

      <div className="mb-8">
        <h1 className="text-3xl sm:text-4xl font-bold mb-2">{category.name}</h1>
        <p className="text-dark-500 dark:text-dark-400">
          {posts.length} {posts.length === 1 ? 'post' : 'posts'} in this category
        </p>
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
            No posts in this category yet.
          </p>
        </div>
      )}
    </div>
  );
}
