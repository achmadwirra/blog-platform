'use client';

import { useState } from 'react';
import { useSession } from 'next-auth/react';
import { formatDate } from '@/lib/utils';
import Link from 'next/link';
import { HiOutlineChatBubbleLeft } from 'react-icons/hi2';
import { useToast } from '@/components/Toast';

interface Comment {
  id: string;
  content: string;
  createdAt: string;
  updatedAt: string;
  user: {
    id: string;
    name: string | null;
    image: string | null;
  };
}

interface CommentSectionProps {
  slug: string;
  initialComments: Comment[];
}

export function CommentSection({ slug, initialComments }: CommentSectionProps) {
  const { data: session } = useSession();
  const [comments, setComments] = useState<Comment[]>(initialComments);
  const [content, setContent] = useState('');
  const [loading, setLoading] = useState(false);
  const { showToast } = useToast();

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!content.trim() || loading) return;

    setLoading(true);
    try {
      const res = await fetch(`/api/posts/${slug}/comments`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ content: content.trim() }),
      });

      if (res.ok) {
        const { comment } = await res.json();
        setComments([comment, ...comments]);
        setContent('');
        showToast('Comment posted successfully!', 'success');
      } else {
        showToast('Failed to post comment', 'error');
      }
    } catch (error) {
      console.error('Error posting comment:', error);
      showToast('Failed to post comment', 'error');
    } finally {
      setLoading(false);
    }
  };

  return (
    <section>
      <h2 className="text-2xl font-bold mb-6 flex items-center gap-2">
        <HiOutlineChatBubbleLeft className="w-6 h-6" />
        Comments ({comments.length})
      </h2>

      {/* Comment Form */}
      {session ? (
        <form onSubmit={handleSubmit} className="mb-8">
          <textarea
            value={content}
            onChange={(e) => setContent(e.target.value)}
            placeholder="Write a comment..."
            className="input-field min-h-[100px] resize-y mb-3"
            rows={3}
          />
          <button
            type="submit"
            disabled={loading || !content.trim()}
            className="btn-primary text-sm disabled:opacity-50 disabled:cursor-not-allowed"
          >
            {loading ? 'Posting...' : 'Post Comment'}
          </button>
        </form>
      ) : (
        <div className="card p-6 mb-8 text-center">
          <p className="text-dark-500 dark:text-dark-400 mb-3">
            Sign in to leave a comment
          </p>
          <Link href="/auth/signin" className="btn-primary text-sm inline-flex">
            Sign In
          </Link>
        </div>
      )}

      {/* Comments List */}
      <div className="space-y-4">
        {comments.map((comment) => (
          <div key={comment.id} className="card p-4">
            <div className="flex items-center gap-3 mb-2">
              <div className="w-8 h-8 rounded-full bg-gradient-to-br from-primary-400 to-primary-600 flex items-center justify-center text-white text-xs font-medium">
                {comment.user.name?.[0]?.toUpperCase() || 'U'}
              </div>
              <div>
                <span className="font-medium text-sm">
                  {comment.user.name || 'Anonymous'}
                </span>
                <span className="text-xs text-dark-500 dark:text-dark-400 ml-2">
                  {formatDate(comment.createdAt)}
                </span>
              </div>
            </div>
            <p className="text-sm text-dark-700 dark:text-dark-300 pl-11">
              {comment.content}
            </p>
          </div>
        ))}

        {comments.length === 0 && (
          <p className="text-center text-dark-500 dark:text-dark-400 py-8">
            No comments yet. Be the first to share your thoughts!
          </p>
        )}
      </div>
    </section>
  );
}
