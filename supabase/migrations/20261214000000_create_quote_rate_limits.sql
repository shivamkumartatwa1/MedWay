create table if not exists public.quote_rate_limits (
  ip_hash text primary key
    check (ip_hash ~ '^[0-9a-f]{64}$'),
  window_started_at timestamptz not null,
  request_count integer not null check (request_count > 0)
);

alter table public.quote_rate_limits enable row level security;
revoke all on public.quote_rate_limits from public, anon, authenticated;
grant select, insert, update, delete on public.quote_rate_limits to service_role;

create or replace function public.consume_quote_rate_limit(
  p_ip_hash text,
  p_limit integer,
  p_window_seconds integer
)
returns boolean
language plpgsql
security definer
set search_path = ''
as $$
declare
  current_count integer;
begin
  if p_ip_hash !~ '^[0-9a-f]{64}$' or p_limit < 1 or p_window_seconds < 1 then
    raise exception 'Invalid rate limit parameters.';
  end if;

  insert into public.quote_rate_limits (ip_hash, window_started_at, request_count)
  values (p_ip_hash, now(), 1)
  on conflict (ip_hash) do update
  set
    window_started_at = case
      when public.quote_rate_limits.window_started_at <=
        now() - (p_window_seconds * interval '1 second')
      then now()
      else public.quote_rate_limits.window_started_at
    end,
    request_count = case
      when public.quote_rate_limits.window_started_at <=
        now() - (p_window_seconds * interval '1 second')
      then 1
      when public.quote_rate_limits.request_count <= p_limit
      then public.quote_rate_limits.request_count + 1
      else public.quote_rate_limits.request_count
    end
  returning request_count into current_count;

  return current_count <= p_limit;
end;
$$;

revoke all on function public.consume_quote_rate_limit(text, integer, integer)
  from public, anon, authenticated;
grant execute on function public.consume_quote_rate_limit(text, integer, integer)
  to service_role;
