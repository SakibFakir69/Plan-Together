# 🏠 Plan Together — Backend

A real-time collaborative task management platform designed for couples, families, roommates, students, and small groups. Plan Together helps users organize shared responsibilities, manage daily tasks, and stay synchronized through instant real-time updates — with a light gamification layer (reward points per task).

## ✨ Features

### 🔐 Authentication & Security

* JWT dual-token system — short-lived **access token** + **refresh token** (cookies + response body)
* Refresh token rotation & revocation via `refreshTokenVersion` (logout-all-devices supported)
* Account lockout after repeated failed login attempts
* Forgot / reset password flow with SHA-256 hashed, time-limited reset tokens (anti-enumeration safe)
* Change password with automatic session invalidation
* Rate limiting on sensitive auth endpoints
* Banned / deactivated / soft-deleted account checks on every request
* `x-powered-by` header disabled

### 👤 Users

* Register, get, update, and delete profile
* Multi-provider ready user model (`local | google | facebook | apple`)
* Roles: `user | admin | moderator`
* Email / phone verification flags, locale & timezone, push token support
* Soft delete + safe public JSON serializer

### 👨‍👩‍👧 Workspaces

* Two workspace types with auto-seeded default categories:
  * **Family** — home, shopping, bills, meals, health, kids, pets, vehicle, events, maintenance, finance…
  * **Student** — assignments, exams, classes, study, projects, routine, finance, skills…
* Members with roles (`admin | sub-admin | user`), reward points, and join dates
* Auto-generated collision-checked **invite codes** (nanoid)
* Join by invite code — public workspaces join instantly, private workspaces create a pending join request
* Permission rules: only admins can update, only the owner can delete

### 📝 Tasks

* Full CRUD — create, update, delete, list, and get by ID
* Assign tasks to workspace members
* Complete tasks — stamps `completedBy` / `completedAt` for reward tracking
* Filter task lists by category, completion status, or assigned user
* Due dates and reward points per task

### ⚡ Real-Time (Socket.IO)

* Authenticated sockets — JWT verified in `io.use()` middleware via `socket.handshake.auth.token`
* Online user tracking
* Invite flow events: send, accept, and reject invites with live decision notifications
* Real-time task broadcast events (in progress)

### 📊 API Documentation

* Interactive Swagger UI docs (swagger-jsdoc + swagger-ui-express)

### 🧯 Error Handling

* Centralized global error handler middleware
* Custom 404 handler for unknown routes
* Request validation with Zod
* Environment variable guards on startup

## 🛠️ Tech Stack

| Layer | Technology |
|---|---|
| Runtime | Node.js + TypeScript (ESM) |
| Framework | Express v5 |
| Database | MongoDB + Mongoose |
| Real-time | Socket.IO |
| Auth | JWT + bcrypt |
| Validation | Zod |
| API Docs | Swagger |
| Security | express-rate-limit |

## 📁 Project Structure

```text
src/
├── index.ts            # Express app: middleware, routes, 404, global error handler
├── server.ts           # Bootstrap: env checks, MongoDB connect, HTTP + Socket.IO init
├── modules/            # Feature modules (route / controller / model / interface / validation)
│   ├── auth/           # Login, tokens, password flows
│   ├── users/          # User CRUD
│   ├── workspace/      # Shared workspaces (family / student)
│   └── task/           # Tasks within workspaces
├── sockets/            # Socket.IO: auth middleware, invite events & emitters
│   ├── emitters/
│   ├── events/
│   ├── middleware/
│   └── socket.ts
├── middlewares/        # requireAuth, rate limiter, global error handler
├── utils/              # Token signing, cookies, invite-code generator
├── constant/           # Auth lockout config, default workspace categories
├── config/socket/      # Socket.IO server config
└── swagger-ui/         # Swagger docs setup
```

## 🔗 API Endpoints

All routes are prefixed with `/api/v1`.

| Module | Method & Path | Description |
|---|---|---|
| Auth | `POST /auth/login` | Login with email & password |
| | `POST /auth/refresh-token` | Get a new access token |
| | `POST /auth/logout` | Logout current session |
| | `POST /auth/logout-all` | Logout all devices |
| | `POST /auth/change-password` | Change password |
| | `POST /auth/forgot-password` | Request password reset |
| | `POST /auth/reset-password` | Reset password with token |
| Users | `POST /users` | Register a new user |
| | `GET /users` · `PUT /users` · `DELETE /users` | Get / update / delete own profile |
| Workspaces | `POST /workspaces` | Create a workspace |
| | `GET /workspaces` | List my workspaces |
| | `PUT /workspaces/:workspaceId` | Update workspace (admin only) |
| | `DELETE /workspaces` | Delete workspace (owner only) |
| | `POST /workspaces/join` | Join a workspace by invite code |
| Tasks | `POST /tasks` | Create a task |
| | `GET /tasks` · `PUT /tasks` · `DELETE /tasks` | List / update / delete tasks |

## 🚀 Getting Started

### Clone Repository

```bash
git clone https://github.com/SakibFakir69/Plan-Together.git
```

### Install Dependencies

```bash
npm install
```

### Configure Environment Variables

Create a `.env` file in the root directory:

```env
PORT=5000
MONGO_URL=your_mongodb_connection_string
JWT_SECRET=your_jwt_secret
JWT_ACCESS_SECRET=your_access_token_secret
REFRESH_SECRET=your_refresh_token_secret
```

### Run Development Server

```bash
npm run dev
```

### Build Project

```bash
npm run build
```

### Start Production Server

```bash
npm start
```

## 🎯 Project Goal

Plan Together aims to simplify shared daily life management by providing a centralized platform where multiple users can collaborate on tasks, track progress, earn reward points, and receive real-time updates without communication gaps.

## 📄 License

This project is licensed under the MIT License.
