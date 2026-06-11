import Link from "next/link";

interface PaginationProps {
    currentPage: number;
    totalPages: number;
    basePath: string; // e.g. "/books" or "/authors"
    searchParams: Record<string, string>; // current URL params to preserve
}

export default function Pagination({
    currentPage,
    totalPages,
    basePath,
    searchParams,
}: PaginationProps) {
    // If there is only 1 page, don't show pagination at all
    if (totalPages <= 1) return null;

    // Build a URL for a specific page number, keeping other params (like genre)
    function buildUrl(page: number) {
        const params = new URLSearchParams(searchParams);
        if (page === 1) {
            params.delete("page"); // Page 1 is the default, no need to show it in URL
        } else {
            params.set("page", String(page));
        }
        const query = params.toString();
        return query ? `${basePath}?${query}` : basePath;;
    }

    const hasPrevious = currentPage > 1;
    const hasNext = currentPage < totalPages;

    return (
        <div className="flex items-center justify-center gap-2 mt-12">
            {/* Previous button */}
            {hasPrevious ? (
                <Link
                    href={buildUrl(currentPage - 1)}
                    className="px-4 py-2 rounded-lg bg-zinc-100 dark:bg-zinc-800 text-zinc-700 dark:text-zinc-300 hover:bg-zinc-200 dark:hover:bg-zinc-700 transition-colors font-medium"
                >
                    ← Previous
                </Link>
            ) : (
                <span className="px-4 py-2 rounded-lg bg-zinc-50 dark:bg-zinc-900 text-zinc-300 dark:text-zinc-600 cursor-not-allowed font-medium">
                    ← Previous
                </span>
            )}

            {/* Page numbers */}
            <div className="flex items-center gap-1">
                {Array.from({ length: totalPages }, (_, i) => i + 1).map((page) => (
                    <Link
                        key={page}
                        href={buildUrl(page)}
                        className={`w-10 h-10 flex items-center justify-center rounded-lg font-medium text-sm transition-colors ${page === currentPage
                                ? "bg-zinc-900 dark:bg-zinc-50 text-white dark:text-zinc-900"
                                : "bg-zinc-100 dark:bg-zinc-800 text-zinc-700 dark:text-zinc-300 hover:bg-zinc-200 dark:hover:bg-zinc-700"
                            }`}
                    >
                        {page}
                    </Link>
                ))}
            </div>

            {/* Next button */}
            {hasNext ? (
                <Link
                    href={buildUrl(currentPage + 1)}
                    className="px-4 py-2 rounded-lg bg-zinc-100 dark:bg-zinc-800 text-zinc-700 dark:text-zinc-300 hover:bg-zinc-200 dark:hover:bg-zinc-700 transition-colors font-medium"
                >
                    Next →
                </Link>
            ) : (
                <span className="px-4 py-2 rounded-lg bg-zinc-50 dark:bg-zinc-900 text-zinc-300 dark:text-zinc-600 cursor-not-allowed font-medium">
                    Next →
                </span>
            )}
        </div>
    );
}
