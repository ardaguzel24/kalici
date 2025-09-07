import { ensureDataSource } from "../db.js";
import { Todo } from "../entities/Todo.js";
import { User } from "../entities/User.js";
import { randomUUID } from "crypto";

export async function listTodos({ page=1, limit=10, completed, q, sort="createdAt", order="desc" } = {}) {
  const ds = await ensureDataSource();
  const repo = ds.getRepository(Todo);

  const qb = repo.createQueryBuilder("t");
  if (typeof completed === "boolean") qb.where("t.completed = :completed", { completed });

  if (q) {
    // basit ILIKE araması
    const like = `%${q}%`;
    const where = qb.expressionMap.wheres?.length ? "andWhere" : "where";
    qb[where]("(t.title ILIKE :like OR t.description ILIKE :like)", { like });
  }

  const sortCol = sort === "createdAt" ? "t.created_at" : "t.created_at";
  qb.orderBy(sortCol, order.toLowerCase() === "asc" ? "ASC" : "DESC")
    .skip((page - 1) * limit)
    .take(limit);

  const [items, total] = await qb.getManyAndCount();
  return { items, page, limit, total };
}

export async function findTodoById(id) {
  const ds = await ensureDataSource();
  const repo = ds.getRepository(Todo);
  return repo.findOne({ where: { id } });
}

export async function createTodo({ title, description, userId, completed }) {
  const ds = await ensureDataSource();
  const todoRepo = ds.getRepository(Todo);
  const userRepo = ds.getRepository(User);

  const user = await userRepo.findOne({ where: { id: userId } });
  if (!user) return { error: "User not found", status: 400 };

  const entity = todoRepo.create({
    id: randomUUID(),
    title,
    description,
    completed: completed ?? false,
    user_id: userId,
  });
  const saved = await todoRepo.save(entity);
  return { data: saved };
}

export async function putUpdate(id, { title, description, completed }) {
  const ds = await ensureDataSource();
  const repo = ds.getRepository(Todo);
  const todo = await repo.findOne({ where: { id } });
  if (!todo) return { error: "Todo not found", status: 404 };

  todo.title = title;
  todo.description = description;
  todo.completed = completed;
  const saved = await repo.save(todo);
  return { data: saved };
}

export async function patchUpdate(id, partial) {
  const ds = await ensureDataSource();
  const repo = ds.getRepository(Todo);
  const todo = await repo.findOne({ where: { id } });
  if (!todo) return { error: "Todo not found", status: 404 };

  Object.assign(todo, partial);
  const saved = await repo.save(todo);
  return { data: saved };
}

export async function removeTodo(id) {
  const ds = await ensureDataSource();
  const repo = ds.getRepository(Todo);
  const found = await repo.findOne({ where: { id } });
  if (!found) return { error: "Todo not found", status: 404 };
  await repo.remove(found);
  return { ok: true };
}
