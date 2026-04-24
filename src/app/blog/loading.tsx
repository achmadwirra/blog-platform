import { PostGridSkeleton } from '@/components/LoadingSkeleton';
import { LoadingSkeleton } from '@/components/LoadingSkeleton';

export default function BlogLoading() {
  return (
    <div className="max-w-6xl mx-auto px-4 sm:px-6 py-12">
      <div className="mb-8">
        <LoadingSkeleton className="h-10 w-24 mb-2" />
        <LoadingSkeleton className="h-4 w-80" />
      </div>
      <PostGridSkeleton count={9} />
    </div>
  );
}
