# Lecturas para Todos

Sistema web para la biblioteca "Lecturas para Todos": permite ver qué libros tiene prestados cada usuario y explorar el catálogo por género con la disponibilidad de copias. Es de solo lectura y no tiene login.

## Tecnologías

| Área | Herramientas |
| --- | --- |
| Frontend | React 19, Vite, Tailwind CSS 3 |
| Navegación y estado | React Router 7, Redux Toolkit |
| Backend mock | MSW (Mock Service Worker) |
| Comunicación | REST (`fetch`) y GraphQL (Apollo Client) |
| Pruebas | Jest, React Testing Library, Cypress |

## Cómo funciona

- **REST** (`/api/usuarios`, `/api/generos`): usuarios con sus libros prestados y lista de géneros. Se cargan con *thunks* de Redux.
- **GraphQL** (`/graphql`, query `Libros`): libros de un género (máximo 10) con copias prestadas, disponibles y prestatarios actuales. Se consulta con `useQuery`.
- El backend mock vive en `src/mocks` (`db.js` datos, `handlers.js` endpoints) y se levanta en el navegador con MSW.

## Rutas

| Ruta | Pantalla |
| --- | --- |
| `/` | Usuarios y libros prestados |
| `/libros` | Libros por género |

## Ejecución

Requiere Node 20 o superior.

```bash
npm install
npm run dev        # http://localhost:5173
```

## Pruebas

```bash
npm run test:coverage   # unitarias + cobertura (reporte en coverage/unit)
npm run e2e             # levanta la app y corre Cypress + cobertura (coverage/e2e)
npm run cy:open         # Cypress en modo interactivo (con la app corriendo)
```

Metas de cobertura: unitarias > 70 % (Jest falla si no se cumple) y end-to-end > 50 %.

## Notas

- Los datos (incluidos los ISBN) son ficticios.
- El proyecto usa `legacy-peer-deps` (`.npmrc`) porque `@cypress/code-coverage` aún declara Babel 7 como peer.