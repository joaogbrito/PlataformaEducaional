-- ================================================
-- Script de configuração do banco de dados Supabase
-- Sistema aprovAI - Plataforma de preparação para OAB
-- ================================================

-- Habilitar extensões necessárias
CREATE EXTENSION IF NOT EXISTS "uuid-ossp";

-- ================================================
-- Tabela de perfis de usuários
-- ================================================
CREATE TABLE IF NOT EXISTS public.profiles (
  id UUID REFERENCES auth.users(id) ON DELETE CASCADE PRIMARY KEY,
  email TEXT UNIQUE NOT NULL,
  name TEXT NOT NULL,
  avatar_url TEXT,
  target_exam_date DATE,
  study_hours_per_day INTEGER DEFAULT 3,
  study_days_per_week INTEGER DEFAULT 6,
  current_streak INTEGER DEFAULT 0,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
  updated_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- ================================================
-- Tabela de progresso por disciplina
-- ================================================
CREATE TABLE IF NOT EXISTS public.discipline_progress (
  id UUID DEFAULT uuid_generate_v4() PRIMARY KEY,
  user_id UUID REFERENCES public.profiles(id) ON DELETE CASCADE NOT NULL,
  discipline_id INTEGER NOT NULL,
  discipline_name TEXT NOT NULL,
  questions_answered INTEGER DEFAULT 0,
  accuracy DECIMAL(5,2) DEFAULT 0,
  progress DECIMAL(5,2) DEFAULT 0,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
  updated_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
  UNIQUE(user_id, discipline_id)
);

-- ================================================
-- Tabela de histórico de questões respondidas
-- ================================================
CREATE TABLE IF NOT EXISTS public.question_history (
  id UUID DEFAULT uuid_generate_v4() PRIMARY KEY,
  user_id UUID REFERENCES public.profiles(id) ON DELETE CASCADE NOT NULL,
  question_id INTEGER NOT NULL,
  discipline_id INTEGER NOT NULL,
  user_answer TEXT NOT NULL,
  correct_answer TEXT NOT NULL,
  is_correct BOOLEAN NOT NULL,
  answered_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- ================================================
-- Tabela de simulados realizados
-- ================================================
CREATE TABLE IF NOT EXISTS public.simulation_attempts (
  id UUID DEFAULT uuid_generate_v4() PRIMARY KEY,
  user_id UUID REFERENCES public.profiles(id) ON DELETE CASCADE NOT NULL,
  simulation_id INTEGER NOT NULL,
  simulation_title TEXT NOT NULL,
  score DECIMAL(5,2) NOT NULL,
  total_questions INTEGER NOT NULL,
  correct_answers INTEGER NOT NULL,
  time_spent INTEGER, -- em minutos
  completed_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- ================================================
-- Tabela de videoaulas assistidas
-- ================================================
CREATE TABLE IF NOT EXISTS public.video_watch_history (
  id UUID DEFAULT uuid_generate_v4() PRIMARY KEY,
  user_id UUID REFERENCES public.profiles(id) ON DELETE CASCADE NOT NULL,
  video_id INTEGER NOT NULL,
  video_title TEXT NOT NULL,
  discipline_id INTEGER NOT NULL,
  watched BOOLEAN DEFAULT FALSE,
  watch_progress DECIMAL(5,2) DEFAULT 0, -- porcentagem assistida
  last_watched_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
  UNIQUE(user_id, video_id)
);

-- ================================================
-- Tabela de metas de estudo
-- ================================================
CREATE TABLE IF NOT EXISTS public.study_sessions (
  id UUID DEFAULT uuid_generate_v4() PRIMARY KEY,
  user_id UUID REFERENCES public.profiles(id) ON DELETE CASCADE NOT NULL,
  duration_minutes INTEGER NOT NULL,
  activity_type TEXT NOT NULL, -- 'video', 'questions', 'simulation', 'review'
  discipline_id INTEGER,
  session_date DATE DEFAULT CURRENT_DATE,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- ================================================
-- Row Level Security (RLS) Policies
-- ================================================

-- Habilitar RLS em todas as tabelas
ALTER TABLE public.profiles ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.discipline_progress ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.question_history ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.simulation_attempts ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.video_watch_history ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.study_sessions ENABLE ROW LEVEL SECURITY;

-- Políticas para a tabela profiles
CREATE POLICY "Usuários podem ver seu próprio perfil"
  ON public.profiles FOR SELECT
  USING (auth.uid() = id);

CREATE POLICY "Usuários podem atualizar seu próprio perfil"
  ON public.profiles FOR UPDATE
  USING (auth.uid() = id);

CREATE POLICY "Usuários podem inserir seu próprio perfil"
  ON public.profiles FOR INSERT
  WITH CHECK (auth.uid() = id);

-- Políticas para a tabela discipline_progress
CREATE POLICY "Usuários podem ver seu próprio progresso"
  ON public.discipline_progress FOR SELECT
  USING (auth.uid() = user_id);

CREATE POLICY "Usuários podem atualizar seu próprio progresso"
  ON public.discipline_progress FOR UPDATE
  USING (auth.uid() = user_id);

CREATE POLICY "Usuários podem inserir seu próprio progresso"
  ON public.discipline_progress FOR INSERT
  WITH CHECK (auth.uid() = user_id);

-- Políticas para a tabela question_history
CREATE POLICY "Usuários podem ver seu próprio histórico"
  ON public.question_history FOR SELECT
  USING (auth.uid() = user_id);

CREATE POLICY "Usuários podem inserir em seu próprio histórico"
  ON public.question_history FOR INSERT
  WITH CHECK (auth.uid() = user_id);

-- Políticas para a tabela simulation_attempts
CREATE POLICY "Usuários podem ver suas próprias tentativas"
  ON public.simulation_attempts FOR SELECT
  USING (auth.uid() = user_id);

CREATE POLICY "Usuários podem inserir suas próprias tentativas"
  ON public.simulation_attempts FOR INSERT
  WITH CHECK (auth.uid() = user_id);

-- Políticas para a tabela video_watch_history
CREATE POLICY "Usuários podem ver seu próprio histórico de vídeos"
  ON public.video_watch_history FOR SELECT
  USING (auth.uid() = user_id);

CREATE POLICY "Usuários podem atualizar seu próprio histórico de vídeos"
  ON public.video_watch_history FOR UPDATE
  USING (auth.uid() = user_id);

CREATE POLICY "Usuários podem inserir seu próprio histórico de vídeos"
  ON public.video_watch_history FOR INSERT
  WITH CHECK (auth.uid() = user_id);

-- Políticas para a tabela study_sessions
CREATE POLICY "Usuários podem ver suas próprias sessões"
  ON public.study_sessions FOR SELECT
  USING (auth.uid() = user_id);

CREATE POLICY "Usuários podem inserir suas próprias sessões"
  ON public.study_sessions FOR INSERT
  WITH CHECK (auth.uid() = user_id);

-- ================================================
-- Triggers para atualizar updated_at automaticamente
-- ================================================

CREATE OR REPLACE FUNCTION update_updated_at_column()
RETURNS TRIGGER AS $$
BEGIN
  NEW.updated_at = NOW();
  RETURN NEW;
END;
$$ LANGUAGE plpgsql;

CREATE TRIGGER update_profiles_updated_at
  BEFORE UPDATE ON public.profiles
  FOR EACH ROW
  EXECUTE FUNCTION update_updated_at_column();

CREATE TRIGGER update_discipline_progress_updated_at
  BEFORE UPDATE ON public.discipline_progress
  FOR EACH ROW
  EXECUTE FUNCTION update_updated_at_column();

-- ================================================
-- Função para criar perfil automaticamente após signup
-- ================================================

CREATE OR REPLACE FUNCTION public.handle_new_user()
RETURNS TRIGGER AS $$
BEGIN
  INSERT INTO public.profiles (id, email, name)
  VALUES (
    NEW.id,
    NEW.email,
    COALESCE(NEW.raw_user_meta_data->>'name', split_part(NEW.email, '@', 1))
  );
  RETURN NEW;
END;
$$ LANGUAGE plpgsql SECURITY DEFINER;

-- Trigger para criar perfil automaticamente
DROP TRIGGER IF EXISTS on_auth_user_created ON auth.users;
CREATE TRIGGER on_auth_user_created
  AFTER INSERT ON auth.users
  FOR EACH ROW
  EXECUTE FUNCTION public.handle_new_user();

-- ================================================
-- Índices para melhorar performance
-- ================================================

CREATE INDEX IF NOT EXISTS idx_discipline_progress_user_id ON public.discipline_progress(user_id);
CREATE INDEX IF NOT EXISTS idx_question_history_user_id ON public.question_history(user_id);
CREATE INDEX IF NOT EXISTS idx_simulation_attempts_user_id ON public.simulation_attempts(user_id);
CREATE INDEX IF NOT EXISTS idx_video_watch_history_user_id ON public.video_watch_history(user_id);
CREATE INDEX IF NOT EXISTS idx_study_sessions_user_id ON public.study_sessions(user_id);
CREATE INDEX IF NOT EXISTS idx_study_sessions_date ON public.study_sessions(session_date);

-- ================================================
-- Comentários nas tabelas
-- ================================================

COMMENT ON TABLE public.profiles IS 'Perfis dos usuários do sistema aprovAI';
COMMENT ON TABLE public.discipline_progress IS 'Progresso dos usuários em cada disciplina';
COMMENT ON TABLE public.question_history IS 'Histórico de questões respondidas pelos usuários';
COMMENT ON TABLE public.simulation_attempts IS 'Tentativas de simulados realizadas pelos usuários';
COMMENT ON TABLE public.video_watch_history IS 'Histórico de videoaulas assistidas pelos usuários';
COMMENT ON TABLE public.study_sessions IS 'Sessões de estudo registradas pelos usuários';
