function log(level, message, extra = {}) {
  console.log(JSON.stringify({ level, message, time: new Date().toISOString(), ...
extra }));
}

module.exports = {
  info: (m, e) => log('info', m, e),
  error: (m, e) => log('error', m, e)
};
