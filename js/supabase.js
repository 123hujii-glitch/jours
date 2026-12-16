// JOURS - Supabase Configuration

const SUPABASE_URL = 'https://mdqsfnzudxetahmduhhl.supabase.co/rest/v1/';
const SUPABASE_ANON_KEY = 'sb_publishable_3XqlKvOvfq6yfbdi3LUmdg_JRx-HqTo';

// Supabase client
const supabaseClient = window.supabase.createClient(
  SUPABASE_URL,
  SUPABASE_ANON_KEY
);
