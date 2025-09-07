import { EntitySchema } from "typeorm";

export const User = new EntitySchema({
  name: "User",
  tableName: "users",
  columns: {
    id: { type: "uuid", primary: true },               // uuid; migration'da default var
    username: { type: String, length: 80, unique: true },
    email: { type: String, length: 255, unique: true },
    password_hash: { type: String, length: 255 },
    created_at: { type: "timestamptz", createDate: true },
  },
  relations: {
    todos: {
      type: "one-to-many",
      target: "Todo",
      inverseSide: "user",
    },
  },
});

export default User;


