import { createClient } from '@/lib/supabase/server';

const getCurrentUser = async () => {
  const supabase = await createClient();

  const {
    data: { user },
  } = await supabase.auth.getUser();
  return user;
};

export default getCurrentUser;
