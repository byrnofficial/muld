import { createClient } from '@supabase/supabase-js';

const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL || '';
const supabaseAnonKey = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY || '';

// Check if we're in a build/SSG context without env vars
const isBuildTime = !supabaseUrl || !supabaseAnonKey;

// Create a mock client for build time that prevents crashes
const createMockClient = () => {
  return {
    from: () => ({
      insert: () => Promise.resolve({ data: null, error: new Error('Supabase not configured') }),
      select: () => ({
        eq: () => ({
          single: () => Promise.resolve({ data: null, error: new Error('Supabase not configured') }),
        }),
      }),
    }),
  } as unknown as ReturnType<typeof createClient>;
};

export const supabase = isBuildTime ? createMockClient() : createClient(supabaseUrl, supabaseAnonKey);

export interface WaitlistEntry {
  id?: string;
  email: string;
  tier: 'standard' | 'black';
  created_at?: string;
}

export async function addToWaitlist(email: string, tier: 'standard' | 'black') {
  if (isBuildTime) {
    console.warn('Supabase not configured. Set NEXT_PUBLIC_SUPABASE_URL and NEXT_PUBLIC_SUPABASE_ANON_KEY env vars.');
    throw new Error('Supabase not configured');
  }

  const { data, error } = await supabase
    .from('waitlist')
    .insert([{ email, tier }]);

  if (error) {
    console.error('Error adding to waitlist:', error);
    throw error;
  }

  return data;
}

export async function checkEmailExists(email: string) {
  if (isBuildTime) {
    return false;
  }

  const { data, error } = await supabase
    .from('waitlist')
    .select('email')
    .eq('email', email)
    .single();

  if (error && error.code !== 'PGRST116') {
    console.error('Error checking email:', error);
    throw error;
  }

  return !!data;
}
