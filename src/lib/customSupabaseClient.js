import { createClient } from '@supabase/supabase-js';

const supabaseUrl = 'https://lpjcixopydfuqfndmwfs.supabase.co';
const supabaseAnonKey = 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6ImxwamNpeG9weWRmdXFmbmRtd2ZzIiwicm9sZSI6ImFub24iLCJpYXQiOjE3NTkyNTYwOTIsImV4cCI6MjA3NDgzMjA5Mn0.gEBM8XAgozcBGNJSJg-M65A_VwhjEsgioJUjq40UAXY';

export const supabase = createClient(supabaseUrl, supabaseAnonKey);