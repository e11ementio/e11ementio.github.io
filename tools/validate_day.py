#!/usr/bin/env python3
"""Check a days/YYYY-MM-DD.json file before it is committed. Usage: python3 tools/validate_day.py days/2026-12-05.json"""
import json, re, sys, unicodedata, pathlib, datetime

ROOT = pathlib.Path(__file__).resolve().parent.parent
CATS = ['Chemistry', 'Human Biology', 'Ecology', 'Astronomy', 'Cell Biology', 'Physics', 'Earth Science']

def norm(s):
    s = unicodedata.normalize('NFD', str(s).lower())
    s = ''.join(c for c in s if unicodedata.category(c) != 'Mn')
    return re.sub(r'[^a-z0-9]', '', s)

def used_prompts_and_specimens(skip):
    prompts, specimens = {}, set()
    html = ''.join((ROOT / f).read_text(encoding='utf-8') for f in ('index.html', 'questions.js') if (ROOT / f).exists())
    for m in re.finditer(r"prompt:'((?:[^'\\]|\\.)*)',a:`([^`]*)`", html):
        prompts[norm(m.group(1))] = 'built-in bank'
        for line in m.group(2).strip().split('\n'):
            p = line.split('|')
            if len(p) > 2 and p[2] == 'R': specimens.add(norm(p[0]))
    for f in sorted((ROOT / 'days').glob('*.json')):
        if f.resolve() == skip.resolve(): continue
        try: d = json.loads(f.read_text(encoding='utf-8'))
        except Exception: continue
        for q in d.get('questions', []):
            prompts[norm(q.get('prompt', ''))] = f.name
            for a in q.get('answers', []):
                if a.get('tag') == 'R': specimens.add(norm(a.get('answer', '')))
    return prompts, specimens

def main(path):
    p = pathlib.Path(path); errs = []
    m = re.search(r'(\d{4}-\d{2}-\d{2})\.json$', p.name)
    if not m: return ['File name must be days/YYYY-MM-DD.json']
    try: d = json.loads(p.read_text(encoding='utf-8'))
    except Exception as e: return [f'Not valid JSON: {e}']
    if d.get('date') != m.group(1): errs.append(f'"date" must be {m.group(1)}')
    th = d.get('theme')
    if datetime.date.fromisoformat(m.group(1)).weekday() == 6 and not th: errs.append('Sundays are theme days: add a "theme" (3–40 characters, e.g. "The Ocean")')
    if th is not None and (not isinstance(th, str) or not 3 <= len(th.strip()) <= 40): errs.append('"theme" must be text of 3–40 characters')
    qs = d.get('questions')
    if not isinstance(qs, list) or len(qs) != 7: return errs + ['"questions" must be a list of exactly 7']
    prompts, specimens = used_prompts_and_specimens(p)
    seen_prompts = set()
    for i, q in enumerate(qs, 1):
        tag = f'Q{i}'
        if q.get('category') != CATS[i - 1]: errs.append(f'{tag}: category must be "{CATS[i - 1]}"')
        pr = str(q.get('prompt', '')).strip()
        if not pr or len(pr) > 120 or not pr.rstrip('”"’').endswith('.') and not pr.endswith('.”'): errs.append(f'{tag}: prompt must be 1–120 characters and end with a full stop')
        if norm(pr) in prompts: errs.append(f'{tag}: prompt already used ({prompts[norm(pr)]})')
        if norm(pr) in seen_prompts: errs.append(f'{tag}: duplicate prompt in this file')
        seen_prompts.add(norm(pr))
        ans = q.get('answers')
        if not isinstance(ans, list) or not 20 <= len(ans) <= 40: errs.append(f'{tag}: needs 20–40 answers (has {len(ans) if isinstance(ans, list) else 0})'); continue
        keys, tiers, rs, cs = {}, [], 0, 0
        for a in ans:
            name = str(a.get('answer', '')).strip(); t = a.get('tier')
            if not name: errs.append(f'{tag}: an answer is empty'); continue
            if not isinstance(t, int) or not 1 <= t <= 10: errs.append(f'{tag}: "{name}" tier must be a whole number 1–10'); continue
            tiers.append(t)
            if a.get('tag') not in (None, 'R', 'C'): errs.append(f'{tag}: "{name}" tag must be null, "R" or "C"')
            if a.get('tag') == 'R':
                rs += 1
                if t != 10: errs.append(f'{tag}: Rare Earth answer "{name}" must be tier 10')
                if norm(name) in specimens: errs.append(f'{tag}: Rare Earth "{name}" is already a specimen — pick a different deepest answer')
            if a.get('tag') == 'C': cs += 1
            note = str(a.get('note', '')).strip()
            if not 20 <= len(note) <= 160: errs.append(f'{tag}: "{name}" needs a 20–160 character note')
            al = a.get('aliases', [])
            if not isinstance(al, list) or not all(isinstance(x, str) for x in al): errs.append(f'{tag}: "{name}" aliases must be a list of strings'); al = []
            for k in [name] + al:
                n = norm(k)
                if not n: errs.append(f'{tag}: "{k}" has no letters or digits'); continue
                if n in keys and keys[n] != name: errs.append(f'{tag}: "{k}" (listed under "{name}") is already used by "{keys[n]}"')
                keys[n] = name
        if rs != 1: errs.append(f'{tag}: needs exactly one "R" answer (has {rs})')
        if tiers.count(10) != 1: errs.append(f'{tag}: exactly one answer must be tier 10')
        if cs > 2: errs.append(f'{tag}: at most 2 "C" answers')
        if sum(1 for t in tiers if t <= 3) < 4: errs.append(f'{tag}: needs at least 4 answers at tiers 1–3')
        if sum(1 for t in tiers if 4 <= t <= 6) < 5: errs.append(f'{tag}: needs at least 5 answers at tiers 4–6')
        if sum(1 for t in tiers if 7 <= t <= 9) < 4: errs.append(f'{tag}: needs at least 4 answers at tiers 7–9')
    return errs

if __name__ == '__main__':
    if len(sys.argv) != 2: print(__doc__); sys.exit(2)
    e = main(sys.argv[1])
    if e: print('\n'.join('ERROR: ' + x for x in e)); sys.exit(1)
    print('OK')
