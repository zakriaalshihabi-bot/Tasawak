import { createClient } from '@supabase/supabase-js';

const supabaseUrl = 'https://eedfncdssfkdvdqeoxxk.supabase.co';
const supabaseAnonKey = 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6ImVlZGZuY2Rzc2ZrZHZkcWVveHhrIiwicm9sZSI6ImFub24iLCJpYXQiOjE3NjI5NTczOTQsImV4cCI6MjA3ODUzMzM5NH0.sqMLWLnqS3dnn6mtHtRpHcgFyd_khma4vgOL_QDGlZU';

export const supabase = createClient(supabaseUrl, supabaseAnonKey);