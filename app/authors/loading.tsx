export default function AuthorsLoading() {
  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
      <div className="h-10 w-52 bg-zinc-200 dark:bg-zinc-800 rounded-lg animate-pulse mb-8" />
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
        {[1, 2, 3, 4, 5, 6].map((i) => (
          <div key={i} className="bg-white dark:bg-zinc-900 rounded-lg shadow-md p-6">
            <div className="flex items-start gap-4 mb-4">
              <div className="w-20 h-20 rounded-full bg-zinc-200 dark:bg-zinc-800 animate-pulse shrink-0" />
              <div className="flex-1 pt-1">
                <div className="h-6 bg-zinc-200 dark:bg-zinc-800 rounded animate-pulse mb-2 w-3/4" />
                <div className="h-4 bg-zinc-200 dark:bg-zinc-800 rounded animate-pulse w-1/3" />
              </div>
            </div>
            <div className="space-y-2 mb-4">
              <div className="h-4 bg-zinc-200 dark:bg-zinc-800 rounded animate-pulse" />
              <div className="h-4 bg-zinc-200 dark:bg-zinc-800 rounded animate-pulse w-5/6" />
              <div className="h-4 bg-zinc-200 dark:bg-zinc-800 rounded animate-pulse w-4/6" />
            </div>
            <div className="flex justify-between">
              <div className="h-5 w-24 bg-zinc-200 dark:bg-zinc-800 rounded animate-pulse" />
              <div className="h-7 w-20 bg-zinc-200 dark:bg-zinc-800 rounded-full animate-pulse" />
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}