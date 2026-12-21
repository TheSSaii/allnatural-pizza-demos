# All Natural · Demos web

> **Propuesta no oficial.** Demo de portafolio sin afiliación con la marca; se retira a solicitud del negocio.

![Vista previa de las dos propuestas para All Natural](docs/preview.jpg)

Dos propuestas de demo para **All Natural, Pizzería Artesanal** (Copacabana, Antioquia), hechas con Vite + React + TypeScript + Tailwind CSS. Las dos son sitios completos, responsivos y sin backend: los pedidos y las reservas se envían por WhatsApp con el mensaje ya armado.

- **Portada de las demos (GitHub Pages):** <https://thessaii.github.io/allnatural-pizza-demos/>
- **Opción A publicada:** <https://thessaii.github.io/allnatural-pizza-demos/opcion-a/>
- **Opción B publicada:** <https://thessaii.github.io/allnatural-pizza-demos/opcion-b/>
- **Repositorio:** <https://github.com/TheSSaii/allnatural-pizza-demos>

## Cómo correrlas

Cada opción es un proyecto independiente:

```bash
cd opcion-a-armador
npm install
npm run dev
```

```bash
cd opcion-b-catalogo
npm install
npm run dev
```

Para compilar:

```bash
npm run build
npm run preview
```

Las dependencias ya están instaladas en el workspace. Ambos proyectos compilan sin errores.

## Opción A · `opcion-a-armador/`

**Concepto:** “La mesa de All Natural”. Estética editorial cálida de trattoria artesanal: papel crema, rojo tomate, verde albahaca, tipografía serif suave (Fraunces), acentos escritos a mano (Yellowtail) y fotos enmarcadas como láminas.

**Idea central:** un armador de pizza paso a paso que termina en un pedido listo para WhatsApp.

Incluye:

- Hero con estado de atención calculado en vivo (hora de Colombia), horario, calificación de Google y accesos a pedido y reserva.
- “Arma tu pizza paso a paso”: línea (Tradicionales / De la Casa), tamaño, sabor o mitad y mitad, borde relleno, bebidas y cantidad. El resumen se actualiza en vivo y el botón abre WhatsApp con el pedido completo y el total aproximado.
- Carta completa organizada por categorías y con precios, más un visor modal de la carta original en cuatro páginas.
- Sección de marca con fotos reales, reseña de Google y datos de domicilio, reservas y pagos.
- Formulario de reserva que valida los datos y abre WhatsApp con fecha, hora, número de personas y nota.
- Barra fija inferior en móvil con Llamar y Pedir por WhatsApp.

## Opción B · `opcion-b-catalogo/`

**Concepto:** “El mostrador”. Estética más gráfica y enérgica, de cartel de pizzería de barrio: espresso profundo, crema, rojo, verde y mostaza; tipografía display expresiva (Bricolage Grotesque), texto limpio (Instrument Sans) y acentos manuscritos (Caveat). Nada de motivos mexicanos.

**Idea central:** un catálogo visual con filtros por categoría, pedido directo por producto y una bandeja de pedido persistente que arma el mensaje de WhatsApp.

Incluye:

- Hero oscuro con foto principal, collage de producto y cinta en movimiento (se detiene con `prefers-reduced-motion`).
- Tres favoritas de la casa con foto y botón para agregar al pedido.
- Carta con filtros por categoría (Todos, Tradicionales, De la Casa, Calzones, Lasañas, Para picar, Bebidas). El filtro queda reflejado en la URL (`?cat=bebidas`).
- Tarjetas de producto con selector de tamaño o de sabor/marca, precio actual, botón “Agregar” y botón directo para pedir ese producto por WhatsApp. Los ítems sin precio visible muestran “Precio por confirmar” y llevan a preguntar por WhatsApp.
- Bandeja “Tu pedido”: drawer en escritorio y bottom sheet en móvil, con cantidades, subtotal, tipo de entrega (domicilio o recoger), validación de nombre y dirección, y envío del pedido completo por WhatsApp. El pedido se guarda en `localStorage`.
- Galería modal de la carta original.
- Sección de visita con horario, dirección, medios de pago y formulario de reserva por WhatsApp.

## Datos, correcciones y criterios de sentido común

- **Horario:** lunes a jueves, 4:00 p.m. – 10:00 p.m.; viernes a domingo, 4:00 p.m. – 12:00 a.m. La hora de apertura (4:00 p.m.) se tomó de la ficha de Google Maps, que solo listaba ese dato.
- **Tamaños de pizza:** Personal (22 cm, 4 porciones), Mediana (30 cm, 6 porciones) y Familiar (35 cm, 8 porciones). En la carta original la primera aparecía como “Familiar (4 porciones)”; se corrigió a Personal.
- **Pizzas De la Casa:** la carta traía precios ($30.500 / $49.500 / $63.500) sin diámetro ni porciones; se les asignaron los mismos tamaños que a las Tradicionales.
- **Dos sabores:** desde 6 porciones (Mediana o Familiar) y dentro de la misma línea. El armador de la Opción A lo resuelve automáticamente; en la Opción B se indica en la nota del pedido.
- **Vegetariana:** se dejó sin tocineta para que coincida con el nombre.
- **Lasaña de carne (pollo):** se organizó como “Lasaña de Carne o Pollo”, con descripción de carne boloñesa o pollo.
- **Precios faltantes:** Tres Cordilleras, licores, bebidas calientes y bordes rellenos no tienen precio en la carta. No se inventaron valores: se muestran como “por confirmar” y se gestionan por WhatsApp. El total del pedido es aproximado y no incluye domicilio ni recargos por confirmar.
- **Domicilio:** se coordina por WhatsApp; no se inventó tarifa ni zona de cobertura.
- **Pagos:** efectivo, Nequi, Daviplata, transferencia, tarjetas y bancos locales, según lo indicado.
- **Reseñas:** solo se usó la reseña real de Google (5,0; Yosedaval Córdoba; comida, servicio y ambiente 5/5; sin texto). No se inventaron testimonios.
- **WhatsApp:** +57 324 2411582 (`wa.me/573242411582`).
- **Instagram:** [@pizzaallnaturalfood](https://www.instagram.com/pizzaallnaturalfood).
- **Dirección:** Cra. 55 #49A-21, Copacabana, Antioquia (Plus Code 8FWQ+5J Copacabana).
- **Fotos y logo:** se usaron los archivos entregados en el chat. Las imágenes se recortaron y convirtieron a WebP para aligerar la carga; no se usaron fotos de terceros de Google Maps. Los originales y los archivos procesados quedan en `_source/attachments/` y `_source/processed/`.

## Estructura de cada proyecto

- `src/data/business.ts`: única fuente de verdad (negocio, horarios, carta, precios, imágenes).
- `src/utils/whatsapp.ts`: construcción de enlaces `wa.me` con mensajes codificados.
- `src/utils/schedule.ts`: estado “Abierto ahora / Cerrado ahora” con hora de Bogotá.
- `src/components/`: secciones y componentes de cada propuesta.
- `public/images/`: imágenes optimizadas usadas por el sitio.

## Verificación

- `npm run build` pasa en ambos proyectos.
- 34 pruebas funcionales en navegador (Playwright + Chrome): armador, totales, enlaces de WhatsApp, filtros, bandeja, persistencia, modales con teclado, validaciones de reserva, sin errores de consola y sin desbordamiento horizontal en 1440 px y 390 px.
- Lighthouse local: 100 en Accesibilidad, 100 en Buenas prácticas y 100 en SEO para ambas opciones.
