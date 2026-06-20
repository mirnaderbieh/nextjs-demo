'use client';

import { useRouter, usePathname, useSearchParams } from 'next/navigation';

interface GenreFilterProps {
    genres: string[];
}

export default function GenreFilter({ genres }: GenreFilterProps) {
    const router = useRouter();
    const pathname = usePathname();
    const searchParams = useSearchParams();

    // Read the current genre from the URL. If nothing is there, use 'all'
    const currentGenre = searchParams.get('genre') ?? 'all';

    function handleGenreClick(genre: string) {
        // Copy all the current URL params so we don't lose the search query
        const params = new URLSearchParams(searchParams.toString());

        if (genre === 'all') {
            // If they clicked "All", remove the genre param completely
            params.delete('genre');
            // Also reset to page 1
            params.delete('page');
        } else {
            params.set('genre', genre);
            // Reset to page 1 when genre changes
            params.delete('page');
        }

        // Navigate to the new URL
        const query = params.toString();
        router.replace(query ? `${pathname}?${query}` : pathname);
    }

    return (
        <div className="mb-8">
            <div className="flex flex-wrap gap-2">
                {genres.map((genre) => (
                    <button
                        key={genre}
                        onClick={() => handleGenreClick(genre)}
                        className={`px-4 py-2 rounded-full text-sm font-medium transition-colors ${currentGenre === genre
                                ? 'bg-zinc-900 dark:bg-zinc-50 text-white dark:text-zinc-900'
                                : 'bg-zinc-100 dark:bg-zinc-800 text-zinc-700 dark:text-zinc-300 hover:bg-zinc-200 dark:hover:bg-zinc-700'
                            }`}
                    >
                        {genre === 'all' ? 'All Genres' : genre}
                    </button>
                ))}
            </div>
        </div>
    );
}