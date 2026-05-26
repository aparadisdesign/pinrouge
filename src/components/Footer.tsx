import './Footer.css';

function Footer() {
  return (
    <footer className="footer">
      <p className="footer-brand">Pin Rouge</p>
      <p className="footer-sub">
        Reclaimed-wood furniture &amp; lumber · Soldier Pond, Maine · by Desjardins Logging
      </p>
      <p className="footer-copy">&copy; {new Date().getFullYear()} Pin Rouge. All rights reserved.</p>
    </footer>
  );
}

export default Footer;
