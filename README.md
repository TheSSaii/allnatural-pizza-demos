# All Natural — dos propuestas de pedido por WhatsApp

> Propuesta no oficial. Demo de portafolio sin afiliación con la marca; se retira a solicitud del negocio.

![Vista previa de las dos propuestas para All Natural](docs/preview.jpg)

Dos sitios para All Natural, Pizzería Artesanal (Copacabana, Antioquia), construidos con Vite, React 19, TypeScript y Tailwind CSS 4. Los pedidos y las reservas se envían por WhatsApp; no hay backend.

- Portada: <https://thessaii.github.io/allnatural-pizza-demos/>
- Opción A: <https://thessaii.github.io/allnatural-pizza-demos/opcion-a/>
- Opción B: <https://thessaii.github.io/allnatural-pizza-demos/opcion-b/>
- Repositorio: <https://github.com/TheSSaii/allnatural-pizza-demos>

## Cómo correrlas

Cada opción es un proyecto independiente:

```bash
cd opcion-a-armador   # o opcion-b-catalogo
npm install
npm run dev
npm run build
npm run preview
```

## Opción A — armador de pizza

`opcion-a-armador/` es un armador paso a paso: línea, tamaño, sabor, borde, bebidas y cantidad. El resumen y el total se actualizan en vivo y el botón abre WhatsApp con el pedido completo.

- `src/data/business.ts`: carta, precios, horarios, sedes y contacto.
- `src/components/PizzaBuilder.tsx`: reglas del armador y cálculo del total.
- `src/utils/whatsapp.ts`: mensajes de pedido y de reserva.
- `src/utils/schedule.ts`: estado abierto/cerrado con hora de Bogotá.

## Opción B — catálogo visual

`opcion-b-catalogo/` muestra la carta por categorías con filtros, una bandeja de pedido persistente y el visor de la carta original.

- `src/data/business.ts`: misma fuente de datos del negocio.
- `src/components/OrderTray.tsx`: cantidades, subtotal, entrega y envío a WhatsApp.
- `src/components/MenuModal.tsx` y `src/components/Visit.tsx`: carta original y reserva.

## Decisiones clave

- Los ítems sin precio publicado se muestran como "Precio por confirmar" y se consultan por WhatsApp; no se inventaron valores.
- Las pizzas De la Casa usan los mismos tamaños que las Tradicionales. La carta original traía un error en el nombre del tamaño personal y se corrigió.
- Dos sabores solo están disponibles desde 6 porciones y dentro de la misma línea.
- El total del pedido es aproximado: no incluye domicilio ni recargos por confirmar.
- La reseña de Google que aparece es la única pública disponible; no hay testimonios inventados.
- El filtro de categoría queda en la URL (`?cat=bebidas`) y el pedido se guarda en `localStorage`.
- `.github/workflows/deploy.yml` compila ambas opciones con su `VITE_BASE_PATH` y copia `landing/index.html` como portada.

## Verificación

- `npm run build` pasa en ambos proyectos.
- 34 pruebas funcionales en navegador (Playwright + Chrome): armador, totales, enlaces de WhatsApp, filtros, bandeja, persistencia, modales con teclado, validaciones de reserva, sin errores de consola ni desbordamiento horizontal en 1440 px y 390 px.
- Lighthouse local: 100 en Accesibilidad, Buenas prácticas y SEO en ambas opciones.
