import { useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import './Nav.css';

function Nav() {
  const [menuOpen, setMenuOpen] = useState(false);
  const location = useLocation();

  function isActive(path: string): boolean {
    if (path === '/') return location.pathname === '/';
    return location.pathname.startsWith(path);
  }

  function closeMenu() {
    setMenuOpen(false);
  }

  return (
    <header className="nav-header">
      <div className="nav">
        <Link to="/" className="nav-logo" onClick={closeMenu}>
          Pin <span className="nav-logo-rouge">Rouge</span>
        </Link>

        <nav className="nav-links" aria-label="Primary navigation">
          <Link
            to="/collection"
            className={`nav-link${isActive('/collection') ? ' nav-link--active' : ''}`}
          >
            Collection
          </Link>
          <Link
            to="/about"
            className={`nav-link${isActive('/about') ? ' nav-link--active' : ''}`}
          >
            About
          </Link>
          <Link
            to="/contact"
            className={`nav-link${isActive('/contact') ? ' nav-link--active' : ''}`}
          >
            Contact
          </Link>
        </nav>

        <button
          className={`nav-hamburger${menuOpen ? ' nav-hamburger--open' : ''}`}
          onClick={() => setMenuOpen((prev) => !prev)}
          aria-label={menuOpen ? 'Close menu' : 'Open menu'}
          aria-expanded={menuOpen}
        />

        {menuOpen && (
          <div className="nav-mobile-overlay" role="dialog" aria-label="Mobile navigation">
            <nav className="nav-mobile-links" aria-label="Mobile navigation">
              <Link
                to="/collection"
                className={`nav-mobile-link${isActive('/collection') ? ' nav-mobile-link--active' : ''}`}
                onClick={closeMenu}
              >
                Collection
              </Link>
              <Link
                to="/about"
                className={`nav-mobile-link${isActive('/about') ? ' nav-mobile-link--active' : ''}`}
                onClick={closeMenu}
              >
                About
              </Link>
              <Link
                to="/contact"
                className={`nav-mobile-link${isActive('/contact') ? ' nav-mobile-link--active' : ''}`}
                onClick={closeMenu}
              >
                Contact
              </Link>
            </nav>
          </div>
        )}
      </div>
    </header>
  );
}

export default Nav;
