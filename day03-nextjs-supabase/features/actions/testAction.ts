import { supabase } from "../../../lib/supabase/client";
const testAction = async () => {
  const instruments = await supabase.from("instruments").select();
  return instruments;
};

export default testAction;
