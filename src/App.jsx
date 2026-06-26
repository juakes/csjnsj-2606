import { Routes, Route, useLocation } from "react-router-dom";

import Home from "./pages/Home";
import FallosResults from "./pages/FallosResults";
import SumariosResults from "./pages/SumariosResults";
import DestacadasResults from "./pages/DestacadasResults";
import Fallo from "./pages/Fallo";
import PdfViewer from "./pages/PdfViewer";
import Notas from "./pages/Notas";
import ColeccionFallos from "./pages/ColeccionFallos";
import AyudaBusqueda from "./pages/AyudaBusqueda";
import SearchResults from "./pages/SearchResults";

/**
 * Hook para leer el state de historial del router desde cualquier componente.
 * Usado en páginas de detalle (/fallo/:id) donde el state no va a la URL.
 */
export function useRouterState() {
  const location = useLocation();
  return location.state || {};
}

export default function App() {
  return (
    <Routes>
      <Route path="/"                element={<Home />} />
      <Route path="/home"            element={<Home />} />
      <Route path="/fallos"          element={<FallosResults />} />
      <Route path="/sumarios"        element={<SumariosResults />} />
      <Route path="/search"          element={<SearchResults />} />
      <Route path="/destacadas"      element={<DestacadasResults />} />
      <Route path="/fallo"           element={<Fallo />} />
      <Route path="/fallo/:id"       element={<Fallo />} />
      <Route path="/pdf"             element={<PdfViewer />} />
      <Route path="/notas"           element={<Notas />} />
      <Route path="/coleccion-fallos" element={<ColeccionFallos />} />
      <Route path="/ayuda-busqueda"  element={<AyudaBusqueda />} />

      <Route path="*" element={<Home />} />
    </Routes>
  );
}
