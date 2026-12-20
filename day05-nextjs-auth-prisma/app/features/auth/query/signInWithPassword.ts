import { createClient } from '@/lib/supabase/client';

async function signInWithEmail() {
  const supabase = createClient();

  const { data, error } = await supabase.auth.signInWithPassword({
    email: 'zennengineer@gmail.com',
    password: 'aaaaaaaa',
  });
  if (error) {
    console.error('Error signing in:', error);
  } else {
    console.log('Signed in successfully:', data);
  }
}

export { signInWithEmail };
