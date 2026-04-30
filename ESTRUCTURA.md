# 📐 Estructura del Proyecto TechPort

## Árbol Completo

```
Aplicacion 2/
├── .git/                          # Control de versiones Git
├── .gitignore                      # Archivos ignorados por Git
├── node_modules/                   # Dependencias instaladas
├── dist/                           # Build compilado (generado)
├── public/                         # Archivos estáticos públicos
├── src/
│   ├── components/                 # Componentes reutilizables
│   │   ├── Header.tsx             # Navegación y logo
│   │   ├── ServiceCard.tsx        # Tarjeta individual de servicio
│   │   ├── ProjectCard.tsx        # Tarjeta individual de proyecto
│   │   ├── ContactForm.tsx        # Formulario de contacto
│   │   └── Footer.tsx             # Pie de página
│   │
│   ├── pages/                      # Secciones principales
│   │   ├── Hero.tsx               # Sección de presentación
│   │   ├── Services.tsx           # Galería de servicios
│   │   ├── Projects.tsx           # Galería de proyectos
│   │   ├── About.tsx              # Sobre mí con habilidades
│   │   └── Contact.tsx            # Sección de contacto
│   │
│   ├── data/                       # Datos en JSON
│   │   └── portfolio.json         # Servicios, proyectos, habilidades
│   │
│   ├── styles/                     # Estilos CSS
│   │   └── globals.css            # Estilos globales y clases personalizadas
│   │
│   ├── App.tsx                     # Componente raíz
│   ├── App.css                     # Estilos del App (no usado)
│   ├── main.tsx                    # Punto de entrada
│   ├── index.css                   # Importa estilos globales
│   └── vite-env.d.ts              # Tipos de Vite
│
├── eslint.config.js               # Configuración ESLint
├── tsconfig.json                  # Configuración TypeScript base
├── tsconfig.app.json              # Configuración TypeScript app
├── tsconfig.node.json             # Configuración TypeScript node
├── tailwind.config.js             # Configuración TailwindCSS
├── postcss.config.js              # Configuración PostCSS
├── vite.config.ts                 # Configuración Vite
├── package.json                   # Dependencias y scripts
├── package-lock.json              # Lock file de npm
├── index.html                     # HTML principal
└── README.md                      # Documentación
```

## 📝 Archivos Principales

### `src/App.tsx`
Componente raíz que integra todas las secciones:
- Importa Header, Footer y todas las páginas
- Estructura principal del portafolio

### `src/main.tsx`
Punto de entrada de la aplicación React

### `index.html`
HTML principal, punto de montaje de React

### `tailwind.config.js`
Configuración de TailwindCSS con:
- Colores personalizados (primary, secondary, accent)
- Animaciones personalizadas
- Extensiones del tema

### `postcss.config.js`
Configuración PostCSS para procesar estilos Tailwind

### `vite.config.ts`
Configuración de Vite para desarrollo y build

## 🧩 Componentes Detallados

### Components/

#### `Header.tsx`
- Navegación sticky en la parte superior
- Logo con gradiente
- Menú de navegación con scroll suave
- Menú hamburguesa para móviles
- Botón CTA "Contratar"
- **Props**: Ninguno
- **Estado**: isMenuOpen (boolean)

#### `ServiceCard.tsx`
- Tarjeta individual de un servicio
- Icono emoji grande
- Nombre y descripción
- Lista de features/características
- Animación al entrar en vista
- **Props**: 
  - icon: string
  - name: string
  - description: string
  - features: string[]
  - index: number

#### `ProjectCard.tsx`
- Tarjeta de proyecto con imagen
- Imagen con zoom en hover
- Tags de tecnologías
- Botón "Ver Proyecto"
- Animación de entrada
- **Props**:
  - title: string
  - description: string
  - image: string
  - technologies: string[]
  - index: number
  - link: string

#### `ContactForm.tsx`
- Formulario con 4 campos
- Validación en tiempo real
- Mensaje de éxito/error
- Botón de envío
- **Props**: Ninguno
- **Estado**: formData, errors, submitted

#### `Footer.tsx`
- Logo y descripción
- Enlaces rápidos (navegación)
- Iconos de redes sociales
- Copyright con año dinámico
- **Props**: Ninguno
- **Estado**: Ninguno

## 📄 Pages/

#### `Hero.tsx`
- Sección full-height
- Título con gradiente
- Descripción
- Dos botones CTA
- Animación de flecha bounce

#### `Services.tsx`
- Grid de 3 servicios
- Carga datos desde JSON
- Usa ServiceCard para cada servicio
- **Estado**: services array

