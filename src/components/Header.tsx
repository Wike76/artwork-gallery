import { Search } from 'lucide-react';

export default function Header() {
  return (
    <header className="sticky top-0 z-10 bg-white/80 dark:bg-[#101922]/80 backdrop-blur-sm transition-colors duration-300">
      <div className="container mx-auto px-4">
        <div className="flex items-center justify-between py-4">
          <div className="w-10"></div>
          <h1 className="text-xl font-bold text-gray-900 dark:text-white text-center">
            Art Gallery
          </h1>
          <button
            className="text-gray-900 dark:text-white hover:opacity-70 transition-opacity"
            aria-label="Search"
          >
            <Search size={24} />
          </button>
        </div>
      </div>
    </header>
  );
}
