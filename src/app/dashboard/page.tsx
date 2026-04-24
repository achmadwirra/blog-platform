import { getServerSession } from 'next-auth';
import { authOptions } from '@/lib/auth';
import { prisma } from '@/lib/prisma';
import { redirect } from 'next/navigation';
import Link from 'next/link';
import { formatDate } from '@/lib/utils';
import { DeletePostButton } from './DeletePostButton';
import type { Metadata } from 'next';
import {
  HiOutlinePencilSquare,
  HiOutlineEye,
  HiOutlineChatBubbleLeft,
  HiOutlineDocumentText,
} from 'react-icons/hi2';

export const metadata: Metadata = {
  title: 'Dashboard',
};

export const dynamic = 'force-dynamic';

export default async function DashboardPage() {
  const session = await getServerSession(authOptions);
  if (!session?.user?.id) redirect('/auth/signin');

  const posts = await prisma.post.findMany({
    where: { authorId: session.user.id },
    include: {
      category: { select: { name: true } },
      _count: { select: { comments: true } },
    },
    orderBy: { createdAt: 'desc' },
  });

  const stats = {
    total: posts.length,
    published: posts.filter((p) => p.published).length,
    drafts: posts.filter((p) => !p.published).length,
    comments: posts.reduce((acc, p) => acc + p._count.comments, 0),
  };

  return (
    <div className="max-w-6xl mx-auto px-4 sm:px-6 py-12">
      <div className="flex items-center justify-between mb-8">
        <div>
          <h1 className="text-3xl font-bold">Dashboard</h1>
          <p className="text-dark-500 dark:text-dark-400 mt-1">
            Welcome back, {session.user.name || 'Writer'}!
          </p>
        </div>
        <Link href="/dashboard/posts/new" className="btn-primary gap-1.5">
          <HiOutlinePencilSquare className="w-4 h-4" />
          New Post
        </Link>
      </div>

      {/* Stats */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 mb-8">
        {[
          { label: 'Total Posts', value: stats.total, icon: HiOutlineDocumentText },
          { label: 'Published', value: stats.published, icon: HiOutlineEye },
          { label: 'Drafts', value: stats.drafts, icon: HiOutlinePencilSquare },
          { label: 'Comments', value: stats.comments, icon: HiOutlineChatBubbleLeft },
        ].map((stat) => (
          <div key={stat.label} className="card p-6">
            <div className="flex items-center gap-3">
              <div className="p-2 bg-primary-100 dark:bg-primary-900/30 rounded-lg">
                <stat.icon className="w-5 h-5 text-primary-600 dark:text-primary-400" />
              </div>
              <div>
                <p className="text-2xl font-bold">{stat.value}</p>
                <p className="text-xs text-dark-500 dark:text-dark-400">{stat.label}</p>
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* Posts Table */}
      <div className="card overflow-hidden">
        <div className="p-6 border-b border-dark-200 dark:border-dark-800">
          <h2 className="text-lg font-semibold">Your Posts</h2>
        </div>

        {posts.length > 0 ? (
          <div className="divide-y divide-dark-200 dark:divide-dark-800">
            {posts.map((post) => (
              <div
                key={post.id}
                className="p-4 sm:p-6 flex flex-col sm:flex-row sm:items-center justify-between gap-4 hover:bg-dark-50 dark:hover:bg-dark-800/50 transition-colors"
              >
                <div className="flex-1 min-w-0">
                  <div className="flex items-center gap-2 mb-1">
                    <h3 className="font-medium truncate">{post.title}</h3>
                    <span
                      className={`text-xs px-2 py-0.5 rounded-full font-medium ${
                        post.published
                          ? 'bg-green-100 dark:bg-green-900/30 text-green-700 dark:text-green-300'
                          : 'bg-yellow-100 dark:bg-yellow-900/30 text-yellow-700 dark:text-yellow-300'
                      }`}
                    >
                      {post.published ? 'Published' : 'Draft'}
                    </span>
                  </div>
                  <div className="flex items-center gap-3 text-xs text-dark-500 dark:text-dark-400">
                    <span>{formatDate(post.createdAt)}</span>
                    {post.category && <span>{post.category.name}</span>}
                    <span>{post._count.comments} comments</span>
                  </div>
                </div>
                <div className="flex items-center gap-2">
                  {post.published && (
                    <Link
                      href={`/blog/${post.slug}`}
                      className="btn-ghost text-xs"
                    >
                      View
                    </Link>
                  )}
                  <Link
                    href={`/dashboard/posts/${post.slug}/edit`}
                    className="btn-ghost text-xs"
                  >
                    Edit
                  </Link>
                  <DeletePostButton slug={post.slug} />
                </div>
              </div>
            ))}
          </div>
        ) : (
          <div className="p-12 text-center">
            <p className="text-dark-500 dark:text-dark-400 mb-4">
              You haven&apos;t written any posts yet.
            </p>
            <Link href="/dashboard/posts/new" className="btn-primary text-sm inline-flex">
              Write Your First Post
            </Link>
          </div>
        )}
      </div>
    </div>
  );
}
