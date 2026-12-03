import { NavLink, Outlet } from 'react-router-dom';

import banner from '../assets/banner-catalogo.svg';
import { useCarritoStore } from '../store/useCarritoStore.js';

function SectionCatalogo() {
  // Obtiene la cantidad de favoritos desde el estado global.
  const totalFavoritos = useCarritoStore((state) => state.favoritos.length);

  return (
    <section className="seccion">
      <img src={banner} alt="Portada del catálogo de frutas" className="seccion__banner" />

      <div className="pestanas">
        <NavLink to="/catalogo" end className="pestanas__item">
          Frutas ({totalFavoritos})
        </NavLink>
        <NavLink to="/catalogo/favoritos" className="pestanas__item">
          Favoritos ({totalFavoritos})
        </NavLink>
      </div>

      <div className="seccion__contenido">
        <Outlet />
      </div>
    </section>
  );
}

export default SectionCatalogo;