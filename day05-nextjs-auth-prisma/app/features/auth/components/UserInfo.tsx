import getCurrentUser from '../query/getCurrentUser';

const UserInfo = async () => {
  const currentUser = await getCurrentUser();

  console.log(currentUser);

  if (!currentUser) {
    return null;
  }

  return <div>{currentUser.email}</div>;
};

export default UserInfo;
