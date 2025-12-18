import express from "express";
import { errorMiddleware } from "./middlewares/error.middleware";
import routes from './routes';

const app = express();

app.use(express.json());

// Routes
app.use('/api/v1', routes);

// Error handler
app.use(errorMiddleware);

export default app;
