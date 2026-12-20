'use client';

import { signInWithEmail } from '../query/signInWithPassword';

const SignInButton = () => {
  return (
    <div>
      <button onClick={signInWithEmail}>サインイン</button>
    </div>
  );
};
export default SignInButton;
