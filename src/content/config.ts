import { defineCollection, z } from "astro:content";

/**
 * Projects are modelled as documented endpoints.
 * `method` encodes the nature of the work, `status` encodes whether the
 * artifact is still reachable today — that's how a closed client project
 * reads as 410 Gone rather than a broken link.
 */
const project = defineCollection({
  type: "content",
  schema: z.object({
    title: z.string(),
    tier: z.enum(["featured", "archive"]),
    method: z.enum(["GET", "POST", "PUT", "WS"]),
    endpoint: z.string(),
    status: z.enum(["200 OK", "410 Gone"]),
    statusNote: z.string().optional(),
    year: z.string(),
    role: z.string(),
    context: z.string(),
    summary: z.string(),
    problem: z.string().optional(),
    built: z.string().optional(),
    hard: z.string().optional(),
    // Spanish counterparts — optional; components fall back to the English field.
    statusNote_es: z.string().optional(),
    role_es: z.string().optional(),
    context_es: z.string().optional(),
    summary_es: z.string().optional(),
    problem_es: z.string().optional(),
    built_es: z.string().optional(),
    hard_es: z.string().optional(),
    stack: z.array(z.string()).default([]),
    image: z.string().optional(),
    sourceCode: z.string().optional(),
    liveDemo: z.string().optional(),
    order: z.number(),
  }),
});

export const collections = { projects: project };
