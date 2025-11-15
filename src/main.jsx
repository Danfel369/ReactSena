import 'bootstrap/dist/css/bootstrap.min.css';
import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import App from './App.jsx'
import { BrowserRouter, Routes, Route } from 'react-router-dom';
import Login from './components/Login.jsx';
import Principal from './pages/Principal.jsx';
import Contenido from './pages/contenido.jsx';
import PaginaDos from './pages/PaginaDos.jsx';

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<App/> }>
          <Route index element={<Principal/>} ></Route>
          <Route path="contenido" element={<Contenido/>} ></Route>
          <Route path="paginados" element={<PaginaDos/>} ></Route>
        </Route>
            <Route path="/login" element={<Login></Login>} ></Route>
      </Routes>
    </BrowserRouter>
  </StrictMode>,
)
