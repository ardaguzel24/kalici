import { ensureDataSource } from "./db.js";

const ds = await ensureDataSource();
await ds.undoLastMigration();
console.log("↩️ Last migration reverted");
process.exit(0);
