import { getServerSession } from 'next-auth';
import { authOptions } from '@/lib/auth';
import { prisma } from '@/lib/prisma';
import { redirect, notFound } from 'next/navigation';
import { EditPostForm } from './EditPostForm';

export const dynamic = 'force-dynamic';

export default async function EditPostPage({
  params,
}: {
  params: { slug: string };
}) {
  const session = await getServerSession(authOptions);
  if (!session?.user?.id) redirect('/auth/signin');

  const post = await prisma.post.findUnique({
    where: { slug: params.slug },
    include: {
      category: true,
      tags: true,
    },
  });

  if (!post) notFound();
  if (post.authorId !== session.user.id) redirect('/dashboard');

  const categories = await prisma.category.findMany({
    orderBy: { name: 'asc' },
  });

  return (
    <EditPostForm
      post={{
        ...post,
        createdAt: post.createdAt.toISOString(),
        updatedAt: post.updatedAt.toISOString(),
      }}
      categories={categories}
    />
  );
}
