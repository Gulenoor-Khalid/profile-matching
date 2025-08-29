
-- Drop existing policies
DROP POLICY IF EXISTS "Allow public student signups" ON public.student_signups;
DROP POLICY IF EXISTS "Allow public employer signups" ON public.employer_signups;

-- Recreate policies with proper permissions
CREATE POLICY "Allow public student signups" 
  ON public.student_signups 
  FOR INSERT 
  TO public
  WITH CHECK (true);

CREATE POLICY "Allow public employer signups" 
  ON public.employer_signups 
  FOR INSERT 
  TO public
  WITH CHECK (true);

-- Also add SELECT policies so the functions can read the inserted data
CREATE POLICY "Allow public read student signups" 
  ON public.student_signups 
  FOR SELECT 
  TO public
  USING (true);

CREATE POLICY "Allow public read employer signups" 
  ON public.employer_signups 
  FOR SELECT 
  TO public
  USING (true);
