# Unit Dashboard Web

### Tech Stack and Versions

- **Runtime**: Node.js `>= 20`
- **Framework**: React Router `^7.7.1`
- **React**: `^19.1.0`
- **Bundler/Dev Server**: Vite `^6.3.3`
- **TypeScript**: `^5.8.3`
- **Styling**: Tailwind CSS `^4.1.4`
- **UI**: ShadCN

### Prerequisites

- Node.js `>= 20`
- npm `>= 10`

### Environment

Set the API base URL via Vite env variable:

```bash
# example: API running locally on port 8080
set VITE_API_BASE_URL=http://localhost:8080
```

On Unix shells, use `export` instead of `set`.

Or set it inside `.env` file

### Install

```bash
cd web
npm install
```

### Run (development)

```bash
npm run dev
```

The app runs at `http://localhost:5173`.
