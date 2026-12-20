function calcArrival(priority) {
  const hours = priority === 'high' ? 2 : priority === 'normal' ? 4 : 6;
  return new Date(Date.now() + hours * 3600 * 1000);
}

module.exports = { calcArrival };