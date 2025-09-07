export class Init1710000000000 {
  name = "Init1710000000000";
  async up(qr) {
    await qr.query(`CREATE EXTENSION IF NOT EXISTS "pgcrypto";`);
    await qr.query(`
      create table if not exists users (
        id uuid primary key default gen_random_uuid(),
        username varchar(80) not null unique,
        email varchar(255) not null unique,
        password_hash varchar(255) not null,
        created_at timestamptz not null default now()
      )
    `);
    await qr.query(`
      create table if not exists todos (
        id uuid primary key default gen_random_uuid(),
        title varchar(140) not null,
        description text not null,
        completed boolean not null default false,
        user_id uuid not null references users(id) on delete cascade,
        created_at timestamptz not null default now(),
        updated_at timestamptz not null default now()
      )
    `);
  }
  async down(qr) {
    await qr.query(`drop table if exists todos`);
    await qr.query(`drop table if exists users`);
  }
}
export default Init1710000000000;

