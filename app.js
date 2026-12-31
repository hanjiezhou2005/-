const $=s=>document.querySelector(s), chapters=['导论',...'一二三四五六七'.split('').map(x=>'第'+x+'章')],types=['单选','多选','判断'],letters='ABCD',key='my2026-v1'
const icons={练习:'M3 4q5-2 9 2 4-4 9-2v15q-5-2-9 2-4-4-9-2zM12 6v15',错题本:'M5 3h14v18H5zM9 9l6 6m0-6-6 6',收藏:'M12 2l3 6 7 1-5 5 1 7-6-3-6 3 1-7-5-5 7-1z',备份:'M6 18a5 5 0 010-10 7 7 0 0113 2 4 4 0 010 8M12 21V10m-4 4 4-4 4 4'}
function icon(k){return '<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linejoin="round"><path d="'+icons[k]+'"/></svg>'}
$('#backup').insertAdjacentHTML('afterbegin',icon('备份'))
const ch=$('#chapter'),kind=$('#kind'),order=$('#order')
function options(el,values){values.forEach(v=>el.add(new Option(v)))}
options(ch,['全部章节',...chapters]);options(kind,['全部题型',...types])
let data={v:1,answers:{},stars:[],pos:0},mode=0,list=[],idx=0,page=0,pick='',shown=false
function valid(d){
 const id=i=>Number.isInteger(i)&&!!bank[i]
 return d?.v===1&&id(d.pos)&&Array.isArray(d.stars)&&d.stars.every(id)&&d.answers?.constructor===Object&&Object.entries(d.answers).every(([i,a])=>id(+i)&&String(+i)===i&&typeof a==='string'&&a.length&&a===[...letters.slice(0,bank[i].o.length)].filter(x=>a.includes(x)).join('')&&(bank[i].t==='多选'||a.length===1))
}
function warn(){$('#status').textContent='本机保存失败，请及时导出备份'}
try{let d=JSON.parse(localStorage.getItem(key));if(valid(d))data=d;else if(d)warn()}catch{warn()}
function save(){try{localStorage.setItem(key,JSON.stringify(data))}catch{warn()}}
function state(i){return !data.answers[i]?'':data.answers[i]===bank[i].a?'right':'wrong'}
function reset(m=mode,resume=false){
 mode=m
 $('nav').innerHTML=['练习','错题本','收藏'].map((n,i)=>`<button class="${i===m?'on':''}" onclick="reset(${i})">${icon(n)}${n}</button>`).join('')
 list=bank.map((_,i)=>i).filter(i=>(!ch.selectedIndex||bank[i].c===ch.selectedIndex-1)&&(!kind.selectedIndex||bank[i].t===types[kind.selectedIndex-1])&&(!m||(m===1?state(i)==='wrong':data.stars.includes(i))))
 if(order.selectedIndex)for(let j=list.length-1;j>0;j--){let k=Math.floor(Math.random()*(j+1));[list[k],list[j]]=[list[j],list[k]]}
 go(resume?Math.max(0,list.indexOf(data.pos)):0,false)
}
for(const el of [ch,kind,order])el.onchange=()=>reset()
function go(n,scroll=true){
 idx=n;page=Math.floor(n/25);pick='';shown=false
 if(!mode&&list.length){data.pos=list[n];save()}
 render()
 if(scroll)$('article').scrollIntoView({block:'nearest'})
}
function star(){
 const i=list[idx]
 if(data.stars.includes(i))data.stars=data.stars.filter(x=>x!==i)
 else data.stars.push(i)
 save();if(mode===2)reset();else render()
}
function choose(x){
 if(shown)return
 if(bank[list[idx]].t==='多选'){pick=pick.includes(x)?pick.replace(x,''):[...pick,x].sort().join('');render()}
 else{pick=x;submitAnswer()}
}
function submitAnswer(){
 if(!pick)return
 shown=true;data.answers[list[idx]]=pick;save();render()
}
function render(){
 sidebar()
 const i=list[idx],b=bank[i],marked=data.stars.includes(i),multi=b?.t==='多选'
 if(!b){$('article').innerHTML='<h2>当前范围暂无'+['题目','错题','收藏'][mode]+'</h2>可以切换章节、题型，或返回练习。';return}
 $('article').innerHTML=`
 <div class="row"><span class="tag">${b.t}题</span><span>${chapters[b.c]}　·　${idx+1} / ${list.length}</span><button class="end star ${marked?'gold':''}" onclick="star()">${icon('收藏')}${marked?'已收藏':'收藏'}</button></div>
 <h2>${b.q}</h2>
 ${b.o.map((o,j)=>{const x=letters[j];return `<button class="option ${shown&&b.a.includes(x)?'right':pick.includes(x)?shown?'wrong':'selected':''}" onclick="choose('${x}')"><b>${x}</b>${o}</button>`}).join('')}
 ${shown?`<div class="explain ${state(i)}"><strong>${pick===b.a?'回答正确':'回答错误'}　正确答案：${b.a}</strong>　你的答案：${pick}${b.e.map(([k,v])=>'<p><b>'+k+' · </b>'+v+'</p>').join('')}</div>`:''}
 <div class="row actions"><button onclick="go(idx-1)" ${idx?'':'disabled'}>‹　上一题</button>
 ${shown?'<button onclick="go(idx)">重做</button>':''}
 ${multi&&!shown?`<button class="primary end" onclick="submitAnswer()" ${pick?'':'disabled'}>提交答案</button>`:`<button class="primary end" onclick="idx+1<list.length?go(idx+1):reset()">${idx+1<list.length?'下一题　›':'重新练习'}</button>`}</div>`
}
function sidebar(){
 const n=list.length,r=list.filter(i=>state(i)==='right').length,w=list.filter(i=>state(i)==='wrong').length,total=Math.ceil(n/25)
 $('aside').innerHTML=`<div class="row"><strong>练习进度</strong><span class="end">${r+w} / ${n}</span></div>
 <progress value="${r+w}" max="${n||1}"></progress>
 <div class="row stats"><span><b style="color:#087968">${r}</b>答对</span><span><b style="color:#cf5353">${w}</b>答错</span><span><b>${r+w?Math.round(100*r/(r+w))+'%':'—'}</b>正确率</span></div><hr>
 <div class="row"><strong>答题卡</strong><span class="end">点击跳题</span></div>
 <div class="grid">${list.slice(page*25,page*25+25).map((i,j)=>{let k=page*25+j;return `<button onclick="go(${k})" class="${state(i)} ${idx===k?'current':''}">${k+1}</button>`}).join('')}</div>
 ${total?`<div class="row pager"><button onclick="page--;sidebar()" ${page?'':'disabled'}>‹</button><span>第 ${page+1} / ${total} 页</span><button onclick="page++;sidebar()" ${page+1<total?'':'disabled'}>›</button></div>`:''}`
}
$('#backup').onclick=()=>$('dialog').showModal()
$('#download').onclick=()=>{
 let a=document.createElement('a');a.href=URL.createObjectURL(new Blob([JSON.stringify(data)],{type:'application/json'}));a.download='马原备份-'+Date.now()+'.json';a.click();setTimeout(()=>URL.revokeObjectURL(a.href),5000)
}
$('#upload').onclick=()=>$('#file').click()
$('#file').onchange=async e=>{
 const f=e.target.files[0];if(!f)return;e.target.value=''
 try{
 const d=JSON.parse(await f.text());if(!valid(d))throw Error()
 if(confirm('恢复 '+Object.keys(d.answers).length+' 道答题记录和 '+d.stars.length+' 道收藏？将覆盖当前记录。')){
 data=d;save();ch.selectedIndex=kind.selectedIndex=order.selectedIndex=0;reset(0,true);$('dialog').close()
 }
 }catch{alert('备份文件无效，原记录已保留')}
}
reset(0,true)
