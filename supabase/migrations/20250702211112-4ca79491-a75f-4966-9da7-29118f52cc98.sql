
-- Create table for student sign-ups
CREATE TABLE public.student_signups (
  id UUID NOT NULL DEFAULT gen_random_uuid() PRIMARY KEY,
  name TEXT NOT NULL,
  email TEXT NOT NULL,
  education_level TEXT,
  created_at TIMESTAMP WITH TIME ZONE NOT NULL DEFAULT now()
);

-- Create table for employer sign-ups
CREATE TABLE public.employer_signups (
  id UUID NOT NULL DEFAULT gen_random_uuid() PRIMARY KEY,
  company TEXT NOT NULL,
  email TEXT NOT NULL,
  field_hiring TEXT,
  hiring_needs TEXT,
  created_at TIMESTAMP WITH TIME ZONE NOT NULL DEFAULT now()
);

-- Enable Row Level Security (RLS) - allowing public access for sign-ups
ALTER TABLE public.student_signups ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.employer_signups ENABLE ROW LEVEL SECURITY;

-- Create policies to allow anyone to insert sign-ups (public facing feature)
CREATE POLICY "Allow public student signups" 
  ON public.student_signups 
  FOR INSERT 
  WITH CHECK (true);

CREATE POLICY "Allow public employer signups" 
  ON public.employer_signups 
  FOR INSERT 
  WITH CHECK (true);
