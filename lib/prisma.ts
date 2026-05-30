import { PrismaMariaDb } from "@prisma/adapter-mariadb";
import {
  PrismaClient as PrismaClientValue,
  type PrismaClient as PrismaClientType,
} from "@/app/generated/prisma/client";

type PrismaClientConstructor = new (options?: {
  adapter?: PrismaMariaDb;
  log?: Array<"query" | "error" | "warn">;
}) => PrismaClientType;

const PrismaClient = PrismaClientValue as unknown as PrismaClientConstructor;
const databaseUrl = process.env.DATABASE_URL;

const globalForPrisma = globalThis as unknown as {
  prisma: PrismaClientType | undefined;
};

if (!databaseUrl) {
  throw new Error("DATABASE_URL is not set");
}

const adapter = new PrismaMariaDb(databaseUrl);

export const prisma =
  globalForPrisma.prisma ??
  new PrismaClient({
    adapter,
    log:
      process.env.NODE_ENV === "development"
        ? ["query", "error", "warn"]
        : ["error"],
  });

if (process.env.NODE_ENV !== "production") globalForPrisma.prisma = prisma;
