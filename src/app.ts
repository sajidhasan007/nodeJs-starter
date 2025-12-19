import express, { Application, Request, Response } from 'express';
import { errorMiddleware } from './middlewares/error.middleware';
import router from './routes';

const app: Application = express();

app.use(express.json());

// Routes
app.use('/api/v1', router);

// NotFound Handler
app.use((req: Request, res: Response) => {
  res.status(404).json({
    success: false,
    message: 'Route not found',
    errorMessage: [
      {
        path: req.originalUrl,
        message: 'API not found',
      },
    ],
  });
});

// Error handler
app.use(errorMiddleware);

export default app;
