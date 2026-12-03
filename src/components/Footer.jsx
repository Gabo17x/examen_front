function Footer() {
  // Obtiene el año actual para mostrarlo en el pie de página.
  const anio = new Date().getFullYear();

  return (
    <footer className="footer">
      <p>© {anio} Tienda de Frutas · Frutería y Tienda de abarrotes Cali de React con Vite · ADSO</p>
      <p className="footer__apis">
        Datos de prueba:{' '}
        
        <a href="https://dummyjson.com" target="_blank" rel="noreferrer">
          DummyJSON
        </a>
      </p>
    </footer>
  );
}

export default Footer;