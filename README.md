# Express Auth & Roles API

REST API with JWT authentication and access control by **roles** and **permissions**, built with Node.js, Express, Sequelize and PostgreSQL.

Users log in to receive a token. Each protected route then checks whether that user has a required role (such as `Gerente`) or a specific permission (such as `criar_produto`).

## Features

- Sign-up and login, with passwords hashed by bcrypt
- JWT authentication, with tokens valid for 24 hours
- `roles([...])` and `permissoes([...])` middlewares to protect individual routes
- Permissions granted directly to a user or inherited from their roles
- CRUD for users, products, roles and permissions
- Admin-only endpoints to assign roles and permissions
- Seeder with initial roles, permissions and an admin user

## Tech stack

Node.js · Express · PostgreSQL · Sequelize · jsonwebtoken · bcryptjs · Docker (local database)

## How authorization works

```
Request → autenticado → roles([...]) or permissoes([...]) → controller
          valid token?   is this user allowed?
             no: 401         no: 403
```

- **`autenticado`** validates the JWT and stores the user's id in `req.usuarioId`.
- **`roles(['Admin', 'Gerente'])`** allows users who have **at least one** of the listed roles.
- **`permissoes(['criar_produto'])`** allows users who have **at least one** of the listed permissions, whether direct or inherited from a role.

Roles and permissions are read from the database on every request, so changes take effect without a new login.

### Data model

All three relationships are many-to-many:

| Relationship | Join table |
|---|---|
| `usuarios` ↔ `roles` | `usuarios_roles` |
| `usuarios` ↔ `permissoes` | `usuarios_permissoes` |
| `roles` ↔ `permissoes` | `roles_permissoes` |

## Getting started

**Requirements:** Node.js 18+ and Docker (or a local PostgreSQL).

1. Clone the repository and install the dependencies:

   ```bash
   git clone https://github.com/DanielGranato/express-auth-roles-api.git
   cd express-auth-roles-api
   npm install
   ```

2. Create your `.env` file from the example and fill in the values:

   ```bash
   cp .env.example .env
   ```

   | Variable | Description |
   |---|---|
   | `PORT` | API port (default `3000`) |
   | `DB_HOST`, `DB_PORT` | Database address |
   | `DB_USERNAME`, `DB_PASSWORD` | Database credentials |
   | `DB_NAME` | Database name |
   | `JWT_SECRET` | Long, random string used to sign the tokens |
   | `ADMIN_EMAIL`, `ADMIN_SENHA` | Optional: credentials for the seeded admin |

3. Start PostgreSQL, using the same password as in `.env`:

   ```bash
   docker run --name auth-roles-db -e POSTGRES_PASSWORD=your_password -p 5432:5432 -d postgres:16
   ```

4. Create the database, run the migrations and seed the initial data:

   ```bash
   npx sequelize-cli db:create
   npx sequelize-cli db:migrate
   npx sequelize-cli db:seed:all
   ```

5. Start the server:

   ```bash
   npm start
   ```

The API runs at `http://localhost:3000`.

### Seeded data

| Role | Permissions |
|---|---|
| `Admin` | `criar_produto`, `ver_produto`, `editar_produto`, `deletar_produto` |
| `Gerente` | `criar_produto`, `ver_produto`, `editar_produto` |

The admin user defaults to `admin@admin.com` / `admin123`. These credentials are for local development only: set `ADMIN_EMAIL` and `ADMIN_SENHA` before seeding any other environment.

## Usage

Log in:

```bash
curl -X POST http://localhost:3000/auth/login \
  -H "Content-Type: application/json" \
  -d '{"email": "admin@admin.com", "senha": "admin123"}'
```

```json
{ "accessToken": "eyJhbGciOiJIUzI1NiIs..." }
```

Send the token in the `Authorization` header:

```bash
curl http://localhost:3000/produto \
  -H "Authorization: Bearer <accessToken>"
```

Assign roles and permissions to a user, by id:

```bash
curl -X POST http://localhost:3000/seguranca/acl \
  -H "Authorization: Bearer <accessToken>" \
  -H "Content-Type: application/json" \
  -d '{"usuarioId": "<userId>", "roles": ["<roleId>"], "permissoes": ["<permissionId>"]}'
```

> This **replaces** the user's current roles and direct permissions. A list left out of the body is treated as empty.

## Endpoints

### Auth and users

| Method | Route | Access |
|---|---|---|
| `POST` | `/auth/login` | Public |
| `POST` | `/usuarios` | Public |
| `GET` | `/usuarios` | `Admin` or `Gerente` role |
| `GET` | `/usuarios/id/:id` | `Admin` or `Gerente` role |
| `PUT` | `/usuarios/id/:id` | `Admin` role |
| `DELETE` | `/usuarios/id/:id` | `Admin` role |

### Products

| Method | Route | Access |
|---|---|---|
| `GET` | `/produto` | `Admin` or `Gerente` role |
| `GET` | `/produto/id/:id` | `ver_produto` permission |
| `POST` | `/produto` | `criar_produto` permission |
| `PUT` | `/produto/id/:id` | `editar_produto` permission |
| `DELETE` | `/produto/id/:id` | `deletar_produto` permission |

### Roles, permissions and access control

All of these require the `Admin` role.

| Method | Route | Description |
|---|---|---|
| `GET`, `POST` | `/roles` | List or create roles |
| `GET`, `PUT`, `DELETE` | `/roles/id/:id` | Read, update or delete a role |
| `GET`, `POST` | `/permissoes` | List or create permissions |
| `GET`, `PUT`, `DELETE` | `/permissoes/id/:id` | Read, update or delete a permission |
| `POST` | `/seguranca/acl` | Set a user's roles and direct permissions |
| `POST` | `/seguranca/permissoes-roles` | Set a role's permissions (`roleId`, `permissoes`) |

## Project structure

```
api/
├── config/        # Database and JWT settings
├── controllers/   # Handle requests and responses
├── middleware/    # autenticado, roles, permissoes
├── migrations/    # Database schema
├── models/        # Sequelize models and associations
├── routes/        # Endpoints and their access rules
├── seeders/       # Initial roles, permissions and admin
├── services/      # Business logic and database access
└── index.js       # Entry point
```

## About

Study project based on Alura's course on building a Node.js REST API with authentication, user roles and permissions, using the [seguranca-nodejs](https://github.com/alura-cursos/seguranca-nodejs) repository as a starting point.
