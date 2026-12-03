import { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import axios from 'axios';

import { apiDummy } from '../services/apiDummy.js';
import { useCarritoStore } from '../store/useCarritoStore.js';
import { formatearPrecio, normalizarFruta } from '../utils/formato.js';

function DetalleAxios() {
  // Obtiene el identificador de la fruta desde la URL.
  const { id } = useParams();
  const navigate = useNavigate();

  const [datos, setDatos] = useState(null);
  const [cargando, setCargando] = useState(true);
  const [error, setError] = useState(null);

  const agregarProducto = useCarritoStore((state) => state.agregarProducto);
  const alternarFavorito = useCarritoStore((state) => state.alternarFavorito);
  const favoritos = useCarritoStore((state) => state.favoritos);

  useEffect(() => {
    // Consulta el producto seleccionado y permite cancelar la petición
    const controlador = new AbortController();

    const cargarDetalle = async () => {
      try {
        setCargando(true);

        const respuesta = await apiDummy.get(`/products/${id}`, {
          signal: controlador.signal,
        });

        setDatos(respuesta.data);
        setError(null);
      } catch (err) {
        if (!axios.isCancel(err)) {
          setError('No se pudo cargar la fruta. ' + err.message);
        }
      } finally {
        if (!controlador.signal.aborted) setCargando(false);
      }
    };

    cargarDetalle();
    return () => controlador.abort();
  }, [id]);

  if (cargando) {
    return (
      <div className="estado estado--cargando">
        <span className="spinner" aria-hidden="true"></span>
        Cargando detalle con Axios...
      </div>
    );
  }

  if (error) {
    return (
      <div className="estado estado--error">
        <p>⚠️⚠️ {error}</p>
        <button type="button" className="btn btn--secundario" onClick={() => navigate('/catalogo')}>
          ← Volver al catálogo
        </button>
      </div>
    );
  }

  const fruta = normalizarFruta(datos);
  const esFavorito = favoritos.some((f) => f.id === fruta.id);

  return (
    <article className="detalle">
      <div className="detalle__imagen">
        <img src={datos.images?.[0] ?? datos.thumbnail} alt={fruta.titulo} />
      </div>

      <div className="detalle__info">
        <span className="tarjeta__categoria">{fruta.categoria}</span>
        <h2>
          {fruta.titulo} <span className="etiqueta etiqueta--axios">Axios</span>
        </h2>
        <p>{datos.description}</p>

        <ul className="detalle__datos">
          <li>⭐ Calificación: {datos.rating}</li>
          <li>📦 Kilos disponibles: {datos.stock}</li>
          <li>📍 Domicilio en Cali, Valle del Cauca</li>
        </ul>

        <p className="tarjeta__precio">{formatearPrecio(fruta.precio)} / kg</p>

        <div className="detalle__acciones">
          <button type="button" className="btn btn--primario" onClick={() => agregarProducto(fruta)}>
            Agregar al carrito
          </button>
          <button
            type="button"
            className={`btn btn--fav ${esFavorito ? 'btn--fav-activo' : ''}`}
            onClick={() => alternarFavorito(fruta)}
          >
            ♥ {esFavorito ? 'Quitar de favoritas' : 'Favorita'}
          </button>
          <button type="button" className="btn btn--secundario" onClick={() => navigate(-1)}>
            ← Volver
          </button>
        </div>
      </div>
    </article>
  );
}

export default DetalleAxios;