import { PostGridSkeleton } from '@/components/LoadingSkeleton';
import { LoadingSkeleton } from '@/components/LoadingSkeleton';

export default function CategorySlugLoading() {
  return (
    <div className="max-w-6xl mx-auto px-4 sm:px-6 py-12">
      <LoadingSkeleton className="h-4 w-28 mb-6" />
      <div className="mb-8">
        <LoadingSkeleton className="h-10 w-48 mb-2" />
        <LoadingSkeleton className="h-4 w-40" />
      </div>
      <PostGridSkeleton count={6} />
    </div>
  );
}
