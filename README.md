# Organizador Académico — App móvil (Expo)

Mantiene la misma estructura de carpetas del proyecto original (`api/`, `components/`, `views/`, `styles/`), ampliada con Materias, Tareas, Autenticación y Perfil, y con el diseño de las capturas de Figma.

## Estructura

```
app/
├── App.js              # Navegación: Auth Stack + Drawer(Tabs) + pantallas de detalle
├── index.js
├── context/
│   └── AuthContext.js  # Sesión, token, usuario (AsyncStorage)
├── api/
│   ├── client.js        # fetch centralizado + token automático
│   ├── AuthApi.js        # login, register
│   ├── RolApi.js          # roles (ya existía, actualizado)
│   ├── MateriaApi.js        # CRUD materias + inscripción
│   └── TareaApi.js           # CRUD tareas + adjuntos
├── views/
│   ├── Welcome.js       # pantalla de bienvenida
│   ├── Login.js
│   ├── Register.js
│   ├── Home.js          # Inicio (dashboard)
│   ├── Materias.js
│   ├── MateriaDetalle.js
│   ├── Tareas.js
│   ├── NuevaTarea.js
│   ├── TareaDetalle.js
│   ├── User.js          # Perfil
│   └── Rol.js           # (conservada del original)
├── components/
│   └── Button.js, Input.js, Card.js, PriorityBadge.js, EmptyState.js
└── styles/
    └── theme.js         # colores, tipografía, espaciado y sombras
```

## Instalación

```bash
npm install
```

Esto instala automáticamente (ya están en `package.json`):
```
@react-navigation/native
@react-navigation/native-stack
@react-navigation/drawer
@react-navigation/bottom-tabs
react-native-screens
react-native-safe-area-context
react-native-gesture-handler
react-native-reanimated
@react-native-async-storage/async-storage
expo-document-picker
```

## Configurar la IP del backend

Abre 'api/client.js' y cambia:

```js
export const BASE_URL = 'http://192.168.3.46:5000';
```

por la IP de tu computadora en tu red WiFi (no uses `localhost`).

## Ejecutar

```bash
npx expo start
```

Escanea el QR con **Expo Go** desde tu celular (misma red WiFi).

## Navegación

- No autenticado: **Bienvenida → Login / Registro**.
- Autenticado: **Drawer** (menú lateral, deslizar desde el borde izquierdo) que contiene las **Tabs inferiores** (Inicio, Materias, Tareas, Perfil), más un acceso extra a "Administrar Roles" en el drawer.
- Detalle de materia, nueva tarea y detalle de tarea se abren a pantalla completa sobre las tabs.

## Antes de usar la app

1. Backend corriendo (`node index.js`).
2. Crear los roles una sola vez (Postman o desde el drawer "Administrar Roles"):
   - `Docente`
   - `Estudiante`
3. Registrarse desde la app eligiendo el rol correspondiente.
4. Para inscribir estudiantes: el estudiante ve su propio ID en **Perfil**, se lo pasa al docente, y el docente lo pega en el detalle de la materia ("Inscribir estudiante").
