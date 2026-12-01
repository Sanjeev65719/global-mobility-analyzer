# Global Mobility Analyzer

A production-oriented platform for defensible global mobility shortlisting, grounded policy answers, and training recommendations.

> Synthetic data only. Protected attributes are excluded from scoring and are never displayed as ranking factors.

## Architecture

```mermaid
flowchart TD
  A[Applicant portal, roles, HRIS and LMS] --> B[Ingestion and validation]
  B --> C[Postgres and pgvector, MinIO]
  C --> D[RAG indexing and offline training]
  D --> E[Hybrid retrieval, reranking, ranker]
  E --> F[Scoring API]
  F --> G[HR dashboard and training planner]
  G --> H[Human approvals and overrides]
  H -->|feedback| D
  I[Monitoring, bias audit, access control] -.-> F
```

## Quickstart

```bash
make demo
```

The frontend will start in mock mode without the backend. Set `VITE_API_MODE=real` to use the API.

## Structure

- `apps/web`: React frontend and mock service worker
- `services/api`: FastAPI backend
- `ml`: retrieval and ranking pipeline
- `data/synthetic`: synthetic fixtures
- `infra`: Prometheus and Grafana configuration
- `docs`: architecture and governance documentation

## Responsible use

The system supports HR decisions; humans approve, reject, or override outcomes. Explanations are limited to retrieved evidence. Protected attributes are not used as features or ranking factors.
