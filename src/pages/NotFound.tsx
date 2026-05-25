import { Link } from 'react-router-dom';
import { Helmet } from 'react-helmet-async';
import './NotFound.css';

function NotFound() {
  return (
    <div className="not-found">
      <Helmet>
        <title>Page Not Found — Pin Rouge</title>
      </Helmet>
      <h1>404</h1>
      <p>The page you're looking for doesn't exist.</p>
      <Link to="/" className="not-found-link">Back to Home</Link>
    </div>
  );
}

export default NotFound;
