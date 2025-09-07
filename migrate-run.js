import { ensureDataSource } from "./db.js";

const ds = await ensureDataSource();
await ds.runMigrations();
console.log("✅ Migrations ran");
process.exit(0);

