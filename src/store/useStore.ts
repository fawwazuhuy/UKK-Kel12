import { create } from 'zustand';
import { supabase } from '../lib/supabase';

export interface UserSkill {
  id: string;
  name: string;
  score: number;
  type: 'Hard' | 'Soft';
}

export interface UserProfile {
  id: string;
  fullName: string;
  email: string;
  phone: string;
  location: string;
  summary: string;
  careerGoals: string;
  targetRole: string;
  availability: string;
  languages: string[];
  certifications: string[];
  socials: {
    linkedin: string;
    github: string;
    portfolio: string;
  };
  skills: UserSkill[];
  experience: Experience[];
  certificates: Certificate[];
  education: Education[];
  projects: Project[];
}

export interface Experience {
  id: string;
  company: string;
  role: string;
  location: string;
  startDate: string;
  endDate?: string;
  isCurrent: boolean;
  period: string;
  description: string;
}

export interface Project {
  id: string;
  name: string;
  role: string;
  period: string;
  description: string;
  link?: string;
}

export interface Education {
  id: string;
  school: string;
  degree: string;
  period: string;
  location: string;
  description?: string;
}

export interface Certificate {
  id: string;
  user_id: string;
  name: string;
  issuer: string;
  issue_date: string;
  expiration_date?: string;
  skill_demand_id?: string;
  hard_skill_id?: string;
  soft_skill_id?: string;
}

interface AppState {
  profile: UserProfile | null;
  careerScore: number;
  isEngineLaunched: boolean;
  roadmapData: any[] | null;
  isAuthenticated: boolean;
  user: { id: string; email: string; fullName: string; targetRole: string } | null;
  
  // One Click Career State
  selectedJobRole: any | null;
  targetCompanies: string[];
  gapAnalysis: any[] | null;
  toast: { message: string; type: 'error' | 'success' | 'info' } | null;
  
  setProfile: (profile: Partial<UserProfile>) => Promise<void>;
  addSkill: (skill: UserSkill) => void;
  removeSkill: (id: string) => void;
  addExperience: (exp: Experience) => void;
  removeExperience: (id: string) => void;
  addEducation: (edu: Education) => void;
  removeEducation: (id: string) => void;
  addProject: (project: Project) => void;
  removeProject: (id: string) => void;
  addCertificate: (cert: Omit<Certificate, 'id' | 'user_id'>) => void;
  removeCertificate: (id: string) => void;
  setEngineLaunched: (launched: boolean) => void;
  setRoadmapData: (data: any[]) => void;
  updateRoadmapStatus: (id: string, status: 'completed' | 'current' | 'locked') => Promise<void>;
  getRoadmapProgress: () => number;
  setUser: (user: AppState['user']) => void;
  logout: () => Promise<void>;
  initializeAuth: () => Promise<void>;
  isProfileComplete: () => boolean;
  
  // One Click Career Actions
  setSelectedJobRole: (role: any) => void;
  setTargetCompanies: (companies: string[]) => void;
  runGapAnalysis: () => Promise<void>;
  completeLearning: (learningId: string, skillId: string, skillType: 'Hard' | 'Soft', points: number) => Promise<void>;
  setToast: (toast: { message: string; type: 'error' | 'success' | 'info' } | null) => void;
}

const initialProfile: UserProfile = {
  id: '',
  fullName: '',
  email: '',
  phone: '',
  location: '',
  summary: '',
  careerGoals: '',
  targetRole: '',
  availability: 'immediate',
  languages: [],
  certifications: [],
  socials: { linkedin: '', github: '', portfolio: '' },
  skills: [],
  experience: [],
  certificates: [],
  education: [],
  projects: [],
};

