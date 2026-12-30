"""Create a private pre-release Anas export snapshot. Never export the PHP backend."""
from pathlib import Path
import os, json, hashlib, tarfile, shutil, sys, re, html

os.umask(0o077)
HOME_DIR = Path.home()
ROOT = HOME_DIR / 'anastanveer.com'
BACK = HOME_DIR / 'seo-fix-backups/20261230-buyer-intent'
ORIGINAL = 'Dashboard development for UAE businesses starts with the decisions your team needs to make. I build reporting dashboards and role-based admin panels for finance, orders, stock and operations, connecting the data sources needed for an agreed view.'
EXPECTED = 'Does your dashboard disagree with the spreadsheet or report your team trusts? Share the metric, source systems and a fictional or anonymised example of the difference. I can help define which records count, who should see them and how the first release can be checked before quoting the build.'
assert str(HOME_DIR) == '/home/arsdojcg'  and (ROOT / 'index.html').is_file()
assert (ROOT / 'backend/public/index.php').is_file()
sha = lambda p: hashlib.sha256(p.read_bytes()).hexdigest()
protected_paths = [ROOT / '.htaccess', ROOT / 'backend/.env', ROOT / 'backend/public/index.php', ROOT / 'backend/routes/api.php']
protected = {str(p): sha(p) for p in protected_paths if p.is_file()}
if (BACK / 'receipt.json').is_file():
    state = json.loads((BACK / 'receipt.json').read_text())
    assert state['status'] == 'prepared'
    if len(sys.argv) > 1 and sys.argv[1] == 'verify':
        assert sha(BACK / 'public-before.tar.gz') == state['archive_hash']
        assert protected == json.loads((BACK / 'protected.json').read_text())
        target = (ROOT / 'dashboard-development-dubai/index.html').read_text()
        match = re.search(r'<div class="service-intro[^\"]*"><p>(.*?)</p>', target, re.S)
        assert match and html.unescape(match.group(1)) == EXPECTED
        print(json.dumps({'status': 'verified_live', 'private_backup_hash_matches': True, 'protected_backend_and_routing_unchanged': True, 'exact_overview_verified': True, 'archive_bytes': state['archive_bytes']}))
        raise SystemExit(0)
    assert sha(ROOT / 'index.html') == state['homepage_hash']
    assert sha(BACK / 'public-before.tar.gz') == state['archive_hash']
    assert protected == json.loads((BACK / 'protected.json').read_text())
    print(json.dumps(state)); raise SystemExit(0)
assert not BACK.exists(), 'Existing incomplete preparation; inspect before retry'
assert shutil.disk_usage(str(HOME_DIR)).free > 1024 ** 3
target = (ROOT / 'dashboard-development-dubai/index.html').read_text()
match = re.search(r'<div class="service-intro[^\"]*"><p>(.*?)</p>', target, re.S)
assert match and html.unescape(match.group(1)) == ORIGINAL, 'Live dashboard overview drift; no release authorized'
assert EXPECTED not in target, 'Approved copy already present; review without duplicate deployment'
BACK.mkdir(parents=True, mode=0o700)
archive = BACK / 'public-before.tar.gz'
skip = {'backend', '.well-known', '.ftp-deploy-sync-state.json', 'error_log'}
with tarfile.open(str(archive), 'w:gz', compresslevel=3) as tar:
    for p in ROOT.iterdir():
        if p.name not in skip:
            tar.add(str(p), arcname=p.name)
with tarfile.open(str(archive), 'r:gz') as tar:
    names = tar.getnames()
    assert all(not n.startswith('/') and '..' not in Path(n).parts for n in names)
    for p in ['index.html', 'dashboard-development-dubai/index.html', 'dashboard-development-dubai/index.txt', 'contact/index.html', 'sitemap.xml', 'robots.txt']:
        assert p in names, 'Incomplete public-site snapshot'
assert protected == {str(p): sha(p) for p in protected_paths if p.is_file()}
(BACK / 'protected.json').write_text(json.dumps(protected, indent=2))
state = {'status': 'prepared', 'archive': str(archive), 'archive_bytes': archive.stat().st_size, 'archive_hash': sha(archive), 'archive_entries': len(names), 'homepage_hash': sha(ROOT / 'index.html'), 'protected_backend_and_routing_unchanged': True, 'production_modified': False}
(BACK / 'receipt.json').write_text(json.dumps(state, indent=2))
print(json.dumps(state))
