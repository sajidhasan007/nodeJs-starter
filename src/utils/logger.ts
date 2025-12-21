import pino from 'pino';
import { ENV } from '../config/env';

const transport =
  ENV.NODE_ENV === 'development'
    ? {
        target: 'pino-pretty',
        options: {
          colorize: true,
          translateTime: 'SYS:standard',
          ignore: 'pid,hostname',
        },
      }
    : undefined;

const logger = pino({
  level: ENV.NODE_ENV === 'development' ? 'debug' : 'info',
  timestamp: pino.stdTimeFunctions.isoTime,
  base: {
    env: ENV.NODE_ENV,
  },
  transport,
});

export default logger;
