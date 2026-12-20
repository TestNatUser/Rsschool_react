import { Link } from 'react-router';
import portal from '../styles/portal.jpg';

function ErrorPage() {
  return (
    <div className="page-description">
      <h3>
        Oops! We couldn't find that page you were looking for try to click the portal to go back to
        Home page or use the links above
      </h3>
      <Link to="/" className="error-page-link">
        <img src={portal} alt="portal" />
      </Link>
    </div>
  );
}

export default ErrorPage;
