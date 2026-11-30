import promocion from '../assets/promocion.jpg';
import { Link } from 'react-router-dom';
import SEO from '../components/SEO';

function Promociones() {
  return (
    <main className="page-content">
      <SEO
        title="Promociones y paquetes turísticos"
        description="Aprovecha las promociones de TravelBol para viajar a Uyuni, Cusco, Río de Janeiro y Cartagena. Encuentra tu próximo destino y planifica tus vacaciones."
        keywords="promociones de viajes, paquetes turísticos, ofertas de turismo, Uyuni, Cusco, Machu Picchu, Río de Janeiro, Cartagena"
        image={promocion}
        path="/promociones"
      />
      <header className="page-header">
        <h1>Promociones de temporada</h1>
        <p className="lead">Encuentra tu próxima experiencia al mejor precio</p>
      </header>

      <img
        className="feature-image"
        src={promocion}
        alt="Imagen promocional de los paquetes y ofertas de viajes de TravelBol"
        width="1108"
        height="980"
        loading="lazy"
      />

      <section className="content-section" aria-labelledby="offers-title">
        <h2 id="offers-title">Paquetes disponibles</h2>
        <ul className="offer-list">
          <li>Uyuni: 3 días y 2 noches</li>
          <li>Cusco y Machu Picchu</li>
          <li>Río de Janeiro</li>
          <li>Cartagena de Indias</li>
        </ul>
        <p>Promociones válidas hasta fin de mes.</p>
      </section>

      <Link className="back-link" to="/">Volver al inicio</Link>
    </main>
  );
}

export default Promociones;
