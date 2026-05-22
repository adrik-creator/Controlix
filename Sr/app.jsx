import { Toaster } from "./components/Ui/toaster"
import { QueryClientProvider } from '@tanstack/react-query'
import { queryClientInstance } from './lib/query-client'
import { BrowserRouter as Router, Route, Routes } from 'react-router-dom';
import { AppProvider } from './Context/AppContext';

// Pages
import Layout from './components/cep/Layout';
import Inicio from './pages/cep/Inicio';
import CargarDatos from './pages/cep/CargarDatos';
import GraficosVariables from './pages/cep/GraficosVariables';
import GraficosAtributos from './pages/cep/GraficosAtributos';
import Capacidad from './pages/cep/Capacidad';
import TablaCalculos from './pages/cep/TablaCalculos';
import Pareto from './pages/cep/Pareto';
import Normalidad from './pages/cep/Normalidad';
import Exportar from './pages/cep/Exportar';
import Ayuda from './pages/cep/Ayuda';

function App() {
  return (
    <QueryClientProvider client={queryClientInstance}>
      <AppProvider>
        <Router>
          <Routes>
            <Route element={<Layout />}>
              <Route path="/" element={<Inicio />} />
              <Route path="/cargar" element={<CargarDatos />} />
              <Route path="/variables" element={<GraficosVariables />} />
              <Route path="/atributos" element={<GraficosAtributos />} />
              <Route path="/capacidad" element={<Capacidad />} />
              <Route path="/calculos" element={<TablaCalculos />} />
              <Route path="/pareto" element={<Pareto />} />
              <Route path="/normalidad" element={<Normalidad />} />
              <Route path="/exportar" element={<Exportar />} />
              <Route path="/ayuda" element={<Ayuda />} />
            </Route>
          </Routes>
        </Router>
        <Toaster />
      </AppProvider>
    </QueryClientProvider>
  );
}

export default App;
