-- Supabase SQL Schema for Career Decision Engine

-- 1. Job Roles
CREATE TABLE job_roles (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  name TEXT NOT NULL,
  summary TEXT,
  market_pulse_score INTEGER DEFAULT 0,
  demand_score INTEGER DEFAULT 0,
  salary TEXT,
  skill_demand_id TEXT, -- Can store "SKL-XXX" or UUID
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- 2. Hard Skills
CREATE TABLE hard_skills (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  name TEXT NOT NULL,
  base_score INTEGER DEFAULT 0,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- 3. Soft Skills
CREATE TABLE soft_skills (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  name TEXT NOT NULL,
  base_score INTEGER DEFAULT 0,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- 4. Skill Demand (Requirements for Job Roles)
CREATE TABLE skill_demand (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  name TEXT NOT NULL,
  skill_score INTEGER,
  popularity INTEGER,
  job_role_id UUID REFERENCES job_roles(id) ON DELETE CASCADE,
  hard_skill_id UUID REFERENCES hard_skills(id),
  soft_skill_id UUID REFERENCES soft_skills(id),
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- 5. Profiles (Extended Users)
CREATE TABLE profiles (
  id UUID PRIMARY KEY REFERENCES auth.users(id) ON DELETE CASCADE,
  full_name TEXT,
  job_role_id UUID REFERENCES job_roles(id),
  location TEXT,
  summary TEXT,
  career_goals TEXT,
  target_role TEXT,
  availability TEXT,
  languages TEXT[],
  certifications TEXT[],
  socials JSONB,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- 6. User Skills
CREATE TABLE user_skills (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  user_id UUID REFERENCES auth.users(id) ON DELETE CASCADE,
  hard_skill_id UUID REFERENCES hard_skills(id),
  soft_skill_id UUID REFERENCES soft_skills(id),
  score INTEGER DEFAULT 0,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- 7. User Skill History
CREATE TABLE user_skill_history (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  user_id UUID REFERENCES auth.users(id) ON DELETE CASCADE,
  hard_skill_id UUID REFERENCES hard_skills(id),
  soft_skill_id UUID REFERENCES soft_skills(id),
  source TEXT, -- e.g., 'learning_completion', 'assessment'
  source_id UUID,
  previous_score INTEGER,
  score_change INTEGER,
  new_score INTEGER,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- 8. Learning Content
CREATE TABLE learning (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  title TEXT NOT NULL,
  url TEXT,
  type TEXT, -- 'video', 'article', 'course'
  difficulty TEXT, -- 'Beginner', 'Intermediate', 'Expert'
  rating DECIMAL,
  hard_skill_id UUID REFERENCES hard_skills(id),
  soft_skill_id UUID REFERENCES soft_skills(id),
  duration TEXT,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- 9. Roadmaps
CREATE TABLE roadmaps (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  user_id UUID REFERENCES auth.users(id) ON DELETE CASCADE,
  job_role_id UUID REFERENCES job_roles(id),
  title TEXT NOT NULL,
  status TEXT DEFAULT 'locked', -- 'locked', 'current', 'completed'
  duration TEXT,
  description TEXT,
  milestones TEXT[],
  point_score INTEGER DEFAULT 0,
  learning_id UUID REFERENCES learning(id),
  hard_skill_id UUID REFERENCES hard_skills(id),
  soft_skill_id UUID REFERENCES soft_skills(id),
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- 10. Career Gaps
CREATE TABLE career_gaps (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  user_id UUID REFERENCES auth.users(id) ON DELETE CASCADE,
  skill_demand_id UUID REFERENCES skill_demand(id),
  current_level_score INTEGER,
  required_level INTEGER,
  gap_score INTEGER,
  priority TEXT, -- 'High', 'Medium', 'Low'
  ai_reason TEXT,
  hard_skill_id UUID REFERENCES hard_skills(id),
  soft_skill_id UUID REFERENCES soft_skills(id),
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- 11. Career Targets
CREATE TABLE career_targets (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  user_id UUID REFERENCES auth.users(id) ON DELETE CASCADE,
  job_role TEXT,
  industry TEXT,
  priority INTEGER,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- 12. Career Target Skills
CREATE TABLE career_target_skills (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  career_target_id UUID REFERENCES career_targets(id) ON DELETE CASCADE,
  skill_demand_id UUID REFERENCES skill_demand(id),
  soft_skill_id UUID REFERENCES soft_skills(id),
  hard_skill_id UUID REFERENCES hard_skills(id),
  required_level INTEGER,
  current_level_score INTEGER,
  importance_weight DECIMAL,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- Enable Row Level Security
ALTER TABLE profiles ENABLE ROW LEVEL SECURITY;
ALTER TABLE user_skills ENABLE ROW LEVEL SECURITY;
ALTER TABLE user_skill_history ENABLE ROW LEVEL SECURITY;
ALTER TABLE roadmaps ENABLE ROW LEVEL SECURITY;
ALTER TABLE career_gaps ENABLE ROW LEVEL SECURITY;
ALTER TABLE career_targets ENABLE ROW LEVEL SECURITY;
ALTER TABLE career_target_skills ENABLE ROW LEVEL SECURITY;

-- Create Policies
CREATE POLICY "Users can view their own profile" ON profiles FOR SELECT USING (auth.uid() = id);
CREATE POLICY "Users can update their own profile" ON profiles FOR UPDATE USING (auth.uid() = id);

CREATE POLICY "Users can view their own skills" ON user_skills FOR SELECT USING (auth.uid() = user_id);
CREATE POLICY "Users can view their own skill history" ON user_skill_history FOR SELECT USING (auth.uid() = user_id);
CREATE POLICY "Users can view their own roadmaps" ON roadmaps FOR SELECT USING (auth.uid() = user_id);
CREATE POLICY "Users can view their own career gaps" ON career_gaps FOR SELECT USING (auth.uid() = user_id);
