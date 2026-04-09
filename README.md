# SQL injection demo

Express + MySQL + EJS login lab. One form can post to a vulnerable route (SQL built from strings) or a secure route (parameterized queries). MySQL runs in Docker and the Node app runs on your machine with pnpm.

## Tech stack

- **Backend:** Node.js, Express  
- **Views:** EJS (template engine)
- **Database:** MySQL 8 (Docker), Sequelize, `mysql2`  
- **Tooling:** pnpm, Docker Compose  

## Run it

1. **Database** (from the project folder):

   ```bash
   docker compose up -d mysql
   ```

2. **App** - install deps once (`corepack enable` if pnpm is not available), then:

   ```bash
   pnpm install
   ```

   **Windows (PowerShell)** - point the app at the DB on localhost:

   ```powershell
   $env:DB_HOST = "localhost"
   $env:DB_USER = "root"
   $env:DB_PASSWORD = "root"
   $env:DB_NAME = "security_demo"
   pnpm run dev
   ```

   **Linux / macOS:**

   ```bash
   export DB_HOST=localhost DB_USER=root DB_PASSWORD=root DB_NAME=security_demo
   pnpm run dev
   ```

   Use `pnpm start` instead of `pnpm run dev` if you do not need file watch or extra request logging.

3. Open **http://localhost:3000** (goes to `/login`).

## Try the attack

On **Login (Vulnerable)**, use this as the email (password can be anything):

```text
' OR 1=1 --
```

Leave a space after `--` if your client glues the next character to the comment. You can log in without the real password because the app pastes your input into the SQL string. The same payload on **Login (Secure)** should fail: values are bound as data, not SQL syntax.

## Security

This app is **intentionally unsafe** on the vulnerable path for teaching. Do not deploy it or expose it on the internet.
