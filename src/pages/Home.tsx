import { Link } from 'react-router-dom';
import { Helmet } from 'react-helmet-async';
import PieceCard from '../components/PieceCard.tsx';
import pieces from '../data/pieces.json';
import type { Piece } from '../types/index.ts';
import './Home.css';

const featuredPieces = (pieces as Piece[]).filter((p) => p.featured);

function Home() {
  return (
    <>
      <Helmet>
        <title>Pin Rouge — Custom Red Pine Furniture</title>
        <meta
          name="description"
          content="Custom furniture crafted from red pine. Honest craft, quiet confidence. Based in Maine."
        />
      </Helmet>

      <section className="hero">
        <div className="hero-content">
          <h1 className="hero-heading">
            Pin <em>Rouge</em>
          </h1>
          <p className="hero-tagline">
            Custom furniture crafted from red pine. Honest craft, quiet confidence.
          </p>
        </div>
      </section>

      <section className="featured">
        <div className="featured-inner">
          <p className="section-label">Featured Pieces</p>
          <div className="featured-grid">
            {featuredPieces.map((piece) => (
              <PieceCard key={piece.slug} piece={piece} />
            ))}
          </div>
          <div className="featured-cta">
            <Link to="/collection" className="btn-brand">
              View Full Collection
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}

export default Home;
