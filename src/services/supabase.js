import { createClient } from "@supabase/supabase-js";

export const supabaseUrl = "https://bzdhrtermpovwfmdlyik.supabase.co";
const supabaseKey =
  "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6ImJ6ZGhydGVybXBvdndmbWRseWlrIiwicm9sZSI6ImFub24iLCJpYXQiOjE3NTM2MzQzNDAsImV4cCI6MjA2OTIxMDM0MH0.Ob8ra41iVqNpTkG1kFOaLA7FFBREeEHwxUhD7BG0rWg";

const supabase = createClient(supabaseUrl, supabaseKey);

export default supabase;
