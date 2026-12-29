#!/bin/sh
# Baut die Würfelrunde, committet, pusht und merged den Stand. Aufruf: liefern.sh "Titel"
set -e
cd "$(dirname "$0")/../.."
python3 tools/fg-wuerfeln/bauen.py
git add tools/fg-wuerfeln materials/fachgespräch/Fachgespraech_Wuerfeln_LF1-10.html
git commit -qm "$1

Co-Authored-By: Claude Sonnet 5.6 <noreply@anthropic.com>
Claude-Session: https://claude.ai/code/session_017tZUAGSvPsC1rHbcDNVuYH"
git fetch -q origin main && git merge -q --no-edit origin/main
git push -q origin claude/intelligent-gates-luyidt
n=$(gh api repos/at654/Tafelbild/pulls -f title="$1" -f head=claude/intelligent-gates-luyidt -f base=main -f body="Übersetzungen für die Würfelrunde.

🤖 Generated with [Claude Code](https://claude.com/claude-code)

https://claude.ai/code/session_017tZUAGSvPsC1rHbcDNVuYH" --jq .number)
sleep 10
gh api -X PUT repos/at654/Tafelbild/pulls/$n/merge -f merge_method=merge --jq .merged
