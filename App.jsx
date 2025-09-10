import { BrowserRouter as Router, Routes, Route } from 'react-router-dom'
import Layout from './components/Layout'
import Dashboard from './pages/Dashboard'
import Colecao from './pages/Colecao'
import Demandas from './pages/Demandas'
import Fornecedores from './pages/Fornecedores'
import Reunioes from './pages/Reunioes'
import PecasCuradas from './pages/PecasCuradas'
import Orcamento from './pages/Orcamento'
import Aprovado from './pages/Aprovado'
import Chegou from './pages/Chegou'
import Local from './pages/Local'
import './App.css'

function App() {
  return (
    <Router>
      <Layout>
        <Routes>
          <Route path="/" element={<Dashboard />} />
          <Route path="/dashboard" element={<Dashboard />} />
          <Route path="/colecao" element={<Colecao />} />
          <Route path="/demandas" element={<Demandas />} />
          <Route path="/fornecedores" element={<Fornecedores />} />
          <Route path="/reunioes" element={<Reunioes />} />
          <Route path="/pecas-curadas" element={<PecasCuradas />} />
          <Route path="/orcamento" element={<Orcamento />} />
          <Route path="/aprovado" element={<Aprovado />} />
          <Route path="/chegou" element={<Chegou />} />
          <Route path="/local" element={<Local />} />
        </Routes>
      </Layout>
    </Router>
  )
}

export default App

