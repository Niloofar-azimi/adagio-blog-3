
export default function Loading() {
  return (
    <main
      dir="rtl"
      className="min-h-screen bg-[var(--color-background)] px-4 py-20"
    >
      <div className="mx-auto max-w-5xl animate-pulse space-y-8">
        <div className="h-4 w-40 rounded bg-gray-300" />

        <div className="space-y-3">
          <div className="h-10 w-3/4 rounded bg-gray-300" />
          <div className="h-10 w-1/2 rounded bg-gray-300" />
        </div>

        <div className="h-80 w-full rounded-2xl bg-gray-300" />

        <div className="space-y-4">
          <div className="h-5 w-full rounded bg-gray-300" />
          <div className="h-5 w-full rounded bg-gray-300" />
          <div className="h-5 w-4/5 rounded bg-gray-300" />
        </div>
      </div>
    </main>
  );
}
