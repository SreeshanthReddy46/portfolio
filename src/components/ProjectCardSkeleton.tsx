import Skeleton from "./Skeleton";

interface ProjectCardSkeletonProps {
  desktop?: boolean;
}

export default function ProjectCardSkeleton({ desktop = false }: ProjectCardSkeletonProps) {
  if (desktop) {
    return (
      <div
        className="
          w-[45vw] h-[55vh] flex-shrink-0 mx-8 relative
          rounded-3xl border border-foreground/15 dark:border-white/10
          overflow-hidden bg-foreground/[0.02] dark:bg-white/[0.02]
        "
      >
        {/* Main Background Image Skeleton */}
        <Skeleton className="w-full h-full" />

        {/* Dynamic Spotlight Cover (simulated shimmer) */}
        <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/5 to-transparent -translate-x-full animate-shimmer" />

        {/* Glassmorphic Drawer Skeleton */}
        <div className="
          absolute bottom-0 left-0 right-0 p-6 md:p-8
          bg-black/40 dark:bg-black/60 border-t border-white/10
          backdrop-blur-md flex justify-between items-end
        ">
          <div className="max-w-md w-full flex flex-col gap-2">
            <div className="flex items-center gap-3">
              <Skeleton className="h-3 w-10 bg-white/20" />
              <div className="w-1.5 h-1.5 rounded-full bg-white/20 animate-pulse" />
              <Skeleton className="h-3 w-24 bg-white/20" />
            </div>
            
            <Skeleton className="h-8 w-2/3 mt-2 bg-white/25" />
            
            <div className="flex gap-2 mt-3">
              <Skeleton className="h-5 w-16 rounded-full bg-white/20" />
              <Skeleton className="h-5 w-20 rounded-full bg-white/20" />
              <Skeleton className="h-5 w-14 rounded-full bg-white/20" />
            </div>
          </div>
          
          {/* Action Circle Placeholder */}
          <Skeleton className="w-12 h-12 rounded-full bg-white/20 flex-shrink-0" />
        </div>
      </div>
    );
  }

  // Mobile View Skeleton
  return (
    <div
      className="
        flex flex-col rounded-3xl overflow-hidden
        border border-foreground/15 dark:border-white/10
        bg-foreground/[0.02] dark:bg-white/[0.02] w-full aspect-[4/3] relative
      "
    >
      {/* Background Image Skeleton */}
      <Skeleton className="w-full h-full" />

      {/* Glassmorphic Info Overlay */}
      <div className="absolute bottom-0 left-0 right-0 p-5 bg-black/40 backdrop-blur-sm border-t border-white/5 flex justify-between items-end">
        <div className="w-full flex flex-col gap-2">
          <div className="flex items-center gap-2">
            <Skeleton className="h-3.5 w-8 bg-white/20" />
            <div className="w-1 h-1 rounded-full bg-white/20" />
            <Skeleton className="h-3.5 w-20 bg-white/20" />
          </div>
          <Skeleton className="h-6 w-1/2 bg-white/25 mt-1" />
        </div>
        
        {/* Mobile Action Circle Placeholder */}
        <Skeleton className="w-9 h-9 rounded-full bg-white/20 flex-shrink-0" />
      </div>
    </div>
  );
}
