import { createClient } from "../../utils/supabase/client";

const supabase = createClient();

const { data, error } = await supabase
  .from('instruments')
  .select()