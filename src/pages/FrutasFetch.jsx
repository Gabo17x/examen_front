import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';

import { useCarritoStore } from '../store/useCarritoStore.js';
import { formatearPrecio, normalizarFruta, esFruta } from '../utils/formato.js';

const URL_FRUTAS = 'https://dummyjson.com/products/category/groceries';

function FrutasFetch() {
  const navigate = useNavigate();

  // Estados utilizados para cargar datos, filtrar y controlar errores.
  const [frutas, setFrutas] = useState([]);
  const [cargando, setCargando] = useState(true);
  const [error, setError] = useState(null);
  const [busqueda, setBusqueda] = useState('');
  const [tipo, setTipo] = useState('todas');

  const agregarProducto = useCarritoStore((state) => state.agregarProducto);
  const alternarFavorito = useCarritoStore((state) => state.alternarFavorito);
  const favoritos = useCarritoStore((state) => state.favoritos);

  useEffect(() => {
    // Cancela la petición si el componente deja de mostrarse...
    const controlador = new AbortController();

    const cargarFrutas = async () => {
      try {
        setCargando(true);

        const respuesta = await fetch(URL_FRUTAS, { signal: controlador.signal });
        if (!respuesta.ok) throw new Error(`Error HTTP ${respuesta.status}`);

        const datos = await respuesta.json();

        // 1) filter: solo frutas   2) map: a nuestro formato -----
        setFrutas(datos.products.filter(esFruta).map(normalizarFruta));
        setError(null);
      } catch (err) {
        if (err.name !== 'AbortError') {
          setError('No se pudieron cargar las frutas. ' + err.message);
        }
      } finally {
        if (!controlador.signal.aborted) setCargando(false);
      }
    };

    cargarFrutas();
    return () => controlador.abort();
  }, []);

  const tipos = ['todas', ...new Set(frutas.map((f) => f.categoria))];

  const frutasFiltradas = frutas.filter(
    (f) =>
      f.titulo.toLowerCase().includes(busqueda.toLowerCase()) &&
      (tipo === 'todas' || f.categoria === tipo)
  );

  const esFavorito = (id) => favoritos.some((f) => f.id === id);

  if (cargando) {
    return (
      <div className="estado estado--cargando">
        <span className="spinner" aria-hidden="true"></span>
        Cargando frutas con fetch...
      </div>
    );
  }

  if (error) return <div className="estado estado--error">⚠️ {error}</div>;

  return (
    <div>
      <div className="catalogo__barra">
        <h2 className="catalogo__titulo">
          Frutas <span className="etiqueta">fetch</span>
        </h2>

        <select
          className="buscador"
          value={tipo}
          onChange={(e) => setTipo(e.target.value)}
          aria-label="Filtrar por tipo"
        >
          {tipos.map((t) => (
            <option key={t} value={t}>
              {t === 'todas' ? 'Todos los tipos' : t}
            </option>
          ))}
        </select>

        <input
          type="search"
          className="buscador"
          placeholder="Buscar fruta..."
          value={busqueda}
          onChange={(e) => setBusqueda(e.target.value)}
        />
      </div>

      {frutasFiltradas.length === 0 ? (
        <p className="estado">No hay frutas que coincidan con tu búsqueda.</p>
      ) : (
        <div className="grilla">
          {frutasFiltradas.map((fruta) => (
            <article key={fruta.id} className="tarjeta">
              <div className="tarjeta__imagen">
                <img src={fruta.imagen} alt={fruta.titulo} loading="lazy" />
              </div>
              <span className="tarjeta__categoria">{fruta.categoria}</span>
              <h3 className="tarjeta__titulo">{fruta.titulo}</h3>
              <p className="tarjeta__precio">{formatearPrecio(fruta.precio)} / kg</p>

              <div className="tarjeta__acciones">
                <button
                  type="button"
                  className="btn btn--primario"
                  onClick={() => agregarProducto(fruta)}
                >
                  Agregar
                </button>
                <button
                  type="button"
                  className="btn btn--secundario"
                  onClick={() => navigate(`/catalogo/fruta/${fruta.id}`)}
                >
                  Detalle
                </button>
                <button
                  type="button"
                  className={`btn btn--fav ${esFavorito(fruta.id) ? 'btn--fav-activo' : ''}`}
                  onClick={() => alternarFavorito(fruta)}
                  aria-label="Marcar como favorita"
                >
                  ♥
                </button>
              </div>
            </article>
          ))}
        </div>
      )}
    </div>
  );
}

export default FrutasFetch;