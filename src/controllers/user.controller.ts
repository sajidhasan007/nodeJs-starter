import { Request, Response } from 'express';
import { UserService } from '../services/user.service.js';

import catchAsync from '../utils/catchAsync.js';

export const UserController = {
  create: catchAsync(async (req: Request, res: Response) => {
    const user = await UserService.createUser(req.body);
    return res.status(201).json({
      success: true,
      message: 'User created successfully',
      data: user,
    });
  }),

  getAll: catchAsync(async (req: Request, res: Response) => {
    const users = await UserService.getUsers();
    return res.json({
      success: true,
      message: 'Users retrieved successfully',
      data: users,
    });
  }),
};
