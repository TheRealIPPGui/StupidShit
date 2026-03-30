-- LockIn Database Schema
-- Run this in your Supabase SQL editor after creating a project

-- Users table (extends Supabase auth.users)
CREATE TABLE public.profiles (
  id UUID PRIMARY KEY REFERENCES auth.users(id) ON DELETE CASCADE,
  username TEXT UNIQUE NOT NULL,
  display_name TEXT NOT NULL,
  avatar_url TEXT,
  streak INTEGER DEFAULT 0,
  longest_streak INTEGER DEFAULT 0,
  is_pro BOOLEAN DEFAULT FALSE,
  daily_goal_minutes INTEGER DEFAULT 240,
  sleep_mode_start TIME DEFAULT '23:00',
  sleep_mode_end TIME DEFAULT '07:00',
  allow_friends_to_lock BOOLEAN DEFAULT TRUE,
  created_at TIMESTAMPTZ DEFAULT NOW(),
  updated_at TIMESTAMPTZ DEFAULT NOW()
);

-- Lock Groups
CREATE TABLE public.lock_groups (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  name TEXT NOT NULL,
  emoji TEXT DEFAULT '🔒',
  invite_code TEXT UNIQUE NOT NULL DEFAULT encode(gen_random_bytes(6), 'hex'),
  created_by UUID REFERENCES public.profiles(id),
  max_members INTEGER DEFAULT 10,
  created_at TIMESTAMPTZ DEFAULT NOW()
);

-- Group Memberships
CREATE TABLE public.group_members (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  group_id UUID REFERENCES public.lock_groups(id) ON DELETE CASCADE,
  user_id UUID REFERENCES public.profiles(id) ON DELETE CASCADE,
  role TEXT DEFAULT 'member' CHECK (role IN ('admin', 'member')),
  joined_at TIMESTAMPTZ DEFAULT NOW(),
  UNIQUE(group_id, user_id)
);

-- Active and historical locks
CREATE TABLE public.locks (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  group_id UUID REFERENCES public.lock_groups(id) ON DELETE CASCADE,
  locked_by UUID REFERENCES public.profiles(id),
  locked_user UUID REFERENCES public.profiles(id),
  message TEXT,
  message_type TEXT DEFAULT 'text' CHECK (message_type IN ('text', 'meme', 'voice', 'ai_roast')),
  media_url TEXT,
  duration_minutes INTEGER NOT NULL,
  started_at TIMESTAMPTZ DEFAULT NOW(),
  ends_at TIMESTAMPTZ NOT NULL,
  unlocked_early BOOLEAN DEFAULT FALSE,
  mercy_requested BOOLEAN DEFAULT FALSE,
  is_active BOOLEAN DEFAULT TRUE,
  created_at TIMESTAMPTZ DEFAULT NOW()
);

-- Mercy votes
CREATE TABLE public.mercy_votes (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  lock_id UUID REFERENCES public.locks(id) ON DELETE CASCADE,
  voter_id UUID REFERENCES public.profiles(id),
  vote BOOLEAN NOT NULL, -- true = unlock, false = stay locked
  voted_at TIMESTAMPTZ DEFAULT NOW(),
  UNIQUE(lock_id, voter_id)
);

-- Screen time tracking
CREATE TABLE public.screen_time (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id UUID REFERENCES public.profiles(id) ON DELETE CASCADE,
  date DATE NOT NULL DEFAULT CURRENT_DATE,
  total_minutes INTEGER DEFAULT 0,
  updated_at TIMESTAMPTZ DEFAULT NOW(),
  UNIQUE(user_id, date)
);

-- Per-app usage breakdown
CREATE TABLE public.app_usage (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id UUID REFERENCES public.profiles(id) ON DELETE CASCADE,
  date DATE NOT NULL DEFAULT CURRENT_DATE,
  app_name TEXT NOT NULL,
  app_category TEXT,
  minutes INTEGER DEFAULT 0,
  UNIQUE(user_id, date, app_name)
);

-- Achievements
CREATE TABLE public.achievements (
  id TEXT PRIMARY KEY, -- e.g., 'grass_toucher', 'warden', '7_day_streak'
  name TEXT NOT NULL,
  description TEXT NOT NULL,
  icon TEXT NOT NULL,
  requirement_type TEXT NOT NULL, -- 'streak', 'locks_sent', 'locks_received', 'screen_time', 'rank'
  requirement_value INTEGER NOT NULL
);

-- User achievements (join table)
CREATE TABLE public.user_achievements (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id UUID REFERENCES public.profiles(id) ON DELETE CASCADE,
  achievement_id TEXT REFERENCES public.achievements(id),
  unlocked_at TIMESTAMPTZ DEFAULT NOW(),
  UNIQUE(user_id, achievement_id)
);

