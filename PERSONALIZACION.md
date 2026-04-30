# 🎨 Guía de Personalización - TechPort

Esta guía te ayudará a personalizar el portafolio según tus necesidades específicas.

## 1️⃣ Modificar Información Personal

### En `src/data/portfolio.json`

Actualiza los datos básicos del portafolio:

```json
{
  "services": [
    {
      "id": 1,
      "name": "Tu Servicio",
      "description": "Descripción del servicio",
      "icon": "💻",  // Puedes usar cualquier emoji
      "features": [
        "Característica 1",
        "Característica 2",
        "Característica 3"
      ]
    }
  ]
}
```

## 2️⃣ Cambiar Colores

### En `tailwind.config.js`

```javascript
theme: {
  extend: {
    colors: {
      primary: "#3b82f6",    // Cambiar azul por otro color
      secondary: "#1e293b",  // Gris oscuro
      accent: "#f97316",     // Naranja - color de acento
    },
  },
},
```

**Ejemplos de paletas de colores:**

**Opción 1 - Tech Blue**
```javascript
primary: "#0066ff",    // Azul vibrante
secondary: "#001a4d",  // Azul oscuro
accent: "#00d4ff",     // Cian
```

**Opción 2 - Modern Purple**
```javascript
primary: "#7c3aed",    // Púrpura
secondary: "#312e81",  // Púrpura oscuro
accent: "#ec4899",     // Rosa
```

**Opción 3 - Green Nature**
```javascript
primary: "#10b981",    // Verde
secondary: "#064e3b",  // Verde oscuro
accent: "#fbbf24",     // Amarillo
```

## 3️⃣ Cambiar Información de Header

### En `src/components/Header.tsx`

```typescript
// Cambiar el logo
<motion.div className="text-2xl font-bold gradient-text">
  TuNombre.Dev  {/* Cambia aquí */}
</motion.div>

// Cambiar items del menú (búsca el array navItems)
const navItems = ['Inicio', 'Servicios', 'Proyectos', 'Sobre Mí', 'Contacto'];
```

## 4️⃣ Cambiar Sección Hero

### En `src/pages/Hero.tsx`

```typescript
<h1 className="text-5xl md:text-7xl font-bold text-gray-900 mb-6">
  Hola, soy <span className="gradient-text">Tu Nombre</span>
</h1>

<p className="text-xl md:text-2xl text-gray-600 mb-8">
  Tu profesión o especialidad aquí
</p>

<p className="text-lg text-gray-500 mb-12 max-w-2xl mx-auto">
  Tu descripción personal aquí
</p>
```

## 5️⃣ Agregar Nuevos Servicios

### En `src/data/portfolio.json`

```json
{
  "services": [
    // ... servicios existentes ...
    {
      "id": 4,
      "name": "Mi Nuevo Servicio",
      "description": "Descripción detallada del servicio",
      "icon": "⚡",
      "features": [
        "Beneficio 1",
        "Beneficio 2",
        "Beneficio 3"
      ]
    }
  ]
}
```

## 6️⃣ Reemplazar Proyectos

### En `src/data/portfolio.json`

```json
{
  "projects": [
    {
      "id": 1,
      "title": "Mi Proyecto",
      "description": "Descripción del proyecto",
      "image": "https://url-de-imagen.com/imagen.jpg",
      "technologies": ["React", "Node.js", "MongoDB"],
      "link": "https://link-al-proyecto.com"
    }
  ]
}
```

