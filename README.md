# Risk Assessor

Automated risk assessment system that processes text input through a local LLM (SmolLM2 via Docker Model Runner) and stores results in SQLite.

## Architecture

- **UI**: Bare bones frontend (MJS)
- **API**: Express.js server
- **LLM**: SmolLM2 via Docker Model Runner
- **Database**: SQLite

## Setup

### Prerequisites
- Node.js (v18+)
- Docker Desktop with Model Runner enabled
- SmolLM2 model pulled

### Installation

```bash
npm install
```

### Configure

Create `.env` file (optional):
```
PORT=3000
LLM_ENDPOINT=http://localhost:12434
LLM_MODEL=ai/smollm2
```

### Run

```bash
npm start
```

Server runs on `http://localhost:3000`

## API Endpoints

- `GET /health` - Health check
- `POST /api/assess` - Submit text/file for assessment
- `GET /api/results/:id` - Retrieve assessment results

## Development Status

See `IMPLEMENTATION-PLAN.md` for current progress.

# risk-rate
# risk-rate
