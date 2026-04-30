import React from 'react';
import { motion } from 'framer-motion';

/**
 * Componente ProjectCard
 * Tarjeta reutilizable para mostrar proyectos destacados
 */
interface ProjectCardProps {
  title: string;
  description: string;
  image: string;
  technologies: string[];
  index: number;
  link: string;
}

const ProjectCard: React.FC<ProjectCardProps> = ({
  title,
  description,
  image,
  technologies,
  index,
  link,
}) => {
  return (
    <motion.div
      initial={{ opacity: 0, x: index % 2 === 0 ? -50 : 50 }}
      whileInView={{ opacity: 1, x: 0 }}
      transition={{ delay: index * 0.2, duration: 0.5 }}
      viewport={{ once: true }}
      className="card-hover bg-white rounded-lg overflow-hidden shadow-lg"
    >
      {/* Imagen */}
      <div className="relative overflow-hidden h-64">
        <motion.img
          src={image}
          alt={title}
          className="w-full h-full object-cover"
          whileHover={{ scale: 1.1 }}
          transition={{ duration: 0.3 }}
        />
      </div>

      {/* Contenido */}
      <div className="p-6">
        <h3 className="text-xl font-bold text-gray-900 mb-2">{title}</h3>
        <p className="text-gray-600 mb-4">{description}</p>

        {/* Tecnologías */}
        <div className="flex flex-wrap gap-2 mb-4">
          {technologies.map((tech, idx) => (
            <span
              key={idx}
              className="text-sm px-3 py-1 bg-blue-100 text-blue-700 rounded-full"
            >
              {tech}
            </span>
          ))}
        </div>

        {/* Botón */}
        <motion.a
          href={link}
          whileHover={{ x: 5 }}
          className="inline-flex items-center text-blue-600 font-semibold hover:text-orange-500 transition-colors"
        >
          Ver Proyecto →
        </motion.a>
      </div>
    </motion.div>
  );
};

export default ProjectCard;
