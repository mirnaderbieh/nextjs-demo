import Link from 'next/link';
import { cookies } from 'next/headers';

export default async function Navigation() {
  const cookieStore = await cookies();
  const isLoggedIn = cookieStore.has('auth-token');

  return (
    <nav className="bg-zinc-900 text-white shadow-lg">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-16">
          <div className="flex items-center">
            <Link href="/" className="text-xl font-bold hover:text-zinc-300 transition-colors">
              📚 BookHub
            </Link>
          </div>
          <div className="flex space-x-8">
            <Link 
              href="/" 
              className="hover:text-zinc-300 transition-colors font-medium"
            >
              Home
            </Link>
            <Link 
              href="/books" 
              className="hover:text-zinc-300 transition-colors font-medium"
            >
              Books
            </Link>
            <Link 
              href="/authors" 
              className="hover:text-zinc-300 transition-colors font-medium"
            >
              Authors
            </Link>
            <Link 
              href="/publishers" 
              className="hover:text-zinc-300 transition-colors font-medium"
            >
              Publishers
            </Link>

            {isLoggedIn ? (
              <a
                href="/api/auth/logout"
                className="text-zinc-300 hover:text-white transition-colors font-medium border border-zinc-600 px-3 py-1 rounded-lg hover:border-zinc-400"
              >
                Sign out
              </a>
            ) : (
              <Link
                href="/login"
                className="bg-white text-zinc-900 px-3 py-1 rounded-lg font-medium hover:bg-zinc-200 transition-colors"
              >
                Sign in
              </Link>
            )}
          </div>
        </div>
      </div>
    </nav>
  );
}
