import { ErrorRequestHandler } from 'express';
import { ZodError } from 'zod';
import { AppError } from '../errors/AppError';
import handlePrismaError from '../errors/handlePrismaError';
import handleZodError from '../errors/handleZodError';
import { Prisma } from '../generated/client/client';
import { TErrorSources } from '../interfaces/error.interface';
import logger from '../utils/logger';

export const errorMiddleware: ErrorRequestHandler = (err, req, res, next) => {
  let statusCode = 500;
  let message = 'Something went wrong!';
  let errorSources: TErrorSources = [
    {
      path: '',
      message: 'Something went wrong',
    },
  ];

  if (err instanceof ZodError) {
    const simplifiedError = handleZodError(err);
    statusCode = simplifiedError.statusCode;
    message = simplifiedError.message;
    errorSources = simplifiedError.errorSources;
  } else if (err instanceof Prisma.PrismaClientKnownRequestError) {
    const simplifiedError = handlePrismaError(err);
    statusCode = simplifiedError.statusCode;
    message = simplifiedError.message;
    errorSources = simplifiedError.errorSources;
  } else if (err instanceof AppError) {
    statusCode = err.statusCode;
    message = err.message;
    errorSources = [
      {
        path: '',
        message: err.message,
      },
    ];
  } else if (err instanceof Error) {
    message = err.message;
    errorSources = [
      {
        path: '',
        message: err.message,
      },
    ];
  }

  logger.error({
    message,
    statusCode,
    errorSources,
    stack: err?.stack,
  });

  res.status(statusCode).json({
    success: false,
    message,
    errorSources,
    // stack: config.NODE_ENV === 'development' ? err?.stack : null,
    stack: err?.stack,
  });
};
