import { Routes, Route } from 'react-router-dom'
import Layout from './layouts/Layout.jsx'
import SectionCatalogo from './sections/SectionCatalogo.jsx'
import SectionCompras from './sections/SectionCompras.jsx'
import Inicio from './pages/Inicio.jsx'
import FrutasFetch from './pages/FrutasFetch.jsx'
import DetalleAxios from './pages/DetalleAxios.jsx'
import Favoritos from './pages/Favoritos.jsx'
import Carrito from './pages/Carrito.jsx'
import Resumen from './pages/Resumen.jsx'
import NoEncontrado from './pages/Noencontrado.jsx'

function App() {
  // Define las rutas principales y las secciones anidadas de la aplicación.
  return (
    <Routes>
      <Route path="/" element={<Layout />}>
        <Route index element={<Inicio />} />

        <Route path="catalogo" element={<SectionCatalogo />}>
          <Route index element={<FrutasFetch />} />
          <Route path="fruta/:id" element={<DetalleAxios />} />
          <Route path="favoritos" element={<Favoritos />} />
        </Route>

        <Route path="compras" element={<SectionCompras />}>
          <Route index element={<Carrito />} />
          <Route path="resumen" element={<Resumen />} />
        </Route>

        <Route path="*" element={<NoEncontrado />} />
      </Route>
    </Routes>
  )
}

export default App