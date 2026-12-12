create table if not exists public.leads (
  id uuid primary key default gen_random_uuid(),
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now(),
  treatment text not null,
  home_country text not null
    check (char_length(btrim(home_country)) between 2 and 80),
  patient_age smallint not null check (patient_age between 18 and 120),
  preferred_timeline text not null,
  email text not null,
  whatsapp text not null,
  timezone text not null,
  consent_at timestamptz not null,
  report_path text unique,
  status text not null default 'new_lead'
    check (status in ('new_lead', 'quotes_sent', 'visa_applied', 'arrived', 'completed'))
);

create index if not exists leads_created_at_idx on public.leads (created_at desc);
create index if not exists leads_status_idx on public.leads (status);

alter table public.leads enable row level security;
revoke all on public.leads from anon;
grant select, update on public.leads to authenticated;

drop policy if exists "Admins can read leads" on public.leads;
create policy "Admins can read leads"
  on public.leads for select to authenticated
  using ((select auth.jwt() -> 'app_metadata' ->> 'role') = 'admin');

drop policy if exists "Admins can update leads" on public.leads;
create policy "Admins can update leads"
  on public.leads for update to authenticated
  using ((select auth.jwt() -> 'app_metadata' ->> 'role') = 'admin')
  with check ((select auth.jwt() -> 'app_metadata' ->> 'role') = 'admin');

create or replace function public.update_lead_updated_at()
returns trigger
language plpgsql
as $$
begin
  new.updated_at = now();
  return new;
end;
$$;

drop trigger if exists set_lead_updated_at on public.leads;
create trigger set_lead_updated_at
  before update on public.leads
  for each row execute function public.update_lead_updated_at();

insert into storage.buckets (id, name, public, file_size_limit, allowed_mime_types)
values (
  'medical-reports',
  'medical-reports',
  false,
  4194304,
  array['application/pdf', 'image/jpeg', 'image/png']
)
on conflict (id) do update set
  public = false,
  file_size_limit = 4194304,
  allowed_mime_types = array['application/pdf', 'image/jpeg', 'image/png'];

drop policy if exists "Admins can read medical reports" on storage.objects;
create policy "Admins can read medical reports"
  on storage.objects for select to authenticated
  using (
    bucket_id = 'medical-reports'
    and (select auth.jwt() -> 'app_metadata' ->> 'role') = 'admin'
  );
