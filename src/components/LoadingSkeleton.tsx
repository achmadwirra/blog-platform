'use client';

export function LoadingSkeleton({ className = '' }: { className?: string }) {
  return (
    <div className={`animate-pulse bg-dark-200 dark:bg-dark-800 rounded-lg ${className}`} />
  );
}

export function PostCardSkeleton() {
  return (
    <div className="card overflow-hidden">
      <LoadingSkeleton className="h-48 rounded-none rounded-t-xl" />
      <div className="p-6 space-y-3">
        <div className="flex gap-2">
          <LoadingSkeleton className="h-6 w-20 rounded-full" />
          <LoadingSkeleton className="h-6 w-16 rounded-full" />
        </div>
        <LoadingSkeleton className="h-6 w-3/4" />
        <LoadingSkeleton className="h-4 w-full" />
        <LoadingSkeleton className="h-4 w-5/6" />
        <div className="flex items-center justify-between pt-2">
          <div className="flex items-center gap-2">
            <LoadingSkeleton className="h-6 w-6 rounded-full" />
            <LoadingSkeleton className="h-4 w-20" />
          </div>
          <LoadingSkeleton className="h-4 w-16" />
        </div>
      </div>
    </div>
  );
}

export function PostGridSkeleton({ count = 6 }: { count?: number }) {
  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
      {Array.from({ length: count }).map((_, i) => (
        <PostCardSkeleton key={i} />
      ))}
    </div>
  );
}

export function BlogPostSkeleton() {
  return (
    <div className="max-w-4xl mx-auto px-4 sm:px-6 py-12 animate-pulse">
      <LoadingSkeleton className="h-4 w-24 mb-8" />
      <div className="space-y-4 mb-8">
        <div className="flex gap-2">
          <LoadingSkeleton className="h-6 w-20 rounded-full" />
          <LoadingSkeleton className="h-6 w-16 rounded-full" />
        </div>
        <LoadingSkeleton className="h-12 w-3/4" />
        <LoadingSkeleton className="h-12 w-1/2" />
        <div className="flex items-center gap-4">
          <LoadingSkeleton className="h-8 w-8 rounded-full" />
          <LoadingSkeleton className="h-4 w-24" />
          <LoadingSkeleton className="h-4 w-28" />
          <LoadingSkeleton className="h-4 w-20" />
        </div>
      </div>
      <LoadingSkeleton className="h-64 sm:h-96 rounded-2xl mb-8" />
      <div className="space-y-4">
        <LoadingSkeleton className="h-4 w-full" />
        <LoadingSkeleton className="h-4 w-full" />
        <LoadingSkeleton className="h-4 w-5/6" />
        <LoadingSkeleton className="h-4 w-full" />
        <LoadingSkeleton className="h-4 w-3/4" />
        <LoadingSkeleton className="h-8 w-1/3 mt-6" />
        <LoadingSkeleton className="h-4 w-full" />
        <LoadingSkeleton className="h-4 w-full" />
        <LoadingSkeleton className="h-4 w-2/3" />
      </div>
    </div>
  );
}

export function CategoryCardSkeleton() {
  return (
    <div className="card p-8 text-center animate-pulse">
      <LoadingSkeleton className="w-12 h-12 mx-auto mb-4 rounded-xl" />
      <LoadingSkeleton className="h-6 w-24 mx-auto mb-2" />
      <LoadingSkeleton className="h-4 w-16 mx-auto" />
    </div>
  );
}

export function DashboardSkeleton() {
  return (
    <div className="max-w-6xl mx-auto px-4 sm:px-6 py-12 animate-pulse">
      <div className="flex items-center justify-between mb-8">
        <div>
          <LoadingSkeleton className="h-8 w-40 mb-2" />
          <LoadingSkeleton className="h-4 w-56" />
        </div>
        <LoadingSkeleton className="h-10 w-28 rounded-lg" />
      </div>
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 mb-8">
        {Array.from({ length: 4 }).map((_, i) => (
          <div key={i} className="card p-6">
            <div className="flex items-center gap-3">
              <LoadingSkeleton className="w-10 h-10 rounded-lg" />
              <div>
                <LoadingSkeleton className="h-7 w-12 mb-1" />
                <LoadingSkeleton className="h-3 w-16" />
              </div>
            </div>
          </div>
        ))}
      </div>
      <div className="card overflow-hidden">
        <div className="p-6 border-b border-dark-200 dark:border-dark-800">
          <LoadingSkeleton className="h-6 w-28" />
        </div>
        {Array.from({ length: 4 }).map((_, i) => (
          <div key={i} className="p-6 border-b border-dark-200 dark:border-dark-800 last:border-0">
            <div className="flex items-center justify-between">
              <div className="flex-1">
                <LoadingSkeleton className="h-5 w-2/3 mb-2" />
                <LoadingSkeleton className="h-3 w-1/3" />
              </div>
              <div className="flex gap-2">
                <LoadingSkeleton className="h-8 w-16 rounded-lg" />
                <LoadingSkeleton className="h-8 w-16 rounded-lg" />
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

export function AuthorSkeleton() {
  return (
    <div className="max-w-6xl mx-auto px-4 sm:px-6 py-12 animate-pulse">
      <div className="text-center mb-12">
        <LoadingSkeleton className="w-20 h-20 mx-auto mb-4 rounded-full" />
        <LoadingSkeleton className="h-8 w-40 mx-auto mb-2" />
        <LoadingSkeleton className="h-4 w-64 mx-auto mb-2" />
        <LoadingSkeleton className="h-3 w-24 mx-auto" />
      </div>
      <PostGridSkeleton count={3} />
    </div>
  );
}

export function SearchSkeleton() {
  return (
    <div className="max-w-6xl mx-auto px-4 sm:px-6 py-12 animate-pulse">
      <div className="max-w-2xl mx-auto text-center mb-12">
        <LoadingSkeleton className="h-10 w-32 mx-auto mb-4" />
        <LoadingSkeleton className="h-4 w-48 mx-auto mb-8" />
        <LoadingSkeleton className="h-12 w-full rounded-lg" />
      </div>
    </div>
  );
}
