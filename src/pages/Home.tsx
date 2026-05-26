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
        <title>Pin Rouge — Reclaimed-Wood Furniture from Northern Maine</title>
        <meta
          name="description"
          content="Custom furniture and rough-sawn lumber crafted from reclaimed timber harvested in the North Maine Woods. Dining tables, coffee tables, benches, live-edge slabs, and more — made to order in Soldier Pond, ME by Desjardins Logging."
        />
      </Helmet>

      <section className="hero">
        <div className="hero-content">
          <h1 className="hero-heading">
            Pin <em>Rouge</em>
          </h1>
          <p className="hero-tagline">
            Custom furniture and reclaimed lumber from the North Maine Woods —
            four generations of logging brought to life in the workshop.
          </p>
          <div className="hero-cta-row">
            <Link to="/collection" className="btn-brand">See the Collection</Link>
            <Link to="/about" className="btn-ghost">Our Story</Link>
          </div>
        </div>
      </section>

      <section className="heritage-strip" aria-label="Key facts about Pin Rouge">
        <div className="heritage-inner">
          <div className="heritage-item">
            <span className="heritage-value">4</span>
            <span className="heritage-label">Generations of logging</span>
          </div>
          <div className="heritage-divider" aria-hidden="true" />
          <div className="heritage-item">
            <span className="heritage-value">Fort Kent, ME</span>
            <span className="heritage-label">North Maine Woods</span>
          </div>
          <div className="heritage-divider" aria-hidden="true" />
          <div className="heritage-item">
            <span className="heritage-value">100%</span>
            <span className="heritage-label">Reclaimed &amp; salvage timber</span>
          </div>
          <div className="heritage-divider" aria-hidden="true" />
          <div className="heritage-item">
            <span className="heritage-value">Made to Order</span>
            <span className="heritage-label">Custom sizing available</span>
          </div>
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

      <section className="story-teaser">
        <div className="story-teaser-inner">
          <p className="section-label">The Story Behind the Wood</p>
          <h2 className="story-teaser-heading">
            Where the North Maine Woods Meet the Workshop
          </h2>
          <p className="story-teaser-body">
            Just five miles south of Fort Kent on the Canadian border, the Desjardins family
            has logged the North Maine Woods for four generations. When storms, insects, or
            fire devastate a forest, most of that timber goes to waste — commercial mills
            won't take salvage wood. Pin Rouge was founded to change that: turning reclaimed
            and salvage-harvested timber into furniture and lumber worth keeping for a lifetime.
          </p>
          <Link to="/about" className="btn-secondary">
            Read the Full Story
          </Link>
        </div>
      </section>
    </>
  );
}

export default Home;
