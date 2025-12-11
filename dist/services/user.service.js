import { UserModel } from '../models/user.model';
export const UserService = {
    async createUser(data) {
        return UserModel.create(data);
    },
    async getUsers() {
        return UserModel.getAll();
    },
};
