import { useState } from 'react';
import { Helmet } from 'react-helmet-async';
import PieceCard from '../components/PieceCard.tsx';
import FilterBar from '../components/FilterBar.tsx';
import pieces from '../data/pieces.json';
import type { Piece } from '../types/index.ts';
import './Collection.css';

const allPieces = pieces as Piece[];
const categories = Array.from(new Set(allPieces.map((p) => p.category)));

function Collection() {
  const [activeFilter, setActiveFilter] = useState('all');

  const filtered =
    activeFilter === 'all'
      ? allPieces
      : allPieces.filter((p) => p.category === activeFilter);

  return (
    <>
      <Helmet>
        <title>Collection — Pin Rouge | Reclaimed-Wood Furniture, Northern Maine</title>
        <meta
          name="description"
          content="Browse Pin Rouge's made-to-order furniture: dining tables, coffee tables, end tables, benches, kitchen islands, and countertops — all crafted from reclaimed and salvage-harvested timber from the North Maine Woods."
        />
      </Helmet>

      <div className="collection-container">
        <h1 className="collection-heading">Collection</h1>
        <p className="collection-intro">
          Every piece is made to order from reclaimed and salvage-harvested timber sourced
          through Desjardins Logging in Soldier Pond, northern Maine. Custom sizing is
          available on all pieces — contact us to discuss your project.
        </p>
        <FilterBar
          categories={categories}
          active={activeFilter}
          onChange={setActiveFilter}
        />
        <div className="collection-grid">
          {filtered.map((piece) => (
            <PieceCard key={piece.slug} piece={piece} />
          ))}
        </div>
      </div>
    </>
  );
}

export default Collection;
