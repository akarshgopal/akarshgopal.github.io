#!/usr/bin/env python3
"""Fill <lastmod> for every URL in sitemap.xml. Run from the repository root after a deploy:
python3 .github/scripts/sitemap-lastmod.py

Series pages (blog/ai, blog/electricity) use their own <meta property="article:modified_time">, which their builds
set from each page's update date. Other pages use the date of the last commit that touched the file.
"""
import os, re, subprocess

SITE = 'https://akarshgopal.github.io/'


def page_date(path):
    try:
        html = open(path, encoding='utf-8').read()
    except FileNotFoundError:
        return None
    m = re.search(r'<meta property="article:modified_time" content="(\d{4}-\d{2}-\d{2})', html)
    if m:
        return m.group(1)
    out = subprocess.run(['git', 'log', '-1', '--format=%cs', '--', path], capture_output=True, text=True).stdout.strip()
    return out or None


def main():
    xml = open('sitemap.xml', encoding='utf-8').read()

    def fix(m):
        loc = m.group(2)
        rel = loc[len(SITE):] if loc.startswith(SITE) else ''
        path = os.path.join(rel, 'index.html') if rel == '' or rel.endswith('/') else rel
        d = page_date(path)
        body = re.sub(r'\s*<lastmod>[^<]*</lastmod>', '', m.group(0))
        return body.replace('</loc>', f'</loc><lastmod>{d}</lastmod>') if d else body

    new = re.sub(r'<url>\s*(<loc>)([^<]+)</loc>[\s\S]*?</url>', fix, xml)
    open('sitemap.xml', 'w', encoding='utf-8').write(new)
    print(f"{new.count('<lastmod>')} of {new.count('<loc>')} URLs dated")


if __name__ == '__main__':
    main()