export const useStore = create<AppState>((set, get) => ({
  profile: null,
  careerScore: 0,
  isEngineLaunched: false,
  roadmapData: null,
  isAuthenticated: false,
  user: null,
  selectedJobRole: null,
  targetCompanies: [],
  gapAnalysis: null,
  toast: null,

  setProfile: async (newProfile) => {
    const { user, profile } = get();
    if (!user) return;

    const updatedProfile = profile ? { ...profile, ...newProfile } : { ...initialProfile, ...newProfile, id: user.id };
    
    // Update state immediately for snappy UI
    set({ profile: updatedProfile });

    // Sync to Supabase in background
    const { error } = await supabase
      .from('profiles')
      .update({
        full_name: updatedProfile.fullName,
        target_role: updatedProfile.targetRole,
        phone: updatedProfile.phone,
        location: updatedProfile.location,
        summary: updatedProfile.summary,
        career_goals: updatedProfile.careerGoals,
        availability: updatedProfile.availability,
        languages: updatedProfile.languages,
        certifications: updatedProfile.certifications,
        socials: updatedProfile.socials,
        experience: updatedProfile.experience,
      })
      .eq('id', user.id);

    if (error) {
      console.error('Error syncing profile to Supabase:', error);
    }
  },

  addSkill: (skill) => {
    const { profile } = get();
    if (!profile) return;
    set({ profile: { ...profile, skills: [...profile.skills, skill] } });
  },

  removeSkill: (id) => {
    const { profile } = get();
    if (!profile) return;
    set({ profile: { ...profile, skills: profile.skills.filter(s => s.id !== id) } });
  },

  addExperience: (exp) => {
    const { profile } = get();
    if (!profile) return;
    set({ profile: { ...profile, experience: [...profile.experience, exp] } });
  },

  removeExperience: (id) => {
    const { profile } = get();
    if (!profile) return;
    set({ profile: { ...profile, experience: profile.experience.filter(e => e.id !== id) } });
  },

  addEducation: (edu) => {
    const { profile } = get();
    if (!profile) return;
    set({ profile: { ...profile, education: [...(profile.education || []), edu] } });
  },

  removeEducation: (id) => {
    const { profile } = get();
    if (!profile) return;
    set({ profile: { ...profile, education: profile.education.filter(e => e.id !== id) } });
  },

  addProject: (project) => {
    const { profile } = get();
    if (!profile) return;
    set({ profile: { ...profile, projects: [...(profile.projects || []), project] } });
  },

  removeProject: (id) => {
    const { profile } = get();
    if (!profile) return;
    set({ profile: { ...profile, projects: profile.projects.filter(p => p.id !== id) } });
  },

  addCertificate: (cert) => {
    const { profile } = get();
    if (!profile) return;

    const newCertWithId = { 
      ...cert, 
      id: crypto.randomUUID(),
      user_id: profile.id 
    };

    set({ 
      profile: { 
        ...profile, 
        certificates: [...(profile.certificates || []), newCertWithId] 
      } 
    });
  },

  removeCertificate: (id) => {
    const { profile } = get();
    if (!profile) return;

    set({ 
      profile: { 
        ...profile, 
        certificates: profile.certificates.filter(c => c.id !== id) 
      } 
    });
  },

  setEngineLaunched: (launched) => set({ isEngineLaunched: launched }),
  setRoadmapData: (data) => set({ roadmapData: data }),
  
  updateRoadmapStatus: async (id, status) => {
    const { roadmapData } = get();
    if (!roadmapData) return;

    const updatedRoadmap = roadmapData.map(item => 
      item.id === id ? { ...item, status } : item
    );

    // Sync to Supabase
    const { error } = await supabase
      .from('roadmaps')
      .update({ status })
      .eq('id', id);

    if (error) {
      console.error('Error updating roadmap status:', error);
    } else {
      set({ roadmapData: updatedRoadmap });
    }
  },

  getRoadmapProgress: () => {
    const { roadmapData } = get();
    if (!roadmapData || roadmapData.length === 0) return 0;
    const completed = roadmapData.filter(item => item.status === 'completed').length;
    return Math.round((completed / roadmapData.length) * 100);
  },

  setUser: (user) => set({ 
    user, 
    isAuthenticated: !!user,
    profile: user ? { ...initialProfile, id: user.id, fullName: user.fullName, email: user.email, targetRole: user.targetRole } : null
  }),

  logout: async () => {
    await supabase.auth.signOut();
    set({ isAuthenticated: false, user: null, profile: null });
  },

  initializeAuth: async () => {
    const { data: { session } } = await supabase.auth.getSession();
    if (session?.user) {
      const { data: profileData } = await supabase
        .from('profiles')
        .select('*, user_skills(*, hard_skills(name), soft_skills(name)), certificates(*)')
        .eq('id', session.user.id)
        .single();

      // Transform relational skills
      const transformedSkills: UserSkill[] = (profileData?.user_skills || []).map((s: any) => ({
        id: s.id,
        name: s.hard_skills?.name || s.soft_skills?.name || 'Unknown',
        score: s.score,
        type: s.hard_skills ? 'Hard' : 'Soft'
      }));

      set({ 
        isAuthenticated: true, 
        user: { 
          id: session.user.id, 
          email: session.user.email || '', 
          fullName: profileData?.full_name || '', 
          targetRole: profileData?.target_role || '' 
        },
        profile: {
          ...(profileData ? {
            ...initialProfile,
            id: profileData.id,
            fullName: profileData.full_name,
            targetRole: profileData.target_role,
            phone: profileData.phone || '',
            location: profileData.location || '',
            summary: profileData.summary || '',
            careerGoals: profileData.career_goals || '',
            availability: profileData.availability || 'immediate',
            languages: profileData.languages || [],
            certifications: profileData.certifications || [],
            socials: profileData.socials || initialProfile.socials,
            skills: transformedSkills,
            experience: profileData.experience || [],
            certificates: profileData.certificates || [],
          } : {
            ...initialProfile,
            id: session.user.id,
            fullName: session.user.user_metadata?.full_name || '',
            targetRole: session.user.user_metadata?.target_role || '',
          }),
          email: session.user.email || '',
        }
      });
    }

    supabase.auth.onAuthStateChange(async (_event, session) => {
      if (session?.user) {
        const { data: profileData } = await supabase
          .from('profiles')
          .select('*, user_skills(*, hard_skills(name), soft_skills(name)), certificates(*)')
          .eq('id', session.user.id)
          .single();

        const transformedSkills: UserSkill[] = (profileData?.user_skills || []).map((s: any) => ({
          id: s.id,
          name: s.hard_skills?.name || s.soft_skills?.name || 'Unknown',
          score: s.score,
          type: s.hard_skills ? 'Hard' : 'Soft'
        }));

        set({ 
          isAuthenticated: true, 
          user: { 
            id: session.user.id, 
            email: session.user.email || '', 
            fullName: profileData?.full_name || '', 
            targetRole: profileData?.target_role || '' 
          },
          profile: {
            ...(profileData ? {
              ...initialProfile,
              id: profileData.id,
              fullName: profileData.full_name,
              targetRole: profileData.target_role,
              phone: profileData.phone || '',
              location: profileData.location || '',
              summary: profileData.summary || '',
              careerGoals: profileData.career_goals || '',
              availability: profileData.availability || 'immediate',
              languages: profileData.languages || [],
              certifications: profileData.certifications || [],
              socials: profileData.socials || initialProfile.socials,
              skills: transformedSkills,
              experience: profileData.experience || [],
            } : {
              ...initialProfile,
              id: session.user.id,
              fullName: session.user.user_metadata?.full_name || '',
              targetRole: session.user.user_metadata?.target_role || '',
            }),
            email: session.user.email || '',
          }
        });
      } else {
        set({ isAuthenticated: false, user: null, profile: null });
      }
    });
  },

  setSelectedJobRole: (role) => set({ selectedJobRole: role }),
  setTargetCompanies: (companies) => set({ targetCompanies: companies }),
  setToast: (toast) => {
    set({ toast });
    if (toast) {
      setTimeout(() => set({ toast: null }), 4000);
    }
  },
  
  runGapAnalysis: async () => {
    const { user, selectedJobRole, profile } = get();
    if (!user || !selectedJobRole || !profile) return;

    // Fetch skill demands for the role
    const { data: demands } = await supabase
      .from('skill_demand')
      .select('*, hard_skills(name), soft_skills(name)')
      .eq('job_role_id', selectedJobRole.id);

    if (!demands) return;

    const analysis = demands.map(demand => {
      const userSkill = profile.skills.find(s => s.name === (demand.hard_skills?.name || demand.soft_skills?.name));
      const currentScore = userSkill?.score || 0;
      const gap = demand.skill_score - currentScore;
      
      return {
        id: demand.id,
        name: demand.hard_skills?.name || demand.soft_skills?.name,
        required: demand.skill_score,
        current: currentScore,
        gap: gap > 0 ? gap : 0,
        priority: gap > 40 ? 'High' : gap > 20 ? 'Medium' : 'Low',
        reason: `Market demand for ${demand.hard_skills?.name || demand.soft_skills?.name} is high in ${selectedJobRole.name} roles.`
      };
    });

    // Save to Supabase
    for (const item of analysis) {
      await supabase.from('career_gaps').insert({
        user_id: user.id,
        skill_demand_id: item.id,
        current_level_score: item.current,
        required_level: item.required,
        gap_score: item.gap,
        priority: item.priority,
        ai_reason: item.reason,
        hard_skill_id: demands.find(d => d.id === item.id)?.hard_skill_id,
        soft_skill_id: demands.find(d => d.id === item.id)?.soft_skill_id,
      });
    }

    set({ gapAnalysis: analysis });
  },

  completeLearning: async (learningId, skillId, skillType, points) => {
    const { user, profile } = get();
    if (!user || !profile) return;

    const userSkill = profile.skills.find(s => 
      skillType === 'Hard' ? s.id === skillId : s.id === skillId
    );
    
    const previousScore = userSkill?.score || 0;
    const newScore = Math.min(100, previousScore + points);

    // Update user_skills
    if (userSkill) {
      await supabase
        .from('user_skills')
        .update({ score: newScore })
        .eq('id', userSkill.id);
    } else {
      await supabase
        .from('user_skills')
        .insert({
          user_id: user.id,
          [skillType === 'Hard' ? 'hard_skill_id' : 'soft_skill_id']: skillId,
          score: newScore
        });
    }

    // Insert into history
    await supabase.from('user_skill_history').insert({
      user_id: user.id,
      [skillType === 'Hard' ? 'hard_skill_id' : 'soft_skill_id']: skillId,
      source: 'learning_completion',
      source_id: learningId,
      previous_score: previousScore,
      score_change: points,
      new_score: newScore
    });

    // Refresh profile
    const { initializeAuth } = get();
    await initializeAuth();
  },

  isProfileComplete: () => {
    const { profile } = get();
    if (!profile) return false;
    
    const hasBasicInfo = !!(profile.fullName && profile.targetRole && profile.location && profile.summary);
    const hasSkills = profile.skills && profile.skills.length > 0;
    const hasExperience = profile.experience && profile.experience.length > 0;
    const hasEducation = profile.education && profile.education.length > 0;
    
    return hasBasicInfo && hasSkills && hasExperience && hasEducation;
  }
}));

