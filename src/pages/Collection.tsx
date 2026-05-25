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
        <title>Collection — Pin Rouge</title>
      </Helmet>

      <div className="collection-container">
        <h1 className="collection-heading">Collection</h1>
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
