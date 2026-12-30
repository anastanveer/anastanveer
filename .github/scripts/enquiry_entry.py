"""Selected static export publication; streamed ZIP, private scoped rollback, no XML/backend copy."""
from pathlib import Path,PurePosixPath
from html.parser import HTMLParser
import atexit,hashlib,json,os,re,stat,sys,urllib.request,urllib.error,zipfile
WEB=Path('/home/arsdojcg/anastanveer.com');BACKEND=WEB/'backend'
BACK=Path('/home/arsdojcg/seo-fix-backups/20261230-anas-enquiry-entry')
UPLOAD=Path('/home/arsdojcg/seo-fix-backups/20261230-anas-entry.zip')
SPEC={'base': 'e1e401590959b5a50ea047c720295c1dbb7fc448', 'files': {'components/sections/Hero.tsx': {'before_sha256': '9f8f9e2ea5ede8e7c416845b4a03cfe0c41f76d4cb2840f9ffab4f93a030a886', 'after_sha256': 'b8ff9cdc6d9d0062d678cf5beefccc391445592e5149117a132e2eb4086a7799'}, 'components/layout/Header.tsx': {'before_sha256': '228908b5e7d4dd22e28f77da505ef63b164be1c1945d4cf22f362be4ad667fdb', 'after_sha256': '1fa9f8142f256224fd38306673f4e7a4ad8e309af4c16d38b98dc35d2f70b821'}}, 'source_commit': '83640064c16736d3a12cf7074f882b3e4bfa2389'}
sha=lambda b:hashlib.sha256(b).hexdigest()
class Snapshot(HTMLParser):
 def __init__(self):super().__init__();self.parts=[];self.text=[];self.skip=0;self.schema=None;self.schemas=[]
 def handle_starttag(self,t,attrs):
  a=dict(attrs)
  if t in ['meta','link','a','form','input','textarea','select','button','h1']:
   if t=='meta' and a.get('name')=='csrf-token':a['content']='CSRF'
   if t=='input' and a.get('name')=='_token':a['value']='CSRF'
   self.parts.append([t,a])
  if t in ['script','style']:
   self.skip+=1
   if t=='script' and a.get('type')=='application/ld+json':self.schema=''
 def handle_endtag(self,t):
  if t in ['script','style']:
   self.skip=max(0,self.skip-1)
   if t=='script' and self.schema is not None:self.schemas.append(json.loads(self.schema));self.schema=None
 def handle_data(self,s):
  if self.schema is not None:self.schema+=s
  if not self.skip and s.strip():self.text.append(s.strip())
def snap(doc):
 p=Snapshot();p.feed(doc);return {'parts':p.parts,'text':p.text,'schemas':p.schemas}

def normalized(doc,name,candidate):
 if name=='index.html':
  matches=list(re.finditer(r'(<a\b[^>]*>)Discuss a Project(?=\s|<)',doc));assert len(matches)==1
  m=matches[0];opening=m.group(1);expected='/contact/#project-enquiry' if candidate else '/contact/'
  assert 'href="'+expected+'"' in opening,'Homepage project action drift'
  if candidate:doc=doc[:m.start(1)]+opening.replace('href="'+expected+'"','href="/contact/"')+doc[m.end(1):]
 p=snap(doc);parts=[];header_count=0
 for tag,a in p['parts']:
  if tag=='link' and (a.get('href','').startswith('/_next/') or a.get('rel') in ['modulepreload']):continue
  if tag=='a' and 'site-header-cta' in a.get('class','').split():
   assert a.get('href')==('/contact/#project-enquiry' if candidate else '/contact/'),'Shared-header project action drift'
   a['href']='/contact/';header_count+=1
  parts.append([tag,a])
 p['parts']=parts;assert header_count==1,'Unexpected header topology';return p