**Dónde obtener imágenes:**
- [Unsplash](https://unsplash.com) - Gratis, sin atribución
- [Pexels](https://pexels.com) - Gratis
- [Pixabay](https://pixabay.com) - Gratis
- [Placeholder](https://placeholder.com) - Generador de placeholders

## 7️⃣ Cambiar Información "Sobre Mí"

### En `src/data/portfolio.json`

```json
{
  "skills": {
    "frontend": ["React", "Vue", "Angular"],
    "backend": ["Node.js", "Python", "Java"],
    "devops": ["Docker", "Kubernetes"],
    "tools": ["Git", "Jira", "Figma"]
  }
}
```

### En `src/pages/About.tsx`

```typescript
<p className="text-gray-700 text-lg">
  Mi descripción profesional aquí...
</p>
```

Y cambiar la imagen:
```typescript
<img
  src="https://tu-url-de-imagen.jpg"
  alt="Tu Nombre"
  className="w-full h-96 object-cover"
/>
```

## 8️⃣ Cambiar Información de Contacto

### En `src/pages/Contact.tsx`

Busca el array con la información de contacto y actualiza:

```typescript
[
  { icon: '📧', title: 'Email', value: 'tu@email.com' },
  { icon: '📱', title: 'Teléfono', value: '+34 XXX XXX XXX' },
  { icon: '📍', title: 'Ubicación', value: 'Tu Ciudad, País' },
]
```

## 9️⃣ Actualizar Footer

### En `src/components/Footer.tsx`

```typescript
// Enlaces a redes sociales
const socialLinks = [
  { name: 'LinkedIn', icon: '💼', url: 'https://linkedin.com/in/tuusuario' },
  { name: 'GitHub', icon: '🐙', url: 'https://github.com/tuusuario' },
  { name: 'Twitter', icon: '𝕏', url: 'https://twitter.com/tuusuario' },
  { name: 'Email', icon: '✉️', url: 'mailto:tu@email.com' },
];

// Copyright
<p>© {currentYear} Tu Nombre. Todos los derechos reservados.</p>
```

## 🔟 Cambiar Animaciones

### En `tailwind.config.js`

```javascript
animation: {
  fadeIn: "fadeIn 0.5s ease-in",      // Velocidad: 0.5s
  slideUp: "slideUp 0.5s ease-out",   // Cambiar a 1s = más lento
  slideDown: "slideDown 0.5s ease-out",
},
```

### Cambiar velocidad de animaciones
- 0.3s = Muy rápido
- 0.5s = Rápido (actual)
- 0.8s = Normal
- 1s = Lento

## 1️⃣1️⃣ Cambiar Tipografía

### En `src/styles/globals.css`

```css
body {
  font-family: 'Tu Fuente Here', sans-serif;
}
```

**Fuentes Web Recomendadas:**
```html
<!-- Agregar en index.html <head> -->
<link rel="preconnect" href="https://fonts.googleapis.com">
<link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
<link href="https://fonts.googleapis.com/css2?family=Inter:wght@400;600;700&display=swap" rel="stylesheet">
```

## 1️⃣2️⃣ Agregar Nueva Sección

### Pasos:

1. **Crear archivo en `src/pages/`**
   ```typescript
   // src/pages/MyNewSection.tsx
   import React from 'react';
   import { motion } from 'framer-motion';

   const MyNewSection: React.FC = () => {
     return (
       <section id="mi-seccion" className="py-20 bg-white">
         {/* Tu contenido aquí */}
       </section>
     );
   };

   export default MyNewSection;
   ```

2. **Importar en App.tsx**
   ```typescript
   import MyNewSection from './pages/MyNewSection';
   ```

3. **Agregar a renderizado**
   ```typescript
   return (
     <div className="bg-white">
       <Header />
       <Hero />
       <Services />
       <MyNewSection />  {/* Nueva sección aquí */}
       <Projects />
       {/* ... resto */}
     </div>
   );
   ```

## 1️⃣3️⃣ Cambiar Diseño de Secciones

### Cambiar colores de fondo

En cada página, busca `className="py-20 bg-white"`:

```typescript
// Blanco
<section className="py-20 bg-white">

// Gris claro
<section className="py-20 bg-gray-50">

// Azul suave
<section className="py-20 bg-blue-50">

// Color personalizado
<section className="py-20 bg-gradient-to-br from-blue-50 to-gray-100">
```

### Cambiar espaciado

`py-20` = Padding vertical
- `py-8` = Pequeño
- `py-12` = Medio
- `py-20` = Grande (actual)
- `py-32` = Muy grande

## 1️⃣4️⃣ Validación del Formulario

### En `src/components/ContactForm.tsx`

La validación actual incluye:
- Nombre requerido
- Email válido (regex)
- Asunto requerido
- Mensaje requerido

Para agregar más validaciones:
```typescript
if (formData.email && formData.email.length < 5) {
  newErrors.email = 'Email muy corto';
}
```

## 1️⃣5️⃣ Enviar Emails

Actualmente el formulario muestra un mensaje de éxito en el navegador.

Para enviar emails reales, usa:
- [Formspree](https://formspree.io) - Fácil integración
- [EmailJS](https://www.emailjs.com) - Sin backend
- [Netlify Forms](https://www.netlify.com/products/forms) - Si alojas en Netlify

**Ejemplo con EmailJS:**
```typescript
import emailjs from '@emailjs/browser';

const handleSubmit = async (e: React.FormEvent) => {
  e.preventDefault();
  
  try {
    await emailjs.send(
      'service_id',
      'template_id',
      formData,
      'public_key'
    );
    // Mostrar éxito
  } catch (error) {
    // Mostrar error
  }
};
```

## 1️⃣6️⃣ Emojis para Servicios

Algunos emojis útiles:
- 💻 - Desarrollo Web
- ☁️ - Cloud
- 🤖 - IA/ML
- 🎨 - Diseño
- 📱 - Móvil
- 🔐 - Seguridad
- 📊 - Análisis
- 🚀 - Startup
- ⚡ - Velocidad
- 🛠️ - Herramientas

## 1️⃣7️⃣ Personalizar Meta Tags

En `index.html`, cambia:
```html
<meta name="description" content="Descripción de tu portafolio">
<meta name="theme-color" content="#3b82f6">
<title>Tu Nombre - Portfolio</title>
```

## ✅ Checklist de Personalización

- [ ] Cambiar nombre/título en Hero
- [ ] Actualizar servicios en JSON
- [ ] Agregar proyectos reales
- [ ] Cambiar foto de perfil
- [ ] Actualizar habilidades técnicas
- [ ] Cambiar información de contacto
- [ ] Actualizar redes sociales
- [ ] Cambiar paleta de colores
- [ ] Personalizar footer
- [ ] Probar en móvil

## 💡 Tips Adicionales

1. **Siempre guarda cambios** antes de recargar el navegador
2. **El hot reload está activado** - Los cambios se reflejan automáticamente
3. **Usa Ctrl+Shift+I** para inspeccionar elementos y ajustar estilos
4. **Comprime imágenes** antes de agregar (https://tinypng.com)
5. **Prueba en móvil** usando DevTools (F12 → Ctrl+Shift+M)

## 🆘 Problemas Comunes

**Los cambios no se reflejan:**
- Guarda el archivo (Ctrl+S)
- Recarga la página (F5)
- Revisa la terminal para errores

**Los estilos se ven raros:**
- Limpia el caché: Ctrl+Shift+Delete
- Reconstruye: `npm run build`

**El formulario no funciona:**
- Abre la consola (F12)
- Busca mensajes de error
- Verifica que todos los campos estén completos

---

**¡Diviértete personalizando tu portafolio!** 🎉
