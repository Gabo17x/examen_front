import { useNavigate } from 'react-router-dom';

import bannerCatalogo from '../assets/banner-catalogo.svg';
import bannerCompras from '../assets/banner-compras.svg';

function Inicio() {
  // Permite navegar hacia el catálogo o el carrito.
  const navigate = useNavigate();

  return (
    <div className="inicio">
      <h2 className="inicio__titulo">Bienvenido a Tienda de Frutas</h2>
      <p className="inicio__texto">
        Explora nuestra gran variedad de frutas para tu frutería y tienda de abarrotes. Agrega tus favoritas al carrito y realiza tus compras de manera fácil y rápida.
      </p>

      <div className="inicio__tarjetas">
        <article className="tarjeta-inicio">
          <img src={bannerCatalogo} alt="Vista previa del catálogo" />
          <h3>Catálogo</h3>
          <p>Frutas con fetch, detalle con Axios y favoritos con Zustand.</p>
          <button type="button" className="btn btn--primario" onClick={() => navigate('/catalogo')}>
            Ver catálogo
          </button>
        </article>

        <article className="tarjeta-inicio">
          <img src={bannerCompras} alt="Vista previa del carrito" />
          <h3>Mis compras</h3>
          <p>Carrito global con Zustand: agregar, sumar, restar y eliminar.</p>
          <button type="button" className="btn btn--secundario" onClick={() => navigate('/compras')}>
            Ir al carrito
          </button>
        </article>
      </div>
    </div>
  );
}

export default Inicio;