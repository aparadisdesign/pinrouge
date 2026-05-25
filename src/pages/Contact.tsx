import { useSearchParams } from 'react-router-dom';
import { Helmet } from 'react-helmet-async';
import InquiryForm from '../components/InquiryForm.tsx';
import pieces from '../data/pieces.json';
import type { Piece } from '../types/index.ts';
import './Contact.css';

const allPieces = pieces as Piece[];

function Contact() {
  const [searchParams] = useSearchParams();
  const pieceSlug = searchParams.get('piece');
  const piece = pieceSlug ? allPieces.find((p) => p.slug === pieceSlug) : null;

  return (
    <>
      <Helmet>
        <title>Contact — Pin Rouge</title>
      </Helmet>

      <div className="contact-container">
        <p className="section-label">Get in Touch</p>

        <div className="contact-header">
          <h1 className="contact-heading">Let's Talk About Your Project</h1>
          <p className="contact-subtitle">
            Every piece starts with a conversation. Tell us what you're looking for.
          </p>
        </div>

        <div className="contact-grid">
          <div className="contact-form-col">
            <InquiryForm pieceName={piece?.name} />
          </div>

          <aside className="contact-info-col">
            <div className="contact-info">
              <p className="contact-info-name">Jim Desjardins</p>
              <p className="contact-info-business">Pin Rouge</p>
              <p className="contact-info-location">Maine</p>

              <ul className="contact-info-list">
                <li>
                  <a href="mailto:info@pinrouge.com">info@pinrouge.com</a>
                </li>
                <li>
                  <a href="tel:+12075550000">(207) 555-0000</a>
                </li>
              </ul>
            </div>

            <div className="contact-info-image">
              <img src="/images/placeholder-1.svg" alt="Pin Rouge workshop" />
            </div>
          </aside>
        </div>
      </div>
    </>
  );
}

export default Contact;
