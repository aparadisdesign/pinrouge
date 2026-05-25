import { Link, useParams } from 'react-router-dom';
import { Helmet } from 'react-helmet-async';
import ImageGallery from '../components/ImageGallery.tsx';
import pieces from '../data/pieces.json';
import type { Piece } from '../types/index.ts';
import './PieceDetail.css';

const allPieces = pieces as Piece[];

function PieceDetail() {
  const { slug } = useParams<{ slug: string }>();
  const piece = allPieces.find((p) => p.slug === slug);

  if (!piece) {
    return (
      <div className="piece-detail-not-found">
        <Helmet>
          <title>Piece Not Found — Pin Rouge</title>
        </Helmet>
        <h1>Piece not found</h1>
        <p>We couldn't find what you were looking for.</p>
        <Link to="/collection" className="btn-brand">Back to Collection</Link>
      </div>
    );
  }

  const formattedPrice = piece.price
    ? `$${piece.price.toLocaleString()}`
    : null;

  const statusLabel =
    piece.status === 'made-to-order'
      ? 'Made to Order'
      : piece.status === 'sold'
      ? 'Sold'
      : null;

  return (
    <>
      <Helmet>
        <title>{piece.name} — Pin Rouge</title>
      </Helmet>

      <div className="piece-detail-container">
        <div className="piece-detail-grid">
          <div className="piece-detail-gallery">
            <ImageGallery images={piece.images} />
          </div>

          <div className="piece-detail-info">
            {statusLabel && (
              <span className="piece-detail-badge">{statusLabel}</span>
            )}

            <h1 className="piece-detail-name">{piece.name}</h1>

            <p className="piece-detail-price">
              {formattedPrice ?? 'Contact for pricing'}
            </p>

            <p className="piece-detail-details">{piece.details}</p>

            <p className="piece-detail-dimensions">{piece.dimensions}</p>

            <Link
              to={`/contact?piece=${piece.slug}`}
              className="btn-brand piece-detail-cta"
            >
              Inquire About This Piece
            </Link>
          </div>
        </div>
      </div>
    </>
  );
}

export default PieceDetail;
