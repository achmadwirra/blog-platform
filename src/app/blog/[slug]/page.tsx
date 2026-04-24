import { prisma } from '@/lib/prisma';
import { notFound } from 'next/navigation';
import { MarkdownRenderer } from '@/components/MarkdownRenderer';
import { CommentSection } from './CommentSection';
import { formatDate, readingTime } from '@/lib/utils';
import Link from 'next/link';
import type { Metadata } from 'next';
import { HiOutlineClock, HiOutlineArrowLeft } from 'react-icons/hi2';
import { ReadingProgress } from '@/components/ReadingProgress';
import { TableOfContents } from '@/components/TableOfContents';
import { ShareButtons } from '@/components/ShareButtons';
import { RelatedPosts } from '@/components/RelatedPosts';

export const dynamic = 'force-dynamic';

export async function generateMetadata({
  params,
}: {
  params: { slug: string };
}): Promise<Metadata> {
  const post = await prisma.post.findUnique({
    where: { slug: params.slug },
    select: { title: true, excerpt: true },
  });

  if (!post) return { title: 'Post Not Found' };

  return {
    title: post.title,
    description: post.excerpt || undefined,
    openGraph: {
      title: post.title,
      description: post.excerpt || undefined,
      type: 'article',
    },
  };
}

export default async function BlogPostPage({
  params,
}: {
  params: { slug: string };
}) {
  const post = await prisma.post.findUnique({
    where: { slug: params.slug },
    include: {
      author: { select: { id: true, name: true, image: true, bio: true } },
      category: true,
      tags: true,
      comments: {
        include: {
          user: { select: { id: true, name: true, image: true } },
        },
        orderBy: { createdAt: 'desc' },
      },
    },
  });

  if (!post || !post.published) {
    notFound();
  }

  return (
    <>
      <ReadingProgress />
      <div className="max-w-7xl mx-auto px-4 sm:px-6 py-12">
        <div className="xl:grid xl:grid-cols-[1fr_220px] xl:gap-8">
          <article className="max-w-4xl">
            {/* Back */}
            <Link
              href="/blog"
              className="inline-flex items-center gap-1.5 text-sm text-dark-500 dark:text-dark-400 hover:text-primary-600 dark:hover:text-primary-400 transition-colors mb-8"
            >
              <HiOutlineArrowLeft className="w-4 h-4" />
              Back to Blog
            </Link>

            {/* Header */}
            <header className="mb-8">
              <div className="flex items-center gap-2 mb-4 flex-wrap">
                {post.category && (
                  <Link
                    href={`/categories/${post.category.slug}`}
                    className="text-xs font-medium px-2.5 py-1 bg-primary-100 dark:bg-primary-900/30 text-primary-700 dark:text-primary-300 rounded-full"
                  >
                    {post.category.name}
                  </Link>
                )}
                {post.tags.map((tag) => (
                  <Link
                    key={tag.id}
                    href={`/blog?tag=${tag.slug}`}
                    className="text-xs font-medium px-2.5 py-1 bg-dark-100 dark:bg-dark-800 text-dark-600 dark:text-dark-400 rounded-full hover:bg-dark-200 dark:hover:bg-dark-700 transition-colors"
                  >
                    #{tag.name}
                  </Link>
                ))}
              </div>

              <h1 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold tracking-tight mb-4">
                {post.title}
              </h1>

              <div className="flex items-center flex-wrap gap-4 text-sm text-dark-500 dark:text-dark-400">
                <Link
                  href={`/author/${post.author.id}`}
                  className="flex items-center gap-2 hover:text-primary-600 dark:hover:text-primary-400 transition-colors"
                >
                  <div className="w-8 h-8 rounded-full bg-gradient-to-br from-primary-400 to-primary-600 flex items-center justify-center text-white text-sm font-medium">
                    {post.author.name?.[0]?.toUpperCase() || 'U'}
                  </div>
                  <span className="font-medium">{post.author.name || 'Anonymous'}</span>
                </Link>
                <span>{formatDate(post.createdAt)}</span>
                <span className="flex items-center gap-1">
                  <HiOutlineClock className="w-4 h-4" />
                  {readingTime(post.content)}
                </span>
                <ShareButtons title={post.title} slug={post.slug} />
              </div>
            </header>

            {/* Cover Image */}
            {post.coverImage && (
              <div
                className="w-full h-64 sm:h-96 bg-cover bg-center rounded-2xl mb-8 shadow-lg"
                style={{ backgroundImage: `url(${post.coverImage})` }}
              />
            )}

            {/* Mobile TOC */}
            <TableOfContents content={post.content} variant="mobile" />

            {/* Content */}
            <div className="mb-12">
              <MarkdownRenderer content={post.content} />
            </div>

            {/* Author Card */}
            <div className="card p-6 mb-12">
              <div className="flex items-start gap-4">
                <div className="w-12 h-12 rounded-full bg-gradient-to-br from-primary-400 to-primary-600 flex items-center justify-center text-white text-lg font-medium flex-shrink-0">
                  {post.author.name?.[0]?.toUpperCase() || 'U'}
                </div>
                <div>
                  <Link
                    href={`/author/${post.author.id}`}
                    className="font-semibold hover:text-primary-600 dark:hover:text-primary-400 transition-colors"
                  >
                    {post.author.name || 'Anonymous'}
                  </Link>
                  {post.author.bio && (
                    <p className="text-sm text-dark-500 dark:text-dark-400 mt-1">
                      {post.author.bio}
                    </p>
                  )}
                </div>
              </div>
            </div>

            {/* Comments */}
            <CommentSection
              slug={post.slug}
              initialComments={post.comments.map((c) => ({
                ...c,
                createdAt: c.createdAt.toISOString(),
                updatedAt: c.updatedAt.toISOString(),
              }))}
            />

            {/* Related Posts */}
            <RelatedPosts currentPostId={post.id} categoryId={post.categoryId} />
          </article>

          {/* Desktop TOC Sidebar */}
          <aside className="hidden xl:block">
            <TableOfContents content={post.content} variant="desktop" />
          </aside>
        </div>
      </div>
    </>
  );
}
