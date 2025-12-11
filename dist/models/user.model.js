import prisma from '../config/database';
export const UserModel = {
    create(data) {
        return prisma.user.create({ data });
    },
    getAll() {
        return prisma.user.findMany();
    },
};