def protected():
 paths=[WEB/'.htaccess',WEB/'robots.txt',WEB/'sitemap.xml',WEB/'sitemap-news.xml',WEB/'feed.xml',BACKEND/'.htaccess',BACKEND/'.env',BACKEND/'composer.lock',BACKEND/'public/.htaccess',BACKEND/'public/index.php']
 for folder in [BACKEND/'app',BACKEND/'config',BACKEND/'routes',BACKEND/'vendor',WEB/'images']:
  paths.extend(p for p in folder.rglob('*') if p.is_file() and p.name!='error_log' and p.suffix!='.log')
 return {str(p):sha(p.read_bytes()) for p in paths if p.is_file()}
def public_get(path,method='GET'):
 req=urllib.request.Request('https://anastanveer.com'+path,method=method,headers={'User-Agent':'Owner-enquiry-entry-passive-QA/1.0','Cache-Control':'no-cache'})
 try:
  with urllib.request.urlopen(req,timeout=35) as r:
   return {'status':r.status,'html':r.read().decode() if method=='GET' else None}
 except urllib.error.HTTPError as e:return {'status':e.code,'html':None}
def atomic(p,b,mode):
 assert str(p.parent.resolve()).startswith(str(WEB)+os.sep) or p.parent.resolve()==WEB
 p.parent.mkdir(parents=True,exist_ok=True);t=p.with_name('.'+p.name+'.entry-next');assert not t.exists();t.write_bytes(b);os.chmod(str(t),mode);os.replace(str(t),str(p))
assert Path.home()==Path('/home/arsdojcg') and WEB.resolve()==WEB and not BACK.exists()
assert UPLOAD.is_file() and sha(UPLOAD.read_bytes())==sys.argv[1] and UPLOAD.stat().st_size<33554432
archive=zipfile.ZipFile(str(UPLOAD));infos=archive.infolist();names=[i.filename for i in infos]
assert len(names)==len(set(names)) and len(names)<1800 and sum(i.file_size for i in infos)<157286400
manifest=json.loads(archive.read('__entry_manifest__.json'));assert manifest['source_commit']==SPEC['source_commit']
assert manifest['source_files']=={k:v['after_sha256'] for k,v in SPEC['files'].items()}
files=manifest['files'];assert set(names)==set(files)|{'__entry_manifest__.json'}
html_names=[n for n in files if n.endswith('.html')];assert len(html_names)==178 and 'index.html' in html_names
before={};changed=[]
for name in files:
 path=PurePosixPath(name);assert not path.is_absolute() and '..' not in path.parts and path.parts
 assert path.parts[0] not in ['backend','images','.well-known','.git']
 assert path.parts[0]=='_next' or path.suffix in ['.html','.txt'],'Unexpected public artifact type'
 info=archive.getinfo(name);assert not stat.S_ISLNK(info.external_attr>>16) and info.file_size<10485760
 data=archive.read(name);assert sha(data)==files[name]
 target=WEB/name;assert not target.is_symlink() and (not target.exists() or target.is_file())
 assert str(target.parent.resolve()).startswith(str(WEB)+os.sep) or target.parent.resolve()==WEB
 original=target.read_bytes() if target.exists() else None
 before[name]={'sha256':sha(original) if original is not None else None,'mode':target.stat().st_mode&0o777 if target.exists() else 0o644}
 if name.endswith('.html'):
  assert original is not None,'A new HTML page is outside scope'
  assert normalized(original.decode(),name,False)==normalized(data.decode(),name,True),'Unexpected content/SEO/form/link change: '+name
 if before[name]['sha256']!=files[name]:changed.append(name)
assert changed,'No selected changes to publish'
paths=['/','/contact/','/wordpress-developer-dubai/','/dashboard-development-dubai/','/fullstack-developer-dubai/','/about/']
public_before={p:public_get(p) for p in paths};assert all(v['status']==200 for v in public_before.values())
head_paths=['/api/contact','/backend/database/database.sqlite','/backend/config/app.php'];head_before={p:public_get(p,'HEAD') for p in head_paths}
assert head_before['/api/contact']['status']==405 and all(v['status'] in [403,404] for p,v in head_before.items() if p!='/api/contact')
state=protected();assert sha((BACKEND/'composer.lock').read_bytes())=='d077e0db1507ada264bec51922bb202d9c6114259fe88cf23a70823f3e3b5383'
BACK.mkdir(parents=True,mode=0o700)
with zipfile.ZipFile(str(BACK/'originals.zip'),'w',compression=zipfile.ZIP_DEFLATED) as recovery:
 for name in changed:
  target=WEB/name
  if before[name]['sha256'] is not None:
   assert sha(target.read_bytes())==before[name]['sha256'],'Public file drift during backup';recovery.write(str(target),name)
