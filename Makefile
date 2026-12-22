.PHONY: help up down logs run web test build clean

help:
	@echo "up     - start PostgreSQL + Adminer"
	@echo "down   - stop local stack"
	@echo "logs   - follow database logs"
	@echo "run    - run the API dev server (NestJS)"
	@echo "web    - run the web PWA dev server (Vite)"
	@echo "test   - run all workspace tests"
	@echo "build  - build api + web"
	@echo "clean  - remove build output"

up:
	docker compose -f platform/compose/docker-compose.yml up -d

down:
	docker compose -f platform/compose/docker-compose.yml down

logs:
	docker compose -f platform/compose/docker-compose.yml logs -f db

run:
	pnpm --filter @racik/api dev

web:
	pnpm --filter @racik/web dev

test:
	pnpm test

build:
	pnpm build

clean:
	rm -rf apps/api/dist apps/web/dist
