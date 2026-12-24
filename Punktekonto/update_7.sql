-- ===== Update 7: iPad-Klausuren buchen automatisch ins Punktekonto; Englisch als Fach „ENG“ =====
-- Voraussetzung: Punktekonto/setup.sql (inkl. Updates bis 6) und Klausur/setup.sql sind ausgeführt. Mehrfach ausführbar.
-- Klausur: sofort bei Abgabe „ENG · Klausur 1“ (aus pk_lf/pk_nr); deine Korrekturen und Bonuspunkte aktualisieren den Eintrag.
-- Klausur mit „Uebung“ in der ID: zählt nicht als Klausur, sondern als Selbsttest (höchstens 3 Punkte, bestes Ergebnis).
create or replace function klausur_pk_buchen() returns trigger
language plpgsql security definer set search_path = public as $$
declare k record; s numeric := 0; q jsonb; proz numeric; p numeric; t text; alt record;
begin
  if new.abgegeben is null or new.pk_schueler is null then return new; end if;
  select * into k from klausuren where id = new.klausur;
  if not found then return new; end if;
  for q in select * from jsonb_array_elements(k.fragen) loop
    if q->>'typ' <> 'text' then
      s := s + coalesce((new.korrektur->>(q->>'id'))::numeric, (new.punkte_je->>(q->>'id'))::numeric, 0);
    end if;
  end loop;
  s := s + coalesce(new.bonus_punkte, 0);
  if coalesce(new.max_punkte, 0) <= 0 then return new; end if;
  s := least(s, new.max_punkte);
  if k.id ilike '%uebung%' then
    proz := s / new.max_punkte;
    p := case when proz >= 0.92 then 3 when proz >= 0.80 then 2 when proz >= 0.67 then 1 else 0 end;
    t := coalesce(k.pk_lf, 'ENG') || ' M19 · Übungsklausur';
    if p = 0 then return new; end if;
    select * into alt from pk_eintraege where schueler_id = new.pk_schueler and titel = t limit 1;
    if not found then
      insert into pk_eintraege(schueler_id, kategorie, titel, punkte, max_punkte, quelle) values (new.pk_schueler, 'selbsttest', t, p, 3, 'auto');
    elsif alt.quelle = 'auto' and p > alt.punkte then
      update pk_eintraege set punkte = p, datum = current_date where id = alt.id;
    end if;
  else
    if k.pk_lf is null or k.pk_nr is null then return new; end if;
    t := k.pk_lf || ' · Klausur ' || k.pk_nr;
    select * into alt from pk_eintraege where schueler_id = new.pk_schueler and titel = t limit 1;
    if not found then
      insert into pk_eintraege(schueler_id, kategorie, titel, punkte, max_punkte, quelle) values (new.pk_schueler, 'klausur', t, s, new.max_punkte, 'klausur');
    else
      update pk_eintraege set punkte = s, max_punkte = new.max_punkte where id = alt.id;
    end if;
  end if;
  return new;
end $$;
revoke all on function klausur_pk_buchen() from public;
drop trigger if exists klausur_pk_auto on klausur_abgaben;
create trigger klausur_pk_auto after update of abgegeben, korrektur, bonus_punkte, pk_schueler, punkte_je on klausur_abgaben
  for each row execute function klausur_pk_buchen();
