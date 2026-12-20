const client = require('prom-client');

const register = new client.Registry();
client.collectDefaultMetrics({ register });

const requestsTotal = new client.Counter({
  name: 'office_requests_total',
  help: 'Total office requests',
  registers: [register],
});

module.exports = { register, requestsTotal };