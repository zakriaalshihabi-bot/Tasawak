
import { createClient } from '@supabase/supabase-js';

const supabaseUrl = "https://jnpbmsdqsftxveqisvdx.supabase.co";
const supabaseAnonKey = "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6ImpucGJtc2Rxc2Z0eHZlcWlzdmR4Iiwicm9sZSI6ImFub24iLCJpYXQiOjE3MjAwNDA0OTUsImV4cCI6MjAzNTYxNjQ5NX0.pYJkZLG5G0h2o2V5X0iJ42TsL5o9u2i-2frXo21PCfc";

export const supabase = createClient(supabaseUrl, supabaseAnonKey);
