import { Suspense } from 'react';
import InstrumentsList from '../features/instruments/components/InstrumentsList';
import UserInfo from '../features/auth/components/UserInfo';
import { LogoutButton } from '@/components/logout-button';

const page = () => {
  return (
    <>
      <Suspense fallback={<div>Loading instruments...</div>}>
        <InstrumentsList />
      </Suspense>
      <Suspense fallback={<div>Loading user info...</div>}>
        <UserInfo />
      </Suspense>
      <LogoutButton />
    </>
  );
};

export default page;
