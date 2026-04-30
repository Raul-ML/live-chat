# Raul's Live Chat

ENGLISH (ESPAÑOL más abajo)

Raul's Live Chat is a fully functional real-time chat application built to practice and demonstrate full-stack development, WebSocket communication, relational database management, and secure user authentication. The app features public and private chat rooms, live participant tracking, room capacity limits, and message history.

## Purpose

This project was created to:

- Build a complete full-stack application with a custom REST API and real-time WebSocket layer.
- Practice secure authentication with JWT and bcrypt password hashing.
- Handle real-time bidirectional communication using Socket.io.
- Design and manage a relational PostgreSQL database with soft deletes and transactional integrity.
- Deploy a production-ready app across separate services (database, backend, frontend).

## Technologies Used

- **TypeScript** — end to end, both frontend and backend
- **React + Vite** — frontend SPA with CSS Modules
- **Node.js + Express** — REST API backend
- **Socket.io** — real-time WebSocket communication
- **PostgreSQL (Neon)** — serverless relational database
- **JWT** — stateless authentication (2-hour sessions)
- **bcrypt** — secure password hashing
- **Railway** — backend deployment
- **Vercel** — frontend deployment

## Main Features

- Public rooms always available, private rooms created on demand and auto-deleted when empty.
- Real-time online counter per room visible in the room selector.
- Live user list and message stream inside each chat room.
- Room capacity limit of 10 users, with the button disabled when full.
- Same user can connect from multiple browsers without being counted twice.
- Messages grouped by consecutive sender — username only shown on the first message of each group.
- Username filter blocking reserved names and offensive words, including leet-speak variants.
- HMAC-SHA256 derived short IDs for rooms — no random or guessable identifiers.
- Helmet and rate limiting on auth routes for basic production hardening.

## How to Use

Visit the live app:

➡️ https://live-chat-lilac-three.vercel.app

Register an account, pick a public room or create a private one, and share the room ID with whoever you want to invite.

## Notes

- The backend is hosted on Railway and the frontend on Vercel, both separately from the database for security and scalability.
- Credentials and secrets are never stored in the repository — all sensitive values are injected as environment variables at deploy time.
- Private rooms are soft-deleted automatically when the last user leaves.
- The JWT token expires after 2 hours, after which the user is redirected to the login page.

---

# Raul's Live Chat

ESPAÑOL

Raul's Live Chat es una aplicación de chat en tiempo real completamente funcional, creada para practicar e implementar desarrollo full-stack, comunicación por WebSockets, gestión de bases de datos relacionales y autenticación segura de usuarios. La app incluye salas públicas y privadas, seguimiento de participantes en tiempo real, límite de aforo y historial de mensajes.

## Objetivo del Proyecto

Este proyecto fue desarrollado para:

- Construir una aplicación full-stack completa con API REST propia y capa WebSocket en tiempo real.
- Practicar autenticación segura con JWT y hashing de contraseñas con bcrypt.
- Gestionar comunicación bidireccional en tiempo real con Socket.io.
- Diseñar y administrar una base de datos relacional PostgreSQL con soft deletes e integridad transaccional.
- Desplegar una aplicación lista para producción en servicios separados (base de datos, backend, frontend).

## Tecnologías Utilizadas

- **TypeScript** — de extremo a extremo, tanto en frontend como en backend
- **React + Vite** — SPA frontend con CSS Modules
- **Node.js + Express** — API REST backend
- **Socket.io** — comunicación WebSocket en tiempo real
- **PostgreSQL (Neon)** — base de datos relacional serverless
- **JWT** — autenticación stateless (sesiones de 2 horas)
- **bcrypt** — hashing seguro de contraseñas
- **Railway** — despliegue del backend
- **Vercel** — despliegue del frontend

## Funciones Principales

- Salas públicas siempre disponibles, salas privadas creadas bajo demanda y eliminadas automáticamente al quedarse vacías.
- Contador de usuarios online por sala visible en tiempo real en el selector de salas.
- Lista de usuarios y mensajes en directo dentro de cada sala.
- Límite de aforo de 10 usuarios por sala, con el botón desactivado cuando está llena.
- El mismo usuario puede conectarse desde varios navegadores sin ser contado dos veces.
- Mensajes agrupados por emisor consecutivo — el nombre solo se muestra en el primer mensaje de cada grupo.
- Filtro de nombres de usuario que bloquea nombres reservados y palabras ofensivas, incluyendo variantes en leet-speak.
- Short IDs de salas derivados con HMAC-SHA256 — sin identificadores aleatorios ni predecibles.
- Helmet y rate limiting en las rutas de autenticación para un nivel básico de seguridad en producción.

## Cómo Usarlo

Accede a la aplicación:

➡️ https://live-chat-lilac-three.vercel.app

Regístrate, elige una sala pública o crea una privada, y comparte el ID de la sala con quien quieras invitar.

## Notas

- El backend está alojado en Railway y el frontend en Vercel, ambos separados de la base de datos por seguridad y escalabilidad.
- Las credenciales y secretos nunca se almacenan en el repositorio — todos los valores sensibles se inyectan como variables de entorno en el momento del despliegue.
- Las salas privadas se eliminan automáticamente (soft delete) cuando el último usuario abandona la sala.
- El token JWT expira a las 2 horas, tras lo cual el usuario es redirigido a la página de login.
