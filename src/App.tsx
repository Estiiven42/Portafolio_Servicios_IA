/**
 * Componente Principal App
 * Integra todas las secciones del portafolio en un solo lugar
 */

import Header from './components/Header';
import Footer from './components/Footer';
import Hero from './pages/Hero';
import Services from './pages/Services';
import Projects from './pages/Projects';
import About from './pages/About';
import Contact from './pages/Contact';
import './styles/globals.css';

function App() {
  return (
    <div className="bg-white">
      {/* Header/Navegación */}
      <Header />

      {/* Secciones principales */}
      <Hero />
      <Services />
      <Projects />
      <About />
      <Contact />

      {/* Footer */}
      <Footer />
    </div>
  );
}

export default App;
