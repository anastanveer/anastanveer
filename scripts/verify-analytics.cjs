/* Runs the real TS tracking/form handlers with mocked transport and DOM boundaries.
 * No browser, real reCAPTCHA, email or production analytics requests are made. */
const assert = require('node:assert/strict');
const fs = require('node:fs');
const vm = require('node:vm');
const path = require('node:path');
const ts = require('typescript');
const ROOT = path.resolve(__dirname, '..');
let assertions = 0;
function check(value, message) { assert.ok(value, message); assertions++; }
let clock = 1000000;
const calls = [];
class TestDate extends Date { static now() { return clock; } }
class Element { closest() { return this.anchor || null; } }
class Anchor extends Element {
  constructor(href) { super(); Object.assign(this, Object.fromEntries(['href','hostname','protocol','pathname','origin'].map(key => [key, new URL(href,'https://anastanveer.com')[key]]))); }
  closest() { return this; }
}
const listeners = new Map();
const document = {
  referrer: 'https://www.google.com/search?q=private@example.com',
  querySelector: () => ({href:'https://anastanveer.com/contact/?email=private@example.com#message'}),
  addEventListener(type, handler) { if (!listeners.has(type)) listeners.set(type,new Set()); listeners.get(type).add(handler); },
  removeEventListener(type, handler) { listeners.get(type)?.delete(handler); }
};
const window = {location:new URL('https://anastanveer.com/contact/?email=private@example.com'),gtag:(...args)=>calls.push(args)};
const cache = {};
function load(file, overrides={}) {
  const resolved = path.resolve(ROOT,file);
  const module = {exports:{}};
  const context = {module,exports:module.exports,window,document,URL,Element,HTMLAnchorElement:Anchor,Date:TestDate,console,...overrides};
  context.require = id => {
    if (overrides.require && overrides.require(id)) return overrides.require(id);
    if (id.startsWith('@/lib/')) return cache[id] || load('lib/'+id.slice(6)+'.ts');
    if (id === './analytics-config') return cache.config;
    return require(id);
  };
  const js = ts.transpileModule(fs.readFileSync(resolved,'utf8'),{compilerOptions:{module:ts.ModuleKind.CommonJS,jsx:ts.JsxEmit.ReactJSX,target:ts.ScriptTarget.ES2020}}).outputText;
  vm.runInNewContext(js,context,{filename:resolved});
  return module.exports;
}
cache.config = load('lib/analytics-config.ts');
const analytics = load('lib/analytics.ts');
cache['@/lib/analytics'] = analytics;
const initialEvents = calls.length;
analytics.trackDashboardBriefExport('copy');
analytics.trackDashboardBriefExport('copy');
check(calls.length === initialEvents + 1 && calls.at(-1)[1] === 'planning_brief_export', 'Brief export is deduplicated engagement, not a lead');
check(calls.at(-1)[2].asset_name === 'dashboard_brief' && calls.at(-1)[2].export_format === 'copy', 'Brief export sends fixed labels only');
analytics.trackDashboardBriefExport('txt');
check(calls.length === initialEvents + 2 && calls.at(-1)[2].export_format === 'txt', 'Download has a distinct fixed export format');
function click(href, options={}) {
  const link = options.link || new Anchor(href);
  const child = new Element(); child.anchor = link;
  const event = {target:child,type:'click',button:0,...options};
  analytics.trackLinkActivation(event);
  return {link,event};
}
const start = calls.length;
const whatsapp = click('https://wa.me/971542435418?text=My%20email%20is%20private%40example.com');
check(calls.length===start+1 && calls.at(-1)[1]==='whatsapp_click','WhatsApp nested icon activation emits its dedicated event');
analytics.trackLinkActivation(whatsapp.event);
click('',{link:whatsapp.link});
check(calls.length===start+1,'Repeated event and double-click are deduplicated');
clock+=1600;click('',{link:whatsapp.link});
check(calls.length===start+2,'A later deliberate activation is still counted');
click('https://anastanveer.com/files/anas-tanveer-web-developer-cv.pdf');
check(calls.at(-1)[1]==='cv_download','Exact first-party CV emits dedicated download-intent event');
click('https://apps.shopify.com/packslip-dev?utm_source=private@example.com');
check(calls.at(-1)[1]==='packslip_app_store_click','PackSlip listing emits dedicated intent event');
const count = calls.length;
for(const href of ['https://wa.me.evil.test/9715','https://apps.shopify.com/not-packslip','https://apps.shopify.com/packslip-dev-other','https://other.example/files/anas-tanveer-web-developer-cv.pdf','https://anastanveer.com/resume/'])click(href);
click('https://wa.me/9715',{button:2});
check(calls.length===count,'Unrelated/spoofed links and right-clicks do not count');
click('https://api.whatsapp.com/send?text=secret',{type:'auxclick',button:1});
check(calls.at(-1)[1]==='whatsapp_click','Middle-click counts once');
click('mailto:private@example.com');
check(calls.at(-1)[1]==='contact_click' && calls.at(-1)[2].contact_method==='email','Existing email intent remains separate');
const receipt={ok:true};
analytics.trackLead('project_enquiry',receipt,{success:true});
const leads=calls.length;
analytics.trackLead('project_enquiry',receipt,{success:true});
analytics.trackLead('project_enquiry',{ok:false},{success:true});
analytics.trackLead('project_enquiry',{ok:true},{success:false});
analytics.trackLead('project_enquiry',{ok:true},{success:'true'});
check(calls.length===leads && calls.at(-1)[1]==='generate_lead','Lead requires strict successful acknowledgment and is receipt-deduplicated');
analytics.trackLead('website_audit',{ok:true},{success:true});
check(calls.at(-1)[2].form_name==='website_audit','Audit enquiry keeps a distinct fixed form label');
check(calls.every(x=>x[2].send_to==='G-3DEZL0WXWD'),'Custom events route only to the existing GA4 property');
check(!JSON.stringify(calls).includes('private@example.com') && !JSON.stringify(calls).includes('secret'),'Payloads exclude typed chat, email, query strings and link destinations');
check(calls.every(x=>x[2].page_location==='https://anastanveer.com/contact/' && x[2].page_referrer==='https://www.google.com/'),'Page and referring context are sanitized');
const clean1=analytics.installConversionTracking();clean1();const clean2=analytics.installConversionTracking();
check(listeners.get('click').size===1 && listeners.get('auxclick').size===1,'Mount/cleanup/remount leaves one listener per activation type');clean2();
check(listeners.get('click').size===0 && listeners.get('auxclick').size===0,'Unmount removes listeners');
const backup=window.gtag;
window.gtag=undefined;assert.doesNotThrow(()=>click('https://wa.me/9715'));
window.gtag=()=>{throw new Error('blocked')};assert.doesNotThrow(()=>analytics.trackLead('project_enquiry',{ok:true},{success:true}));assertions+=2;
window.gtag=backup;
window.location=new URL('http://localhost:4176/contact/');const localCount=calls.length;analytics.trackLead('project_enquiry',{ok:true},{success:true});check(calls.length===localCount,'Local QA does not pollute production custom conversions');window.location=new URL('https://anastanveer.com/contact/');

