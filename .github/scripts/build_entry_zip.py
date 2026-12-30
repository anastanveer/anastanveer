from pathlib import Path
import hashlib,json,os,zipfile
root=Path('candidate');out=root/'out';target=Path(os.environ['RUNNER_TEMP'])/'enquiry-entry.zip'
sha=lambda b:hashlib.sha256(b).hexdigest()
files=sorted([p for p in out.rglob('*') if p.is_file() and (p.relative_to(out).parts[0]=='_next' or p.suffix in ['.html','.txt'])])
assert len([p for p in files if p.suffix=='.html'])==178
source={'components/sections/Hero.tsx': 'b8ff9cdc6d9d0062d678cf5beefccc391445592e5149117a132e2eb4086a7799', 'components/layout/Header.tsx': '1fa9f8142f256224fd38306673f4e7a4ad8e309af4c16d38b98dc35d2f70b821'}
source_files={name:sha((root/name).read_bytes()) for name in source}
assert source_files==source
manifest={'source_commit':'83640064c16736d3a12cf7074f882b3e4bfa2389','source_files':source_files,'files':{str(p.relative_to(out)):sha(p.read_bytes()) for p in files}}
with zipfile.ZipFile(target,'w',compression=zipfile.ZIP_DEFLATED) as z:
 for p in files:z.write(p,str(p.relative_to(out)))
 z.writestr('__entry_manifest__.json',json.dumps(manifest))
os.chmod(target,0o600);assert target.stat().st_size<33554432
print(json.dumps({'selected_public_files':len(files),'compressed_bytes':target.stat().st_size,'xml_backend_and_root_images_excluded':True}))
