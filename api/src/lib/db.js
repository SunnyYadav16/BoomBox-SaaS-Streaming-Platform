import { PrismaClient } from '@prisma/client'

const prismaClient = new PrismaClient();

export const connectDB = async () => {
  try {
    await prismaClient.$connect()
    console.log("Prisma client connected");
    return prismaClient;
  } catch (error) {
    console.error(error);
    process.exit(1);
  }
}

export default prismaClient;