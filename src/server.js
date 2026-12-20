const app = require('./app');
const { init } = require('./db');
const logger = require('./logger');

const port = process.env.PORT || 3000;

init()
  .then(() => {
    app.listen(port, () => logger.info('server started', { port }));
  })
  .catch((err) => {
    logger.error('init failed', { error: err.message });
    process.exit(1);
  });