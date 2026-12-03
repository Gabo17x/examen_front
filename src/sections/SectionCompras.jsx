import { NavLink, Outlet } from 'react-router-dom';

import banner from '../assets/banner-compras.svg';
import { useCarritoStore } from '../store/useCarritoStore.js';

function SectionCompras() {
  // Cuenta los tipos de productos agregados al carrito.
  const distintos = useCarritoStore((state) => state.productos.length);

  return (
    <section className="seccion">
      <img
        src={banner}
        alt="Portada de compras de Tienda de Marcas"
        className="seccion__banner"
      />

      <div className="pestanas">
        <NavLink to="/compras" end className="pestanas__item">
          Carrito ({distintos})
        </NavLink>
        <NavLink to="/compras/resumen" className="pestanas__item">
          Resumen de compra
        </NavLink>
      </div>

      <div className="seccion__contenido">
        <Outlet />
      </div>
    </section>
  );
}

export default SectionCompras;