-- Allowed apps during lock
CREATE TABLE public.allowed_apps (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id UUID REFERENCES public.profiles(id) ON DELETE CASCADE,
  app_identifier TEXT NOT NULL, -- bundle ID or package name
  app_name TEXT NOT NULL,
  UNIQUE(user_id, app_identifier)
);

-- Lock reactions
CREATE TABLE public.lock_reactions (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  lock_id UUID REFERENCES public.locks(id) ON DELETE CASCADE,
  user_id UUID REFERENCES public.profiles(id),
  reaction TEXT NOT NULL, -- emoji reaction
  created_at TIMESTAMPTZ DEFAULT NOW(),
  UNIQUE(lock_id, user_id)
);

-- ============================================
-- Row Level Security (RLS)
-- ============================================

ALTER TABLE public.profiles ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.lock_groups ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.group_members ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.locks ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.mercy_votes ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.screen_time ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.app_usage ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.user_achievements ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.allowed_apps ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.lock_reactions ENABLE ROW LEVEL SECURITY;

-- Profiles: users can read any profile, update their own
CREATE POLICY "Profiles are viewable by authenticated users"
  ON public.profiles FOR SELECT TO authenticated USING (true);
CREATE POLICY "Users can update their own profile"
  ON public.profiles FOR UPDATE TO authenticated USING (auth.uid() = id);
CREATE POLICY "Users can insert their own profile"
  ON public.profiles FOR INSERT TO authenticated WITH CHECK (auth.uid() = id);

-- Groups: members can see their groups
CREATE POLICY "Group members can view their groups"
  ON public.lock_groups FOR SELECT TO authenticated
  USING (id IN (SELECT group_id FROM public.group_members WHERE user_id = auth.uid()));
CREATE POLICY "Authenticated users can create groups"
  ON public.lock_groups FOR INSERT TO authenticated WITH CHECK (created_by = auth.uid());

-- Group members: members can see other members in their groups
CREATE POLICY "View group members"
  ON public.group_members FOR SELECT TO authenticated
  USING (group_id IN (SELECT group_id FROM public.group_members WHERE user_id = auth.uid()));
CREATE POLICY "Group admins can manage members"
  ON public.group_members FOR INSERT TO authenticated
  WITH CHECK (
    group_id IN (SELECT group_id FROM public.group_members WHERE user_id = auth.uid() AND role = 'admin')
    OR user_id = auth.uid()
  );

-- Locks: group members can see locks in their groups
CREATE POLICY "View locks in your groups"
  ON public.locks FOR SELECT TO authenticated
  USING (group_id IN (SELECT group_id FROM public.group_members WHERE user_id = auth.uid()));
CREATE POLICY "Group members can create locks"
  ON public.locks FOR INSERT TO authenticated
  WITH CHECK (group_id IN (SELECT group_id FROM public.group_members WHERE user_id = auth.uid()));

-- Screen time: users can see their own and group members' data
CREATE POLICY "View own screen time"
  ON public.screen_time FOR SELECT TO authenticated USING (user_id = auth.uid());
CREATE POLICY "Update own screen time"
  ON public.screen_time FOR ALL TO authenticated USING (user_id = auth.uid());

-- ============================================
-- Seed data: Default achievements
-- ============================================

INSERT INTO public.achievements (id, name, description, icon, requirement_type, requirement_value) VALUES
  ('grass_toucher', 'Grass Toucher', 'Stay under 2 hours screen time for 7 consecutive days', '🌱', 'streak', 7),
  ('7_day_streak', '7-Day Streak', 'Maintain a 7-day streak under your daily goal', '🔥', 'streak', 7),
  ('30_day_streak', '30-Day Streak', 'Maintain a 30-day streak under your daily goal', '💎', 'streak', 30),
  ('warden', 'Warden', 'Lock 10 friends total', '🔒', 'locks_sent', 10),
  ('phone_addict', 'Phone Addict', 'Get locked 10 times', '📱', 'locks_received', 10),
  ('number_one', '#1 Spot', 'Reach #1 on your group leaderboard', '👑', 'rank', 1),
  ('zen_master', 'Zen Master', 'Stay under 1 hour screen time for a full day', '🧘', 'screen_time', 60),
  ('speed_unlocker', 'Speed Unlocker', 'Get mercy-unlocked in under 5 minutes', '⚡', 'locks_received', 1),
  ('lock_wars_champ', 'Lock Wars Champ', 'Win a Lock Wars competition', '🏆', 'rank', 1),
  ('social_butterfly', 'Social Butterfly', 'Join 3 different Lock Groups', '🦋', 'streak', 3);
