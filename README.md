# EquiposFutbol — React Native con Expo (Corte 4)

Aplicación móvil multiplataforma en React Native que consume una API REST propia desplegada en producción.

**Alexis Cera** · acerap@unicartagena.edu.co
Universidad de Cartagena · Ejercicio 8 — EquiposFutbol

---

## Qué hace

| Requisito | Dónde está |
|---|---|
| Login | `LoginScreen.js` contra `POST /api/v1/auth/login` |
| Recordatorio de clave por email | `LoginScreen.js` contra `POST /api/v1/auth/recuperar-clave` |
| CRUD tabla Equipos | `EquiposScreen.js` y `EquipoFormScreen.js` |
| CRUD tabla Usuarios | `UsuariosScreen.js` y `UsuarioFormScreen.js` |
| Reporte 1 de Equipos | Por país — `/reportes/por-pais?pais=` |
| Reporte 2 de Equipos | Por rendimiento — `/reportes/por-rendimiento?minimoGoles=` |
| Reporte 1 de Usuarios | Por fragmento de nombre — `/reportes/por-nombre?fragmento=` |
| Reporte 2 de Usuarios | Por fecha de registro — `/reportes/por-fecha?desde=&hasta=` |
| Sensor 1 | Acelerómetro — agitar el teléfono limpia los campos del login |
| Sensor 2 | Sensor de luz — muestra la luz ambiente en lux |
| Base de datos | PostgreSQL en Render, a través de la API |

## El backend

La persistencia no está en el dispositivo: vive en una API REST propia, escrita en Java 21 con Spring Boot y arquitectura hexagonal, sobre PostgreSQL.

- API en producción: https://equiposfutbol-api.onrender.com
- Código del backend: https://github.com/AlexisJuliette/equiposfutbol-api

Es la misma API que sirve a las aplicaciones de los cortes 2 y 3. No se modificó ni una línea para este corte.

## Cómo instalarla y probarla

Necesitas Node.js 20 o superior y un emulador de Android, o un teléfono con Expo Go instalado.

```bash
git clone https://github.com/AlexisJuliette/equiposfutbol-expo.git
cd equiposfutbol-expo
npm install
npx expo start
```

Con el servidor de desarrollo abierto:

- Presiona `a` para abrirla en un emulador de Android conectado.
- O escanea el código QR con Expo Go desde un teléfono en la misma red.

Si la tecla `a` no encuentra el emulador, falta la variable del SDK de Android:

```powershell
$env:ANDROID_HOME = "$env:LOCALAPPDATA\Android\Sdk"
$env:Path += ";$env:ANDROID_HOME\platform-tools;$env:ANDROID_HOME\emulator"
```

## Primera ejecución: la espera

El servicio de Render está en plan gratuito y se duerme tras 15 minutos sin tráfico. La primera llamada lo despierta y puede tardar cerca de un minuto. Por eso el cliente usa un límite de espera de 90 segundos en lugar del que trae `fetch` por defecto.

Para evitar la espera en una demostración, abre https://equiposfutbol-api.onrender.com/api/v1/equipos en el navegador un minuto antes.

## Estructura

```
EquiposFutbolExpo/
├── App.js                      Navegación entre las seis pantallas
└── src/
    ├── estilos.js              Paleta y estilos compartidos
    ├── api/
    │   └── client.js           Las catorce llamadas a la API
    └── screens/
        ├── LoginScreen.js      Autenticación, recuperación y sensores
        ├── MenuScreen.js
        ├── EquiposScreen.js    Listado, reportes y borrado
        ├── EquipoFormScreen.js Alta y edición
        ├── UsuariosScreen.js   Listado, reportes y borrado
        └── UsuarioFormScreen.js
```

## Decisiones que vale la pena señalar

**Ninguna pantalla construye URLs ni cabeceras.** Todo pasa por `src/api/client.js`. Si la dirección del servidor cambiara, se toca un archivo.

**Las reglas de negocio no se repiten en el cliente.** La aplicación no valida que los partidos ganados más los empates no superen los jugados: esa invariante vive en el dominio del backend. La app envía los datos y muestra el mensaje que devuelve la API.

**La contraseña nunca viaja de vuelta.** La base guarda solo el hash BCrypt. Por eso, al editar un usuario, el campo de contraseña ni siquiera se dibuja.

**El acelerómetro usa `useRef` y no `useState`.** El sensor emite lecturas varias veces por segundo; guardar ese valor en el estado redibujaría la pantalla en cada lectura.

**La lista se refresca con `useFocusEffect`.** Al volver del formulario, la pantalla recarga los datos del servidor en vez de mantener una copia local desactualizada.

## Diferencias con los cortes anteriores

| | Corte 2 — Kodular | Corte 3 — Android Studio | Corte 4 — React Native |
|---|---|---|---|
| Armado del JSON | `join` de 25 huecos, a mano | Retrofit serializa el objeto | `JSON.stringify` |
| Llamadas asíncronas | Evento `GotText` | Corrutinas con `suspend` | `async` / `await` |
| Interfaz | Bloques arrastrados | XML aparte del código | JSX junto al código |
| Plataformas | Android | Android | Android e iOS |

## Limitaciones conocidas

**Los endpoints no exigen autenticación.** El login valida credenciales, pero cualquiera con la URL puede consultar o modificar datos. La solución sería JWT; queda fuera del alcance de la actividad.

**El remitente del correo no está verificado con DKIM.** El dominio `unicartagena.edu.co` lo administra la universidad, así que no es posible publicar los registros que Gmail exige. El correo de recuperación llega, pero puede caer en spam.

**La base de datos gratuita de Render expira el 18 de diciembre de 2026.** Después de esa fecha hay que recrearla y actualizar las variables de entorno del servicio.

**El sensor de luz solo existe en Android** y no todos los emuladores lo simulan. La aplicación lo detecta con `LightSensor.isAvailableAsync()` y avisa en pantalla si no está disponible, en vez de fallar.

**Se distribuye como proyecto de Expo, no como APK firmado.** Generar un APK requiere EAS Build, que compila en la nube y necesita cuenta de Expo.