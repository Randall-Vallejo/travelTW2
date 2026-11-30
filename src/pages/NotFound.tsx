import { Link } from 'react-router-dom';
import SEO from '../components/SEO';

function NotFound() {
  return (
    <main className="page-content not-found" aria-labelledby="not-found-title">
      <SEO
        title="Página no encontrada"
        description="La página que buscas no existe. Regresa al inicio de TravelBol para seguir explorando destinos turísticos."
        keywords="TravelBol, página no encontrada, error 404"
        path="/404"
        robots="noindex, follow"
      />
      <p className="error-code">404</p>
      <h1 id="not-found-title">Página no encontrada</h1>
      <p>Lo sentimos, la dirección que intentas visitar no existe o fue modificada.</p>
      <Link className="back-link" to="/">Regresar al inicio</Link>
    </main>
  );
}

export default NotFound;
