/**
 * Minimal leveled logger writing to stderr so stdout stays clean for data.
 *
 * @param {object} [options]
 * @param {'silent' | 'error' | 'warn' | 'info' | 'debug'} [options.level]
 * @param {(line: string) => void} [options.write] sink, defaults to stderr.
 */
export function createLogger({
  level = 'info',
  write = (line) => process.stderr.write(`${line}\n`),
} = {}) {
  const order = { silent: 0, error: 1, warn: 2, info: 3, debug: 4 };
  const threshold = order[level] ?? order.info;
  const emit =
    (lvl, prefix) =>
    (...args) => {
      if (order[lvl] <= threshold) write(prefix + args.map(String).join(' '));
    };
  return {
    error: emit('error', 'ERROR '),
    warn: emit('warn', 'WARN  '),
    info: emit('info', ''),
    debug: emit('debug', 'DEBUG '),
  };
}

/** A logger that discards everything (useful in tests). */
export const silentLogger = createLogger({ level: 'silent' });
