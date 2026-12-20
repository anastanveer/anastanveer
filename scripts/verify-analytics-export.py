"""Validate that each exported page retains exactly one GA4/Ads bootstrap."""
from html.parser import HTMLParser
from pathlib import Path
import json,re

class Tags(HTMLParser):
    def __init__(self, html):
        super().__init__()
        self.srcs, self.inline, self.canonical = [], [], None
        self.script = None
        self.feed(html)
    def handle_starttag(self, tag, attributes):
        attrs = dict(attributes)
        if tag == 'link' and attrs.get('rel') == 'canonical':
            self.canonical = attrs.get('href')
        if tag == 'script':
            self.script = ''
            if attrs.get('src'): self.srcs.append(attrs['src'])
    def handle_data(self, data):
        if self.script is not None: self.script += data
    def handle_endtag(self, tag):
        if tag == 'script' and self.script is not None:
            self.inline.append(self.script)
            self.script = None

pages = list(Path('out').rglob('index.html'))
assert pages, 'Build the static export first'
for file in pages:
    html = file.read_text()
    page = Tags(html)
    loader_url = 'https://www.googletagmanager.com/gtag/js?id=G-3DEZL0WXWD'
    assert page.srcs.count(loader_url) == 0, ('eager loader returned', file)
    flight = []
    for inline_script in page.inline:
        for match in re.finditer(r'self\.__next_f\.push\(', inline_script):
            value, _ = json.JSONDecoder().raw_decode(inline_script, match.end())
            if len(value) == 2 and value[0] == 1 and isinstance(value[1], str): flight.append(value[1])
    descriptors = []
    def walk(value):
        if isinstance(value, dict):
            if value.get('id') == 'google-tag-loader': descriptors.append(value)
            for child in value.values(): walk(child)
        elif isinstance(value, list):
            for child in value: walk(child)
    for line in ''.join(flight).splitlines():
        _, _, payload = line.partition(':')
        try: walk(json.loads(payload))
        except (json.JSONDecodeError, ValueError): pass
    assert len(descriptors) == 1, ('one deferred descriptor required', file)
    assert descriptors[0]['src'] == loader_url and descriptors[0]['strategy'] == 'lazyOnload', file
    bootstraps = [script for script in page.inline if script.startswith('window.dataLayer=')]
    assert len(bootstraps) == 1, file
    script = bootstraps[0]
    assert script.count("gtag('config','G-3DEZL0WXWD'") == 1, file
    assert script.count("gtag('config','AW-658923491'") == 1, file
    assert 'page_location' not in script, file
    assert "window.location.hostname!=='anastanveer.com'" in script, file
    assert "gtag('event','page_view'" not in script, file
    assert html.index('rel="canonical"') < html.index('window.dataLayer='), file
print(f'{len(pages)} pages: one deferred tag loader, one GA4 config, one Ads config, automatic attribution preserved; passed')
