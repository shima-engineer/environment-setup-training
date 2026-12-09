import { prisma } from '../lib/prisma'

export default async function Home() {
  const instruments: { id: bigint; name: string }[] =
    await prisma.instruments.findMany()

  return (
    <div className="min-h-screen bg-gray-50 flex flex-col items-center justify-center -mt-16">
      <h1 className="text-4xl font-bold mb-8 text-[#333333]">Superblog</h1>
      <ol className="list-decimal list-inside">
        {instruments.map((instrument) => (
          <li key={instrument.id} className="mb-2">
            {instrument.name}
          </li>
        ))}
      </ol>
    </div>
  )
}
