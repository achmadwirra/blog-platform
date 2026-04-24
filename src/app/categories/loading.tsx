import { CategoryCardSkeleton } from '@/components/LoadingSkeleton';
import { LoadingSkeleton } from '@/components/LoadingSkeleton';

export default function CategoriesLoading() {
  return (
    <div className="max-w-6xl mx-auto px-4 sm:px-6 py-12">
      <div className="mb-8">
        <LoadingSkeleton className="h-10 w-40 mb-2" />
        <LoadingSkeleton className="h-4 w-64" />
      </div>
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
        {Array.from({ length: 6 }).map((_, i) => (
          <CategoryCardSkeleton key={i} />
        ))}
      </div>
    </div>
  );
}
