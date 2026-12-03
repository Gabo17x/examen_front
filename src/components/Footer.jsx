function Footer() {
  // Obtiene el año actual para mostrarlo en el pie de página.
  const anio = new Date().getFullYear();

  return (
    <footer className="footer">
      <p>© {anio} Tienda de Frutas · Frutería y Tienda de abarrotes FrutiValle · ADSO</p>
      <p className="footer__apis">
        Datos de prueba:{' '}
        
        <a href="https://dummyjson.com" target="_blank" rel="noreferrer">
          DummyJSON
        </a>
        
        <p>Darwin Gabriel Guerron Ayala</p>
        <p>Aprendiz de ADSO 2026</p>
        <p>3/12/2026</p>
        <p>Ficha: 3223899</p>
      </p>
    </footer>
  );
}

export default Footer;