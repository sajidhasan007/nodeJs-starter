import prisma from '../config/database';

export const UserModel = {
  create(data: { name: string; email: string }) {
    return prisma.user.create({ data });
  },

  getAll() {
    return prisma.user.findMany();
  },
};
