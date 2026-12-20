#!/usr/bin/env bash
set -e
echo "== containers =="
docker compose ps
echo "== app health =="
curl -fsS http://localhost:3000/health
echo
echo "== metrics =="
curl -fsS http://localhost:3000/metrics | head -5
echo "== prometheus targets =="
curl -fsS http://localhost:9090/api/v1/targets | head -c 300
echo
echo "OK"
