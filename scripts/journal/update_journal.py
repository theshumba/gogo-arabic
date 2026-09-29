#!/usr/bin/env python3
"""Rebuild the automatic Gogo Arabic build log from every AI chat and every commit.

Reads, read-only: Devin CLI sessions (~/.local/share/devin/cli/sessions.db), Codex sessions
(~/.codex/sessions/**/*.jsonl), Claude Code sessions (~/.claude/projects/*gogo-arabic*/*.jsonl)
and this repo's git history. Writes docs/journal/build-log.md, which is gitignored because the
repo is public and chats hold private context. The written story lives in docs/JOURNAL.md.

Runs by itself at the end of every Devin session (SessionEnd hook in ~/.config/devin/config.json)
and after every commit (.git/hooks/post-commit). Safe to run any time.
"""
import json
import os
import re
import sqlite3
import subprocess
from collections import defaultdict
from datetime import datetime
from pathlib import Path

ROOT = Path(__file__).resolve().parents[2]
OUT = ROOT / 'docs' / 'journal' / 'build-log.md'
HOME = Path.home()
TOPIC = re.compile(r'gogo|go go arabic|google arabic|go-go arabic|oasis|pok[eé]mon', re.I)
NOISE = ('# AGENTS.md instructions', 'The following is the Codex agent history', '<environment_context', '<user_instructions')


def about_gogo(cwd, texts):
    """A chat counts if it ran inside the repo or at least two of your messages name the game."""
    return 'gogo-arabic' in (cwd or '') or sum(1 for t in texts if TOPIC.search(t)) >= 2
SECRET = re.compile(r'(sk-[A-Za-z0-9_-]{16,}|ghp_[A-Za-z0-9]{20,}|AIza[0-9A-Za-z_-]{20,}|[A-Za-z0-9+/]{40,})')
MAX_PROMPT = 260


def clean(text):
    text = SECRET.sub('[hidden]', ' '.join(str(text).split()))
    return text if len(text) <= MAX_PROMPT else text[:MAX_PROMPT].rstrip() + ' ...'


def day(ts):
    return datetime.fromtimestamp(ts).strftime('%Y-%m-%d')


def devin_sessions():
    db_path = HOME / '.local/share/devin/cli/sessions.db'
    if not db_path.exists():
        return []
    db = sqlite3.connect(f'file:{db_path}?mode=ro', uri=True)
    prompts = defaultdict(list)
    for content, ts, sid in db.execute('select content, timestamp, session_id from prompt_history where is_shell = 0 order by timestamp'):
        prompts[sid].append((ts, content))
    out = []
    for sid, cwd, title, created in db.execute('select id, working_directory, title, created_at from sessions'):
        ps = prompts.get(sid, [])
        if about_gogo(cwd, [c for _, c in ps] + [title or '']):
            out.append(dict(tool='Devin', id=sid, start=created, title=title or '', prompts=ps))
    return out


def jsonl_user_messages(path, kind):
    msgs, cwd, start = [], '', None
    for line in open(path, errors='ignore'):
        try:
            d = json.loads(line)
        except ValueError:
            continue
        if kind == 'codex':
            p = d.get('payload') or {}
            if d.get('type') == 'session_meta':
                cwd = p.get('cwd', '')
            if d.get('type') == 'response_item' and p.get('type') == 'message' and p.get('role') == 'user':
                text = ' '.join(c.get('text', '') for c in p.get('content', []) if isinstance(c, dict))
                if text and not text.lstrip().startswith(('<',) + NOISE):
                    msgs.append(text)
        else:
            m = d.get('message') or {}
            if d.get('type') == 'user' and isinstance(m.get('content'), str):
                msgs.append(m['content'])
            cwd = d.get('cwd', cwd)
        ts = d.get('timestamp')
        if ts and start is None:
            try:
                start = datetime.fromisoformat(ts.replace('Z', '+00:00')).timestamp()
            except ValueError:
                pass
    return msgs, cwd, start or path.stat().st_mtime


def file_sessions():
    out = []
    for path in (HOME / '.codex/sessions').rglob('*.jsonl'):
        msgs, cwd, start = jsonl_user_messages(path, 'codex')
        if msgs and about_gogo(cwd, msgs):
            out.append(dict(tool='Codex', id=path.stem[-12:], start=start, title='', prompts=[(start, m) for m in msgs]))
    for folder in (HOME / '.claude/projects').glob('*gogo-arabic*'):
        for path in folder.glob('*.jsonl'):
            msgs, _, start = jsonl_user_messages(path, 'claude')
            out.append(dict(tool='Claude Code', id=path.stem[:12], start=start, title='', prompts=[(start, m) for m in msgs]))
    return out


def commits():
    log = subprocess.run(['git', '-C', str(ROOT), 'log', '--date=short', '--format=%ad|%s'],
                         capture_output=True, text=True).stdout
    by_day = defaultdict(list)
    for line in log.splitlines():
        d, _, s = line.partition('|')
        by_day[d].append(s)
    return by_day


def main():
    sessions = devin_sessions() + file_sessions()
    by_day = defaultdict(list)
    for s in sessions:
        by_day[day(s['start'])].append(s)
    commit_days = commits()
    days = sorted(set(by_day) | set(commit_days), reverse=True)
    lines = ['# Gogo Arabic build log (automatic)', '',
             'Rebuilt automatically from every Devin, Codex and Claude Code chat about Gogo Arabic and every commit.',
             'Do not edit: changes are overwritten. The written story is docs/JOURNAL.md. Private: gitignored.', '',
             f'Last rebuilt {datetime.now().strftime("%Y-%m-%d %H:%M")} · {len(sessions)} chats · '
             f'{sum(len(v) for v in commit_days.values())} commits', '']
    for d in days:
        lines += [f'## {d}', '']
        for s in sorted(by_day.get(d, []), key=lambda s: s['start']):
            label = f"{s['tool']} · {datetime.fromtimestamp(s['start']).strftime('%H:%M')}"
            lines.append(f"### {label}{' · ' + clean(s['title']) if s['title'] else ''}")
            for _, p in s['prompts']:
                if p.strip():
                    lines.append(f'- {clean(p)}')
            lines.append('')
        if commit_days.get(d):
            lines.append(f'**Saved to the project ({len(commit_days[d])})**')
            lines += [f'- {c}' for c in commit_days[d]]
            lines.append('')
    OUT.parent.mkdir(parents=True, exist_ok=True)
    OUT.write_text('\n'.join(lines))
    print(f'{OUT} · {len(sessions)} chats · {len(days)} days')


if __name__ == '__main__':
    main()
