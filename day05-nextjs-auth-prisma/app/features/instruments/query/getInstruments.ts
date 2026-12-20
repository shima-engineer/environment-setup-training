import prisma from '@/lib/prisma';

const getInstruments = async () => {
  const data = await prisma.instruments.findMany();
  return data;
};

export default getInstruments;
