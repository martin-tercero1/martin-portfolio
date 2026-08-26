---
title: "ServiYA"
tier: "archive"
method: "WS"
endpoint: "/serviya/chat"
status: "200 OK"
year: "2024"
role: "Full stack — real-time chat module"
context: "No Country · services marketplace MVP"
summary: "Services marketplace MVP — I owned the real-time chat module end to end, frontend and backend, on a two-month sprint."
summary_es: "MVP de marketplace de servicios — me hice cargo del módulo de chat en tiempo real de punta a punta, frontend y backend, en un sprint de dos meses."
problem: "A marketplace is only useful if both sides can talk. Clients needed to reach professionals about a job without leaving the platform, and the MVP had a two-month window to prove that loop worked."
built: "The chat module on both sides of the wire: the message gateway and MongoDB persistence in the Node and Express backend, and the React client that consumes it. Conversations are scoped to a service request, so a thread carries the job it belongs to instead of floating free."
hard: "Keeping message state honest across reconnects. A dropped connection cannot silently lose a message or replay one twice, so ordering and delivery had to hold when the network did not — the part of the feature nobody notices unless it breaks."
stack: ["Node.js", "Express", "MongoDB", "WebSockets", "React"]
image: "/img/projects/servi-ya.png"
liveDemo: "https://serviya-front.vercel.app/"
sourceCode: "https://github.com/No-Country-simulation/c16-22-n-node-react"
order: 1
---
