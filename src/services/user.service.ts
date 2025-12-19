import { UserModel } from '../models/user.model';
import { CreateUserInput } from '../validators/user.validation';

export const UserService = {
  async createUser(data: CreateUserInput) {
    return UserModel.create(data.body);
  },

  async getUsers() {
    return UserModel.getAll();
  },
};
