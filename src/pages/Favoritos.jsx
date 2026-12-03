import { useNavigate } from 'react-router-dom';

import { useCarritoStore } from '../store/useCarritoStore.js';
import { formatearPrecio } from '../utils/formato.js';

function Favoritos() {
  const navigate = useNavigate();

  const favoritos = useCarritoStore((state) => state.favoritos);
  const alternarFavorito = useCarritoStore((state) => state.alternarFavorito);
  const agregarProducto = useCarritoStore((state) => state.agregarProducto);

  // Muestra un mensaje y una acción cuando no existen favoritos.
  if (favoritos.length === 0) {
    return (
      <div className="estado estado--vacio">
        <p>Aún no tienes frutas favoritas 💔</p>
        <button type="button" className="btn btn--primario" onClick={() => navigate('/catalogo')}>
          Ver frutas
        </button>
      </div>
    );
  }

  return (
    <div className="grilla">
      {favoritos.map((fruta) => (
        <article key={fruta.id} className="tarjeta">
          <div className="tarjeta__imagen">
            <img src={fruta.imagen} alt={fruta.titulo} loading="lazy" />
          </div>
          <span className="tarjeta__categoria">{fruta.categoria}</span>
          <h3 className="tarjeta__titulo">{fruta.titulo}</h3>
          <p className="tarjeta__precio">{formatearPrecio(fruta.precio)} / kg</p>

          <div className="tarjeta__acciones">
            <button type="button" className="btn btn--primario" onClick={() => agregarProducto(fruta)}>
              Agregar
            </button>
            <button
              type="button"
              className="btn btn--secundario"
              onClick={() => navigate(`/catalogo/fruta/${fruta.id}`)}
            >
              Detalle
            </button>
            <button type="button" className="btn btn--peligro" onClick={() => alternarFavorito(fruta)}>
              Quitar
            </button>
          </div>
        </article>
      ))}
    </div>
  );
}

export default Favoritos;