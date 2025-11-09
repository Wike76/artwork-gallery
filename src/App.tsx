import { useState } from 'react';
import Header from './components/Header';
import CategoryFilter from './components/CategoryFilter';
import ArtworkGrid from './components/ArtworkGrid';
import { artworks } from './data/artworks';
import type { Category } from './types';

function App() {
  const [selectedCategory, setSelectedCategory] = useState<Category>('all');

  const filteredArtworks = selectedCategory === 'all'
    ? artworks
    : artworks.filter(artwork => artwork.category === selectedCategory);

  return (
    <div className="min-h-screen bg-white dark:bg-[#101922] font-serif transition-colors duration-300">
      <div className="flex flex-col min-h-screen">
        <Header />
        <CategoryFilter
          selectedCategory={selectedCategory}
          onCategoryChange={setSelectedCategory}
        />
        <main className="flex-grow">
          <div className="container mx-auto px-4 py-6">
            <ArtworkGrid artworks={filteredArtworks} />
          </div>
        </main>
      </div>
    </div>
  );
}

export default App;
