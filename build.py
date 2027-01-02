"""Adapt the supplied standalone Recall HTML without editing its embedded bank."""
from pathlib import Path
from hashlib import sha256
import json
def read(name):
    return Path(name).read_text()

page = read('recall.template')
def patch(old, new):
    global page
    assert page.count(old)==1, old
    page=page.replace(old,new)

def section(start,end,new):
    patch(page[page.index(start):page.index(end,page.index(start))],new)

section('var s=He(nl(),1),TI=', 'var qx=',read('practice.js')+read('study.js')+'\n')
# Keep built-in banks independent of the user's imported banks and event log.
core = json.loads(read('core.json'))
if len(core['questions']) != 498 or len({q['id'] for q in core['questions']}) != 498:
    raise ValueError("精简版题库数量异常或题号重复")
embedded = json.dumps(core, ensure_ascii=False, separators=(',', ':')).replace('<', r'\u003c')
patch('var qx=', 'const coreBank=sn(' + embedded + ');\nvar qx=')
patch('function Lx(e,t){let a=new Map([[e.id,e]])',
      'function Lx(e,t){let a=new Map([[e.id,e],[coreBank.id,coreBank]])')
patch('(!t.tag||a.tags.includes(t.tag))',
      '(!t.tag||a.tags.includes(t.tag))&&(!t.topic||a.tags.includes(t.topic))&&(!t.subtopic||a.tags.includes(t.subtopic))')
section('function NI(e,t)', 'function pu(e,t)', read('progress.js'))
section('function wa(e,t,a,l=Date.now())','function Bx(e,t)','')
patch('A.queue.length<=100','A.queue.length<=L.size&&new Set(A.queue).size===A.queue.length')
patch('mode:"repeat",bank:I','continuous:!!A.continuous,mode:["order","wrong","fav","repeat","target"].includes(A.mode)?A.mode:"order",bank:I')
patch('answered:r,f:{},size:A.queue.length','answered:r,f:{chapter:String(A.f?.chapter||""),type:String(A.f?.type||""),topic:String(A.f?.topic||""),subtopic:String(A.f?.subtopic||"")},size:A.queue.length')
patch('href:"/offline.html"','href:"./index.html"')
patch('initial-scale=1','initial-scale=1,viewport-fit=cover')
patch('</head>','''<meta name="theme-color" content="#ffffff">
<meta name="apple-mobile-web-app-capable" content="yes">
<meta name="mobile-web-app-capable" content="yes">
<meta name="apple-mobile-web-app-title" content="Recall 马原">
<link rel="apple-touch-icon" href="./icon-180.png">
<link rel="manifest" href="./manifest.webmanifest">
<style>'''+read('style.css')+read('study.css')+'</style></head>')
patch('<div id="app"></div>','<div id="app"></div>'+read('setup.html')+'<script>'+read('app.js')+'</script>')
section('function Nx(e,t)','function vx(','''function Nx(){
 const [text,set]=(0,Oa.useState)("正在准备离线题库…")
 ;(0,Oa.useEffect)(()=>{mobileApp.ready.then(status=>set("Recall 1.4 · "+status))},[])
 return text
}
'''+read('migrate.js'))
patch('location.protocol==="file:"','mobileApp.android||location.protocol==="file:"')
patch('JSON.parse(await y.text()),N=rr','legacyBackup(JSON.parse(await y.text())),N=rr')
patch('let y=await Mx(d);h(y)','let y=await Mx(d);try{await migrateOld(d,y)}catch(err){console.warn("未迁移旧版记录",err)}h(y)')
patch('onClick:()=>u(rr(f.data,t,d))','''onClick:async()=>{
 try{await mobileApp.snapshot(Dx(t,e.id,D=>D===e.id?l:i(a+"round-"+D)))}
 catch{if(!confirm("无法创建本机还原点。建议先导出完整备份。仍要合并吗？"))return}
 u(rr(f.data,t,d))
}''')
patch('!A&&(0,X.jsxs)(X.Fragment','''(0,X.jsx)("button",{type:"button",className:"link",onClick:async()=>{
 try{const prev=await mobileApp.snapshot();if(prev)n("Recall-合并前备份",prev);else h("首次合并备份后可用。")}
 catch{h("无法读取合并前备份。")}
},children:"导出上次合并前的备份"}),!A&&(0,X.jsxs)(X.Fragment''')
section('Ir="guest";try{','(0,Ux.createRoot)','Ir="guest";')
section('async function r(){if(u){if(e==="guest")','function c(y,D=!1)', '''function r(){if(u)n(I?"本机保存 · 建议定期导出备份":"无法保存，请立即导出备份")}''')
patch('D||(A(y),f?.postMessage(y))','D||(A(y).then(r),f?.postMessage(y))')
patch('var Vt=()=>crypto.randomUUID()','var Vt=()=>crypto.randomUUID?.()||Array.from(crypto.getRandomValues(new Uint8Array(16)),x=>x.toString(16).padStart(2,"0")).join("")')
data=json.loads(read('study.json'))
links, cards = data['links'], data['cards']
if (len(cards) != 299 or len(links) != 1176 or set(links.values()) != set(cards)
        or any(not c['learn'] or not c['trap'] for c in cards.values())):
    raise ValueError("必背清单数量或关联异常")
for q in core['questions']:
    key = q['id'].removeprefix('core-')
    if not q['tags'][1].endswith('（'+links[key]+'）'):
        raise ValueError('题目与清单编号不符 '+key)
patch('var qx=', 'const studyData='+json.dumps(data,ensure_ascii=False,separators=(',',':')).replace('<',r'\u003c')+';var qx=')
patch('<title>Recall · 离线练习</title>','<title>Recall 马原 · 随题背考点</title>')
Path('index.html').write_text(page)
version=sha256((page+read('manifest.webmanifest')+read('sw.template.js')+read('share/index.html')).encode()).hexdigest()[:16]
Path('sw.js').write_text(read('sw.template.js').replace('RELEASE',version))
