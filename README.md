Welcome to your new TanStack Start app!

# Getting Started

To run this application:

```bash
npm install
npm run dev
```

# Building For Production

To build this application for production:

```bash
npm run build
```

## Styling

This project uses [Tailwind CSS](https://tailwindcss.com/) for styling.

### Removing Tailwind CSS

If you prefer not to use Tailwind CSS:

1. Remove the demo pages in `src/routes/demo/`
2. Replace the Tailwind import in `src/styles.css` with your own styles
3. Remove `tailwindcss()` from the plugins array in `vite.config.ts`
4. Remove `@tailwindcss/vite` and `tailwindcss` from `package.json`

## Linting & Formatting


This project uses [eslint](https://eslint.org/) and [prettier](https://prettier.io/) for linting and formatting. Eslint is configured using [tanstack/eslint-config](https://tanstack.com/config/latest/docs/eslint). The following scripts are available:

```bash
npm run lint
npm run format
npm run check
```


## Deploy with Nitro

This project uses Nitro as a generic server adapter, so it can run on any Node-compatible host.

```bash
npm run build
node dist/server/index.mjs
```

The build output is a self-contained Node server. To deploy, push the `dist/` directory to your host (Render, Fly.io, your own VPS, etc.) and run the server command above.

For host-specific presets (Vercel, Netlify, Cloudflare, AWS Lambda, etc.) and tuning, see https://v3.nitro.build/deploy.



## Routing

This project uses [TanStack Router](https://tanstack.com/router) with file-based routing. Routes are managed as files in `src/routes`.

### Adding A Route

To add a new route to your application just add a new file in the `./src/routes` directory.

TanStack will automatically generate the content of the route file for you.

Now that you have two routes you can use a `Link` component to navigate between them.

### Adding Links

To use SPA (Single Page Application) navigation you will need to import the `Link` component from `@tanstack/react-router`.

```tsx
import { Link } from "@tanstack/react-router";
```

Then anywhere in your JSX you can use it like so:

```tsx
<Link to="/about">About</Link>
```

This will create a link that will navigate to the `/about` route.

More information on the `Link` component can be found in the [Link documentation](https://tanstack.com/router/v1/docs/framework/react/api/router/linkComponent).

### Using A Layout

In the File Based Routing setup the layout is located in `src/routes/__root.tsx`. Anything you add to the root route will appear in all the routes. The route content will appear in the JSX where you render `{children}` in the `shellComponent`.

Here is an example layout that includes a header:

```tsx
import { HeadContent, Scripts, createRootRoute } from '@tanstack/react-router'

export const Route = createRootRoute({
  head: () => ({
    meta: [
      { charSet: 'utf-8' },
      { name: 'viewport', content: 'width=device-width, initial-scale=1' },
      { title: 'My App' },
    ],
  }),
  shellComponent: ({ children }) => (
    <html lang="en">
      <head>
        <HeadContent />
      </head>
      <body>
        <header>
          <nav>
            <Link to="/">Home</Link>
            <Link to="/about">About</Link>
          </nav>
        </header>
        {children}
        <Scripts />
      </body>
    </html>
  ),
})
```

More information on layouts can be found in the [Layouts documentation](https://tanstack.com/router/latest/docs/framework/react/guide/routing-concepts#layouts).

## Server Functions

TanStack Start provides server functions that allow you to write server-side code that seamlessly integrates with your client components.

```tsx
import { createServerFn } from '@tanstack/react-start'

const getServerTime = createServerFn({
  method: 'GET',
}).handler(async () => {
  return new Date().toISOString()
})

// Use in a component
function MyComponent() {
  const [time, setTime] = useState('')
  
  useEffect(() => {
    getServerTime().then(setTime)
  }, [])
  
  return <div>Server time: {time}</div>
}
```

## API Routes

You can create API routes by using the `server` property in your route definitions:

```tsx
import { createFileRoute } from '@tanstack/react-router'
import { json } from '@tanstack/react-start'

export const Route = createFileRoute('/api/hello')({
  server: {
    handlers: {
      GET: () => json({ message: 'Hello, World!' }),
    },
  },
})
```

## Data Fetching

There are multiple ways to fetch data in your application. You can use TanStack Query to fetch data from a server. But you can also use the `loader` functionality built into TanStack Router to load the data for a route before it's rendered.

For example:

```tsx
import { createFileRoute } from '@tanstack/react-router'

export const Route = createFileRoute('/people')({
  loader: async () => {
    const response = await fetch('https://swapi.dev/api/people')
    return response.json()
  },
  component: PeopleComponent,
})

function PeopleComponent() {
  const data = Route.useLoaderData()
  return (
    <ul>
      {data.results.map((person) => (
        <li key={person.name}>{person.name}</li>
      ))}
    </ul>
  )
}
```

Loaders simplify your data fetching logic dramatically. Check out more information in the [Loader documentation](https://tanstack.com/router/latest/docs/framework/react/guide/data-loading#loader-parameters).


# Demo files

Files prefixed with `demo` can be safely deleted. They are there to provide a starting point for you to play around with the features you've installed.


# Learn More

You can learn more about all of the offerings from TanStack in the [TanStack documentation](https://tanstack.com).

For TanStack Start specific documentation, visit [TanStack Start](https://tanstack.com/start).

## Local Database Setup

Bookly uses PostgreSQL 17 running in Docker for local development.

### Prerequisites

- Docker Desktop
- Docker Compose

### Configuration

Create a `.env` file in the project root based on `.env.example`.

```powershell
Copy-Item .env.example .env
```

Configure the local database credentials in `.env`. This file must not be committed to version control.

### Start the database

```bash
docker compose up -d
```

### Check database status

```bash
docker compose ps
```

The database container should report a `healthy` status.

### Connect to the database

Using the default database name and username:

```bash
docker compose exec db psql -U bookly_user -d bookly
```

The database is accessible locally at `127.0.0.1:5432`.

### Stop the database

```bash
docker compose stop
```

### Remove the container

```bash
docker compose down
```

Database data is persisted using a Docker named volume and survives container removal and recreation.

**Warning:** Running `docker compose down -v` permanently removes the database volume and its stored data.

### Database ORM, migrations and seeding

Bookly uses Drizzle ORM with the node-postgres driver to communicate with PostgreSQL. Drizzle Kit is used to manage database schema migrations.

The database connection is configured through the `DATABASE_URL` environment variable in the `.env` file. Make sure the credentials match your local PostgreSQL configuration.

**Database commands**

| Command | Description |
|---|---|
| `npm run db:check` | Verify the database connection. |
| `npm run db:generate` | Generate SQL migrations from schema changes. |
| `npm run db:migrate` | Apply pending migrations to the configured database. |
| `npm run db:seed` | Populate the database with initial catalog data. |

Start the local PostgreSQL container before running commands that require a database connection.

**Database initialization**

To initialize the local database, run:

```bash
docker compose up -d --wait
npm run db:migrate
npm run db:seed
```

The seed script populates the database with initial books, authors, categories, and their relationships.

Seeding is transactional and idempotent. Repeated execution does not create duplicate seed records. Existing records are not overwritten or deleted.

For details about the database schema and relationships, see [Database Design](docs/database-design.md).

**Project structure**

- `src/db/index.ts` – shared server-side database connection.
- `src/db/schema/` – database schema definitions.
- `drizzle.config.ts` – Drizzle Kit configuration.
- `drizzle/` – generated SQL migrations and metadata.
- `scripts/check-db.ts` – database connectivity check.
- `scripts/seed-db.ts` – database seeding logic.
- `scripts/seed-data/` – initial catalog data.

Generated migrations and their metadata must be committed to version control. Database credentials must never be committed or exposed to the client.