# Архитектура стенда ОфисАйТи

Инженер → Grafana :3001 → PromQL → Prometheus :9090
Prometheus scrape: app:3000/metrics, node-exporter:9100 (15s)
app (Node.js 20 + Express) → PostgreSQL 16 :5432 (volume postgres_data)
API: POST /api/office-requests, GET /api/office-requests, /health, /metrics
