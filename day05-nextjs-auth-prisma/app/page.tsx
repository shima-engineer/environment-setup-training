import Link from 'next/link';

export default async function Instruments() {
  return (
    <>
      <Link href="/login">Login</Link>
      <Link href="/dashboard">Dashboard</Link>
    </>
  );
}
