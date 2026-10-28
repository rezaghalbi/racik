.PHONY: help up down logs run test build clean

help:
	@echo "up     - start PostgreSQL + Adminer"
	@echo "down   - stop local stack"
	@echo "logs   - follow database logs"
	@echo "run    - run the API with Gradle"
	@echo "test   - run tests"
	@echo "build  - build jar"
	@echo "clean  - clean build output"

up:
	docker compose -f platform/compose/docker-compose.yml up -d

down:
	docker compose -f platform/compose/docker-compose.yml down

logs:
	docker compose -f platform/compose/docker-compose.yml logs -f db

run:
	./gradlew bootRun

test:
	./gradlew test

build:
	./gradlew build

clean:
	./gradlew clean
