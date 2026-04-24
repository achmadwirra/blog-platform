import { prisma } from '@/lib/prisma';
import { PostCard } from '@/components/PostCard';

interface RelatedPostsProps {
  currentPostId: string;
  categoryId: string | null;
}

export async function RelatedPosts({ currentPostId, categoryId }: RelatedPostsProps) {
  if (!categoryId) return null;

  const posts = await prisma.post.findMany({
    where: {
      published: true,
      categoryId,
      id: { not: currentPostId },
    },
    include: {
      author: { select: { id: true, name: true, image: true } },
      category: { select: { name: true, slug: true } },
      tags: { select: { name: true, slug: true } },
      _count: { select: { comments: true } },
    },
    orderBy: { createdAt: 'desc' },
    take: 3,
  });

  if (posts.length === 0) return null;

  return (
    <section className="mt-12 pt-12 border-t border-dark-200 dark:border-dark-800">
      <h2 className="text-2xl font-bold mb-6">Related Posts</h2>
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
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
    </section>
  );
}
