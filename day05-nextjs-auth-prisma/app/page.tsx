import { Suspense } from "react";
import SignUpButton from "./features/auth/components/SignUpButton";
import "dotenv/config";
import { PrismaClient } from "../lib/generated/prisma/client";
import { PrismaPg } from "@prisma/adapter-pg";

const adapter = new PrismaPg({ connectionString: process.env.DATABASE_URL });
export const prisma = new PrismaClient({ adapter });

async function InstrumentsData() {
  const instruments = await prisma.instruments.findMany();
  console.log(...instruments);
  return (
    <pre>
      {JSON.stringify(instruments, (_, value) =>
        typeof value === "bigint" ? Number(value) : value,
      )}
    </pre>
  );
}

export default function Instruments() {
  return (
    <>
    <Suspense fallback={<div>Loading instruments...</div>}>
      <InstrumentsData />
    </Suspense>
    <SignUpButton />
    </>
  );
}
