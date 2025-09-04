// src/services/supabase.ts (TypeScript) or supabase.js (JS)
import { createClient } from '@supabase/supabase-js';

// Replace with your project values (for Snack, paste directly)
// For local or production use environment injection instead of hardcoding
const SUPABASE_URL = 'https://YOUR_PROJECT.supabase.co';
const SUPABASE_ANON_KEY = 'YOUR_ANON_KEY';

export const supabase = createClient(SUPABASE_URL, SUPABASE_ANON_KEY);
 