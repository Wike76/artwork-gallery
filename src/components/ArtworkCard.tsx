import type { Artwork } from '../types';

interface ArtworkCardProps {
  artwork: Artwork;
}

export default function ArtworkCard({ artwork }: ArtworkCardProps) {
  return (
    <div className="group cursor-pointer">
      <div className="bg-gray-100 dark:bg-gray-800 rounded-lg overflow-hidden p-3 transition-colors duration-300">
        <img
          alt={artwork.title}
          className="w-full h-auto object-cover aspect-[3/4] transition-transform duration-300 group-hover:scale-105"
          src={artwork.imageUrl}
          loading="lazy"
        />
      </div>
      <div className="pt-3 text-gray-800 dark:text-gray-200 transition-colors duration-300">
        <h3 className="font-bold text-base">{artwork.title}</h3>
        <p className="text-sm">{artwork.artist}</p>
        <p className="text-sm text-gray-600 dark:text-gray-400">
          {artwork.dimensions}
        </p>
        <p className="font-bold text-base mt-1">
          € {artwork.price.toLocaleString('it-IT')}
        </p>
      </div>
    </div>
  );
}
