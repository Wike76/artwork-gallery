export type Category = 'all' | 'abstract' | 'landscape' | 'portrait';

export interface Artwork {
  id: string;
  title: string;
  artist: string;
  dimensions: string;
  price: number;
  imageUrl: string;
  category: Category;
}
