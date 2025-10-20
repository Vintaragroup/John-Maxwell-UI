dev:
	pnpm -w run dev

build:
	pnpm -w run build

docker-dev:
	docker compose --profile dev up --build

docker-staging:
	docker compose --profile staging up -d --build
