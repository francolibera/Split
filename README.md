Split

Aplicación móvil desarrollada con React Native, Expo y TypeScript para dividir gastos compartidos entre amigos y calcular cómo saldar las cuentas con la menor cantidad de transferencias posibles.

Requisitos previos

Node.js (v20 LTS o superior)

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

Roadmap de desarrollo

[x] Hito 0: Fundamentos de JavaScript, TypeScript y React (NOTAS.md).

[x] Hito 1: Configuración de entorno, inicialización con Expo + TypeScript y ejecución en emulador.

[ ] Hito 2: Navegación tipada con React Navigation, pantallas base y listas con FlatList.

[ ] Hito 3: Modelado de dominio y algoritmo de simplificación de deudas.

[ ] Hito 4: Manejo de estado global y persistencia local.
