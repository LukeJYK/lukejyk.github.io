#!/usr/bin/env python3
"""Consistency checks for this hand-edited static site.

Every page carries its own copy of the <head>, nav bar and footer, so a
change made to one page and forgotten on another is easy to miss. This
script fails if:

- a link or image path on this site ("/...") points at a file that does
  not exist;
- the nav bar differs between pages (other than which item is active);
- pages load main.css or common.js with different ?v= versions;
- sitemap.xml is missing a page, or lists one that does not exist.

Run it from the repository root: python3 scripts/check-site.py
"""
import glob
import os
import re
import sys

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
os.chdir(ROOT)

pages = sorted(glob.glob("*.html"))
errors = []

for page in pages:
    html = open(page, encoding="utf-8").read()
    for path in re.findall(r'(?:src|href)="(/[^"#?]*)', html):
        target = "." + path
        if path.endswith("/"):
            target += "index.html"
        if not os.path.exists(target):
            errors.append(f"{page}: {path} does not exist")


def nav_of(page):
    html = open(page, encoding="utf-8").read()
    match = re.search(r"<nav\b.*?</nav>", html, re.S)
    if not match:
        return None
    nav = match.group(0)
    # The active item is meant to differ between pages.
    nav = nav.replace(' class="nav-item active"', ' class="nav-item"')
    nav = nav.replace(' aria-current="page"', "")
    nav = nav.replace('<span class="sr-only">(current)</span>', "")
    return re.sub(r"\s+", " ", nav)


navs = {page: nav_of(page) for page in pages}
reference = navs.get("index.html")
for page, nav in navs.items():
    if nav is None:
        errors.append(f"{page}: no <nav> found")
    elif nav != reference:
        errors.append(f"{page}: nav bar differs from index.html")

for asset in ("main.css", "common.js"):
    versions = {}
    for page in pages:
        html = open(page, encoding="utf-8").read()
        found = re.findall(re.escape(asset) + r'\?v=([0-9A-Za-z.]+)"', html)
        if not found:
            errors.append(f"{page}: does not load {asset} with a ?v= version")
        versions[page] = found[0] if found else None
    if len(set(v for v in versions.values() if v)) > 1:
        detail = ", ".join(f"{p}={v}" for p, v in versions.items())
        errors.append(f"{asset} ?v= differs between pages: {detail}")

sitemap = open("sitemap.xml", encoding="utf-8").read()
listed = set(re.findall(r"<loc>https://lukejyk\.github\.io/([^<]*)</loc>", sitemap))
expected = {"" if p == "index.html" else p for p in pages if p != "404.html"}
for missing in sorted(expected - listed):
    errors.append(f"sitemap.xml: missing {missing or 'index.html (/)'}")
for extra in sorted(listed - expected):
    errors.append(f"sitemap.xml: lists {extra}, which is not a page")

if errors:
    print("\n".join(errors))
    print(f"\n{len(errors)} problem(s) found.")
    sys.exit(1)
print(f"OK: {len(pages)} pages checked.")
