# 🚀 Cómo Subir a GitHub

Tu repositorio local está listo. Sigue estos pasos para subirlo a GitHub:

## 1️⃣ Crear un Repositorio en GitHub

1. Ve a https://github.com/new
2. Dale un nombre al repositorio (ej: `techport-portfolio`)
3. Elige si será público o privado
4. **NO** inicialices con README (ya existe)
5. Haz clic en "Create repository"

## 2️⃣ Conectar tu Repositorio Local

Copia y ejecuta en la terminal:

```bash
git remote add origin https://github.com/TU_USUARIO/techport-portfolio.git
git branch -M main
git push -u origin main
```

**Nota:** Reemplaza `TU_USUARIO` con tu nombre de usuario de GitHub.

## 3️⃣ Si usas GitHub CLI (gh)

También puedes usar:

```bash
gh repo create techport-portfolio --source=. --remote=origin --push
```

## 4️⃣ Configurar Git (Primera vez)

Si es la primera vez usando Git, configura:

```bash
git config --global user.name "Tu Nombre"
git config --global user.email "tu@email.com"
```

## ✅ Verificar que está Subido

```bash
git remote -v
git branch -a
```

Deberías ver:
```
origin  https://github.com/TU_USUARIO/techport-portfolio.git (fetch)
origin  https://github.com/TU_USUARIO/techport-portfolio.git (push)
```

## 📝 Archivo .gitignore

El archivo `.gitignore` ya está configurado para ignorar:
- `node_modules/`
- `dist/`
- `.env` (archivos de configuración)

## 🔐 Autenticación GitHub

Si tienes 2FA habilitado, necesitarás usar:
- **Token de acceso personal** en lugar de contraseña, o
- **GitHub CLI** (`gh auth login`)

### Con Token Personal:

1. Ve a GitHub Settings → Developer settings → Personal access tokens
2. Genera un nuevo token con permisos `repo`
3. Usa el token como contraseña al hacer push

### Con GitHub CLI:

```bash
gh auth login
# Sigue los pasos del asistente
```

## 📦 Push Futuro

Después del primer push, solo necesitas:

```bash
git add .
git commit -m "Tu mensaje de commit"
git push
```

## 🌳 Ramas Recomendadas

Para un desarrollo más organizado, puedes usar:

```bash
# Crear rama de desarrollo
git checkout -b develop

# Cambiar entre ramas
git checkout main
git checkout develop

# Ver todas las ramas
git branch -a
```

## 📚 Otros Comandos Útiles

```bash
# Ver el status
git status

# Ver cambios
git diff

# Ver historial
git log --oneline

# Deshacer último commit (sin perder cambios)
git reset --soft HEAD~1

# Agregar solo ciertos archivos
git add src/
git add package.json
```

## ✨ Próximos Pasos Después de Subir

1. Añade un `.gitignore` mejorado (ya está)
2. Crea un `LICENSE.md`
3. Configura GitHub Pages (si lo deseas)
4. Agrupa ramas (main y develop)
5. Configura protecciones de rama

---

**¿Necesitas ayuda con GitHub? Avísame después de crear el repositorio.** 🚀
