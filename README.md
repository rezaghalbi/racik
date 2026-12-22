# Racik

**F&B point-of-sale with recipe-level costing.**

Most affordable POS systems are built for retail: they count stock as *items*, not as *ingredients*. That model cannot answer the questions a kitchen actually asks — what does one plate cost, which batch is about to expire, how much margin did today's menu make.

Racik is built around a costing engine instead: recipes, unit conversions, batch expiry, and daily gross profit.

> **Status:** early scaffolding. No domain features yet. Scope is defined in [`docs/02-scope.md`](docs/02-scope.md) after customer discovery.

---

## Stack

| Layer | Choice |
|---|---|
| Language | Kotlin 2.3 |
| Framework | Spring Boot 4.1 (Java 21) |
| Database | PostgreSQL 17 + Flyway |
| Build | Gradle (Kotlin DSL) |
| Local infra | Docker Compose |
| CI | GitHub Actions |

## Repository layout

```
racik/
├── src/main/kotlin/id/racik/     application code
├── src/main/resources/           configuration + db/migration
├── src/test/kotlin/id/racik/     tests
├── docs/                         discovery, scope, domain model, ADRs, runbook
├── platform/                     compose, terraform, observability
└── .github/workflows/            CI
```

## Run in the cloud

**No Docker, JDK, compile, or build on the local machine.** All execution happens in GitHub Actions (CI) or Codespaces.

```bash
# from local — watch CI only
gh run list --limit 5
gh run watch <id> --exit-status

# inside a Codespace only
make up           # start PostgreSQL + Adminer
make run          # http://localhost:8080/api/v1/info
make test         # unit + context tests
```

Adminer is available at http://localhost:8081 in the Codespace (server: `db`, user: `racik`, password: `racik`).

Without `make`:

```bash
docker compose -f platform/compose/docker-compose.yml up -d
./gradlew bootRun
```

## Endpoints

| Method | Path | Purpose |
|---|---|---|
| GET | `/api/v1/info` | Application metadata |
| GET | `/actuator/health` | Liveness / readiness probe |

## Documentation

| Document | Purpose |
|---|---|
| [`docs/01-discovery.md`](docs/01-discovery.md) | Customer interview guide and findings |
| [`docs/02-scope.md`](docs/02-scope.md) | What is in and out of scope |
| [`docs/03-domain-model.md`](docs/03-domain-model.md) | Entities, relations, state transitions |
| [`docs/04-api-contract.md`](docs/04-api-contract.md) | API conventions and endpoints |
| [`docs/05-adr/`](docs/05-adr/) | Architecture decision records |
| [`docs/06-runbook.md`](docs/06-runbook.md) | Deploy, rollback, and incident notes |
| [`docs/07-plan.md`](docs/07-plan.md) | Fase kerja, gerbang, dan next action |
| [`docs/08-status.md`](docs/08-status.md) | Status terakhir, bukti, dan keputusan terbuka |

## Engineering principles

1. **Modular monolith first.** One deployable application with clear module boundaries. No microservices at this scale — see [ADR-0002](docs/05-adr/0002-modular-monolith.md).
2. **Decisions are written down.** Every non-obvious choice gets an ADR with the alternatives that were rejected.
3. **No feature without a test.** Each slice ends with a test that explains the intended behaviour.
4. **Money and cost are never `Double`.** Decimal types only.
5. **Observable by default.** Health probes, structured logs, and metrics from day one.

## Limitations (current)

- No offline mode yet. The application requires network access.
- Single outlet only. Multi-tenant support is not started.
- No printer or payment-terminal integration.

## License

MIT — see [LICENSE](LICENSE).
