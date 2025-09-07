import { ensureDataSource } from "../db.js";
import { User } from "../entities/User.js";
import { Todo } from "../entities/Todo.js";
import { randomUUID } from "crypto";
import { createHash } from "crypto";

function hashPassword(plain) {
  // örnek amaçlı basit hash — projede bcrypt tercih edilir
  return createHash("sha256").update(plain).digest("hex");
}

export async function createUser({ username, email, password }) {
  const ds = await ensureDataSource();
  const repo = ds.getRepository(User);

  // unique koruması — DB zaten unique, ama anlamlı mesaj için önceden de bakıyoruz
  const exists = await repo.findOne({ where: [{ username }, { email }] });
  if (exists) {
    const field = exists.username === username ? "username" : "email";
    return { error: `${field} zaten kullanılıyor` };
  }

  const entity = repo.create({
    id: randomUUID(),
    username,
    email,
    password_hash: hashPassword(password),
  });
  const saved = await repo.save(entity);
  // password dönme!
  return { data: { id: saved.id, username: saved.username, email: saved.email, created_at: saved.created_at } };
}

export async function listUsers() {
  const ds = await ensureDataSource();
  const repo = ds.getRepository(User);
  const rows = await repo.find({ select: ["id", "username", "email", "created_at"] });
  return rows;
}

export async function listTodosOfUser(userId, { page = 1, limit = 10, completed, order = "desc" } = {}) {
  const ds = await ensureDataSource();
  const userRepo = ds.getRepository(User);
  const todoRepo = ds.getRepository(Todo);

  const user = await userRepo.findOne({ where: { id: userId } });
  if (!user) return { error: "User not found", status: 404 };

  const qb = todoRepo.createQueryBuilder("t").where("t.user_id = :userId", { userId });
  if (typeof completed === "boolean") qb.andWhere("t.completed = :completed", { completed });

  qb.orderBy("t.created_at", order.toLowerCase() === "asc" ? "ASC" : "DESC")
    .skip((page - 1) * limit)
    .take(limit);

  const [items, total] = await qb.getManyAndCount();
  return { data: { items, page, limit, total } };
}
