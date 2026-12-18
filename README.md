Split

Aplicación móvil desarrollada con React Native, Expo y TypeScript para dividir gastos compartidos entre amigos y calcular cómo saldar las cuentas con la menor cantidad de transferencias posibles.

Requisitos previos

Node.js (v22.13 LTS o superior; requerido por Expo SDK 58)

pnpm (gestor de paquetes)

Android Studio (con un emulador configurado) o la app Expo Go instalada en un dispositivo físico Android/iOS.

Cómo inicializar y correr el proyecto

Clonar el repositorio e ingresar a la carpeta:

git clone <https://github.com/francolibera/Split>
cd Split

Instalar las dependencias:
(El proyecto incluye un archivo .npmrc con node-linker=hoisted para asegurar la compatibilidad entre pnpm y Metro Bundler).

pnpm install

Iniciar el servidor de desarrollo de Expo:

pnpm expo start

Abrir la aplicación:

En emulador Android: Con el emulador encendido, presioná la tecla a en la terminal.

En dispositivo físico: Escaneá el código QR desde la app Expo Go (conectado a la misma red Wi-Fi).

Build instalable (Android / APK)

El perfil `preview` de `eas.json` genera un APK instalable directamente en un dispositivo o emulador Android (no un AAB de Play Store).

Requisitos: tener una cuenta de Expo e iniciar sesión con `eas login`.

Generar el APK:

eas build -p android --profile preview

Al finalizar, EAS muestra el link de descarga del APK. También se puede instalar por `adb`:

adb install ruta/al/archivo.apk

Descarga del APK (Hito 8): https://expo.dev/artifacts/eas/Y1djO7MrusMSYq7_qpdodu6Yp2vCPEGvoKMWLeU4oIs.apk

Página del build: https://expo.dev/accounts/francolibera/projects/God/builds/e3b92cca-bebe-409e-bbcd-b6212064f070

Roadmap de desarrollo

[x] Hito 0: Fundamentos de JavaScript, TypeScript y React (NOTAS.md).

[x] Hito 1: Configuración de entorno, inicialización con Expo + TypeScript y ejecución en emulador.

[x] Hito 2: Navegación tipada con React Navigation, pantallas base y listas con FlatList.

[ ] Hito 3: Modelado de dominio y algoritmo de simplificación de deudas.

[ ] Hito 4: Manejo de estado global y persistencia local.
[x] Hito 8: Build instalable (APK).
