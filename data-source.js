import "dotenv/config";
import { DataSource } from "typeorm";
import { User } from "./entities/User.js";
import { Todo } from "./entities/Todo.js";

export default new DataSource({
  type: "postgres",
  url: process.env.DATABASE_URL,          // ...?sslmode=require olmalı
  ssl: { rejectUnauthorized: false },     // Neon için şart
  synchronize: false,
  logging: ["error"],
  entities: [User, Todo],
  migrations: ["migrations/*.js"],
});