// Test the initial tag bootstrap separately: both integrations remain configured,
// without an additional page_view call or overriding automatic attribution.
const boot={window:{location:new URL('https://anastanveer.com/contact/?email=private@example.com')},document,URL,Date};boot.window.dataLayer=[];boot.dataLayer=boot.window.dataLayer;
vm.runInNewContext(cache.config.googleTagBootstrap,boot);
const configs=boot.dataLayer.filter(x=>x[0]==='config');
check(configs.length===2 && configs[0][1]==='G-3DEZL0WXWD' && configs[1][1]==='AW-658923491','Bootstrap preserves GA4 and Ads IDs with one config each');
check(configs.every(x=>x.length===2),'Initial tag config preserves existing automatic campaign attribution');
const preview={window:{location:new URL('http://localhost:4176/')},document,URL,Date};preview.window.dataLayer=[];preview.dataLayer=preview.window.dataLayer;vm.runInNewContext(cache.config.googleTagBootstrap,preview);
check(preview.dataLayer.length===0,'Local preview cannot initialize production GA4 or Ads measurement');

// Explicit QA campaigns must not re-enter production reports after navigation.
const qaStore = new Map();
const qaStorage={getItem:key=>qaStore.get(key)||null,setItem:(key,value)=>qaStore.set(key,value)};
function bootstrapAt(url, storage=qaStorage) {
  const run={window:{location:new URL(url),sessionStorage:storage},document,URL,Date};
  run.window.dataLayer=[];run.dataLayer=run.window.dataLayer;
  vm.runInNewContext(cache.config.googleTagBootstrap,run);
  return run;
}
const qaBoot=bootstrapAt('https://anastanveer.com/contact/?utm_source=analytics_qa&utm_medium=debug');
check(qaBoot.dataLayer.length===0 && qaBoot.window['ga-disable-G-3DEZL0WXWD']===true,'QA campaign suppresses Analytics and Ads configuration before any tag calls');
const qaNext=bootstrapAt('https://anastanveer.com/resume/');
check(qaNext.dataLayer.length===0,'QA mode persists across pages in the same tab');
const normalCampaign=bootstrapAt('https://anastanveer.com/?utm_source=linkedin',{getItem:()=>null,setItem:()=>{}});
check(normalCampaign.dataLayer.filter(x=>x[0]==='config').length===2,'Genuine campaign attribution and both normal tag configurations remain');
const privateStorage=bootstrapAt('https://anastanveer.com/?utm_source=analytics_qa',{getItem:()=>{throw Error('storage blocked');},setItem:()=>{throw Error('storage blocked');}});
check(privateStorage.dataLayer.length===0,'QA campaign remains suppressed when browser storage is unavailable');
const savedLocation=window.location;
window.location=new URL('https://anastanveer.com/contact/?utm_source=analytics_qa');
const qaEvents=calls.length;analytics.trackLead('project_enquiry',{ok:true},{success:true});
clock += 2000;analytics.trackDashboardBriefExport('copy');
check(calls.length===qaEvents,'Successful QA submissions are not production conversion events');
window.location=savedLocation;
window['ga-disable-G-3DEZL0WXWD']=true;analytics.trackLead('project_enquiry',{ok:true},{success:true});
check(calls.length===qaEvents,'Client-side navigation retains the Analytics opt-out for custom conversions');
delete window['ga-disable-G-3DEZL0WXWD'];

