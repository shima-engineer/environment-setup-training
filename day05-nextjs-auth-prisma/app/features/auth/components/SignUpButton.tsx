import { signUpNewUser } from '../utils/signUpNewUser';

const SignUpButton = () => {
  return (
    <div>
      <button onClick={signUpNewUser}>サインアップ</button>
    </div>
  );
};
export default SignUpButton;
