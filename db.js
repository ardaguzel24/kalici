import AppDataSource from "./data-source.js";

let initialized = false;
export async function ensureDataSource() {
  if (!initialized) {
    await AppDataSource.initialize();
    initialized = true;
  }
  return AppDataSource;
}

