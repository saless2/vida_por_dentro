import json, re, html
from pathlib import Path

ROOT = Path(__file__).resolve().parents[1]
SRC = ROOT / 'content' / 'posts'
OUT = ROOT / 'data' / 'posts.json'


def parse_frontmatter(text):
    if not text.startswith('---'):
        return {}, text
    parts = text.split('---', 2)
    raw = parts[1].strip()
    body = parts[2].strip() if len(parts) > 2 else ''
    meta = {}
    for line in raw.splitlines():
        if ':' not in line:
            continue
        k, v = line.split(':', 1)
        v = v.strip()
        if v.startswith('"') and v.endswith('"'):
            v = v[1:-1]
        if v.lower() in ('true','false'):
            v = v.lower() == 'true'
        meta[k.strip()] = v
    return meta, body


def md_to_html(md):
    out=[]
    for line in md.splitlines():
        s=line.strip()
        if not s:
            continue
        if s.startswith('### '): out.append(f'<h3>{inline(s[4:])}</h3>')
        elif s.startswith('## '): out.append(f'<h2>{inline(s[3:])}</h2>')
        elif s.startswith('# '): out.append(f'<h1>{inline(s[2:])}</h1>')
        elif s.startswith('- '): out.append(f'<li>{inline(s[2:])}</li>')
        else: out.append(f'<p>{inline(s)}</p>')
    return '\n'.join(out)


def inline(s):
    s=html.escape(s, quote=False)
    s=re.sub(r'\*\*(.+?)\*\*', r'<strong>\1</strong>', s)
    s=re.sub(r'\*(.+?)\*', r'<em>\1</em>', s)
    s=re.sub(r'`(.+?)`', r'<code>\1</code>', s)
    return s

posts = []

for path in sorted(SRC.glob('*.md')):
    meta, body = parse_frontmatter(
        path.read_text(encoding='utf-8')
    )

    # Inclui somente artigos publicados
    if meta.get('published') is not True:
        continue

    slug = path.stem

    posts.append({
        'slug': slug,
        'title': meta.get('title', slug.replace('-', ' ').title()),
        'date': str(meta.get('date', '')),
        'category': meta.get('category', 'Texto'),
        'excerpt': meta.get('excerpt', ''),
        'image': meta.get('cover', ''),
        'published': True,
        'content': md_to_html(body),
    })

posts.sort(key=lambda p: p['date'], reverse=True)

OUT.write_text(
    json.dumps({'posts': posts}, ensure_ascii=False, indent=2),
    encoding='utf-8'
)

print(f'Generated {len(posts)} posts')
    })
