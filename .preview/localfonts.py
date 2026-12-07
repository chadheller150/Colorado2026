#!/usr/bin/env python3
"""Download the Google Fonts used by the design options into .preview/fonts and
build .preview/index.html (a copy of the site that uses the local fonts)."""
import re, os, urllib.request, pathlib
root = pathlib.Path(__file__).resolve().parent.parent
prev = root / ".preview"; fonts = prev / "fonts"; fonts.mkdir(parents=True, exist_ok=True)
html = (root / "index.html").read_text()
m = re.search(r'<link href="(https://fonts\.googleapis\.com/css2[^"]+)"[^>]*>', html)
ua = {"User-Agent": "Mozilla/5.0 (Macintosh; Intel Mac OS X 10_15_7) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/124 Safari/537.36"}
css = urllib.request.urlopen(urllib.request.Request(m.group(1), headers=ua)).read().decode()
def grab(mo):
    url = mo.group(1); name = re.sub(r'[^A-Za-z0-9]+', '_', url.split('//')[1])[-60:] + ".woff2"
    p = fonts / name
    if not p.exists(): p.write_bytes(urllib.request.urlopen(urllib.request.Request(url, headers=ua)).read())
    return "url(fonts/" + name + ")"
css = re.sub(r"url\((https://[^)]+)\)", grab, css)
(prev / "fonts.css").write_text(css)
out = html.replace(m.group(0), '<link rel="stylesheet" href="fonts.css">')
out = out.replace('href="./style.css', 'href="../style.css').replace('src="./data.js', 'src="../data.js').replace('src="./app.js', 'src="../app.js')
(prev / "index.html").write_text(out)
print("fonts:", len(list(fonts.glob("*.woff2"))), "files; built", prev / "index.html")
