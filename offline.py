"""Make the store workshop usable without a server or internet connection."""
import argparse
import base64
import json
from pathlib import Path

from catalog import ROOT, generate


def data(path):
    mime = {'.ttf':'font/ttf','.jpg':'image/jpeg','.png':'image/png', '.svg':'image/svg+xml', '.woff':'font/woff'}[path.suffix]
    return 'data:' + mime + ';base64,' + base64.b64encode(path.read_bytes()).decode()


def build():
    html = (ROOT/'index.html').read_text()
    html = html.replace('font-src \'self\'', 'font-src \'self\' data:')
    html = html.replace('<link rel="stylesheet" href="workshop.css?v=phone1"/>', '<style>'+ (ROOT/'workshop.css').read_text() + '</style>')
    html = html.replace('<script src="workshop.js?v=phone1"></script>', '<script>'+ (ROOT/'workshop.js').read_text() + '</script>')
    html = html.replace('<link rel="stylesheet" href="store.css?v=phone1"/>', '<style>'+ (ROOT/'store.css').read_text() + '</style>')
    html = html.replace('<script src="dots.js?v=phone1"></script>', '<script>'+ (ROOT/'dots.js').read_text() + '</script>')
    html = html.replace('<script src="feed-preview.js?v=phone1"></script>', '<script>'+ (ROOT/'feed-preview.js').read_text() + '</script>')
    html = html.replace('<script src="store.js?v=phone1"></script>', '<script>'+ (ROOT/'store.js').read_text() + '</script>')
    for asset in ['rat.svg', 'icon-32.png', 'fonts/jetbrains-mono.woff', 'fonts/jetbrains-mono-bold.woff']:
        html = html.replace('assets/'+asset, data(ROOT/'assets'/asset))
    icons = {p.relative_to(ROOT).as_posix(): data(p) for p in (ROOT/'assets/icons').glob('*/*.png')}
    icons.update({p.relative_to(ROOT).as_posix(): data(p) for p in (ROOT/'assets/art').glob('*')})
    icons['assets/previews/shared-screen.jpg'] = data(ROOT/'assets/previews/shared-screen.jpg')
    html = html.replace('const RAIL =', 'const assets = '+json.dumps(icons)+';\nconst RAIL =')
    start = html.index("    const res = await fetch('catalog.json'")
    end = html.index("    if (data.spec",start)
    html = html[:start] + '    const data = ' + generate().replace('<',r'\u003c')+';\n' + html[end:]
    for path in ['LANGUAGE.md','README.md','catalog.json']:
        html = html.replace('href="'+path+'"', 'href="https://ratlabs.tech/mod-cast-store/'+path+'"')
    credits = '\n'.join(p.read_text() for p in (ROOT/'assets/fonts').glob('*LICENSE*'))
    return html + '\n<!--\n' + credits.replace('--','- -') + '\n-->\n'


if __name__ == '__main__':
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument('path', type=Path)
    args = parser.parse_args()
    args.path.write_text(build(), encoding='utf-8')
