## Unit Dashboard (API + Web)

### Overview

Unit Dashboard is a simple CRUD application to manage units with a Go (Gin) API and a React Router web frontend. Data is stored locally using SQLite.

### Features

- View units with key fields: id, name, type, status, last updated
- Filter units by name, type, and status
- Create a new unit
- Update an existing unit

### Run with Docker Compose

#### Prerequisites

- Docker
- Docker Compose

#### Start (build and run)

```bash
docker compose up -d --build
```

#### Access

- Web: `http://localhost:3000`
- API: `http://localhost:8080`

#### View logs

```bash
docker compose logs -f
```

#### Stop containers

```bash
docker compose stop
```

#### Restart (without rebuild)

```bash
docker compose up -d
```

#### Rebuild after changes

```bash
docker compose build --no-cache
docker compose up -d
```

#### Tear down (remove containers)

```bash
docker compose down
```
