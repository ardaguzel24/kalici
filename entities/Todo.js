import { EntitySchema } from "typeorm";

export const Todo = new EntitySchema({
  name: "Todo",
  tableName: "todos",
  columns: {
    id: { type: "uuid", primary: true },                // uuid; migration'da default var
    title: { type: String, length: 140 },
    description: { type: "text" },
    completed: { type: Boolean, default: false },
    user_id: { type: "uuid" },
    created_at: { type: "timestamptz", createDate: true },
    updated_at: { type: "timestamptz", updateDate: true },
  },
  relations: {
    user: {
      type: "many-to-one",
      target: "User",
      joinColumn: { name: "user_id" },
      onDelete: "CASCADE",
    },
  },
});

export default Todo;

