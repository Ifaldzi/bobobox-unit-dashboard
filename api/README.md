## Unit Dashboard API

### Tech Stack and Versions

- **Language**: Go `1.24.4`
- **Web Framework**: Gin `v1.10.1`
- **ORM**: GORM `v1.30.2` with SQLite driver `v1.6.0`
- **Database**: SQLite (embedded)
- **Validation**: go-playground/validator `v10.27.0`
- **UUID**: google/uuid `v1.6.0`

### Prerequisites

- Install Go `>= 1.24.4`
- No external database required (uses local SQLite file `unit_dashboard.db`)

### Setup

1. Navigate to this directory:
   ```bash
   cd api
   ```
2. Download dependencies:
   ```bash
   go mod download
   ```

### Run (development)

```bash
go run ./...
```

The server listens on `http://localhost:8080` by default.

### Build (optional)

```bash
go build -o bin/unit-dashboard-api ./...
./bin/unit-dashboard-api
```

### Environment

- Default CORS is enabled.
- SQLite file: `api/unit_dashboard.db` (auto-initialized on start).

### API Documentation

- Base URL: `http://localhost:8080`
- Routes:
  - `POST /units`
  - `GET /units`
  - `GET /units/:id`
  - `PUT /units/:id`
