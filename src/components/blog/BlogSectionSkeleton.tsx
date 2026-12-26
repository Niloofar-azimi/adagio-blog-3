interface BlogSectionSkeletonProps {
  title: string;
}

export default function BlogSectionSkeleton({
  title,
}: BlogSectionSkeletonProps) {
  return (
    <section>
      <h2 className="text-[var(--color-primary)]">{title}</h2>

      <div className="space-y-3">
        <div className="h-5 w-3/4 animate-pulse rounded bg-[var(--color-secondary)]" />
        <div className="h-5 w-1/2 animate-pulse rounded bg-[var(--color-secondary)]" />
        <div className="h-5 w-2/3 animate-pulse rounded bg-[var(--color-secondary)]" />
      </div>
    </section>
  );
}
