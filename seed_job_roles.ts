
import { createClient } from '@supabase/supabase-js';

const supabaseUrl = 'https://yoghndyhdsietljvqoqt.supabase.co';
const supabaseAnonKey = 'sb_publishable_I_ajsqepA69vm9p5AqCEAw__w-qXhir';

const supabase = createClient(supabaseUrl, supabaseAnonKey);

const jobRoles = [
  { 
    name: 'AI/ML Engineer', 
    summary: 'Specialist in building and deploying machine learning models and AI systems.', 
    market_pulse_score: 10, 
    demand_score: 10, 
    salary: '$150k - $250k',
    skill_demand_id: 'SKL-006'
  },
  { 
    name: 'Cloud Architect', 
    summary: 'Designing and managing complex cloud infrastructure and strategy.', 
    market_pulse_score: 9, 
    demand_score: 9, 
    salary: '$160k - $220k',
    skill_demand_id: 'SKL-007'
  },
  { 
    name: 'Cloud Engineer', 
    summary: 'Implementing and maintaining cloud-based services and infrastructure.', 
    market_pulse_score: 9, 
    demand_score: 9, 
    salary: '$120k - $180k',
    skill_demand_id: 'SKL-008'
  },
  { 
    name: 'DevOps Engineer', 
    summary: 'Bridging the gap between development and operations through automation.', 
    market_pulse_score: 9, 
    demand_score: 8, 
    salary: '$130k - $190k',
    skill_demand_id: 'SKL-009'
  },
  { 
    name: 'Software Engineer', 
    summary: 'Generalist developer focused on building robust and scalable applications.', 
    market_pulse_score: 8, 
    demand_score: 8, 
    salary: '$110k - $170k',
    skill_demand_id: 'SKL-012'
  },
  { 
    name: 'Full Stack Developer', 
    summary: 'Versatile developer capable of working on both frontend and backend.', 
    market_pulse_score: 7, 
    demand_score: 7, 
    salary: '$100k - $160k',
    skill_demand_id: 'SKL-010'
  },
  { 
    name: 'Mobile Developer', 
    summary: 'Specializing in creating applications for iOS and Android platforms.', 
    market_pulse_score: 7, 
    demand_score: 7, 
    salary: '$100k - $155k',
    skill_demand_id: 'SKL-011'
  },
  { 
    name: 'QA Engineer', 
    summary: 'Ensuring software quality through rigorous testing and automation.', 
    market_pulse_score: 6, 
    demand_score: 7, 
    salary: '$90k - $140k',
    skill_demand_id: 'SKL-013'
  },
  { 
    name: 'IT Project Manager', 
    summary: 'Leading and coordinating technology projects and teams.', 
    market_pulse_score: 6, 
    demand_score: 6, 
    salary: '$110k - $165k',
    skill_demand_id: 'SKL-014'
  }
];

async function seed() {
  console.log('Attempting to seed job_roles...');
  
  // First, check if the table exists by trying a simple select
  const { error: checkError } = await supabase.from('job_roles').select('id').limit(1);
  
  if (checkError && checkError.code === 'PGRST205') {
    console.error('Table "job_roles" does not exist. Please create it first using the SQL editor.');
    console.log('SQL to create the table:');
    console.log(`
CREATE TABLE job_roles (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  name TEXT NOT NULL,
  summary TEXT,
  market_pulse_score INTEGER DEFAULT 0,
  demand_score INTEGER DEFAULT 0,
  salary TEXT,
  skill_demand_id TEXT,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);
    `);
    return;
  }

  const { data, error } = await supabase.from('job_roles').insert(jobRoles);
  
  if (error) {
    console.error('Error seeding job_roles:', error);
  } else {
    console.log('Successfully seeded job_roles!');
  }
}

seed();
