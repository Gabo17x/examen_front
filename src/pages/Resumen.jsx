import { useState, useEffect } from 'react';

import { useCarritoStore } from '../store/useCarritoStore.js';
import { formatearPrecio } from '../utils/formato.js';

const ZONAS = [
  { id: 'centro', nombre: 'Centro', costo: 5000 },
  { id: 'norte', nombre: 'Norte (Granada, Versalles)', costo: 6000 },
  { id: 'oeste', nombre: 'Oeste (San Antonio, Normandía)', costo: 6000 },
  { id: 'oriente', nombre: 'Oriente (Aguablanca)', costo: 7000 },
  { id: 'sur', nombre: 'Sur (Ciudad Jardín, Pance)', costo: 8000 },
];

function Resumen() {
  const productos = useCarritoStore((state) => state.productos);
  const vaciarCarrito = useCarritoStore((state) => state.vaciarCarrito);

  // Controla el mensaje de confirmación y la zona de domicilio.
  const [mensaje, setMensaje] = useState('');
  const [zonaId, setZonaId] = useState('centro');

  // Calcula cantidades, precios y costo del domicilio.
  const kilos = productos.reduce((acc, p) => acc + p.cantidad, 0);
  const subtotal = productos.reduce((acc, p) => acc + p.precio * p.cantidad, 0);
  const zona = ZONAS.find((z) => z.id === zonaId);
  const envio = productos.length > 0 ? zona.costo : 0;
  const total = subtotal + envio;

  useEffect(() => {
    if (!mensaje) return;

    // Oculta el mensaje de confirmación después de cuatro segundos
    const temporizador = setTimeout(() => setMensaje(''), 4000);
    return () => clearTimeout(temporizador);
  }, [mensaje]);

  const finalizarCompra = () => {
    setMensaje(`¡Gracias! Llevamos tu pedido a ${zona.nombre} 🍓 Total: ${formatearPrecio(total)}`);
    vaciarCarrito();
  };

  return (
    <div className="resumen">
      <h2>Resumen de tus compras</h2>

      <label className="resumen__zona">
        Zona de domicilio en Cali
        <br /> <br />
        <select
          className="buscador"
          value={zonaId}
          onChange={(e) => setZonaId(e.target.value)}
        >
          {ZONAS.map((z) => (
            <option key={z.id} value={z.id}>
              {z.nombre}
            </option>
          ))}
        </select>
      </label>
          <br /> <br />
      <dl className="resumen__tabla">
        <dt>Frutas distintas</dt>
        <dd>{productos.length}</dd>

        <dt>Kilos</dt>
        <dd>{kilos}</dd>

        <dt>Subtotal</dt>
        <dd>{formatearPrecio(subtotal)}</dd>

        <dt>Domicilio</dt>
        <dd>{formatearPrecio(envio)}</dd>

        <dt className="resumen__total">Total</dt>
        <dd className="resumen__total">{formatearPrecio(total)}</dd>
      </dl>

      <div className="resumen__acciones">
        <button
          type="button"
          className="btn btn--primario"
          onClick={finalizarCompra}
          disabled={productos.length === 0}
        >
          Finalizar compra
        </button>
        <button
          type="button"
          className="btn btn--peligro"
          onClick={vaciarCarrito}
          disabled={productos.length === 0}
        >
          Vaciar carrito
        </button>
      </div>

      {mensaje && <p className="estado estado--exito">{mensaje}</p>}
    </div>
  );
}

export default Resumen;