// The shared security module uses browser timers while the handler suite uses a stopped clock.
window.setTimeout = () => 0;
window.clearTimeout = () => {};

async function testForm(name) {
  let postCount=0, redirects=0, resets=0;
  let result={success:true};let ok=true;let recaptchaFails=false;
  const captchaActions=[];
  const local = new Map();
  class FormDataMock { constructor(form) { this.fields=new Map(Object.entries(form.fields)); } get(k){return this.fields.get(k);} set(k,v){this.fields.set(k,v);} }
  // Both forms use /api/contact, whose verifier accepts contact_form only.
  window.grecaptcha={ready:cb=>cb(),execute:(_key,options)=>{
    captchaActions.push(options.action);
    return recaptchaFails || options.action!=='contact_form'
      ? Promise.reject(new Error('captcha failed or action rejected'))
      : Promise.resolve('synthetic-test-token');
  }};
  const react={useRef:value=>({current:value}),useState:value=>[value,()=>{}]};
  const module=load(`components/ui/${name}.tsx`,{
    FormData:FormDataMock,localStorage:{getItem:k=>local.get(k)||null,setItem:(k,v)=>local.set(k,v)},
    setTimeout:()=>0,
    fetch:async()=>{postCount++;return {ok,json:async()=>result};},
    require:id=>id==='react'?react:id==='next/navigation'?{useRouter:()=>({push:()=>redirects++})}:null
  });
  const props=module[name]().props;
  const form={fields:{name:'PRIVATE_NAME',email:'private@example.com',message:'PRIVATE_MESSAGE',website:'https://private.example',concern:'PRIVATE_CONCERN'},reset:()=>resets++};
  const ev={preventDefault(){},currentTarget:form};
  await props.onSubmit({preventDefault(){},currentTarget:{fields:{name:'',email:'invalid'},reset(){}}});
  check(postCount===0,`${name}: invalid fields cannot submit or produce a lead`);
  await props.onSubmit({preventDefault(){},currentTarget:{fields:{...form.fields,_honey:'bot'},reset(){}}});
  check(postCount===0,`${name}: honeypot cannot submit or produce a lead`);
  const before=calls.filter(x=>x[1]==='generate_lead').length;
  await Promise.all([props.onSubmit(ev),props.onSubmit(ev)]);
  check(captchaActions.length===1 && captchaActions[0]==='contact_form',`${name}: security action matches the shared backend contract`);
  check(postCount===1 && redirects===1 && resets===1,`${name}: rapid submit produces one backend request and redirect`);
  check(calls.filter(x=>x[1]==='generate_lead').length===before+1,`${name}: one successful request produces one lead`);
  await props.onSubmit(ev);check(postCount===1,`${name}: success stays latched until navigation`);
  const failed=module[name]().props;clock+=30000;ok=false;
  const failCount=calls.length;await failed.onSubmit(ev);
  check(calls.length===failCount,`${name}: server rejection is not a lead`);
  clock+=30000;ok=true;result={success:false};await failed.onSubmit(ev);
  check(calls.length===failCount,`${name}: HTTP 200 with failed acknowledgement is not a lead`);
  clock+=610000;result={success:true};await failed.onSubmit(ev);
  check(calls.length===failCount+1,`${name}: failed attempt can be retried successfully`);
  const captcha=module[name]().props;clock+=30000;recaptchaFails=true;const posts=postCount;const prior=calls.length;await captcha.onSubmit(ev);
  check(posts===postCount && calls.length===prior,`${name}: failed security check produces no request or conversion`);
  clock+=610000;recaptchaFails=false;
  const noAnalytics=module[name]().props;const redirectsBefore=redirects;
  const savedTag=window.gtag;window.gtag=()=>{throw new Error('analytics blocked');};
  await noAnalytics.onSubmit(ev);window.gtag=savedTag;
  check(redirects===redirectsBefore+1,`${name}: blocked analytics cannot prevent a successful enquiry`);
}
(async()=>{
 await testForm('ContactForm');await testForm('AuditForm');
 check(!JSON.stringify(calls).includes('PRIVATE_') && !JSON.stringify(calls).includes('private@example.com'),'Actual form handlers never pass personal fields to analytics');
 let hook=0;
 const assistantReact={useRef:value=>({current:value}),useEffect:()=>{},useState:value=>{
   hook++;return [hook===1?true:hook===2?[{role:'user',text:'PRIVATE_CHAT private@example.com'}]:value,()=>{}];
 }};
 const assistant=load('components/ai/FloatingAssistant.tsx',{require:id=>id==='react'?assistantReact:null});
 let handoff;
 window.open=(...args)=>{handoff=args;};
 function findLink(node) {
   if(!node || typeof node!=='object')return null;
   if(Array.isArray(node))return node.map(findLink).find(Boolean);
   if(node.type==='a' && node.props.href?.startsWith('https://wa.me/'))return node;
   return findLink(node.props?.children);
 }
 const link=findLink(assistant.FloatingAssistant());
 check(link && !link.props.href.includes('?'),'Rendered assistant link contains no typed conversation');
 let prevented=false;link.props.onClick({preventDefault(){prevented=true;}});
 check(prevented && handoff[0].includes('PRIVATE_CHAT') && handoff[2]==='noopener,noreferrer','Chosen WhatsApp handoff retains the brief with opener/referrer isolation');
 check(!JSON.stringify(calls).includes('PRIVATE_CHAT'),'Assistant handoff text is not an analytics parameter');
 console.log(JSON.stringify({checks:assertions,result:'passed',transport:'mocked; no production test events or emails sent'},null,2));
})().catch(error=>{console.error(error);process.exitCode=1;});
