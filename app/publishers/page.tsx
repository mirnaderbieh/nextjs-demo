import Link from 'next/link';
import { getAllPublishers, getBooksByPublisherId } from '@/lib/data';

interface PublishersPageProps {
  searchParams: Promise<{
    sort?: string;
    dir?: string;
    search?: string;
  }>;
}

export default async function PublishersPage({ searchParams }: PublishersPageProps) {
  const resolvedParams = await searchParams;

  const sort = resolvedParams.sort ?? 'name';
  const dir = resolvedParams.dir ?? 'asc';
  const search = resolvedParams.search ?? '';

  const allPublishers = getAllPublishers();

  const filtered = allPublishers.filter(
    (publisher) =>
      publisher.name.toLowerCase().includes(search.toLowerCase()) ||
      publisher.country.toLowerCase().includes(search.toLowerCase())
  );

  const sorted = [...filtered].sort((a, b) => {
    let valA: string | number = a.name;
    let valB: string | number = b.name;

    if (sort === 'country') {
      valA = a.country;
      valB = b.country;
    }

    if (sort === 'founded') {
      valA = a.foundedYear;
      valB = b.foundedYear;
    }

    if (sort === 'books') {
      valA = getBooksByPublisherId(a.id).length;
      valB = getBooksByPublisherId(b.id).length;
    }

    if (valA < valB) return dir === 'asc' ? -1 : 1;
    if (valA > valB) return dir === 'asc' ? 1 : -1;
    return 0;
  });

  function sortUrl(column: string) {
    const newDir = sort === column && dir === 'asc' ? 'desc' : 'asc';
    const params = new URLSearchParams();
    params.set('sort', column);
    params.set('dir', newDir);
    if (search) params.set('search', search);
    return `/publishers?${params.toString()}`;
  }

  function sortArrow(column: string) {
    if (sort !== column) return ' ↕';
    return dir === 'asc' ? ' ↑' : ' ↓';
  }

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
      <h1 className="text-4xl font-bold text-zinc-900 dark:text-zinc-50 mb-8">
        Publishers
      </h1>

      <div className="mb-6">
        <form method="get" className="space-y-3">
          <input
            type="text"
            name="search"
            defaultValue={search}
            placeholder="Filter by name or country..."
            className="w-full max-w-md px-4 py-3 rounded-lg border border-zinc-300 dark:border-zinc-700 bg-white dark:bg-zinc-900 text-zinc-900 dark:text-zinc-50 focus:outline-none focus:ring-2 focus:ring-zinc-500"
          />
          <input type="hidden" name="sort" value={sort} />
          <input type="hidden" name="dir" value={dir} />
        </form>
      </div>

      <p className="text-sm text-zinc-600 dark:text-zinc-400 mb-4">
        Showing {sorted.length} {sorted.length === 1 ? 'publisher' : 'publishers'}
      </p>

      <div className="overflow-x-auto rounded-lg border border-zinc-200 dark:border-zinc-800">
        <table className="w-full text-left">
          <thead className="bg-zinc-100 dark:bg-zinc-800">
            <tr>
              <th className="px-6 py-4">
                <Link href={sortUrl('name')} className="font-semibold text-zinc-900 dark:text-zinc-50 hover:text-zinc-600 dark:hover:text-zinc-300">
                  Name{sortArrow('name')}
                </Link>
              </th>
              <th className="px-6 py-4">
                <Link href={sortUrl('country')} className="font-semibold text-zinc-900 dark:text-zinc-50 hover:text-zinc-600 dark:hover:text-zinc-300">
                  Country{sortArrow('country')}
                </Link>
              </th>
              <th className="px-6 py-4">
                <Link href={sortUrl('founded')} className="font-semibold text-zinc-900 dark:text-zinc-50 hover:text-zinc-600 dark:hover:text-zinc-300">
                  Founded{sortArrow('founded')}
                </Link>
              </th>
              <th className="px-6 py-4">
                <Link href={sortUrl('books')} className="font-semibold text-zinc-900 dark:text-zinc-50 hover:text-zinc-600 dark:hover:text-zinc-300">
                  Books{sortArrow('books')}
                </Link>
              </th>
              <th className="px-6 py-4 font-semibold text-zinc-900 dark:text-zinc-50">
                Actions
              </th>
            </tr>
          </thead>
          <tbody>
            {sorted.map((publisher, index) => {
              const bookCount = getBooksByPublisherId(publisher.id).length;

              return (
                <tr
                  key={publisher.id}
                  className={`border-t border-zinc-200 dark:border-zinc-800 hover:bg-zinc-50 dark:hover:bg-zinc-900 transition-colors ${
                    index % 2 === 0 ? '' : 'bg-zinc-50/50 dark:bg-zinc-900/50'
                  }`}
                >
                  <td className="px-6 py-4 font-medium text-zinc-900 dark:text-zinc-50">
                    {publisher.name}
                  </td>
                  <td className="px-6 py-4 text-zinc-600 dark:text-zinc-400">
                    {publisher.country}
                  </td>
                  <td className="px-6 py-4 text-zinc-600 dark:text-zinc-400">
                    {publisher.foundedYear}
                  </td>
                  <td className="px-6 py-4">
                    <span className="bg-zinc-100 dark:bg-zinc-800 text-zinc-700 dark:text-zinc-300 px-3 py-1 rounded-full text-sm font-medium">
                      {bookCount} {bookCount === 1 ? 'book' : 'books'}
                    </span>
                  </td>
                  <td className="px-6 py-4">
                    <Link
                      href={`/publishers/${publisher.id}`}
                      className="text-sm font-medium text-zinc-900 dark:text-zinc-50 hover:text-zinc-600 dark:hover:text-zinc-300 underline"
                    >
                      View →
                    </Link>
                  </td>
                </tr>
              );
            })}
          </tbody>
        </table>

        {sorted.length === 0 && (
          <div className="text-center py-12 text-zinc-600 dark:text-zinc-400">
            No publishers found matching your search.
          </div>
        )}
      </div>
    </div>
  );
}