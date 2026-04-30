import React, { useState } from 'react';
import { motion } from 'framer-motion';

/**
 * Componente Header
 * Incluye la navegación principal y el branding
 */
const Header: React.FC = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  const navItems = ['Inicio', 'Servicios', 'Proyectos', 'Sobre Mí', 'Contacto'];

  const scrollToSection = (sectionId: string) => {
    const element = document.getElementById(sectionId);
    element?.scrollIntoView({ behavior: 'smooth' });
    setIsMenuOpen(false);
  };

  return (
    <motion.header
      initial={{ opacity: 0, y: -20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5 }}
      className="sticky top-0 z-50 bg-white shadow-md"
    >
      <nav className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-4 flex justify-between items-center">
        {/* Logo */}
        <motion.div
          whileHover={{ scale: 1.05 }}
          className="text-2xl font-bold gradient-text"
        >
          TechPort
        </motion.div>

        {/* Menu Desktop */}
        <div className="hidden md:flex gap-8">
          {navItems.map((item, index) => (
            <motion.button
              key={index}
              whileHover={{ scale: 1.1 }}
              onClick={() => scrollToSection(item.toLowerCase().replace(' ', '-'))}
              className="text-gray-700 hover:text-blue-600 font-medium transition-colors"
            >
              {item}
            </motion.button>
          ))}
        </div>

        {/* Botón CTA */}
        <motion.button
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.95 }}
          onClick={() => scrollToSection('contacto')}
          className="btn-primary hidden md:block"
        >
          Contratar
        </motion.button>

        {/* Menu Hamburguesa */}
        <button
          className="md:hidden text-2xl"
          onClick={() => setIsMenuOpen(!isMenuOpen)}
        >
          ☰
        </button>
      </nav>

      {/* Menu Mobile */}
      {isMenuOpen && (
        <motion.div
          initial={{ opacity: 0, y: -10 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -10 }}
          className="md:hidden bg-gray-50 px-4 py-4 border-t"
        >
          {navItems.map((item, index) => (
            <button
              key={index}
              onClick={() => scrollToSection(item.toLowerCase().replace(' ', '-'))}
              className="block w-full text-left py-2 text-gray-700 hover:text-blue-600"
            >
              {item}
            </button>
          ))}
        </motion.div>
      )}
    </motion.header>
  );
};

export default Header;
