.PHONY: up rebuild down logs shell test test-e2e test-watch

up:
	docker-compose up -d

rebuild:
	docker-compose up --build -d

down:
	docker-compose down

logs:
	docker-compose logs -f sample-app-backend

shell:
	docker-compose exec sample-app-backend sh

test:
	docker-compose exec sample-app-backend npm test

test-e2e:
	docker-compose exec sample-app-backend npm run test:e2e

test-watch:
	docker-compose exec sample-app-backend npm run test -- --watchAll

format:
	docker-compose exec sample-app-backend npm run format

format-check:
	docker-compose exec sample-app-backend npm run format:check

lint:
	docker-compose exec sample-app-backend npm run lint

