import { createClient } from '@supabase/supabase-js';

const supabaseUrl = import.meta.env.VITE_SUPABASE_URL || 'https://kmvolujayybggnlzpskr.supabase.co';
const supabaseAnonKey = import.meta.env.VITE_SUPABASE_ANON_KEY || 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6Imttdm9sdWpheXliZ2dubHpwc2tyIiwiaWF0IjoxNzkyODMzNTUzLCJleHAiOjIxMDg0MDk1NTN9.QD_S4sVUNQvVW5knH2F5OBzzq9b2sNvg4O6Q1E7qkmA';

export const supabase = createClient(supabaseUrl, supabaseAnonKey);
