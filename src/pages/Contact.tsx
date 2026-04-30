import React from 'react';
import { motion } from 'framer-motion';
import ContactForm from '../components/ContactForm';

/**
 * Página Contact
 * Sección de contacto con formulario funcional
 */
const Contact: React.FC = () => {
  return (
    <section id="contacto" className="py-20 bg-gray-50">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Título */}
        <motion.h2
          initial={{ opacity: 0, y: -20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          viewport={{ once: true }}
          className="section-title"
        >
          Ponte en Contacto
        </motion.h2>

        {/* Descripción */}
        <motion.p
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          transition={{ delay: 0.2, duration: 0.5 }}
          viewport={{ once: true }}
          className="text-center text-gray-600 mb-12 max-w-2xl mx-auto"
        >
          ¿Tienes un proyecto en mente o simplemente quieres chatear? Completa el formulario
          y me pondré en contacto lo antes posible.
        </motion.p>

        {/* Información de Contacto */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.3, duration: 0.5 }}
          viewport={{ once: true }}
          className="grid md:grid-cols-3 gap-8 mb-12"
        >
          {[
            { icon: '📧', title: 'Email', value: 'contacto@techport.com' },
            { icon: '📱', title: 'Teléfono', value: '+1 (555) 123-4567' },
            { icon: '📍', title: 'Ubicación', value: 'Bogotá, Colombia' },
          ].map((item, idx) => (
            <motion.div
              key={idx}
              whileHover={{ y: -5 }}
              className="text-center p-6 bg-white rounded-lg shadow-md"
            >
              <div className="text-4xl mb-2">{item.icon}</div>
              <h3 className="font-semibold text-gray-900 mb-1">{item.title}</h3>
              <p className="text-gray-600">{item.value}</p>
            </motion.div>
          ))}
        </motion.div>

        {/* Formulario de Contacto */}
        <ContactForm />
      </div>
    </section>
  );
};

export default Contact;
