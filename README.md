# 🚀 TechPort - Portafolio Moderno de Servicios Tecnológicos

Un portafolio profesional y responsive diseñado con React, TailwindCSS y Framer Motion. Perfecto para mostrar servicios, proyectos y habilidades técnicas.

## ✨ Características Principales

- **Diseño Responsivo**: Se adapta perfectamente a dispositivos móviles, tablets y escritorio
- **Animaciones Suaves**: Utiliza Framer Motion para transiciones fluidas y atractivas
- **Componentes Reutilizables**: Arquitectura modular y fácil de mantener
- **Datos desde JSON**: Los servicios y proyectos se cargan desde un archivo JSON externo
- **Formulario de Contacto Funcional**: Con validación básica y mensaje de éxito
- **Optimizado**: Build rápido y optimizado con Vite
- **TypeScript**: Código totalmente tipado para mayor seguridad

## 📋 Requisitos

- Node.js 16.0.0 o superior
- npm 7.0.0 o superior

## 🛠️ Instalación

```bash
# Las dependencias ya están instaladas
# Para instalar nuevamente:
npm install
```

## 🚀 Uso

### Desarrollo

```bash
npm run dev
```

Esto iniciará el servidor de desarrollo en `http://localhost:5173/`

### Construcción

```bash
npm run build
```

Genera los archivos optimizados para producción en la carpeta `dist/`

### Previsualizar Build

```bash
npm run preview
```

## 📁 Estructura del Proyecto

```
src/
├── components/          # Componentes reutilizables
│   ├── Header.tsx      # Navegación principal
│   ├── ServiceCard.tsx # Tarjeta de servicios
│   ├── ProjectCard.tsx # Tarjeta de proyectos
│   ├── ContactForm.tsx # Formulario de contacto
│   └── Footer.tsx      # Pie de página
├── pages/              # Páginas/Secciones principales
│   ├── Hero.tsx        # Sección de presentación
│   ├── Services.tsx    # Sección de servicios
│   ├── Projects.tsx    # Sección de proyectos
│   ├── About.tsx       # Sección sobre mí
│   └── Contact.tsx     # Sección de contacto
├── data/               # Archivos de datos
│   └── portfolio.json  # Datos de servicios, proyectos y habilidades
├── styles/             # Estilos globales
│   └── globals.css    # Estilos base y personalizados
├── App.tsx            # Componente principal
└── main.tsx           # Punto de entrada

tailwind.config.js     # Configuración de TailwindCSS
postcss.config.js      # Configuración de PostCSS
vite.config.ts         # Configuración de Vite
```

## 🎨 Personalización

### Modificar Datos

Edita `src/data/portfolio.json` para actualizar:

- **Servicios**: Añade o modifica servicios con icon, nombre, descripción y features
- **Proyectos**: Actualiza proyectos con título, descripción, imagen, tecnologías
- **Habilidades**: Modifica las categorías de habilidades técnicas

### Estilos

Todos los estilos están basados en TailwindCSS. Personaliza los colores en `tailwind.config.js`:

```javascript
theme: {
  extend: {
    colors: {
      primary: "#3b82f6",      // Azul
      secondary: "#1e293b",    // Gris oscuro
      accent: "#f97316",       // Naranja
    },
  },
},
```

### Componentes

Los componentes principales son totalmente personalizables. Están ubicados en `src/components/`:

- **Header**: Menú de navegación y branding
- **ServiceCard**: Tarjetas de servicios individuales
- **ProjectCard**: Tarjetas de proyectos
- **ContactForm**: Formulario con validación
- **Footer**: Pie de página con redes sociales

## 🔧 Tecnologías Utilizadas

### Frontend
- **React 18** - Librería UI
- **TypeScript** - Lenguaje tipado
- **Vite** - Build tool
- **TailwindCSS v4** - Framework CSS utility-first
- **Framer Motion** - Librería de animaciones
- **Postcss** - Procesador CSS

## 📦 Dependencias Principales

```json
{
  "react": "^18.3.1",
  "react-dom": "^18.3.1",
  "framer-motion": "^11.x.x",
  "tailwindcss": "^4.x.x",
  "@tailwindcss/postcss": "^4.x.x"
}
```

## 🎯 Secciones del Portafolio

### 1. Hero (Presentación)
- Título atractivo con gradiente
- Descripción breve
- Botones CTA
- Animación de flecha indicando scroll

### 2. Servicios
- Tarjetas de servicios desde JSON
- Iconos emoji
- Descripción y features
- Animaciones al entrar en vista

### 3. Proyectos
- Galería de proyectos destacados
- Imágenes con zoom al hover
- Tags de tecnologías
- Links a proyectos

### 4. Sobre Mí
- Foto de perfil
- Descripción profesional
- Habilidades técnicas por categoría
- Estadísticas (proyectos, clientes, años experiencia)

### 5. Contacto
- Información de contacto
- Formulario con validación
- Mensaje de éxito
- Información: email, teléfono, ubicación

### 6. Footer
- Enlaces rápidos
- Iconos de redes sociales
- Copyright

## 🎬 Animaciones Incluidas

- Fade In: Aparición suave de elementos
- Slide Up/Down: Elementos que entran desde arriba o abajo
- Scale: Elementos que crecen/encogen
- Hover Effects: Efectos al pasar el mouse
- Scroll Animations: Animaciones basadas en scroll

## 📱 Responsividad

El sitio está completamente optimizado para:
- ✓ Móviles (320px+)
- ✓ Tablets (768px+)
- ✓ Escritorio (1024px+)

## 🚀 Deployment

### Netlify
```bash
npm run build
# Arrastra la carpeta 'dist' a Netlify
```

### Vercel
```bash
# Conecta tu repositorio Git a Vercel
# Vercel detectará automáticamente el build
```

## 📝 Notas de Desarrollo

- Todos los componentes están totalmente comentados
- Código limpio y fácil de mantener
- Sin dependencias externas innecesarias
- TypeScript para mayor type safety

## 📄 Licencia

Este proyecto está bajo licencia MIT.

---

**¡Gracias por usar TechPort!** 🚀

