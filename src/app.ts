import express from "express";
import { errorMiddleware } from "./middlewares/rror.middleware";
import userRoutes from "./routes/user.routes";

const app = express();

app.use(express.json());

// Routes
app.use("/api/users", userRoutes);

// Error handler
app.use(errorMiddleware);

export default app;
