"""Read only selected domain mapping and file metadata; no private file contents."""
from pathlib import Path
import subprocess,json,hashlib,socket,os
ROOT=Path('/home/arsdojcg/anastanveer.com')
assert Path.home()==Path('/home/arsdojcg')
result={'status':'read_only_domain_mapping','root_realpath':str(ROOT.resolve()),'backend_realpath':str((ROOT/'backend').resolve())}
uapi=Path('/usr/local/cpanel/bin/uapi')
if uapi.is_file():
 r=subprocess.run([str(uapi),'--output=json','DomainInfo','single_domain_data','domain=anastanveer.com'],stdout=subprocess.PIPE,stderr=subprocess.PIPE,universal_newlines=True)
 if r.returncode==0:
  response=json.loads(r.stdout);data=response.get('result',{}).get('data') or {}
  if isinstance(data,dict):
   result['cpanel_documentroot']=data.get('documentroot')
   result['cpanel_serveralias']=data.get('serveralias')
   result['cpanel_result_status']=response.get('result',{}).get('status')
result['file_metadata']={}
for rel in ['.htaccess','backend/.htaccess','backend/public/.htaccess','backend/database/database.sqlite']:
 p=ROOT/rel
 if p.is_file():
  st=p.stat();row={'bytes':st.st_size,'mtime':st.st_mtime,'mode':oct(st.st_mode&0o777),'symlink':p.is_symlink()}
  if rel.endswith('.htaccess'):row['sha256']=hashlib.sha256(p.read_bytes()).hexdigest()
  result['file_metadata'][rel]=row
 else:result['file_metadata'][rel]={'exists':False}
result['public_domain_ips']=sorted(set(row[4][0] for row in socket.getaddrinfo('anastanveer.com',443)))
code=r"require '/home/arsdojcg/anastanveer.com/backend/vendor/autoload.php'; $app=require '/home/arsdojcg/anastanveer.com/backend/bootstrap/app.php'; $app->make(Illuminate\Contracts\Console\Kernel::class)->bootstrap(); echo json_encode(['production'=>$app->environment('production'),'debug'=>(bool)config('app.debug'),'db_driver'=>config('database.default'),'db_uses_public_default'=>config('database.connections.sqlite.database')==database_path('database.sqlite'),'cache_driver'=>config('cache.default'),'config_cached'=>$app->configurationIsCached()]);"
r=subprocess.run(['/usr/local/bin/php','-r',code],stdout=subprocess.PIPE,stderr=subprocess.PIPE,universal_newlines=True)
if r.returncode==0:result['backend_flags']=json.loads(r.stdout)
else:result['backend_flags']={'status':'unverified'}
saved=Path('/home/arsdojcg/seo-fix-backups/20261230-anas-private-backend-v2/prepared.json')
if saved.is_file():
 before=json.loads(saved.read_text())['protected'];changed=[]
 for name,expected in before.items():
  path=Path(name);current=hashlib.sha256(path.read_bytes()).hexdigest() if path.is_file() else None
  if current!=expected:changed.append({'path':name,'before_sha256':expected,'current_sha256':current})
 result['prior_protected_differences']=changed
print(json.dumps(result))
