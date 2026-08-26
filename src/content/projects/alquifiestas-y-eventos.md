---
title: "Alquifiestas y Eventos"
tier: "featured"
method: "POST"
endpoint: "/alquifiestas/reservations"
status: "200 OK"
year: "2025"
role: "Solo developer — front-to-back"
context: "Self-directed · party-supply rental business"
summary: "A rental-and-events platform for a family-owned party-supply business — built solo, front-to-back, and running in production."
problem: "The business booked rentals out of messages and memory, with no catalog and nothing tracking what was already reserved. Double-bookings were a matter of when, not if."
built: "The whole platform on Next.js and Supabase — public catalog, guest reservation flow, and a staff panel. At its core, a rental availability engine (occupancy windows, overdue blocking) written as SQL RPCs over RLS-locked tables, so the booking rules can't be bypassed from the client. Plus web-push order alerts and auto-generated receipt PDFs."
hard: "Staying accountable for code built with AI. I drove the build with a Claude Code pipeline (spec → code → test → review), but availability logic in SQL isn't something you trust because a model wrote it — so review was the gate, with rules like void-not-delete. AI made it faster; being careful about what shipped was the point."
role_es: "Desarrollador solo — de punta a punta"
context_es: "Proyecto propio · alquiler de artículos para fiestas"
summary_es: "Una plataforma de alquiler y eventos para un negocio familiar de artículos para fiestas — construida en solitario, de punta a punta, y en producción."
problem_es: "El negocio gestionaba los alquileres por mensajes y de memoria, sin catálogo y sin nada que llevara registro de lo ya reservado. Las dobles reservas eran cuestión de cuándo, no de si."
built_es: "Toda la plataforma en Next.js y Supabase — catálogo público, flujo de reserva para invitados y un panel para el personal. En su núcleo, un motor de disponibilidad de alquiler (ventanas de ocupación, bloqueo por mora) escrito como RPCs de SQL sobre tablas protegidas con RLS, de modo que las reglas de reserva no se pueden saltar desde el cliente. Además, alertas de pedidos por web-push y recibos en PDF generados automáticamente."
hard_es: "Responder por código construido con IA. Llevé el desarrollo con un pipeline de Claude Code (spec → código → pruebas → revisión), pero la lógica de disponibilidad en SQL no es algo en lo que confíes solo porque lo escribió un modelo — así que la revisión fue el filtro, con reglas como anular-en-vez-de-borrar. La IA lo hizo más rápido; ser cuidadoso con lo que salía a producción era el punto."
stack: ["Next.js 16", "React 19", "TypeScript", "Supabase", "PostgreSQL (RLS)", "Edge Functions", "Claude Code"]
liveDemo: "https://alquifiestasyeventos.com"
order: 1
---
