import express from 'express';
import userRoutes from './user.routes.js';

const router = express.Router();

const moduleRoutes = [
  {
    path: '/users',
    router:userRoutes   
  }
]

moduleRoutes.forEach((moduleRoute) => {
  router.use(moduleRoute.path, moduleRoute.router);
});

export default router;
