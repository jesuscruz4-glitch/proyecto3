# Proyecto 3: Lecturas

Aplicación NativeScript con Angular para buscar lecturas en una API Express, guardar favoritos y mantener una lista reactiva de lectura con NgRx. El servicio Express consulta el catálogo almacenado en SQLite.

## Requisitos

- Node.js 22 o superior.
- NativeScript CLI (`npm install -g nativescript`).
- Para ejecutar la app: Android SDK configurado.

## Instalar dependencias

Desde la carpeta del proyecto:

```powershell
npm install
```

## Iniciar la API y SQLite

```powershell
npm run start:api
```

La API escucha en `http://localhost:3000`. El primer inicio crea `server/data/books.sqlite` y carga el catálogo de ejemplo. Búsqueda: `GET /api/books?search=garcia`; estado: `GET /health`.

En un emulador Android, la app usa `http://10.0.2.2:3000` como URL inicial. Para conectar un teléfono o compartir la API, inicia Ngrok en el equipo donde corre Express:

```powershell
ngrok http 3000
```

Copia la URL HTTPS que muestra Ngrok en **Ajustes → URL base de Express / Ngrok** y guarda los cambios.

## Ejecutar la aplicación

```powershell
npm run build:android
```

Después de configurar un emulador o dispositivo Android, usa el comando `ns run android` para instalar y abrir la app. La búsqueda HTTP se implementa en `BooksApiService`; el nombre, la URL de API y los favoritos usan `ApplicationSettings` del dispositivo. El botón **Leer ahora** despacha la acción NgRx `readNow`; **Inicio** selecciona el listado del Store de forma reactiva.

## Pruebas de API

```powershell
npm run test:api
```
