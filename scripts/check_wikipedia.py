"""Run before any demo: python3 scripts/check_wikipedia.py
Lists destinations whose Wikipedia article is missing, has no photo, or differs from our point by over 2 km."""
import json, math, urllib.request, urllib.parse, time
for p in json.load(open('public/data/destinations.json', encoding='utf-8')):
    url = 'https://en.wikipedia.org/api/rest_v1/page/summary/' + urllib.parse.quote(p['wiki'], safe='')
    try:
        j = json.load(urllib.request.urlopen(urllib.request.Request(url, headers={'User-Agent': 'dk-prototype/0.1'}), timeout=15))
    except Exception as e:
        print(p['id'], 'ARTICLE FAILED', e); continue
    notes = []
    if 'thumbnail' not in j: notes.append('no photo')
    c = j.get('coordinates')
    if not c: notes.append('no coordinates')
    else:
        km = math.hypot((c['lat']-p['lat'])*111, (c['lon']-p['lon'])*108)
        if km > 2: notes.append(f"{km:.1f} km off; Wikipedia says {c['lat']:.4f}, {c['lon']:.4f}")
    if notes: print(p['id'], '|', j.get('title'), '|', '; '.join(notes))
    time.sleep(0.3)
