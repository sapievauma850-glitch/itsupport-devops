# Отчёт со скриншотами этапов 0–13

## Этап 0. Установка и проверка
Скриншот: версии Docker, Compose, Git, Node.js, npm, Ansible, `Hello from Docker!`.

## Этап 1. Репозиторий и Git-flow
Скриншот: `git branch -a`, страница репозитория.

## Этап 2. Структура и секреты
Скриншот: `find`, права `.env` `-rw-------`, `git status` без `.env`.

## Этап 3. Приложение Node.js
Скриншот: `cat package.json`, `ls -la src`, `curl` POST/GET.

## Этап 4. Линтер и тесты
Скриншот: `npm run lint`, `npm test` (3 passed).

## Этап 5. Dockerfile
Скриншот: `docker build -t itsupport-app:local .`.

## Этап 6. Docker Compose
Скриншот: `docker compose ps` (5 контейнеров).

## Этап 7. Мониторинг
Скриншот: Prometheus targets (UP), Grafana datasource и дашборд.

## Этап 8. Скрипт самопроверки
Скриншот: `./scripts/check.sh` → OK.

## Этап 9. Docker Hub
Скриншот: `docker push` (если выполнено).

## Этап 10. GitHub Actions
Скриншот: зелёные jobs lint/test.

## Этап 11. Красный тест
Скриншот: красный CI, затем зелёный после исправления.

## Этап 12. Релиз 1.0.0
Скриншот: PR release/1.0.0 → main, GHCR.

## Этап 13. Ansible
Скриншот: `ansible-playbook deploy.yml`, `/opt/itsupport`.
