import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';

import Home from './pages/Home.jsx';
import Gallery from './pages/Gallery.jsx';
import BookCovers from './pages/BookCovers.jsx';
import VingtAns from './pages/VingtAns.jsx';
import Trajectoire from './pages/Trajectoire.jsx';
import DessinDigital from './pages/DessinDigital.jsx';
import Packshot from './pages/Packshot.jsx';
import LesArtsMonnet from './pages/LesArtsMonnet.jsx';
import Diosa from './pages/Diosa.jsx';
import SugaSuga from './pages/SugaSuga.jsx';
import Threshold from './pages/Threshold.jsx';
import LaLampe from './pages/LaLampe.jsx';
import Photoshoot from './pages/Photoshoot.jsx';
import Contact from './pages/Contact.jsx';
import SnowAngelPage from './pages/SnowAngel.jsx';
import Visualizer from './pages/Visualizer.jsx';
import ProjetFinEtude from './pages/ProjetFinEtude.jsx';

export default function App() {
  return (
    <Router>
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/galerie" element={<Gallery />} />
        <Route path="/galerie/book-covers" element={<BookCovers />} />
        <Route path="/galerie/20-ans" element={<VingtAns />} />
        <Route path="/galerie/trajectoire" element={<Trajectoire />} />
        <Route path="/galerie/dessin-digital" element={<DessinDigital />} />
        <Route path="/galerie/packshot" element={<Packshot />} />
        <Route path="/galerie/les-arts-monnet" element={<LesArtsMonnet />} />
        <Route path="/galerie/diosa" element={<Diosa />} />
        <Route path="/galerie/suga-suga" element={<SugaSuga />} />
        <Route path="/galerie/threshold" element={<Threshold />} />
        <Route path="/galerie/la-lampe" element={<LaLampe />} />
        <Route path="/galerie/photoshoot" element={<Photoshoot />} />
        <Route path="/galerie/snow-angel" element={<SnowAngelPage />} />
        <Route path="/galerie/visualizer" element={<Visualizer />} />
        <Route path="/galerie/projet-fin-etude" element={<ProjetFinEtude />} />
        <Route path="/contact" element={<Contact />} />
      </Routes>
    </Router>
  );
}
