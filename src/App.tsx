import { BrowserRouter, Routes, Route } from 'react-router-dom';
import Home from './pages/Home';
import Destino from './pages/Destino';
import Promociones from './pages/Promociones';
import NotFound from './pages/NotFound';
import './index.css';
import './App.css';

function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/destino" element={<Destino />} />
        <Route path="/promociones" element={<Promociones />} />
        <Route path="*" element={<NotFound />} />
      </Routes>
    </BrowserRouter>
  );
}

export default App;
