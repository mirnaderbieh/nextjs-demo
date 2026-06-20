export default function PublishersLoading() {
  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
      <div className="h-10 w-48 bg-zinc-200 dark:bg-zinc-800 rounded-lg animate-pulse mb-8" />
      <div className="h-12 w-96 bg-zinc-200 dark:bg-zinc-800 rounded-lg animate-pulse mb-6" />
      <div className="rounded-lg border border-zinc-200 dark:border-zinc-800 overflow-hidden">
        <div className="bg-zinc-100 dark:bg-zinc-800 px-6 py-4 flex gap-8">
          {['Name', 'Country', 'Founded', 'Books', 'Actions'].map((col) => (
            <div key={col} className="h-5 w-20 bg-zinc-200 dark:bg-zinc-700 rounded animate-pulse" />
          ))}
        </div>
        {[1, 2, 3].map((i) => (
          <div
            key={i}
            className={`px-6 py-4 flex gap-8 border-t border-zinc-200 dark:border-zinc-800 ${
              i % 2 === 0 ? 'bg-zinc-50/50 dark:bg-zinc-900/50' : ''
            }`}
          >
            <div className="h-5 w-32 bg-zinc-200 dark:bg-zinc-800 rounded animate-pulse" />
            <div className="h-5 w-28 bg-zinc-200 dark:bg-zinc-800 rounded animate-pulse" />
            <div className="h-5 w-16 bg-zinc-200 dark:bg-zinc-800 rounded animate-pulse" />
            <div className="h-7 w-20 bg-zinc-200 dark:bg-zinc-800 rounded-full animate-pulse" />
            <div className="h-5 w-16 bg-zinc-200 dark:bg-zinc-800 rounded animate-pulse" />
          </div>
        ))}
      </div>
    </div>
  );
}