# Kontar

Contador diferencial para sangre periférica y médula ósea. Se usa en el teléfono, tocando la pantalla o con un teclado numérico externo, y funciona sin internet.

## Instalar en el iPhone

1. Abre el enlace de la app en **Safari**.
2. Toca **Compartir**. Si no lo ves, toca primero **···**
3. Elige **Agregar a inicio**.
4. Abre **Kontar** desde su ícono, escribe tu institución y operador, y elige tu teclado.

En Android, abre el enlace en Chrome y elige **Instalar app** en el menú.

## Teclas durante el conteo

| Tecla | Teclado con 000 y Back Space | Teclado estándar |
|---|---|---|
| 0–9 y punto | Cuentan una célula | Cuentan una célula |
| + | Cambia de página | Cambia de página |
| Back Space | Deshace la última | – |
| − | Resta: después pulsa la célula | Deshace la última |
| / | – | Resta: después pulsa la célula |
| Enter | Termina; Enter otra vez confirma | Igual |
| * | Descarta, o responde "no" | Igual |
| 000 | No hace nada | – |

El parlante activa o silencia los tonos. La primera vez abre una prueba, porque en algunos iPhone el sonido bloquea el teclado externo: ahí se elige un modo que no lo bloquee. Suena un tono largo cada 100 células y tres al llegar a la meta.

## Escribir texto con el teclado numérico conectado

El iPhone esconde su teclado cuando hay uno externo. Junto a cada campo de texto, **Abc** abre un teclado de letras.

## Dónde quedan los datos

Todo queda en el teléfono de cada persona. Nada se envía a GitHub ni a otro servidor. Si se borra la app, se borran los datos: usa **Respaldo → Exportar** para guardar una copia.

Identifica las muestras solo con su número, nunca con datos del paciente. No subas respaldos a este repositorio.

## Publicar en GitHub Pages

1. Sube todos estos archivos a la rama `main` del repositorio.
2. En el repositorio: **Settings → Pages → Deploy from a branch → `main` / `(root)` → Save**.
3. En unos minutos queda en `https://rbenavente-dev.github.io/kontar/`.

Al subir un cambio, cada teléfono lo descarga al abrir la app con internet y lo muestra la vez siguiente.

La fuente Atkinson Hyperlegible se distribuye con su licencia, en `fuente/LICENCIA.txt`.
