import { UserService } from '../services/user.service';
export const UserController = {
    async create(req, res) {
        const user = await UserService.createUser(req.body);
        return res.status(201).json(user);
    },
    async getAll(req, res) {
        const users = await UserService.getUsers();
        return res.json(users);
    },
};
