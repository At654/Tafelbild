#!/bin/bash
# Schreibt s/neu.js: für jede Datei, die in den letzten 30 Tagen neu ins Repo kam, das Datum des Hinzufügens.
# Die Kurzlink-Seite s/ markiert damit „NEU“ (10 Tage) und stellt neue Spiele nach oben.
cd "$(dirname "$0")/../.." || exit 1
{
  echo -n 'window.SNEU={'
  git -c core.quotepath=false log --since="30 days ago" --diff-filter=A --name-only --format='@%ct' -- '*.html' ':!privat-spiele' \
   | awk '/^@/{t=substr($0,2);next} NF{ if(!($0 in s)||t<s[$0])s[$0]=t } END{for(f in s)printf "%s\"%s\":%s", (n++?",":""), f, s[f]}'
  echo '};'
} > s/neu.js
