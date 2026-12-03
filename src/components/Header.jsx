import { useEffect } from 'react';
import { useNavigate } from 'react-router-dom';

import logo from '../assets/logo.svg';
import { useCarritoStore } from '../store/useCarritoStore.js';

function Header() {
  const navigate = useNavigate();

  // Obtiene el total de unidades sumando la cantidad de cada producto.
  const totalUnidades = useCarritoStore((state) =>
    state.productos.reduce((acumulado, p) => acumulado + p.cantidad, 0)
  );

  // Obtiene la cantidad de productos que el usuario marcó como favoritos.
  const totalFavoritos = useCarritoStore((state) => state.favoritos.length);

  // Actualiza el título de la pestaña cuando cambia la cantidad del carrito.
  useEffect(() => {
    document.title =
      totalUnidades > 0 ? `(${totalUnidades}) Tienda de Marcas` : 'Tienda de Marcas';
  }, [totalUnidades]);

  return (
    <header className="header">
      {/* Muestra el logo, el nombre de la tienda y su lema. */}
      <div className="header__marca">
        <img src={logo} alt="Logo de Tienda de Frutas" className="header__logo" />
        <div>
          <h1 className="header__titulo">FrutíValle</h1>
          <p className="header__lema">Las mejores frutas de la región y al por mayor</p>
        </div>
      </div>

      {/* Contiene los accesos a favoritos y al carrito de compras. */}
      <div className="header__acciones">
        <button
          type="button"
          className="header__carrito"
          onClick={() => navigate('/catalogo/favoritos')}
          aria-label={`Ver favoritos, ${totalFavoritos}`}
        >
          ❤️
          {totalFavoritos > 0 && <span className="header__burbuja">{totalFavoritos}</span>}
        </button>

        <button
          type="button"
          className="header__carrito"
          onClick={() => navigate('/compras')}
          aria-label={`Ver carrito, ${totalUnidades} productos`}
        >
          🛒
          {totalUnidades > 0 && <span className="header__burbuja">{totalUnidades}</span>}
        </button>
      </div>
    </header>
  );
}

export default Header;