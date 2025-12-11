import { Request, Response } from 'express';
import { UserService } from '../services/user.service';

export const UserController = {
  async create(req: Request, res: Response) {
    const user = await UserService.createUser(req.body);
    return res.status(201).json(user);
  },

  async getAll(req: Request, res: Response) {
    const users = await UserService.getUsers();
    return res.json(users);
  },
};
