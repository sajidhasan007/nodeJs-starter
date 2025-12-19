import { UserModel } from '../models/user.model.js';
import { CreateUserInput } from '../validators/user.validation.js';

export const UserService = {
  async createUser(data: CreateUserInput) {
    return UserModel.create(data.body);
  },

  async getUsers() {
    return UserModel.getAll();
  },
};
