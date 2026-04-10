import { createClient } from '@supabase/supabase-js';

const isValidUrl = (url: string) => {
  try {
    const parsed = new URL(url);
    return parsed.protocol === 'http:' || parsed.protocol === 'https:';
  } catch {
    return false;
  }
};

// Get environment variables
const envUrl = (import.meta.env.VITE_SUPABASE_URL || '').trim();
const envKey = (import.meta.env.VITE_SUPABASE_ANON_KEY || '').trim();

// Hardcoded fallbacks
const fallbackUrl = 'https://yoghndyhdsietljvqoqt.supabase.co';
const fallbackKey = 'sb_publishable_I_ajsqepA69vm9p5AqCEAw__w-qXhir';

// Choose the best available credentials
const supabaseUrl = isValidUrl(envUrl) ? envUrl : fallbackUrl;
const supabaseAnonKey = (envKey && envKey.length > 20) ? envKey : fallbackKey;

// Log initialization status (helpful for debugging)
if (isValidUrl(envUrl)) {
  console.log('Supabase: Using environment variables');
} else {
  console.warn('Supabase: Environment URL is invalid or missing, using fallback URL');
}

export const supabase = createClient(supabaseUrl, supabaseAnonKey);

if (!supabaseUrl || !supabaseAnonKey) {
  console.error('CRITICAL: Supabase URL or Anon Key is missing! Please add VITE_SUPABASE_URL and VITE_SUPABASE_ANON_KEY to your environment variables (Settings > Secrets).');
} else if (!isValidUrl(supabaseUrl)) {
  console.error('CRITICAL: Supabase URL is invalid! It must be a valid HTTP or HTTPS URL. Current value:', supabaseUrl);
}


