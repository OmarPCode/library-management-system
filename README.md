# Library Management System

A web application to manage a library's book catalog and track loans and returns. It was built as the final project for the **Continuous Integration and Delivery** course at ITESO, and it covers the full DevOps lifecycle: unit tests, Docker images, CI/CD with GitHub Actions, serverless deployment on Cloudflare and infrastructure as code with Terraform.

## The problem

Small and school libraries often track books and loans by hand. That makes it hard to know which books are available, who has a book and when it was returned, and it leads to a disorganized catalog and record errors.

## Features

- **Books**: create, edit, delete and list books, and filter the ones that are available.
- **Categories**: organize books by subject.
- **Loans**: lend an available book to a user and register its return. A book is marked as unavailable while it is on loan and becomes available again when it is returned.
- **Users**: register library users and list them.
- **Monitoring**: errors are reported to Sentry, and Cloudflare Analytics tracks requests, errors and CPU time.

## Architecture

```mermaid
graph LR
    User["Browser"] --> FE["Frontend<br/>React + Vite<br/>Cloudflare Pages"]
    FE -->|REST API| BE["Backend<br/>Hono<br/>Cloudflare Workers"]
    BE --> DB[("Cloudflare D1<br/>SQLite")]
    BE --> Sentry["Sentry APM"]
```

The repository is a monorepo with two applications:

| Folder | Description |
|---|---|
| `backend/` | REST API built with [Hono](https://hono.dev/) running on Cloudflare Workers, with a Cloudflare D1 (SQLite) database |
| `frontend/` | Single-page app built with React 18, Vite and React Router |
| `.github/workflows/` | CI/CD pipelines for the backend and the frontend |

The cloud resources (D1 databases and Pages projects for dev and prod) are defined with Terraform in the companion repository [`infra-terraform`](https://github.com/OmarPCode/infra-terraform).

## Tech stack

| Area | Technologies |
|---|---|
| Frontend | React 18, Vite, React Router v6, Cloudflare Pages |
| Backend | Node.js 20, Hono, Cloudflare Workers, Cloudflare D1 |
| Testing | Jest 29, jest-junit, LCOV and Cobertura coverage reports |
| DevOps | Docker, Docker Hub, GitHub Actions, Terraform (Cloudflare provider), Wrangler |
| Monitoring | Sentry, Cloudflare Analytics |

## Data model

```mermaid
classDiagram
    class User {
        id
        name
        email
        role
        created_at
    }
    class Category {
        id
        name
        description
    }
    class Book {
        id
        title
        author
        isbn
        year
        available
        category_id
        created_at
    }
    class Loan {
        id
        user_id
        book_id
        loan_date
        return_date
        status
    }
    User "1" --> "0..*" Loan : borrows
    Book "1" --> "0..*" Loan : is part of
    Category "1" --> "0..*" Book : classifies
```

The schema is in `backend/src/db/schema.sql` and sample data for demos is in `backend/src/db/seed.sql`.

## API

| Method | Endpoint | Description |
|---|---|---|
| GET | `/health` | Health check that returns the current environment |
| GET | `/api/books` | List all books |
| GET | `/api/books/available` | List available books |
| GET | `/api/books/:id` | Get a book |
| POST | `/api/books` | Create a book |
| PUT | `/api/books/:id` | Update a book |
| DELETE | `/api/books/:id` | Delete a book |
| GET | `/api/categories` | List categories |
| GET | `/api/categories/:id` | Get a category |
| POST | `/api/categories` | Create a category |
| PUT | `/api/categories/:id` | Update a category |
| DELETE | `/api/categories/:id` | Delete a category |
| GET | `/api/loans` | List all loans with user and book names |
| GET | `/api/loans/user/:userId` | List a user's loans |
| POST | `/api/loans` | Lend a book (fails if the book is not available) |
| PUT | `/api/loans/:id/return` | Register a return |
| GET | `/api/users` | List users |
| POST | `/api/users` | Create a user |
| GET | `/debug/error` | Throws a test error to verify the Sentry integration |

## CI/CD pipeline

Each application has its own GitHub Actions workflow, which runs only when files in that application change.

```mermaid
flowchart LR
    A["Push or PR"] --> B["npm ci"]
    B --> C["Tests + coverage<br/>(backend)"]
    B --> C2["Build<br/>(frontend)"]
    C --> D["Docker build<br/>and push"]
    C2 --> D
    D -->|"develop"| E["Deploy to Dev"]
    D -->|"main"| F["Deploy to Prod<br/>(manual approval)"]
```

1. **Build and test**: installs dependencies, runs the Jest tests with coverage (backend) or builds the app (frontend), and uploads the test results and build artifacts.
2. **Docker**: builds the image and pushes it to Docker Hub, tagged with the commit SHA and `latest`.
3. **Deploy to Dev**: a push to `develop` deploys the Worker and the Pages site to the dev environment automatically.
4. **Deploy to Prod**: a push to `main` deploys to production after a manual approval in the `prod` GitHub environment.

### Environments

| Environment | Frontend | Backend | Trigger |
|---|---|---|---|
| Dev | `biblioteca-frontend-dev.pages.dev` | `biblioteca-backend.omar-3b9.workers.dev` | Push to `develop` |
| Prod | `biblioteca-frontend-prod.pages.dev` | `biblioteca-backend-prod.omar-3b9.workers.dev` | Push to `main` + approval |

### Branching strategy

| Branch | Purpose |
|---|---|
| `main` | Stable, production-ready version |
| `develop` | Integration branch, deployed to dev |
| `feature/*` | New features, merged into `develop` through a pull request |
| `hotfix/*` | Urgent fixes on `main` |

`main` and `develop` are protected: changes go through a pull request with one approval.

## Running locally

Requirements: Node.js 20 and a Cloudflare account (for Wrangler and D1).

```bash
# Backend
cd backend
npm install
npx wrangler d1 execute biblioteca-db-dev --local --file=src/db/schema.sql
npx wrangler d1 execute biblioteca-db-dev --local --file=src/db/seed.sql
npm run dev

# Frontend (in another terminal)
cd frontend
npm install
VITE_API_URL=http://localhost:8787 npm run dev
```

Run the backend tests with `npm test` inside `backend/`.

### Secrets used by the pipelines

| Secret | Purpose |
|---|---|
| `CLOUDFLARE_API_TOKEN` | Deploy Workers and Pages |
| `DOCKER_USERNAME`, `DOCKER_PASSWORD` | Push images to Docker Hub |

## Known limitations

- Users are stored with a role (`reader` by default), but login and role-based permissions are not implemented yet. New users get a placeholder password.
- The user interface and API error messages are in Spanish.

## More documentation

The [project wiki](https://github.com/OmarPCode/library-management-system/wiki) has more detail on the components, infrastructure, deployment flow and branching strategy.
