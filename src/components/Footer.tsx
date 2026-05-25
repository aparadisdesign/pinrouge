import './Footer.css';

function Footer() {
  return (
    <footer className="footer">
      <p className="footer-brand">Pin Rouge — Handcrafted in Maine</p>
      <p className="footer-copy">&copy; {new Date().getFullYear()} Pin Rouge. All rights reserved.</p>
    </footer>
  );
}

export default Footer;
