import { z } from "zod";
export const uuidSchema = z.string().uuid("id geçerli bir uuid olmalı");
export const paginationQuery = z.object({
  page: z.coerce.number().int().min(1).default(1).optional(),
  limit: z.coerce.number().int().min(1).max(100).default(10).optional(),
  sort: z.enum(["createdAt"]).default("createdAt").optional(),
  order: z.enum(["asc", "desc"]).default("desc").optional(),
  q: z.string().trim().min(1).optional(),
  completed: z
    .enum(["true", "false"])
    .transform(v => v === "true")
    .optional(),
});

