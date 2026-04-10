import { supabase } from '../lib/supabase';

export interface Job {
  id: string | number;
  role: string;
  company: string;
  location: string;
  salary: string;
  match: number;
  type: string;
  posted: string;
  tags: string[];
  reason: string;
}

export const dataService = {
  async getJobRoles() {
    const { data } = await supabase.from('job_roles').select('*');
    return data || [];
  },

  async getJobs() {
    const { data } = await supabase
      .from('jobs')
      .select('*')
      .order('created_at', { ascending: false });
    return data || [];
  },

  async getMarketTrends() {
    try {
      // In a real app, we'd fetch from a market_trends table
      // For now, returning mock data that matches the UI expectations
      return [
        { month: 'Jan', demand: 45 },
        { month: 'Feb', demand: 52 },
        { month: 'Mar', demand: 48 },
        { month: 'Apr', demand: 61 },
        { month: 'May', demand: 55 },
        { month: 'Jun', demand: 67 },
        { month: 'Jul', demand: 72 },
      ];
    } catch (error) {
      return [];
    }
  },

  async getMarketPulse() {
    return [
      { label: 'Generative AI', value: '+12.4%', trend: 'up' },
      { label: 'Web3 / Blockchain', value: '-4.1%', trend: 'down' },
      { label: 'Data Engineering', value: '+8.2%', trend: 'up' },
    ];
  },

  async getTopSkills() {
    return [
      { name: 'Go / Golang', growth: 28, popularity: 85, icon: 'Terminal', color: 'text-primary' },
      { name: 'AWS / Cloud', growth: 15, popularity: 72, icon: 'Cloud', color: 'text-tertiary' },
      { name: 'Prompt Eng.', growth: 42, popularity: 94, icon: 'Zap', color: 'text-primary' },
      { name: 'Cybersecurity', growth: 12, popularity: 65, icon: 'Shield', color: 'text-secondary' },
    ];
  },

  async getRoadmap() {
    const { data: { session } } = await supabase.auth.getSession();
    if (!session?.user) return [];

    const { data, error } = await supabase
      .from('roadmaps')
      .select('*')
      .eq('user_id', session.user.id)
      .order('created_at', { ascending: true });

    if (error || !data || data.length === 0) {
      // Fallback mock data if none exists in DB
      return [
        {
          id: '1',
          title: 'Advanced Neural Architectures',
          status: 'completed',
          duration: '4 weeks',
          description: 'Master transformer optimization and attention mechanisms for large-scale models.',
          milestones: ['Attention Mechanisms', 'Transformer Blocks', 'Model Scaling'],
          points: 1200
        },
        {
          id: '2',
          title: 'MLOps & Infrastructure',
          status: 'current',
          duration: '6 weeks',
          description: 'Building scalable training pipelines and deploying models with Kubernetes.',
          milestones: ['Dockerization', 'Kubernetes Clusters', 'CI/CD for ML'],
          points: 2500
        },
        {
          id: '3',
          title: 'Generative AI Strategy',
          status: 'locked',
          duration: '3 weeks',
          description: 'Business applications and ethical considerations of generative systems.',
          milestones: ['Ethical AI', 'Business Integration', 'Future Trends'],
          points: 1800
        }
      ];
    }
    return data;
  }
};

