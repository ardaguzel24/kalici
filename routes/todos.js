import { Router } from "express";
import { zValidate } from "../middleware/zodValidator.js";
import { createTodoBody, putTodoBody, patchTodoBody, todoIdParam, listTodosQuery } from "../schemas/todos.js";
import { listTodos, findTodoById, createTodo, putUpdate, patchUpdate, removeTodo } from "../services/todosService.js";

const router = Router();

router.get("/", zValidate({ query: listTodosQuery }), async (req, res) => {
  const data = await listTodos({
    page: req.query.page, limit: req.query.limit,
    completed: req.query.completed, q: req.query.q,
    sort: req.query.sort, order: req.query.order
  });
  res.json(data);
});

router.get("/:id", zValidate({ params: todoIdParam }), async (req, res) => {
  const todo = await findTodoById(req.params.id);
  if (!todo) return res.status(404).json({ error: "Todo not found" });
  res.json(todo);
});

router.post("/", zValidate({ body: createTodoBody }), async (req, res) => {
  const { data, error, status } = await createTodo({
    title: req.body.title,
    description: req.body.description,
    userId: req.body.userId,
    completed: req.body.completed,
  });
  if (error) return res.status(status || 400).json({ error });
  res.status(201).json(data);
});

router.put("/:id",
  zValidate({ params: todoIdParam, body: putTodoBody }),
  async (req, res) => {
    const { data, error, status } = await putUpdate(req.params.id, req.body);
    if (error) return res.status(status || 400).json({ error });
    res.json(data);
  }
);

router.patch("/:id",
  zValidate({ params: todoIdParam, body: patchTodoBody }),
  async (req, res) => {
    const { data, error, status } = await patchUpdate(req.params.id, req.body);
    if (error) return res.status(status || 400).json({ error });
    res.json(data);
  }
);

router.delete("/:id", zValidate({ params: todoIdParam }), async (req, res) => {
  const { error, status } = await removeTodo(req.params.id);
  if (error) return res.status(status || 400).json({ error });
  res.status(204).send();
});

export default router;
