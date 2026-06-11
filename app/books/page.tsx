import { getAllBooks, getAllAuthors } from '@/lib/data';
import BooksClient from '@/components/BooksClient';
import Pagination from '@/components/Pagination';

const PAGE_SIZE = 6; // Show 6 books per page

interface BooksPageProps {
  searchParams: Promise<{ page?: string; genre?: string }>;
}

export default async function BooksPage({ searchParams }: BooksPageProps) {
  // In Next.js 15+, searchParams is a Promise — we must await it
  const resolvedParams = await searchParams;

  const allBooks = getAllBooks();
  const allAuthors = getAllAuthors();

  // Figure out which page we are on. Default to page 1.
  const currentPage = Number(resolvedParams.page ?? '1');

  // Filter books by genre first (if a genre is selected)
  const genre = resolvedParams.genre;
  const filteredByGenre = genre
    ? allBooks.filter((book) => book.genre === genre)
    : allBooks;

  // Calculate total pages
  const totalPages = Math.ceil(filteredByGenre.length / PAGE_SIZE);

  // Slice the array to get only this page's books
  const start = (currentPage - 1) * PAGE_SIZE;
  const booksForThisPage = filteredByGenre.slice(start, start + PAGE_SIZE);

  return (
    <>
      <BooksClient initialBooks={booksForThisPage} authors={allAuthors} allBooks={allBooks} />
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pb-12">
        <Pagination
          currentPage={currentPage}
          totalPages={totalPages}
          basePath="/books"
          searchParams={Object.fromEntries(
            Object.entries(resolvedParams).filter(([, v]) => v !== undefined)
          ) as Record<string, string>}
        />
      </div>
    </>
  );
}