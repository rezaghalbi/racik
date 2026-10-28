# 04 — API contract

## Conventions

| Topic | Decision |
|---|---|
| Base path | `/api/v1` |
| Content type | `application/json` |
| Naming | `snake_case` in query params, `camelCase` in payloads |
| IDs | UUID v7 |
| Timestamps | ISO-8601 UTC (`2026-10-28T07:15:00Z`) |
| Money | string decimal in payloads (`"12500.0000"`), never float |
| Pagination | `?page=0&size=20`, response includes `totalElements` |
| Idempotency | `Idempotency-Key` header required on payment and stock-mutating endpoints |

## Error format

```json
{
  "code": "INGREDIENT_NOT_FOUND",
  "message": "Ingredient does not exist",
  "details": [{ "field": "ingredientId", "reason": "unknown" }],
  "traceId": "b3f1c2..."
}
```

Rules:
- `code` is stable and machine-readable; `message` is for humans and may change.
- 4xx for client errors, 5xx for server errors, never 200 with an error body.
- `traceId` always present so support can correlate with logs.

## Endpoints

| Method | Path | Status |
|---|---|---|
| GET | `/api/v1/info` | implemented |
| GET | `/actuator/health` | implemented |
| POST | `/api/v1/ingredients` | planned |
| POST | `/api/v1/menus/{id}/recipe` | planned |
| POST | `/api/v1/sales` | planned |
| GET | `/api/v1/reports/gross-profit?date=` | planned |

## Contract rules

1. Breaking changes require a new version prefix.
2. Every endpoint has at least one integration test before it is marked implemented.
3. The OpenAPI file is generated from code, never hand-maintained.
