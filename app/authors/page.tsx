import Link from 'next/link';
import Image from 'next/image';
import { getAllAuthors, getBooksByAuthorId } from '@/lib/data';
import Pagination from '@/components/Pagination';

const PAGE_SIZE = 6;

interface AuthorsPageProps {
  searchParams: Promise<{ page?: string }>;
}

export default async function AuthorsPage({ searchParams }: AuthorsPageProps) {
  const resolvedParams = await searchParams;
  const authors = getAllAuthors();
  const currentPage = Number(resolvedParams.page ?? '1');
  const totalPages = Math.ceil(authors.length / PAGE_SIZE);
  const start = (currentPage - 1) * PAGE_SIZE;
  const authorsForThisPage = authors.slice(start, start + PAGE_SIZE);

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
      <h1 className="text-4xl font-bold text-zinc-900 dark:text-zinc-50 mb-8">
        All Authors
      </h1>
      
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
        {authorsForThisPage.map((author) => {
          const bookCount = getBooksByAuthorId(author.id).length;
          
          return (
            <Link 
              key={author.id} 
              href={`/authors/${author.id}`}
              className="bg-white dark:bg-zinc-900 rounded-lg shadow-md overflow-hidden hover:shadow-xl transition-shadow duration-300"
            >
              <div className="p-6">
                <div className="flex items-start gap-4 mb-4">
                  <div className="relative w-20 h-20 rounded-full overflow-hidden bg-zinc-200 dark:bg-zinc-800 shrink-0">
                    <Image
                      src={author.imageUrl}
                      alt={author.name}
                      fill
                      className="object-cover"
                    />
                  </div>
                  <div className="flex-1">
                    <h2 className="text-2xl font-semibold text-zinc-900 dark:text-zinc-50 mb-1">
                      {author.name}
                    </h2>
                    <p className="text-sm text-zinc-500 dark:text-zinc-500">
                      {author.nationality}
                    </p>
                  </div>
                </div>
                
                <p className="text-zinc-700 dark:text-zinc-300 mb-4 line-clamp-3">
                  {author.bio}
                </p>
                
                <div className="flex items-center justify-between text-sm">
                  <span className="text-zinc-600 dark:text-zinc-400">
                    Born: {author.birthYear}
                  </span>
                  <span className="bg-zinc-100 dark:bg-zinc-800 px-3 py-1 rounded-full text-zinc-700 dark:text-zinc-300">
                    {bookCount} {bookCount === 1 ? 'book' : 'books'}
                  </span>
                </div>
              </div>
            </Link>
          );
        })}
      </div>

      <Pagination
        currentPage={currentPage}
        totalPages={totalPages}
        basePath="/authors"
        searchParams={{}}
      />
    </div>
  );
}
