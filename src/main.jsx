import { createRoot } from 'react-dom/client'
import { BrowserRouter, Routes, Route } from 'react-router-dom'
import Navbar from './components/Navbar'
import FormularioBache from './pages/FormularioBache'
import ListadoDenuncias from './pages/ListadoDenuncias'
import './index.css'

createRoot(document.getElementById('root')).render(
  <BrowserRouter>
    <Navbar />
    <main>
      <Routes>
        <Route
          path="/"
          element={<FormularioBache />}
        />
        <Route
          path="/denuncias"
          element={<ListadoDenuncias />}
        />
      </Routes>
    </main>
  </BrowserRouter>,
)
