import { Link } from 'react-router-dom';
import travel from '../assets/travel.jpg';
import SEO from '../components/SEO';

function Home() {
  return (
    <main className="page-content">
      <SEO
        title="Agencia de viajes y turismo"
        description="Descubre destinos turísticos de Bolivia y el mundo con TravelBol. Encuentra paquetes, hospedaje y asesoramiento para tus próximas vacaciones."
        keywords="TravelBol, agencia de viajes, turismo en Bolivia, paquetes turísticos, vacaciones, destinos turísticos"
        image={travel}
        path="/"
      />
      <header className="page-header">
        <h1>TravelBol</h1>
        <p className="lead">Tu próxima aventura comienza aquí</p>
      </header>

      <img
        className="feature-image"
        src={travel}
        alt="Paisaje turístico que representa los viajes y destinos ofrecidos por TravelBol"
        width="845"
        height="549"
        fetchPriority="high"
      />

      <section aria-labelledby="intro-title" className="content-section">
        <h2 id="intro-title">Descubre nuevos destinos</h2>
        <p>Descubre destinos turísticos nacionales e internacionales.</p>
        <p>Nuestra agencia ofrece paquetes turísticos, hospedaje y asesoramiento para tus vacaciones.</p>
      </section>

      <nav className="page-links" aria-label="Explorar TravelBol">
        <Link to="/destino">Conoce nuestro destino destacado: Salar de Uyuni</Link>
        <Link to="/promociones">Consulta los paquetes y promociones turísticas</Link>
      </nav>
    </main>
  );
}

export default Home;
