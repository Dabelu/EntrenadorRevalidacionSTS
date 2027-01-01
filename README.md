<p align="center"><img src="desktop/build/icon.png" width="96" alt=""></p>

# Entrenador Revalidación STS

Entrenador sin conexión para la prueba de AESA que revalida el certificado teórico STS de drones y, con él, los de A1/A3 y A2. Practicas por materias con la explicación de cada respuesta, repasas tus fallos y haces simulacros con el formato de la prueba.

*Offline trainer, in Spanish, for the Spanish STS drone theory revalidation test (covers A1/A3, A2 and STS).*

![Pantalla de inicio: diez drones, uno por materia, a la altura de las preguntas dominadas](docs/captura.png)

> **No es una app oficial ni usa preguntas de AESA.** Las preguntas son originales, escritas a partir de los temarios y del reglamento, y pueden tener errores. Si algo no cuadra, manda el texto legal.

## Descargar

En [Releases](https://github.com/Dabelu/EntrenadorRevalidacionSTS/releases/latest):

- **Cualquier sistema:** `EntrenadorRevalidacionSTS.html`. Ábrelo con el navegador; no necesita conexión ni instalación.
- **Windows:** `EntrenadorRevalidacionSTS-Windows.zip`. Descomprime y abre el `.exe`, no se instala. No está firmado: si SmartScreen avisa, «Más información» y «Ejecutar de todas formas».
- **Linux:** el `.AppImage`. Dale permiso de ejecución y ábrelo.

El progreso se guarda en tu navegador o en tu equipo. No se envía a ningún sitio.

## Qué incluye

- **452 preguntas en 10 materias**, con explicación y referencia. De ellas, 30 cambian de datos cada vez. Salen de los entrenadores de A1/A3, A2 y STS, sin las repetidas.
- **Simulacros:** 52 preguntas en 52 minutos. Se aprueba con el 75 %: 39 de 52.
- **Repaso de fallos:** una pregunta fallada vuelve hasta que la aciertas dos veces seguidas.
- **Teclado:** `A`-`D` o `1`-`4` para responder, flechas para moverte.

## ¿Es para ti?

- **Tu certificado STS caduca pronto:** sí. La prueba se pide desde cuatro meses antes de la fecha y hasta 72 horas antes, y solo hay un intento por solicitud.
- **Ya ha caducado:** no. Toca repetir la formación y los exámenes, así que usa los otros entrenadores.
- **Te lo sacas por primera vez:** no. Usa el [Entrenador STS](https://github.com/Dabelu/EntrenadorSTS).

## Sin confirmar

- AESA publica las materias y el número de preguntas, pero no cuántas pone de cada una. Aquí se reparten casi por igual.
- Tampoco aclara si los fallos restan. Aquí no restan.
- Los temarios y el reglamento cambian. Las preguntas siguen el Reglamento (UE) 2019/947 consolidado a 1 de mayo de 2025.

## Fuentes

- [AESA, revalidación y renovación](https://www.seguridadaerea.gob.es/es/ambitos/drones/formacion-de-pilotos-a-distancia-de-uas-drones/revalidacion-y-renovacion-de-los-certificados-teoricos)
- [AESA, materias de cada prueba (GU23)](https://www.seguridadaerea.gob.es/sites/default/files/FOR-UAS-P01-GU23_Ed_02_Esquema_de_revalidacion_y_renovacion_de_la_formacion_A1A3__A2_y_STS_teorico.pdf)
- [AESA, guía de inscripción (GU24)](https://www.seguridadaerea.gob.es/sites/default/files/FOR-UAS-P01-GU24_Ed_02_Guia_de_inscripcion_a_la_prueba_de_revalidacion_de_los_certificados_A1A3__A2_y_STS.pdf)
- [Reglamento (UE) 2019/947](https://eur-lex.europa.eu/legal-content/ES/TXT/?uri=CELEX:02019R0947-20250501)
- [Real Decreto 517/2024](https://www.boe.es/buscar/act.php?id=BOE-A-2024-11377)

## Otros exámenes

- [Entrenador STS](https://github.com/Dabelu/EntrenadorSTS)
- [Entrenador A1/A3](https://github.com/Dabelu/EntrenadorA1A3)
- [Entrenador A2](https://github.com/Dabelu/EntrenadorA2)
- [Entrenador Radiofonista](https://github.com/Dabelu/EntrenadorRadiofonista)

## Corregir o añadir preguntas

Están en `src/bank1.js` (materias 1 a 5) y `src/bank2.js` (6 a 10), una por línea. Las que cambian de datos están en `src/app.js`. No cambies el `id` de una pregunta existente: el progreso guardado depende de él.

```sh
npm install
npm test                    # genera EntrenadorRevalidacionSTS.html y lo prueba (necesita Chrome)
cd desktop && npm install
npm run dist                # programas de Windows y Linux en dist-desktop/
```

## Licencia

Código y preguntas: © 2026 Dabelu, [todos los derechos reservados](LICENSE). Puedes descargar la app y usarla gratis para uso personal. Tipografía B612: [SIL Open Font License 1.1](fonts/OFL.txt).