#### `Projects.tsx`
- Grid de 2 proyectos
- Carga datos desde JSON
- Usa ProjectCard para cada proyecto
- Botón CTA "Empecemos Hoy"

#### `About.tsx`
- Foto de perfil (imagen placeholder)
- Descripción profesional
- Categorías de habilidades
- Estadísticas (3 métricas)
- **Estado**: skills object

#### `Contact.tsx`
- Información de contacto (email, teléfono, ubicación)
- Usa ComponentContactForm
- Estructura con 3 columnas de info

## 🗂️ Data/

### `portfolio.json`
Estructura de datos:

```json
{
  "services": [
    {
      "id": 1,
      "name": "Desarrollo Web",
      "description": "...",
      "icon": "💻",
      "features": ["Frontend moderno", ...]
    }
  ],
  "projects": [
    {
      "id": 1,
      "title": "Dashboard Analítico",
      "description": "...",
      "image": "url...",
      "technologies": ["React", "Node.js", ...],
      "link": "#"
    }
  ],
  "skills": {
    "frontend": ["React", "TypeScript", ...],
    "backend": ["Node.js", "Python", ...],
    "devops": ["Docker", "Kubernetes", ...],
    "tools": ["Git", "VS Code", ...]
  }
}
```

## 🎨 Styles/

### `globals.css`
- Importa Tailwind
- Reset de estilos base
- Clases personalizadas:
  - `.btn-primary`: Botón azul
  - `.btn-secondary`: Botón outline
  - `.section-title`: Título de sección
  - `.card-hover`: Efectos hover
  - `.gradient-text`: Texto con gradiente

## ⚙️ Configuración

### `tailwind.config.js`
- Colores base: primary (#3b82f6), secondary, accent
- Animaciones personalizadas: fadeIn, slideUp, slideDown
- Extensión del tema por defecto

### `postcss.config.js`
- Plugin de Tailwind CSS
- Procesamiento de estilos

### `vite.config.ts`
- Nombre del proyecto
- Configuración de React

### `tsconfig*.json`
- Configuración de TypeScript
- Tipos estrictos habilitados
- Paths aliases (si es necesario)

### `eslint.config.js`
- Reglas de linting
- Soporte para React

## 📦 package.json

### Scripts disponibles
```json
{
  "scripts": {
    "dev": "vite",
    "build": "tsc -b && vite build",
    "preview": "vite preview",
    "lint": "eslint ."
  }
}
```

### Dependencias principales
- react: ^18.3.1
- react-dom: ^18.3.1
- framer-motion: ^11.x.x
- tailwindcss: ^4.x.x
- @tailwindcss/postcss: ^4.x.x

### DevDependencies
- @vitejs/plugin-react: ~4.3.0
- typescript: ~5.6.0
- vite: ^8.0.10
- eslint: ^9.16.0

## 🔄 Flujo de Datos

```
App.tsx (raíz)
    ├── Header (navegación)
    ├── Hero (presentación)
    ├── Services
    │   ├── Lee portfolio.json
    │   └── ServiceCard x3
    ├── Projects
    │   ├── Lee portfolio.json
    │   └── ProjectCard x2
    ├── About
    │   ├── Lee portfolio.json
    │   └── Muestra habilidades
    ├── Contact
    │   ├── Información de contacto
    │   └── ContactForm
    └── Footer (enlaces + redes)
```

## 🎯 Archivo por Sección

| Sección | Archivos |
|---------|----------|
| Navegación | Header.tsx |
| Hero | pages/Hero.tsx |
| Servicios | pages/Services.tsx, components/ServiceCard.tsx, data/portfolio.json |
| Proyectos | pages/Projects.tsx, components/ProjectCard.tsx, data/portfolio.json |
| Sobre Mí | pages/About.tsx, data/portfolio.json |
| Contacto | pages/Contact.tsx, components/ContactForm.tsx |
| Footer | Footer.tsx |
| Estilos | styles/globals.css, tailwind.config.js |

## 📚 Cómo Agregar Nueva Sección

1. **Crear componente**: `src/pages/NewSection.tsx`
2. **Importar en App.tsx**
3. **Agregar a estructura**: `<NewSection />`
4. **Agregar datos en JSON** (si es necesario)
5. **Crear componente hijo** si es necesario en `src/components/`

## 🚀 Build Output

Al ejecutar `npm run build`, se genera:
```
dist/
├── index.html           # HTML optimizado
├── assets/
│   ├── index-[hash].css # CSS minificado
│   └── index-[hash].js  # JS minificado
└── ...otros assets
```

---

**Nota**: Esta estructura es modular y escalable, permitiendo agregar nuevas secciones y componentes fácilmente.
