import { Router } from "express";
import { zValidate } from "../middleware/zodValidator.js";
import { createUserBody, userIdParam } from "../schemas/users.js";
import { userTodosQuery } from "../schemas/todos.js";
import { createUser, listUsers, listTodosOfUser } from "../services/usersService.js";

const router = Router();

router.post("/", zValidate({ body: createUserBody }), async (req, res) => {
  const { data, error } = await createUser(req.body);
  if (error) return res.status(400).json({ error });
  res.status(201).json(data);
});

router.get("/", async (_req, res) => {
  const rows = await listUsers();
  res.json(rows);
});

router.get("/:id/todos",
  zValidate({ params: userIdParam, query: userTodosQuery }),
  async (req, res) => {
    const { data, error, status } = await listTodosOfUser(req.params.id, {
      page: req.query.page, limit: req.query.limit,
      completed: req.query.completed, order: req.query.order
    });
    if (error) return res.status(status || 400).json({ error });
    res.json(data);
  }
);

export default router;
