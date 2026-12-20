import { createClient } from '@/lib/supabase/client';

async function signOut() {
  const supabase = createClient();
  const { error } = await supabase.auth.signOut();
  if (error) {
    console.error('Error signing out:', error);
  }
}
export { signOut };
