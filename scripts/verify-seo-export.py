"""Check the static SEO contract after npm run build (Python standard library)."""
import json
import os
from datetime import datetime, timezone
from email.utils import parsedate_to_datetime
from html.parser import HTMLParser
from pathlib import Path
from urllib.parse import unquote, urlsplit
import xml.etree.ElementTree as ET

ROOT = Path(__file__).resolve().parents[1] / "out"
HOST = "https://anastanveer.com"


class Page(HTMLParser):
    def __init__(self, html):
        super().__init__()
        self.meta, self.canonicals, self.alternates = {}, [], []
        self.links, self.schemas, self.h1s, self.buffer = [], [], 0, None
        self.title, self.in_title = "", False
        self.quick_answer, self.in_quick_answer = "", False
        self.feed(html)

    def handle_starttag(self, tag, attributes):
        attrs = dict(attributes)
        if tag == "title":
            self.in_title = True
        if tag == "section" and attrs.get("aria-label") == "Quick answer":
            self.in_quick_answer = True
        if tag == "meta":
            self.meta[attrs.get("name", "")] = attrs.get("content", "")
        if tag == "link" and attrs.get("rel") == "canonical":
            self.canonicals.append(attrs["href"])
        if tag == "link" and attrs.get("hreflang"):
            self.alternates.append((attrs["hreflang"], attrs["href"]))
        if tag == "h1":
            self.h1s += 1
        if tag == "a":
            self.links.append(attrs.get("href", ""))
        if tag == "script" and attrs.get("type") == "application/ld+json":
            self.buffer = ""

    def handle_data(self, value):
        if self.in_title:
            self.title += value
        if self.in_quick_answer:
            self.quick_answer += value
        if self.buffer is not None:
            self.buffer += value

    def handle_endtag(self, tag):
        if tag == "title":
            self.in_title = False
        if tag == "section":
            self.in_quick_answer = False
        if tag == "script" and self.buffer is not None:
            self.schemas.append(json.loads(self.buffer))
            self.buffer = None


pages = {}
for file in ROOT.rglob("*.html"):
    path = "/" + str(file.relative_to(ROOT)).removesuffix("index.html")
    pages[path] = Page(file.read_text())
assert pages, "Run npm run build first"

urls = [entry.text for entry in ET.parse(ROOT / "sitemap.xml").findall("{*}url/{*}loc")]
assert len(urls) == len(set(urls)), "Duplicate sitemap URLs"
titles, descriptions = set(), set()
for url in urls:
    path = urlsplit(url).path
    page = pages[path]
    assert page.h1s == 1, (path, "Expected one H1")
    assert page.canonicals == [url], (path, "Canonical mismatch")
    assert page.title and page.title not in titles, (path, "Missing or duplicate title")
    assert len(page.title) <= 60, (path, "Title exceeds 60 characters", len(page.title))
    assert len(page.meta.get("description", "")) <= 160, (path, "Description exceeds 160 characters")
    assert page.meta.get("description") and page.meta["description"] not in descriptions, (path, "Missing or duplicate description")
    titles.add(page.title)
    descriptions.add(page.meta["description"])
    assert "noindex" not in page.meta.get("robots", ""), (path, "Noindex in sitemap")
    if path not in ("/", "/ar/"):
        assert not page.alternates, (path, "Unrelated inherited language alternatives")

home_alternates = [("ar-AE", HOST + "/ar/"), ("en-AE", HOST + "/"), ("x-default", HOST + "/")]
for path in ("/", "/ar/"):
    assert sorted(pages[path].alternates) == home_alternates, (path, "Nonreciprocal alternates")

for entry in ET.parse(ROOT / "sitemap-images.xml").findall("{*}url/{*}loc"):
    assert entry.text in urls, (entry.text, "Noncanonical image sitemap page")

# Feeds declared in robots.txt must advertise the same canonical pages as XML.
rss = ET.parse(ROOT / "feed.xml").getroot()
assert rss.tag == "rss", "Expected an RSS feed"
assert rss.findtext("./channel/link") in urls, "Noncanonical RSS channel URL"
rss_items = rss.findall("./channel/item")
rss_links = [item.findtext("link") for item in rss_items]
assert len(rss_links) == len(set(rss_links)), "Duplicate RSS article URLs"
rss_guid_baseline = json.loads((Path(__file__).parent / "fixtures/rss-guid-baseline.json").read_text())
rss_guids = [item.findtext("guid") for item in rss_items]
assert len(rss_guids) == len(set(rss_guids)), "Duplicate RSS reader identities"
for item in rss_items:
    link = item.findtext("link")
    assert link in urls, (link, "Noncanonical or unlisted RSS article")
    guid = item.findtext("guid")
    assert guid and guid.rstrip("/") == link.rstrip("/"), (link, "RSS permalink target mismatch")
    if link in rss_guid_baseline:
        assert guid == rss_guid_baseline[link], (link, "Existing RSS reader identity changed")

