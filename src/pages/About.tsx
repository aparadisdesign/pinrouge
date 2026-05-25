import { Helmet } from 'react-helmet-async';
import './About.css';

function About() {
  return (
    <>
      <Helmet>
        <title>Our Story — Pin Rouge</title>
      </Helmet>

      <div className="about-container">
        <p className="section-label">Our Story</p>

        <div className="about-section">
          <div className="about-image">
            <img src="/images/placeholder-1.svg" alt="Jim working in his Maine workshop" />
          </div>
          <div className="about-text">
            <h2 className="about-heading">Built by Hand, One Piece at a Time</h2>
            <p>
              Jim started Pin Rouge in a small workshop in northern Maine with a
              simple idea: make furniture the way it was always meant to be
              made — by hand, with honest materials, and without shortcuts.
              Every joint is cut by hand. Every surface is shaped and finished
              without power-sanding away the character of the wood.
            </p>
            <p>
              Red pine is the wood Maine grows best, and it's the wood Jim
              knows best. Decades of working with the same species means
              knowing which grain patterns to seek out, how to let a live edge
              speak for itself, and when to step back and let the wood lead.
            </p>
          </div>
        </div>

        <div className="about-section about-section-reverse">
          <div className="about-text">
            <h2 className="about-heading">Why Red Pine</h2>
            <p>
              Red pine is an underappreciated wood. It's not as fashionable as
              walnut or as precious as cherry, but it has something those woods
              rarely have: warmth. The heartwood runs from pale amber to a deep
              reddish-brown, with a grain that catches light differently at
              every angle.
            </p>
            <p>
              It's also a Maine wood — sustainably harvested from managed
              forests, with a smaller carbon footprint than imported hardwoods.
              Working with local material matters to us. The trees that become
              Pin Rouge pieces grew within a few hours of where they were made.
            </p>
          </div>
          <div className="about-image">
            <img src="/images/placeholder-2.svg" alt="Close-up of red pine grain" />
          </div>
        </div>

        <div className="about-section">
          <div className="about-image">
            <img src="/images/placeholder-3.svg" alt="Finished piece in the workshop" />
          </div>
          <div className="about-text">
            <h2 className="about-heading">The Process</h2>
            <p>
              Each piece begins with selecting the right slab or board — not
              just the right size, but the right character. From there, the
              work is methodical: rough dimensioning, hand-planing the surfaces
              flat and smooth, cutting joinery, dry-fitting, adjusting, and
              finally gluing up.
            </p>
            <p>
              The finish is always oil or oil-wax — never film finishes that
              seal the wood under plastic. Oil finishes protect the wood while
              keeping it alive to the touch, and they age gracefully,
              developing a patina that improves over decades. Every piece that
              leaves the shop has had at least three hand-rubbed coats.
            </p>
          </div>
        </div>
      </div>
    </>
  );
}

export default About;
