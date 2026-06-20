export default function BooksLoading() {
  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
      <div className="h-10 w-48 bg-zinc-200 dark:bg-zinc-800 rounded-lg animate-pulse mb-8" />
      <div className="h-12 w-full bg-zinc-200 dark:bg-zinc-800 rounded-lg animate-pulse mb-8" />
      <div className="flex gap-2 mb-8">
        {[1, 2, 3, 4, 5].map((i) => (
          <div
            key={i}
            className="h-9 w-24 bg-zinc-200 dark:bg-zinc-800 rounded-full animate-pulse"
          />
        ))}
      </div>
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
        {[1, 2, 3, 4, 5, 6].map((i) => (
          <div key={i} className="bg-white dark:bg-zinc-900 rounded-lg overflow-hidden shadow-md">
            <div className="h-80 bg-zinc-200 dark:bg-zinc-800 animate-pulse" />
            <div className="p-6">
              <div className="h-6 bg-zinc-200 dark:bg-zinc-800 rounded animate-pulse mb-3 w-3/4" />
              <div className="h-4 bg-zinc-200 dark:bg-zinc-800 rounded animate-pulse mb-4 w-1/2" />
              <div className="flex justify-between">
                <div className="h-7 w-24 bg-zinc-200 dark:bg-zinc-800 rounded-full animate-pulse" />
                <div className="h-7 w-12 bg-zinc-200 dark:bg-zinc-800 rounded animate-pulse" />
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}