import { Prisma } from '../generated/client/browser.js';
import { TGenericErrorResponse } from '../interfaces/error.interface.js';

const handlePrismaError = (err: Prisma.PrismaClientKnownRequestError): TGenericErrorResponse => {
  let statusCode = 400;
  let message = 'Prisma Error';
  let errorSources = [
    {
      path: '',
      message: err.message,
    },
  ];

  if (err.code === 'P2002') {
    statusCode = 409;
    message = 'Duplicate Entity';
    errorSources = [
      {
        path: '',
        message: 'Duplicate entry detected',
      },
    ];
  } else if (err.code === 'P2025') {
    statusCode = 404;
    message = 'Record Not Found';
    errorSources = [
      {
        path: '',
        message: 'Record not found',
      },
    ];
  }

  return {
    statusCode,
    message,
    errorSources,
  };
};

export default handlePrismaError;
