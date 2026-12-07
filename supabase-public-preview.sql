-- Run once in Supabase Dashboard > SQL Editor.
-- Visitors can read dashboard data; only authenticated users retain write access.
do $$
declare
  table_name text;
begin
  foreach table_name in array array['cabins', 'guests', 'bookings', 'settings'] loop
    execute format('drop policy if exists "public read" on %I', table_name);
    execute format(
      'create policy "public read" on %I for select to anon using (true)',
      table_name
    );
  end loop;
end $$;
