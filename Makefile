.PHONY: demo install test lint clean

demo:
	docker compose up --build

install:
	cd apps/web && npm install
	python -m pip install -e ./services/api[dev]

lint:
	cd apps/web && npm run lint && npm run build
	cd services/api && ruff check app tests && mypy app

test:
	cd apps/web && npm test
	cd services/api && pytest

clean:
	docker compose down -v
