<div align="center">

# 💸 Split

**Dividí gastos con amigos y saldá las cuentas con la menor cantidad de transferencias posible.**

Aplicación móvil desarrollada con **React Native**, **Expo** y **TypeScript**.

[![Expo SDK](https://img.shields.io/badge/Expo-SDK%2058-000020?logo=expo&logoColor=white)](https://expo.dev)
[![React Native](https://img.shields.io/badge/React%20Native-0.88-61DAFB?logo=react&logoColor=black)](https://reactnative.dev)
[![TypeScript](https://img.shields.io/badge/TypeScript-6.0-3178C6?logo=typescript&logoColor=white)](https://www.typescriptlang.org)
[![License](https://img.shields.io/badge/License-MIT-green.svg)](LICENSE)

[📥 Descargar APK](https://expo.dev/artifacts/eas/Y1djO7MrusMSYq7_qpdodu6Yp2vCPEGvoKMWLeU4oIs.apk) · [🔎 Ver build en Expo](https://expo.dev/accounts/francolibera/projects/God/builds/e3b92cca-bebe-409e-bbcd-b6212064f070) · [📂 Repositorio](https://github.com/francolibera/Split)

</div>

---

## 📱 Sobre la app

**Split** es una app para organizar gastos compartidos entre amigos: grupos, gastos, favoritos y perfiles. Muestra los datos desde una API pública (un JSON alojado en GitHub), permite guardar favoritos en el dispositivo y adapta toda la interfaz a tema claro u oscuro.

## 📥 Descarga instalable (Android)

> **Último APK (Hito 8):** [Descargar APK](https://expo.dev/artifacts/eas/Y1djO7MrusMSYq7_qpdodu6Yp2vCPEGvoKMWLeU4oIs.apk)  
> **Página del build:** [Ver en Expo](https://expo.dev/accounts/francolibera/projects/God/builds/e3b92cca-bebe-409e-bbcd-b6212064f070)

> **Nota:** este APK corresponde al Hito 8. La migración a Redux Toolkit ya está en `main`, pero todavía no fue incluida en un nuevo build.

1. Abrí el link de descarga desde tu teléfono Android.
2. Descargá el archivo `.apk` y permití la instalación de apps de origen desconocido si el sistema lo pide.
3. Abrí la app: debería aparecer con el nombre **Split**, su ícono propio y su splash screen.

También se puede instalar desde la computadora con `adb`:

```bash
adb install ruta/al/archivo.apk
```

## ✨ Funcionalidades

- 🗂️ Lista de grupos y gastos obtenida desde una API.
- 🔍 Pantalla de detalle que consulta el dato por `id`.
- ⭐ Favoritos compartidos entre pantallas y persistidos en el dispositivo.
- ⚙️ Pantalla de ajustes con opción para borrar favoritos.
- 🎨 Tema claro, oscuro o automático según el sistema, persistido en el dispositivo.
- 🔄 Migración automática de favoritos y tema guardados con la versión anterior.
- 📱 Build instalable para Android mediante EAS Build.

## 🛠️ Stack tecnológico

| Área | Tecnología |
| --- | --- |
| Framework | Expo SDK 58 + React Native 0.88 |
| Lenguaje | TypeScript |
| Navegación | React Navigation (stack + bottom tabs) |
| Datos remotos | TanStack Query + `fetch` |
| Estado global | Redux Toolkit + React Redux |
| Persistencia local | AsyncStorage (`StorePersistence` + migración de claves) |
| Temas | Redux Toolkit + hook `useTheme` + `useColorScheme` |
| Calidad | ESLint + Prettier |
| Builds | EAS Build |
| Tests | Vitest |

### Arquitectura del estado y los datos

- **Redux Toolkit** concentra el estado global de la app: `favorites` y `theme`, organizados en slices con acciones, selectores y hooks tipados (`useAppDispatch` / `useAppSelector`).
- **TanStack Query** maneja el estado del servidor mediante hooks (`useGroups`, `useGroupDetail`, `useUserProfile`) que consumen los servicios de `src/services/`.
- **`apiClient`** centraliza el acceso a la API y los servicios (`groupsService` y `usersService`) agrupan las operaciones por recurso.
- **`StorePersistence`** hidrata y guarda favoritos y tema en AsyncStorage antes de renderizar la app, incluyendo la migración de las claves anteriores usadas por Zustand.
- **`AppProviders`** compone React Query, Redux, la hidratación, el área segura y el `StatusBar` adaptado al tema.

## 📋 Requisitos previos

- **Node.js** v22.13 LTS o superior (requerido por Expo SDK 58)
- **pnpm** como gestor de paquetes
- **Android Studio** con un emulador configurado, o la app **Expo Go** en un dispositivo físico
- Una cuenta de **Expo** (solo para generar builds con EAS)

## 🚀 Cómo correr el proyecto

```bash
git clone https://github.com/francolibera/Split.git
cd Split
pnpm install
pnpm expo start
```

> El proyecto incluye un archivo `.npmrc` con `node-linker=hoisted` para asegurar la compatibilidad entre pnpm y Metro Bundler.

Una vez iniciado el servidor de Expo:

| Plataforma | Cómo abrirla |
| --- | --- |
| Emulador Android | Con el emulador encendido, presioná `a` en la terminal. |
| Dispositivo físico | Escaneá el código QR desde **Expo Go** (misma red Wi-Fi). |

## 📜 Scripts disponibles

| Comando | Descripción |
| --- | --- |
| `pnpm start` / `pnpm expo start` | Inicia el servidor de desarrollo de Expo. |
| `pnpm android` | Inicia Expo y abre la app en Android. |
| `pnpm ios` | Inicia Expo y abre la app en iOS. |
| `pnpm web` | Inicia Expo en modo web. |
| `pnpm test` | Ejecuta los tests con Vitest (dominio, Redux y persistencia). |
| `pnpm lint` | Ejecuta ESLint con la configuración de Expo. |
| `npx tsc --noEmit` | Verifica los tipos de TypeScript. |

## 📦 Generar un APK

El perfil `preview` de `eas.json` genera un **APK instalable** directamente en un dispositivo o emulador (no un `.aab` de Play Store).

```bash
eas login
eas build -p android --profile preview
```

Al finalizar, EAS muestra el link de descarga del APK.

## 🗺️ Roadmap

| Hito | Tema | Estado |
| :---: | --- | :---: |
| 0 | Fundamentos de JavaScript, TypeScript y React (`NOTAS.md`) | ✅ Completado |
| 1 | App corriendo en el emulador | ✅ Completado |
| 2 | Pantallas y navegación | ✅ Completado |
| 3 | Datos reales de una API | ✅ Completado |
| 4 | Favoritos | ✅ Completado |
| 5 | Persistencia de favoritos con AsyncStorage | ✅ Completado |
| 6 | Formulario con validación | ⬜ Pendiente |
| 7 | Tema claro y oscuro | ✅ Completado |
| 8 | Build instalable (APK) | ✅ Completado |

## 📁 Estructura del proyecto

```text
Split/
├── api/
│   └── data.json              # Datos servidos como API
├── assets/                    # Íconos, splash e imágenes
├── src/
│   ├── components/            # Componentes reutilizables (ThemedStatusBar)
│   ├── domain/                # Lógica de cálculo de deudas y tests
│   ├── hooks/                 # Hooks de la app y de queries
│   │   ├── queries/           # useGroups, useGroupDetail, useUserProfile, queryKeys
│   │   └── useTheme.ts        # Tema claro/oscuro respaldado por Redux
│   ├── navigation/            # Stack y tabs de React Navigation
│   ├── providers/             # AppProviders
│   ├── screens/               # Inicio, Detalle, Favoritos, Perfil, Ajustes
│   ├── services/              # apiClient, groupsService y usersService
│   ├── store/                 # Store global de Redux Toolkit
│   │   ├── slices/            # favoriteSlice, themeSlice y sus tests
│   │   ├── hooks.ts           # Hooks tipados de Redux
│   │   ├── selectors.ts       # Selectores de favoritos y tema
│   │   ├── store.ts           # configureStore y tipos RootState/AppDispatch
│   │   └── StorePersistence.tsx # Hidratación y persistencia con AsyncStorage
│   ├── theme/                 # Temas claro y oscuro
│   ├── types/                 # Tipos de dominio y navegación
│   └── utils/                 # isThemeMode, parseFavorites y claves de storage
├── app.json                   # Configuración de Expo
├── eas.json                   # Perfiles de EAS Build
├── eslint.config.js           # Configuración de ESLint
├── App.tsx
└── NOTAS.md                   # Apuntes de los fundamentos
```

## 📄 Licencia

Este proyecto está bajo la licencia MIT. Ver [LICENSE](LICENSE) para más detalles.
