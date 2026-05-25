import { Link } from 'react-router-dom';
import type { Piece } from '../types/index.ts';
import './PieceCard.css';

function PieceCard({ piece }: { piece: Piece }) {
  const formattedPrice = piece.price
    ? `$${piece.price.toLocaleString()}`
    : 'Contact for pricing';

  return (
    <Link to={`/collection/${piece.slug}`} className="piece-card">
      <div className="piece-card-image">
        <img src={piece.images[0]} alt={piece.name} />
        {piece.status !== 'available' && (
          <span className="piece-card-badge">
            {piece.status === 'made-to-order' ? 'Made to Order' : 'Sold'}
          </span>
        )}
      </div>
      <div className="piece-card-body">
        <h3 className="piece-card-name">{piece.name}</h3>
        <p className="piece-card-price">{formattedPrice}</p>
      </div>
    </Link>
  );
}

export default PieceCard;