# A revision to an older article must advance the feed's channel date without
# changing its publication date or reader identity. Compare against the actual
# exported article metadata so a feed sorted by publication alone cannot pass.
def content_date(value):
    if len(value) == 10:
        value += "T00:00:00+04:00"
    return datetime.fromisoformat(value.replace("Z", "+00:00"))

build_now = datetime.fromisoformat(os.environ["SITE_BUILD_NOW"].replace("Z", "+00:00")) if os.environ.get("SITE_BUILD_NOW") else datetime.now(timezone.utc)
if build_now.tzinfo is None:
    build_now = build_now.replace(tzinfo=timezone.utc)
content_dates = []
for link in rss_links:
    article_page = pages[urlsplit(link).path]
    nodes = [node for schema in article_page.schemas for node in schema.get("@graph", [schema])]
    article = next(node for node in nodes if node.get("@type") in ("Article", "BlogPosting"))
    content_dates.extend(date for key in ("datePublished", "dateModified")
                         if article.get(key) and (date := content_date(article[key])) <= build_now)
if content_dates:
    assert parsedate_to_datetime(rss.findtext("./channel/lastBuildDate")) == max(content_dates), "RSS channel date ignores a published article revision"
else:
    assert rss.find("./channel/lastBuildDate") is None, "Empty feed must not invent freshness"

for path, page in pages.items():
    nodes = [item for schema in page.schemas for item in schema.get("@graph", [schema])]
    ids = [item["@id"] for item in nodes if "@id" in item]
    assert len(ids) == len(set(ids)), (path, "Duplicate IDs across JSON-LD scripts")
    for href in page.links:
        link = urlsplit(href)
        if link.scheme not in ("", "http", "https") or link.netloc not in ("", "anastanveer.com"):
            continue
        if not link.path.startswith("/"):
            continue
        target = ROOT / unquote(link.path).lstrip("/")
        assert target.is_file() or (target / "index.html").is_file(), (path, "Missing internal target", href)

profile = next(schema for schema in pages["/resume/"].schemas if schema.get("@type") == "ProfilePage")
assert profile["mainEntity"]["@type"] == "Person"
assert profile["mainEntity"]["name"] == "Anas Tanveer"
assert profile["mainEntity"]["@id"] == HOST + "/#person"
assert "noindex" in pages["/thank-you/"].meta["robots"]

# A single wildcard group eliminates the specific-group inheritance trap.
rules = [line.strip() for line in (ROOT / "robots.txt").read_text().splitlines() if line.strip()]
assert [line for line in rules if line.lower().startswith("user-agent:")] == ["User-Agent: *"]
assert {line for line in rules if line.startswith("Disallow:")} == {
    "Disallow: /api/", "Disallow: /wp-admin/", "Disallow: /wp-login.php"
}
for path in ("/", "/services/"):
    assert "/ai-automation-dubai/" in pages[path].links
assert "/contact/" in pages["/ai-automation-dubai/"].links

for path in ("/fix-ai-generated-website/", "/ai-chatbot-integration/"):
    service = next(item for item in pages[path].schemas if item.get("@type") == "Service")
    assert {area["name"] for area in service["areaServed"]} == {"United Arab Emirates", "United Kingdom", "Canada"}
    assert "/contact/" in pages[path].links
    for source in ("/", "/services/"):
        assert path in pages[source].links, (source, "Missing solution discovery", path)

for slug in ("custom-software-development", "fix-ai-generated-website", "ai-chatbot-integration",
             "ai-automation-dubai", "web-developer-uae", "web-developer-london", "web-developer-canada"):
    answer = pages[f"/{slug}/"].quick_answer
    assert "?" in answer and len(answer) > 100, (slug, "Missing visible direct answer")

hub = "/custom-software-development/"
assert HOST + hub in urls
for source in ("/", "/services/", "/web-developer-uae/", "/web-developer-london/", "/web-developer-canada/"):
    assert hub in pages[source].links, (source, "Missing commercial hub link")
service = next(item for item in pages[hub].schemas if item.get("@type") == "Service")
assert {area["name"] for area in service["areaServed"]} == {"United Arab Emirates", "United Kingdom", "Canada"}

print(json.dumps({"html_pages": len(pages), "sitemap_urls": len(urls),
                  "rss_items": len(rss_items),
                  "checks": "metadata, hreflang, JSON-LD, sitemap, canonical RSS, robots and internal links passed"}, indent=2))
