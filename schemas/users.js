import { z } from "zod";
import { uuidSchema } from "./common.js";

export const createUserBody = z.object({
  username: z.string().min(3),
  email: z.string().email(),
  password: z.string().min(6),
});

export const userIdParam = z.object({ id: uuidSchema });
