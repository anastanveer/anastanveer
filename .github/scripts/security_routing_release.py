"""Deny private application directories, preserving the existing public entry point."""
from pathlib import Path
import base64,hashlib,json,os,urllib.request,urllib.error,time
ROOT=Path('/home/arsdojcg/anastanveer.com');BACK=Path('/home/arsdojcg/seo-fix-backups/20261230-anas-private-backend-v3')
SPECS={'backend/public/.htaccess': {'before_sha256': 'b7e379c77639fd56144947dbae84c84eb466d9c686ea81f2f013ae85421da923', 'after_sha256': '9a3b3465365bbcb8d98ce52129642d0dc81303dd009f236d7bbb709c51c1d2b4'}, 'backend/.htaccess': {'before_sha256': None, 'after_sha256': '4c0315900bc88e56eeb046e2b541b603da47b4ac5afcb4c17a4e8dc46f791540'}};PAYLOADS={'backend/public/.htaccess': 'IyBUaGlzIGlzIHRoZSBwdWJsaWMgZW50cnkgcG9pbnQ7IHRoZSBwYXJlbnQgYXBwbGljYXRpb24gZGlyZWN0b3J5IGlzIHByaXZhdGUuCk9yZGVyIGRlbnksYWxsb3cKQWxsb3cgZnJvbSBhbGwKCjxJZk1vZHVsZSBtb2RfcmV3cml0ZS5jPgogICAgPElmTW9kdWxlIG1vZF9uZWdvdGlhdGlvbi5jPgogICAgICAgIE9wdGlvbnMgLU11bHRpVmlld3MgLUluZGV4ZXMKICAgIDwvSWZNb2R1bGU+CgogICAgUmV3cml0ZUVuZ2luZSBPbgoKICAgICMgSGFuZGxlIEF1dGhvcml6YXRpb24gSGVhZGVyCiAgICBSZXdyaXRlQ29uZCAle0hUVFA6QXV0aG9yaXphdGlvbn0gLgogICAgUmV3cml0ZVJ1bGUgLiogLSBbRT1IVFRQX0FVVEhPUklaQVRJT046JXtIVFRQOkF1dGhvcml6YXRpb259XQoKICAgICMgSGFuZGxlIFgtWFNSRi1Ub2tlbiBIZWFkZXIKICAgIFJld3JpdGVDb25kICV7SFRUUDp4LXhzcmYtdG9rZW59IC4KICAgIFJld3JpdGVSdWxlIC4qIC0gW0U9SFRUUF9YX1hTUkZfVE9LRU46JXtIVFRQOlgtWFNSRi1Ub2tlbn1dCgogICAgIyBSZWRpcmVjdCBUcmFpbGluZyBTbGFzaGVzIElmIE5vdCBBIEZvbGRlci4uLgogICAgUmV3cml0ZUNvbmQgJXtSRVFVRVNUX0ZJTEVOQU1FfSAhLWQKICAgIFJld3JpdGVDb25kICV7UkVRVUVTVF9VUkl9ICguKykvJAogICAgUmV3cml0ZVJ1bGUgXiAlMSBbTCxSPTMwMV0KCiAgICAjIFNlbmQgUmVxdWVzdHMgVG8gRnJvbnQgQ29udHJvbGxlci4uLgogICAgUmV3cml0ZUNvbmQgJXtSRVFVRVNUX0ZJTEVOQU1FfSAhLWQKICAgIFJld3JpdGVDb25kICV7UkVRVUVTVF9GSUxFTkFNRX0gIS1mCiAgICBSZXdyaXRlUnVsZSBeIGluZGV4LnBocCBbTF0KPC9JZk1vZHVsZT4K', 'backend/.htaccess': 'IyBLZWVwIGFwcGxpY2F0aW9uIHNvdXJjZSwgY29uZmlndXJhdGlvbiwgc3RvcmFnZSBhbmQgZGF0YWJhc2VzIHByaXZhdGUuCiMgVGhlIGV4aXN0aW5nIHB1YmxpYy8gZGlyZWN0b3J5IGV4cGxpY2l0bHkgcGVybWl0cyBpdHMgd2ViIGVudHJ5IHBvaW50LgpPcmRlciBkZW55LGFsbG93CkRlbnkgZnJvbSBhbGwK'}
ORDER=['backend/public/.htaccess','backend/.htaccess']
sha=lambda x:hashlib.sha256(x).hexdigest()
def read(path,head=False):
 req=urllib.request.Request('https://anastanveer.com'+path,method='HEAD' if head else 'GET',headers={'User-Agent':'Owner-private-backend-security-QA/1.0','Cache-Control':'no-cache'})
 try:r=urllib.request.urlopen(req,timeout=30)
 except urllib.error.HTTPError as e:r=e
 try:return {'status':r.code,'public_body_hash':sha(r.read()) if not head and r.code==200 else None}
 finally:r.close()
def atomic(path,data,mode):
 temp=path.with_name('.'+path.name+'.security-next');assert not temp.exists();temp.write_bytes(data);os.chmod(str(temp),mode);os.replace(str(temp),str(path))
