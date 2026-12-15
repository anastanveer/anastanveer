/* Functional theme/navigation tests; no browser or production analytics traffic. */
const fs=require('node:fs');
const path=require('node:path');
const vm=require('node:vm');
const assert=require('node:assert/strict');
const ts=require('typescript');
const root=path.resolve(__dirname,'..');
let checks=0;
function check(value,message){assert.ok(value,message);checks++;}
function load(file,overrides={}){
 const module={exports:{}};
 const code=ts.transpileModule(fs.readFileSync(path.join(root,file),'utf8'),{compilerOptions:{module:ts.ModuleKind.CommonJS,jsx:ts.JsxEmit.ReactJSX,target:ts.ScriptTarget.ES2020,esModuleInterop:true}}).outputText;
 const context={module,exports:module.exports,console,...overrides};
 context.require=id=>{
  if(overrides.modules && id in overrides.modules)return overrides.modules[id];
  if(id==='@/data/site')return load('data/site.ts');
  if(id==='@/data/freightmargin')return load('data/freightmargin.ts');
  if(id==='@/components/ui/ThemeToggle')return {ThemeToggle:()=>null};
  if(id==='@/components/motion/MotionControl')return {MotionControl:()=>null};
  if(id==='next/link')return props=>props.children;
  return require(id);
 };
 vm.runInNewContext(code,context,{filename:file});return module.exports;
}
function tree(node,test,out=[]){if(!node||typeof node!=='object')return out;if(Array.isArray(node)){node.forEach(n=>tree(n,test,out));return out;}if(test(node))out.push(node);tree(node.props?.children,test,out);return out;}
const html=fs.readFileSync(path.join(root,'out/index.html'),'utf8');
const init=html.match(/<script id="theme-init">([\s\S]*?)<\/script>/)?.[1];
check(Boolean(init),'Export contains the pre-paint theme initializer');
function classes(initial=[]){const values=new Set(initial);return {contains:name=>values.has(name),add:name=>values.add(name),toggle(name,force){const on=force??!values.has(name);if(on)values.add(name);else values.delete(name);return on;}};}
for(const preference of ['light','dark',null,'storage-blocked']){
 const doc={documentElement:{classList:classes(['light'])},body:{classList:classes()}};
 let stored=preference,writes=0;
 const storage={getItem(){if(preference==='storage-blocked')throw new Error('blocked');return stored;},setItem(k,v){if(preference==='storage-blocked')throw new Error('blocked');stored=v;writes++;}};
 vm.runInNewContext(init,{document:doc,localStorage:storage});
 const expected=preference!=='dark';
 check(doc.documentElement.classList.contains('light')===expected,`${preference}: pre-paint theme respects preference/default`);
 let values=[],deps=[],cursor=0,effects=[];
 const React={useState(initial){const i=cursor++;if(!(i in values))values[i]=initial;return [values[i],value=>values[i]=typeof value==='function'?value(values[i]):value];},useEffect(fn,next){const i=cursor++;const old=deps[i];if(!old||next.some((d,j)=>d!==old[j]))effects.push(fn);deps[i]=next;}};
 const toggle=load('components/ui/ThemeToggle.tsx',{document:doc,localStorage:storage,modules:{react:React}}).ThemeToggle;
 const render=()=>{cursor=0;return toggle();};
 const flush=()=>{const work=effects;effects=[];work.forEach(fn=>fn());};
 render();flush();check(writes===0,`${preference}: hydration does not overwrite the stored theme`);
 let button=render();flush();
 check(doc.documentElement.classList.contains('light')===expected,`${preference}: mounted theme still matches preference`);
 button.props.onClick();button=render();flush();
 check(doc.documentElement.classList.contains('light')===!expected,`${preference}: theme control toggles the actual document`);
 check(button.props['aria-pressed']===!expected,`${preference}: accessible pressed state matches the chosen mode`);
}
let state=false;
const header=load('components/layout/Header.tsx',{modules:{react:{useState:()=>[state,value=>state=typeof value==='function'?value(state):value],useRef:()=>({current:null}),useEffect:()=>{}},'next/navigation':{usePathname:()=>'/contact/'}}}).Header;
let nav=header();
check(tree(nav,n=>n.props?.['aria-current']==='page' && n.props.href==='/contact').length===1,'Trailing-slash path identifies the current desktop page');
const button=tree(nav,n=>n.props?.['aria-label']==='Open navigation')[0];
check(button?.props['aria-expanded']===false,'Mobile navigation starts closed with explicit state');
button.props.onClick();nav=header();
const menu=tree(nav,n=>n.props?.id==='site-mobile-menu')[0];
check(Boolean(menu),'Mobile navigation control opens its controlled menu');
const links=tree(menu,n=>Boolean(n.props?.href));
const expectedLinks=load('data/site.ts').navItems;
check(expectedLinks.every(item=>links.some(n=>n.props.href===item.href)),'Every existing navigation destination remains available on mobile');
links.find(n=>n.props.href==='/contact').props.onClick();nav=header();
check(tree(nav,n=>n.props?.id==='site-mobile-menu').length===0,'Choosing a mobile destination closes the menu');
state=true;nav=header();tree(nav,n=>n.props?.id==='site-mobile-menu')[0].props.onCancel();check(tree(header(),n=>n.props?.id==='site-mobile-menu').length===0,'Native dialog cancel (Escape) closes the navigation');
const css=fs.readFileSync(path.join(root,'app/globals.css'),'utf8');
function variables(block){return Object.fromEntries([...block.matchAll(/--site-([\w-]+):\s*(#[a-f0-9]{6})/gi)].map(x=>[x[1],x[2]]));}
function luminance(hex){const rgb=hex.slice(1).match(/../g).map(n=>parseInt(n,16)/255).map(n=>n<=.04045?n/12.92:((n+.055)/1.055)**2.4);return .2126*rgb[0]+.7152*rgb[1]+.0722*rgb[2];}
function ratio(a,b){const x=luminance(a),y=luminance(b);return (Math.max(x,y)+.05)/(Math.min(x,y)+.05);}
for(const [mode,block] of [['dark',css.match(/:root\s*{([\s\S]*?)}/)[1]],['light',css.match(/html.light, body.light\s*{([\s\S]*?)}/)[1]]]){
 const colors=variables(block);
 for(const text of ['ink','muted','accent'])check(ratio(colors[text],colors.canvas)>=4.5,`${mode}: ${text} text meets 4.5:1 contrast against the canvas`);
}
check(ratio('#ffffff','#2454e6')>=4.5,'Primary button text meets 4.5:1 contrast');
check(html.includes('data-design-version="editorial-2026-12-08"'),'Export visibly identifies the new shared design version');
console.log(JSON.stringify({checks,result:'passed',scope:'theme logic, mobile navigation, shared color contrast and version marker; visual browser QA is separate'},null,2));
