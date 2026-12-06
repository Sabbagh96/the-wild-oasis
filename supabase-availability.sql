-- Run once in Supabase SQL Editor. The API check gives a friendly message;
-- this database constraint is the final protection against simultaneous bookings.
create extension if not exists btree_gist;

do $$
begin
  if not exists (
    select 1 from pg_constraint where conname = 'bookings_no_cabin_date_overlap'
  ) then
    alter table public.bookings
      add constraint bookings_no_cabin_date_overlap
      exclude using gist (
        "cabinId" with =,
        tstzrange("startDate", "endDate", '[)') with &&
      );
  end if;
end $$;
