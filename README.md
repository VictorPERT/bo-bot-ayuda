# Backoffice Ayuda WhatsApp

Aplicación Angular + TypeScript para atención y operación del bot de ayuda. Requiere Node.js 22.12 o superior; el contenedor de build usa Node 22. El frontend contiene vistas de resumen, conversaciones, categorías, incidencias, contactos y agentes.

## Levantar

```powershell
Copy-Item .env.example .env
docker compose up --build -d
```

Abre `http://localhost:8080`. Nginx sirve Angular y reenvía `/api` al backend configurado en `BOT_API_URL`. Así el navegador usa el mismo origen y no hace falta habilitar CORS en el bot.

## Backend

El backend existente está en `C:\gdg\bot-ayuda-whatsapp`, desplegado según el equipo en `161.132.48.67:3002`. El BO no se conecta a PostgreSQL ni RabbitMQ: usa la API HTTP del bot. La rama de trabajo `feat/reglas-bloqueo-y-produccion` implementa F5 y las rutas CRM. El MVP funciona sin token ni login, como se acordó.

Rutas consumidas por la interfaz:

- `GET /api/conversaciones?modo=humano&estado=abierta,pendiente`
- `GET /api/conversaciones/:id/mensajes`, `POST /api/conversaciones/:id/mensajes`
- `POST /api/conversaciones/:id/tomar`, `PATCH /api/conversaciones/:id/estado`
- `GET /api/categorias`, `POST /api/categorias`, `PATCH /api/categorias/:id`
- `GET /api/incidencias`, `GET /api/contactos`, `GET /api/agentes`, `POST /api/agentes`

El schema Prisma y el SQL de propuesta incluyen categorías y relaciones con conversaciones; el SQL compartido no debe ejecutarse sobre la base existente porque no refleja exactamente su esquema/migraciones.

## Estructura

- `src/app/pages`: vistas de operación.
- `src/app/api.service.ts`: cliente HTTP para el backend.
- `docker-compose.yml`, `Dockerfile`, `nginx.conf.template`: build y despliegue del frontend con proxy de API.
