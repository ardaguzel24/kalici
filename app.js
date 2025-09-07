import "dotenv/config";
import express from "express";
import { ensureDataSource } from "./db.js";
import usersRouter from "./routes/users.js";
import todosRouter from "./routes/todos.js";
import notFound from "./middleware/notFound.js";
import errorHandler from "./middleware/errorHandler.js";

const app = express();
app.use(express.json());

// DB init (uygulama start'ta)
await ensureDataSource();

app.use("/api/users", usersRouter);
app.use("/api/todos", todosRouter);

app.use(notFound);
app.use(errorHandler);

const PORT = process.env.PORT || 3000;
app.listen(PORT, () => console.log(`✅ http://localhost:${PORT}`));

