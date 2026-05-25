export interface Piece {
  slug: string;
  name: string;
  category: string;
  price: number | null;
  description: string;
  details: string;
  dimensions: string;
  images: string[];
  featured: boolean;
  status: "available" | "sold" | "made-to-order";
}
