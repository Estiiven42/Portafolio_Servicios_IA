import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import portfolioData from '../data/portfolio.json';

/**
 * Página About
 * Sección "Sobre Mí" con foto, descripción y habilidades técnicas
 */
interface SkillsData {
  frontend: string[];
  backend: string[];
  devops: string[];
  tools: string[];
}

const About: React.FC = () => {
  const [skills, setSkills] = useState<SkillsData | null>(null);

  useEffect(() => {
    setSkills(portfolioData.skills as SkillsData);
  }, []);

  const skillCategories = [
    { title: 'Frontend', color: 'bg-blue-100 text-blue-700' },
    { title: 'Backend', color: 'bg-green-100 text-green-700' },
    { title: 'DevOps', color: 'bg-purple-100 text-purple-700' },
    { title: 'Herramientas', color: 'bg-orange-100 text-orange-700' },
  ];

  return (
    <section id="sobre-mi" className="py-20 bg-white">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Título */}
        <motion.h2
          initial={{ opacity: 0, y: -20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          viewport={{ once: true }}
          className="section-title"
        >
          Sobre Mí
        </motion.h2>

        <div className="grid md:grid-cols-2 gap-12 items-center">
          {/* Foto y Descripción */}
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.5 }}
            viewport={{ once: true }}
          >
            {/* Foto (Placeholder) */}
            <motion.div
              whileHover={{ scale: 1.05 }}
              className="mb-6 overflow-hidden rounded-lg shadow-lg"
            >
              <img
                src="https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=400&h=400&fit=crop"
                alt="Desarrollador"
                className="w-full h-96 object-cover"
              />
            </motion.div>

            {/* Descripción */}
            <motion.div
              initial={{ opacity: 0 }}
              whileInView={{ opacity: 1 }}
              transition={{ delay: 0.2, duration: 0.5 }}
              viewport={{ once: true }}
              className="space-y-4"
            >
              <p className="text-gray-700 text-lg">
                Soy un desarrollador full-stack apasionado por la tecnología y la innovación.
                Con más de 5 años de experiencia, he trabajado en proyectos variados que van
                desde startups hasta empresas Fortune 500.
              </p>
              <p className="text-gray-700 text-lg">
                Mi objetivo es crear soluciones que no solo sean técnicamente sólidas, sino
                también que generen un impacto real en el negocio. Me encanta aprender nuevas
                tecnologías y compartir conocimiento con mi equipo.
              </p>
            </motion.div>
          </motion.div>

          {/* Habilidades Técnicas */}
          <motion.div
            initial={{ opacity: 0, x: 50 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.5 }}
            viewport={{ once: true }}
            className="space-y-8"
          >
            {skillCategories.map((category, idx) => (
              <div key={idx}>
                <h3 className="text-lg font-bold text-gray-900 mb-3">
                  {category.title}
                </h3>
                <div className="flex flex-wrap gap-2">
                  {skills &&
                    skills[category.title.toLowerCase() as keyof SkillsData]?.map(
                      (skill, sidx) => (
                        <motion.span
                          key={sidx}
                          initial={{ opacity: 0, scale: 0.8 }}
                          whileInView={{ opacity: 1, scale: 1 }}
                          transition={{ delay: idx * 0.1 + sidx * 0.05 }}
                          viewport={{ once: true }}
                          className={`px-4 py-2 rounded-full font-semibold ${category.color}`}
                        >
                          {skill}
                        </motion.span>
                      )
                    )}
                </div>
              </div>
            ))}

            {/* Estadísticas */}
            <div className="grid grid-cols-3 gap-4 pt-8 border-t">
              {[
                { number: '50+', label: 'Proyectos' },
                { number: '30+', label: 'Clientes' },
                { number: '5+', label: 'Años Exp.' },
              ].map((stat, idx) => (
                <motion.div
                  key={idx}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  transition={{ delay: idx * 0.1 }}
                  viewport={{ once: true }}
                  className="text-center"
                >
                  <p className="text-2xl font-bold text-blue-600">{stat.number}</p>
                  <p className="text-gray-600 text-sm">{stat.label}</p>
                </motion.div>
              ))}
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default About;
