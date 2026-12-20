import SignInButton from './features/auth/components/SignInButton';
import UserInfo from './features/auth/components/UserInfo';
import 'dotenv/config';
import InstrumentsList from './features/instruments/components/InstrumentsList';
import { Suspense } from 'react';

export default async function Instruments() {
  return (
    <>
      <Suspense fallback={<div>Loading instruments...</div>}>
        <InstrumentsList />
      </Suspense>
      <SignInButton />
      <Suspense fallback={<div>Loading user info...</div>}>
        <UserInfo />
      </Suspense>
    </>
  );
}