def protected():
 paths=[ROOT/'.htaccess',ROOT/'backend/.env',ROOT/'backend/composer.lock',ROOT/'backend/public/index.php']
 for folder in ['app','config','routes','bootstrap']:
  paths.extend(p for p in (ROOT/'backend'/folder).rglob('*') if p.is_file())
 # PHP creates error_log alongside directly requested PHP files. Those runtime
 # logs are not source/config and can change while the deny rules propagate.
 return {str(p):sha(p.read_bytes()) for p in paths if p.is_file() and p.name!='error_log' and p.suffix!='.log'}
assert Path.home()==Path('/home/arsdojcg') and (ROOT/'index.html').is_file()
assert not BACK.exists(),'Existing recovery directory; inspect before retry'
originals={};modes={};candidates={}
for rel in ORDER:
 p=ROOT/rel;old=p.read_bytes() if p.is_file() else None
 assert (sha(old) if old is not None else None)==SPECS[rel]['before_sha256'],'Nested access-rule drift: '+rel
 originals[rel]=old;modes[rel]=(p.stat().st_mode&0o777) if old is not None else 0o644
 candidates[rel]=base64.b64decode(PAYLOADS[rel]);assert sha(candidates[rel])==SPECS[rel]['after_sha256']
paths=['/','/contact/','/dashboard-development-dubai/','/wordpress-developer-dubai/','/sitemap.xml','/robots.txt','/api/contact']
before={p:read(p) for p in paths};assert before['/api/contact']['status'] in [404,405]
assert all(before[p]['status']==200 for p in paths if p!='/api/contact')
state=protected();BACK.mkdir(parents=True,mode=0o700)
for rel in ORDER:
 p=BACK/'originals'/rel;p.parent.mkdir(parents=True,exist_ok=True)
 if originals[rel] is not None:p.write_bytes(originals[rel])
(BACK/'prepared.json').write_text(json.dumps({'specs':SPECS,'protected':state,'before':before},indent=2))
rollback='''from pathlib import Path
import hashlib,os
ROOT=Path(%r);BACK=Path(%r);SPECS=%r;ORDER=%r
for rel in ORDER:
 assert hashlib.sha256((ROOT/rel).read_bytes()).hexdigest()==SPECS[rel]['after_sha256'],'Later access-rule drift; stop'
for rel in reversed(ORDER):
 p=ROOT/rel;saved=BACK/'originals'/rel
 if SPECS[rel]['before_sha256'] is None:p.unlink()
 else:
  b=saved.read_bytes();assert hashlib.sha256(b).hexdigest()==SPECS[rel]['before_sha256']
  t=p.with_name('.'+p.name+'.rollback-next');assert not t.exists();t.write_bytes(b);os.chmod(str(t),p.stat().st_mode&0o777);os.replace(str(t),str(p))
print('Scoped originals restored; verify public/API paths.')
'''%(str(ROOT),str(BACK),SPECS,ORDER)
compile(rollback,'rollback.py','exec');(BACK/'rollback.py').write_text(rollback)
changed=[]
try:
 assert protected()==state
 for rel in ORDER:
  p=ROOT/rel;old=p.read_bytes() if p.is_file() else None
  assert (sha(old) if old is not None else None)==SPECS[rel]['before_sha256']
  atomic(p,candidates[rel],modes[rel]);changed.append(rel)
 after={p:read(p) for p in paths};assert before==after,'Existing public/API behavior changed'
 private_paths=['/backend/database/database.sqlite','/backend/routes/web.php','/backend/config/app.php','/backend/storage/','/backend/']
 deadline=time.monotonic()+45
 while True:
  denied={p:read(p,True)['status'] for p in private_paths}
  if all(v in [403,404] for v in denied.values()):break
  if time.monotonic()>=deadline:break
  assert read('/api/contact')==before['/api/contact'],'Contact route changed while access rules propagate'
  time.sleep(2)
 print(json.dumps({'private_head_statuses':denied}))
 assert all(v in [403,404] for v in denied.values()),'Private directory not denied'
 assert protected()==state
 hashes={rel:sha((ROOT/rel).read_bytes()) for rel in ORDER};assert all(hashes[r]==SPECS[r]['after_sha256'] for r in ORDER)
 receipt={'status':'verified_live','files':hashes,'root_frontend_rules_unchanged':True,'backend_source_config_unchanged':True,'public_and_api_paths_preserved':len(paths),'private_head_paths_denied':len(denied),'private_file_bodies_downloaded':0,'database_commands':0,'forms_submitted':0,'backup':str(BACK)}
 (BACK/'receipt.json').write_text(json.dumps(receipt,indent=2));print(json.dumps(receipt))
except Exception:
 for rel in reversed(changed):
  p=ROOT/rel;assert sha(p.read_bytes())==SPECS[rel]['after_sha256'],'Concurrent rule drift; manual review'
  if originals[rel] is None:p.unlink()
  else:atomic(p,originals[rel],modes[rel])
 print(json.dumps({'status':'failed_rolled_back' if changed else 'failed_before_write'}));raise
