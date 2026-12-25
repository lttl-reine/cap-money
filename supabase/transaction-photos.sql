-- Run in the Supabase SQL Editor after enabling Firebase Third-Party Auth.
begin;
insert into storage.buckets (id, name, public, file_size_limit, allowed_mime_types)
values ('transaction-photos', 'transaction-photos', false, 5242880, array['image/jpeg'])
on conflict (id) do nothing;

do $$
begin
  if exists (select 1 from storage.buckets where id = 'transaction-photos' and public) then
    raise exception 'Expected a private transaction-photos bucket';
  end if;
end $$;

-- A verified Firebase JWT without a role claim uses the anon database role.
-- Both roles MUST present the same signed Firebase identity, including issuer and audience.
create schema if not exists cap_money_private;
create or replace function cap_money_private.owns_photo(object_name text)
returns boolean language sql stable security invoker set search_path = '' as $$
  select auth.jwt() ->> 'iss' = 'https://securetoken.google.com/cap-money-74c3a'
     and auth.jwt() ->> 'aud' = 'cap-money-74c3a'
     and auth.jwt() ->> 'email_verified' = 'true'
     and auth.jwt() -> 'firebase' ->> 'sign_in_provider' = 'google.com'
     and auth.jwt() ->> 'sub' = split_part(object_name, '/', 1)
     and object_name ~ '^[a-zA-Z0-9_-]+/[a-zA-Z0-9_-]+/[a-zA-Z0-9_-]+/[a-zA-Z0-9_-]+[.]jpg$'
$$;
grant usage on schema cap_money_private to anon, authenticated;
grant execute on function cap_money_private.owns_photo(text) to anon, authenticated;

drop policy if exists cap_money_photo_read on storage.objects;
drop policy if exists cap_money_photo_add on storage.objects;
drop policy if exists cap_money_photo_remove on storage.objects;
create policy cap_money_photo_read on storage.objects for select to anon, authenticated
  using (bucket_id = 'transaction-photos' and cap_money_private.owns_photo(name));
create policy cap_money_photo_add on storage.objects for insert to anon, authenticated
  with check (bucket_id = 'transaction-photos' and cap_money_private.owns_photo(name));
create policy cap_money_photo_remove on storage.objects for delete to anon, authenticated
  using (bucket_id = 'transaction-photos' and cap_money_private.owns_photo(name));
commit;