(BACK/'prepared.json').write_text(json.dumps({'spec':SPEC,'files':files,'changed':changed,'before':before,'protected':state,'public_before':public_before},indent=2))
rollback='''from pathlib import Path
import hashlib,json,os,zipfile
BACK=Path(__BACK__);WEB=Path('/home/arsdojcg/anastanveer.com');d=json.loads((BACK/'prepared.json').read_text());sha=lambda b:hashlib.sha256(b).hexdigest()
for name in d['changed']:assert sha((WEB/name).read_bytes())==d['files'][name],'Later public file drift; stop'
order=sorted(d['changed'],key=lambda n:(0 if n.endswith('.html') else 1,n))
with zipfile.ZipFile(str(BACK/'originals.zip')) as z:
 for name in order:
  if d['before'][name]['sha256'] is None:continue
  p=WEB/name;b=z.read(name);assert sha(b)==d['before'][name]['sha256'];t=p.with_name('.'+p.name+'.rollback-next');t.write_bytes(b);os.chmod(str(t),d['before'][name]['mode']);os.replace(str(t),str(p))
print('Scoped existing documents/assets restored. Unused new immutable files retained; independently verify public/API paths.')
'''.replace('__BACK__',repr(str(BACK)))
compile(rollback,'rollback.py','exec');(BACK/'rollback.py').write_text(rollback)
published=[]
try:
 assert protected()==state
 for name in changed:
  p=WEB/name;assert (sha(p.read_bytes()) if p.exists() else None)==before[name]['sha256'],'Public drift before write: '+name
 order=sorted(changed,key=lambda n:(2 if n.endswith('.html') else 1 if n.endswith('.txt') else 0,n))
 for name in order:
  p=WEB/name;assert (sha(p.read_bytes()) if p.exists() else None)==before[name]['sha256'],'Concurrent public file drift'
  atomic(p,archive.read(name),before[name]['mode']);published.append(name)
 for name in files:assert sha((WEB/name).read_bytes())==files[name],'Selected read-back mismatch: '+name
 assert protected()==state,'Protected backend/security/XML/images changed'
 after={p:public_get(p) for p in paths}
 for path,v in after.items():
  assert v['status']==200
  name='index.html' if path=='/' else path.lstrip('/')+'index.html'
  assert snap(v['html'])==snap(archive.read(name).decode()),'Public response differs from reviewed export: '+path
 assert {p:public_get(p,'HEAD') for p in head_paths}==head_before
 receipt={'status':'verified_live_enquiry_entry','site':'anas','source_commit':SPEC['source_commit'],'html_documents_semantically_preserved':len(html_names),'selected_runtime_files':len(files),'runtime_files_published':len(changed),'public_paths_verified':len(paths),'api_private_head_checks':len(head_paths),'protected_files':len(state),'protected_unchanged':True,'xml_and_images_unchanged':True,'backend_security_preserved':True,'form_anchor':'/contact/#project-enquiry','database_commands':0,'forms_submitted':0,'backup':str(BACK),'originals_zip_sha256':sha((BACK/'originals.zip').read_bytes())}
 (BACK/'receipt.json').write_text(json.dumps(receipt,indent=2));print(json.dumps(receipt));archive.close();UPLOAD.unlink()
except Exception:
 with zipfile.ZipFile(str(BACK/'originals.zip')) as z:
  for name in sorted(published,key=lambda n:(0 if n.endswith('.html') else 1,n)):
   p=WEB/name;assert sha(p.read_bytes())==files[name],'Concurrent public change; manual review'
   if before[name]['sha256'] is not None:atomic(p,z.read(name),before[name]['mode'])
 print(json.dumps({'status':'failed_rolled_back' if published else 'failed_before_write','published_before_failure':len(published),'unused_new_immutable_files_retained':True}));raise
