import { z } from "zod";
import { uuidSchema, paginationQuery } from "./common.js";

export const createTodoBody = z.object({
  title: z.string().min(1),
  description: z.string().min(1),
  userId: uuidSchema,
  completed: z.boolean().optional(),
});

export const putTodoBody = z.object({
  title: z.string().min(1),
  description: z.string().min(1),
  completed: z.boolean(),
});

export const patchTodoBody = z.object({
  title: z.string().min(1).optional(),
  description: z.string().min(1).optional(),
  completed: z.boolean().optional(),
  userId: uuidSchema.optional(),
}).refine(obj => Object.keys(obj).length > 0, {
  message: "En az bir alan güncellenmeli",
});

export const todoIdParam = z.object({ id: uuidSchema });

export const listTodosQuery = paginationQuery;              // completed, q, page, limit, sort, order
export const userTodosQuery = paginationQuery.pick({       // users/:id/todos için
  page: true, limit: true, completed: true, order: true
});
