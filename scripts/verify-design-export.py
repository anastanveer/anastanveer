"""Validate shared design coverage; optionally compare a pre-build SEO snapshot."""
import argparse
import json
from html.parser import HTMLParser
from pathlib import Path

class Page(HTMLParser):
    def __init__(self, html):
        super().__init__()
        self.title, self.in_title, self.meta = '', False, {}
        self.canonical, self.schema, self.script = [], [], None
        self.h1s, self.headers, self.footers = 0, 0, 0
        self.version, self.light, self.shell, self.main = None, False, False, False
        self.main_count = 0
        self.feed(html)
    def handle_starttag(self, tag, attributes):
        attrs = dict(attributes)
        classes = attrs.get('class','').split()
        if tag == 'html':
            self.version = attrs.get('data-design-version')
            self.light = 'light' in classes
        if tag == 'body': self.shell = 'site-shell' in classes
        if tag == 'main':
            self.main_count += 1
            self.main = attrs.get('id') == 'main-content'
        if tag == 'header' and 'site-header' in classes: self.headers += 1
        if tag == 'footer' and 'site-footer' in classes: self.footers += 1
        if tag == 'h1': self.h1s += 1
        if tag == 'title': self.in_title = True
        if tag == 'meta' and attrs.get('name') in ['description','robots']: self.meta[attrs['name']] = attrs.get('content')
        if tag == 'link' and attrs.get('rel') == 'canonical': self.canonical.append(attrs.get('href'))
        if tag == 'script' and attrs.get('type') == 'application/ld+json': self.script = ''
    def handle_data(self, data):
        if self.in_title: self.title += data
        if self.script is not None: self.script += data
    def handle_endtag(self, tag):
        if tag == 'title': self.in_title = False
        if tag == 'script' and self.script is not None:
            self.schema.append(json.loads(self.script))
            self.script = None
    def seo(self):
        return {key:getattr(self,key) for key in ['title','meta','canonical','schema','h1s']}

parser = argparse.ArgumentParser()
parser.add_argument('--baseline', type=Path)
args = parser.parse_args()
current = {}
files = list(Path('out').rglob('*.html'))
assert files, 'Build the static export first'
for file in files:
    page = Page(file.read_text())
    assert page.version == 'editorial-2026-12-08', file
    assert page.light and page.shell and page.main and page.main_count == 1, file
    assert page.headers == 1 and page.footers == 1, file
    if str(file.relative_to('out')) == 'contact/index.html':
        html = file.read_text()
        assert html.index('<form') < html.index('editorial-contact-details'), 'Contact form must precede secondary contact cards'
    current[str(file.relative_to('out'))] = page.seo()
if args.baseline:
    old = json.loads(args.baseline.read_text())
    assert old.keys() == current.keys(), 'Exported page set changed'
    differences = [file for file in current if current[file] != old[file]]
    assert not differences, f'SEO contract changed: {differences}'
print(json.dumps({'pages':len(files),'shared_design':'passed','seo_snapshot':'identical' if args.baseline else 'not supplied','visual_browser_qa':'separate verification required'},indent=2))
