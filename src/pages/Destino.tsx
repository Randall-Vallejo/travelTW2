import uyuni from '../assets/uyuni.jpg';
import { Link } from 'react-router-dom';
import SEO from '../components/SEO';

function Destino() {
  return (
    <main className="page-content">
      <SEO
        title="Salar de Uyuni: destino turístico de Bolivia"
        description="Explora el Salar de Uyuni, el desierto de sal más grande del mundo. Conoce su efecto espejo, paisajes únicos y paquetes turísticos con TravelBol."
        keywords="Salar de Uyuni, turismo Bolivia, efecto espejo, viajes a Uyuni, paquetes turísticos Bolivia"
        image={uyuni}
        path="/destino"
      />
      <header className="page-header">
        <h1>Salar de Uyuni</h1>
        <p className="lead">Uno de los paisajes más extraordinarios de Bolivia</p>
      </header>

      <img
        className="feature-image"
        src={uyuni}
        alt="Vista panorámica del Salar de Uyuni, el extenso desierto blanco de sal en Bolivia"
        width="360"
        height="140"
        loading="lazy"
      />

      <section className="content-section" aria-labelledby="uyuni-info">
        <h2 id="uyuni-info">Conoce el destino</h2>
        <p>El Salar de Uyuni es el desierto de sal más grande del mundo y uno de los principales atractivos turísticos de Bolivia.</p>
        <p>Durante la temporada de lluvias se produce un espectacular efecto espejo que atrae visitantes de todo el mundo.</p>
        <p>Nuestro paquete incluye transporte, hospedaje y guía turístico.</p>
      </section>

      <Link className="back-link" to="/">Volver al inicio</Link>
    </main>
  );
}

export default Destino;
