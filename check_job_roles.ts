
import { createClient } from '@supabase/supabase-js';

const supabaseUrl = 'https://yoghndyhdsietljvqoqt.supabase.co';
const supabaseAnonKey = 'sb_publishable_I_ajsqepA69vm9p5AqCEAw__w-qXhir';

const supabase = createClient(supabaseUrl, supabaseAnonKey);

async function checkJobRoles() {
  console.log('Checking jobs table...');
  const { data: jobsData, error: jobsError } = await supabase.from('jobs').select('*').limit(5);
  if (jobsError) {
    console.error('Error fetching jobs:', jobsError);
  } else {
    console.log('Jobs Data (first 5):', JSON.stringify(jobsData, null, 2));
  }

  console.log('\nChecking hard_skills table...');
  const { data: hardData, error: hardError } = await supabase.from('hard_skills').select('*').limit(5);
  if (hardError) {
    console.error('Error fetching hard_skills:', hardError);
  } else {
    console.log('Hard Skills Data (first 5):', JSON.stringify(hardData, null, 2));
  }

  console.log('\nChecking profiles table...');
  const { data: profileData, error: profileError } = await supabase.from('profiles').select('*').limit(5);
  if (profileError) {
    console.error('Error fetching profiles:', profileError);
  } else {
    console.log('Profiles Data (first 5):', JSON.stringify(profileData, null, 2));
  }
}

checkJobRoles();
