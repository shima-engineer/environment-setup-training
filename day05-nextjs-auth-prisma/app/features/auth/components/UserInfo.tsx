import getCurrentUser from '../query/getCurrentUser';

const UserInfo = async () => {
  const currentUser = await getCurrentUser();

  if (!currentUser) {
    return null;
  }

  return <div>{currentUser.email}</div>;
};

export default UserInfo;
