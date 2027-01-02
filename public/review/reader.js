'use strict';
// The catalogue can already open all chapters and video links.
// Documents and exercises become available independently of each other.
let {C,F,V}=window.BOOK, E,Q,D,books
let documentsReady=false, questionsReady=false
const startup=document.getElementById('startup')
const notice=startup.querySelector('p')
const retry=startup.querySelector('button')
const failures=new Set()
let pending='', waitTimer
retry.onclick=()=>location.reload()
function waitForData(to) {
 const screen=to.split('/')[0]
 if(['home','plan','c','v'].includes(screen))return false
 if(['p','q','paper','fav'].includes(screen))return !questionsReady || !documentsReady
 return !documentsReady
}
function resumeReader(){
 if(!pending || waitForData(pending))return
 const to=pending
 pending=''
 try{render(to)}catch{render('home')}
}
function loadDocuments(){
 if(!window.MEDIA||!window.FORMAT||!window.BOOK.exams408)return loadFailed('library')
 ;({C,F,V}=window.BOOK)
 documentsReady=true
 resumeReader()
}
function loadQuestions(){
 if(!window.PAPERS||!window.PICS||failures.has('practice'))return loadFailed('practice')
 ;({E,Q,D}=window.PAPERS)
 books=Object.fromEntries([...E,...D].map(e=>[e.id,e]))
 questionsReady=true
 resumeReader()
}
function loadFailed(part){
 failures.add(part)
 if(pending)updateNotice()
}
function updateNotice(){
 const practice=/^(q|paper|p|fav)\//.test(pending)
 const failed=failures.has('library')||(practice&&failures.size)
 clearTimeout(waitTimer)
 notice.textContent=failed?'没能加载复习资料，请检查网络后重试。':practice?'正在打开题目…':'正在打开资料…'
 retry.hidden=!failed
 if(!failed)waitTimer=setTimeout(()=>{
   notice.textContent='资料还在加载，可以稍等或重试。'
   retry.hidden=false
 },12000)
}

const order=[9,10,8,7,11,12], base=document.body.dataset.base, start=document.body.dataset.start;
const $=(s,p=document)=>p.querySelector(s), $$=(s,p=document)=>[...p.querySelectorAll(s)], nav=$('#nav'),page=$('#page'),esc=s=>String(s??'').replace(/[&<>"']/g,x=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[x])),pad=n=>String(n).padStart(2,'0');
const icons={
 star:'M12 2.7 14.9 8.8 21.6 9.7 16.7 14.4 17.9 21.1 12 17.9 6.1 21.1 7.3 14.4 2.4 9.7 9.1 8.8Z',
 back:'M20 12H4M11 5l-7 7 7 7',right:'M4 12h16m-7-7 7 7-7 7',out:'M5 19 19 5M6 5h13v13',down:'m5 9 7 7 7-7',
 doc:'M5 3h10l4 4v14H5zM14 3v5h5M9 12h6M9 16h5',photo:'M3 4h18v16H3zM3 16l5-5 3 3 3-3 7 7M15 8h.1',
 play:'M6 4v16l13-8z',folder:'M2 5h8l2 2h10v12H2zM2 10h20',pages:'M4 5h16v16H4zM7 2h10M8 10h8m-8 5h6',magnify:'M18 10a7.5 7.5 0 1 1-15 0 7.5 7.5 0 1 1 15 0zm-2 6 5 5',
 list:'M3 5h2m4 0h12M3 12h2m4 0h12M3 19h2m4 0h12'
};
const I=(what,size=18)=>`<svg class="icon" aria-hidden="true" width="${size}" height="${size}" viewBox="0 0 24 24"><path d="${icons[what]}"/></svg>`;
const link=(to,html,cls='')=>`<a class="${cls}" href="#${esc(to)}" data-route="${esc(to)}">${html}</a>`;
const external=(path,html,cls='')=>`<a class="${cls}" href="${esc(path)}" target="_blank" rel="noopener noreferrer">${html}</a>`;
const file=(k,num=1)=>'https://iwxt-finals-shelf.greycoder0.chatgpt.site/全部原件/'+F[k].url.slice(3).split('/').map(encodeURIComponent).join('/')+(F[k].ext==='pdf'?'#page='+num:F[k].name.includes('习题对照')?'#c'+num+'q1':'');
function src(k,p=1){
 const id=window.MEDIA[k][p-1]
 return base+'p/'+id.slice(0,2)+'/'+id+'.webp'
}
const pic=v=>/^(png|webp|jpe?g|gif)$/i.test(v.ext);
// Only try the original image when a preview is unavailable (e.g. a local build
// without scripts/review-media.py). A failed original must never trigger a loop.
const originalMedia = 'https://iwxt-finals-shelf.greycoder0.chatgpt.site/目录附件/'
const mediaPrefix = new URL(base, document.baseURI).href
document.addEventListener('error', event => {
 const img = event.target
 if (!(img instanceof HTMLImageElement) || !img.src.startsWith(mediaPrefix)) return
 const path = img.src.slice(mediaPrefix.length)
 if (!path.startsWith('p/')) {
   img.src = originalMedia + path
   return
 }
 const id = path.split('/').pop().split('.')[0]
 for (const [k, pages] of Object.entries(window.MEDIA)) {
   const index = pages.indexOf(id)
   if (index < 0) continue
   img.src = pic(F[k]) ? file(k) : originalMedia + '内页/' + k + '/' + (index+1) + '.webp'
   return
 }
}, true)

const refTitle=e=>e.dm?'屈婉玲教材 · 第 '+e.dm+' 章':e.year+'　'+e.title;
function art(a){
 const seq=(n,fn)=>Array.from({length:n},(_,i)=>fn(i)).join('');
 const path=d=>`<path d="${d}"/>`,circle=(x,y,r,fill='none')=>`<circle cx="${x}" cy="${y}" r="${r}" fill="${fill}"/>`;
 let g='';
 if(a===9){
  function tree(x,y,w,n){
   if(!n)return circle(x,y,3.5,'currentColor');
   return [-1,1].map(d=>path('M'+x+' '+y+'l'+w*d+' 26')+tree(x+w*d,y+26,w*.5,n-1)).join('')+circle(x,y,5,'var(--leaf)')
  }g=tree(95,13,42,3)
 }else if(a===10){
  g=seq(3,i=>`<g transform="rotate(${i*120} 95 56)">${seq(8,k=>circle(95,33,32-k*2.8))}</g>`)
 }else if(a===8){
  g=seq(9,i=>`<g transform="translate(0 ${i*5})">${path('M94 4 151 31 94 58 37 31Z')}</g>`)+path('M37 31v40l57 28 57-28V31M94 58v41')
 }else if(a===7){
  g=seq(17,i=>path('M'+Array.from({length:95},(_,j)=>[j*2,94-(88-i*4)*Math.exp(-Math.pow((j*2-94)/(26+i*1.9),2))].join(',')).join(' ')))
 }else if(a===11){
  g=seq(19,i=>path('M-10 '+(34+i*2)+' C42 '+(-56+i*5)+',71 '+(179-i*7)+',121 '+(52-i*1.4)+' S183 '+(31+i*6)+',207 '+(75-i*2)))
 }else{
  g=seq(5,i=>`<g transform="translate(${37+i*24},0)">${path('M0 91V40h17v51M-2 37h21m-20-3h19M-2 94h21m-17-3V42m4 49V42m4 49V42m4 49V42')}</g>`)+path('M25 97h139M29 31 94 6 158 31ZM26 101h137M46 27l48-16 47 16Z')
 }
 return `<svg class="print" viewBox="0 0 188 109" aria-hidden="true"><g fill="none" stroke="currentColor" stroke-width="${a===9?1.6:.9}">${g}</g></svg>`
}
const names={9:'数据结构',10:'离散数学',8:'计算机<br>组成原理',7:'概率论与<br>数理统计',11:'大学物理',12:'马克思主义<br>基本原理'};
function cover(a){return `<span class="book book${a}"><span class="front"><span class="bookname">${names[a]}</span>${art(a)}</span></span>`}
function home(){
 nav.innerHTML='';page.className='home';
 page.innerHTML=`<div class="shelf"><header><h1>期末复习</h1><div>${link('all',I('magnify',19)+'全部资料')}</div></header><div class="volumes">${order.map(a=>`<a class="volume" data-route="c/${a}/0" href="#c/${a}/0" aria-label="${esc(C[a].name)}">${cover(a)}</a>`).join('')}</div></div>`
}
const swatch=(a)=>`<span class="sample book${a}"></span>`;
function side(a,j,kind){
 let x=C[a];return `<aside>${link('home',I('back')+'全部科目','homeback')}
  <h2>${swatch(a)}${esc(x.name)}</h2>
  <div class="sections">${x.chap.map((v,i)=>link('c/'+a+'/'+i,`<span>${pad(i+1)}</span>${esc(v.title)}${v.opt?'（选读）':''}`,i===j&&['c','r','q','v'].includes(kind)?'active':'')).join('')}</div>
  <div class="morefiles">${link('p/'+a+'/'+j,I('pages')+'历年试卷与答案',kind==='p'||kind==='paper'?'active':'')}${link('fav/'+a+'/'+j,I('star')+'收藏夹',kind==='fav'?'active':'')}${link('f/'+a+'/'+j,I('magnify')+'全科资料',kind==='f'||kind==='file'?'active':'')}</div></aside>`
}
function mobile(a,j,kind){
 let x=C[a];
 return `<div class="mob">${link('home',I('back',17)+'科目')}<label><select aria-label="选择章节或查看全科资料" id="sections">${x.chap.map((v,i)=>`<option value="c/${a}/${i}" ${i===j?'selected':''}>${pad(i+1)}　${esc(v.title)}</option>`).join('')}<option ${kind==='p'||kind==='paper'?'selected':''} value="p/${a}/${j}">历年试卷与答案</option><option ${kind==='fav'?'selected':''} value="fav/${a}/${j}">收藏夹</option><option ${kind==='f'||kind==='file' ?'selected':''} value="f/${a}/${j}">全科资料</option></select>${I('down',15)}</label></div>`
}


Object.assign(icons,{
 deck:'M2 4h20v13H2zM12 17v4m-4 0h8M6 12l3-3 3 3 5-5 2 2',
 side:'M2 4h20v16H2zM8 4v16M5 8h.1M5 12h.1M5 16h.1',
 prev:'m15 5-7 7 7 7',next:'m9 5 7 7-7 7',
 grid:'M3 3h7v7H3zM14 3h7v7h-7zM3 14h7v7H3zM14 14h7v7h-7z',
 cross:'M5 5l14 14M19 5 5 19',
 zoom:'M18 10a7.5 7.5 0 1 1-15 0 7.5 7.5 0 1 1 15 0zm-2 6 5 5M10.5 7v7m-3.5-3.5h7',
 fit:'M3 9V3h6m6 0h6v6m0 6v6h-6m-6 0H3v-6',
 map:'M3 9h6v6H3zM15 3h6v6h-6zM15 15h6v6h-6zM9 12h3V6h3m-3 6v6h3',
 pen:'m4 15 12-12 5 5L9 20l-6 1zM13 6l5 5M4 15l5 5'
});
function ic(f){
 return f.slides?'deck':/导图/.test(f.group)?'map':/笔记/.test(f.group)?'pen':f.ext==='mp4'?'play':pic(f)?'photo':'doc'
}
const canRead=k=>documentsReady?!!(FOLIO[k]||FORMAT[k]||pic(F[k])||F[k].ext==='mp4'):!!(F[k].preview||pic(F[k])||F[k].ext==='mp4');
function fileRow(route,k,p,label,bundle=false){
 const v=F[k],name=label||v.nice,ext=!canRead(k);
 const text=`<span class="filename">${I(ic(v),21)}<span>${esc(name)}</span></span>${ext?I('out',18):bundle?I('pages',18):''}`;
 return ext?external(file(k,p),text,'file'):link(route,text,'file')
}
function video(key,p){
 const [bv,who,t,parts]=V[key], [name,dur]=parts[p-1];
 const by=who==='Beokayy_'?'BOK':who==='张云翼_like'?'张云翼':who.replace('老师官方','老师').replace('老师课堂','老师');
 const title=name.replace(/^【[^】]*】\s*/,'').replace(/^(?:P?\d+[\s.、])+?/i,'').replace(/^\d+\s*(?=[一-龥])/,'').trim()||name;
 return external('https://www.bilibili.com/video/'+bv+'/?p='+p,`<span class="filename">${I('play',20)}<span>${esc(by)} · ${esc(title)}</span></span>${I('out',17)}`,'file')
}
const countText=n=>`<span class="qty">${n} 题 ${I('right',16)}</span>`;
function filesIn(a,j){
 const x=C[a].chap[j];
 const scope=a!==9?'':`<div class="syllabus">
 <details class="fold"><summary>本章考试范围 ${I('down')}</summary>${scopeOne(j,false)}</details>
 ${j===0?`<details class="fold"><summary>考试时间与题型 ${I('down')}</summary><div class="prose">${outline().split('<h2>各章复习范围')[0].split('</h1>')[1]}${external(file('80e924f57ceb5d'),'考试通知原件'+I('out'),'file')}</div></details>`:''}
 ${j===0?fileRow('r/9/0/9',x.read[9][0],1,'手写批注大纲'):''}
 </div>`;
 return scope+x.sets.filter(([g])=>!(a===9&&g==='考试范围')).map(([g,items])=>`<section class="set"><h2>${esc(g)}</h2><div class="files">${items.map(([name,ids])=>{let i=ids[0],[k,p]=x.read[i];return fileRow('r/'+a+'/'+j+'/'+i,k,p,name,ids.length>1)}).join('')}</div></section>`).join('')
}
function chapter(a,j,mode='c',sub){
 const x=C[a].chap[j];
 const h=`<header class="chapterHead"><h1>${esc(x.title)}</h1><div class="switch">${[['c','资料'],['v','网课'],['q','题目']].map(([t,txt])=>link(t+'/'+a+'/'+j,txt,t===mode?'on':'')).join('')}</div></header>`;
 let body=mode==='v'?`<div class="files videos">${x.vid.map(([k,p])=>video(k,p)).join('')}</div>`:mode==='q'?questions(a,j,sub):filesIn(a,j);
 return `<article class="directory chapter">${h}${body}</article>`
}


function papers408(a,j){
 return `<details class="fold pack"><summary>408 统考真题与解析 ${I('down')}</summary><div>${BOOK.exams408.map(k=>fileRow('file/'+a+'/'+j+'/'+k+'/p',k,1)).join('')}</div></details>`
}
function refs408(a,j){
 const x=C[a].chap[j];
 return `<div class="ref408">${x.q408.map(([title,i,answer],index)=>{
  const route=n=>'r/'+a+'/'+j+'/'+n+'/408';
  return `<div data-star-id="r${a}_${j}_${index}">${link(route(i),esc(title),'file')}${answer!=null?link(route(answer),'解析','solution'):''}</div>`
 }).join('')}</div>`
}

function scopeOne(i,jump){
 const [t,lines]=FOLIO['80e924f57ceb5d'].chap[i];
 return `<div class="targets"><ol>${lines.map(([a,b])=>`<li>${esc(a)}${b.length?'<ul>'+b.map(s=>'<li>'+esc(s)+'</li>').join('')+'</ul>':''}</li>`).join('')}</ol>${jump?link('c/9/'+i,'看本章资料'+I('right'),'jump'):''}</div>`
}
function outline(){
 const scores=[['单项选择',10,20],['填空',5,10],['判断',5,10],['算法设计',2,20],['简答',4,40]];
 return `<article class="prose outline"><h1>数据结构期末考试</h1>
 <p class="date">暂定 2027 年 1 月 7 日（周四）　14:30–16:30</p>
 <table aria-label="提纲所列题型，以实际试卷为准"><thead><tr><th>题型</th><th>题数</th><th>分值</th></tr></thead><tbody>${scores.map(([name,n,p])=>`<tr><td>${name}</td><td>${n}</td><td><i style="width:${p*2}px"></i>${p} 分</td></tr>`).join('')}</tbody></table>
 <h2>算法设计题怎么写</h2>
 <p>和作业类似，通常要求写一个能完成指定任务的函数。比如，给定无向图 G，写出 <code>bool Connected()</code>，判断并返回它是否连通。</p>
 <p>写清<strong>必要的计算过程、核心代码、关键步骤的注释</strong>。只写伪代码不够，也不用把整个程序都写出来。</p>
 <h2>简答题怎么写</h2><p>参考实验课作业。直接回答要点，给出必要的思路和计算步骤。</p>
 <h2>各章复习范围</h2>
 ${FOLIO['80e924f57ceb5d'].chap.map(([t],i)=>`<details class="fold" ${i===0?'open':''}><summary>${esc(t)}${I('down')}</summary>${scopeOne(i,false)}</details>`).join('')}
 <p class="source">据《考试信息与复习提纲 v2》整理。考试时间以最终安排为准，题型以实际试卷为准。</p></article>`
}
function treeNode([name,kids,img],d=0){
 const insert=img?`<img class="figure" loading="lazy" src="${base}插图/${esc(img)}" alt="原图">`:'';
 const title=esc(name).replaceAll('\n','<br>');
 if(!d)return `<section class="branch"><h3>${title}</h3>${insert}${kids.length?'<ul>'+kids.map(k=>treeNode(k,1)).join('')+'</ul>':''}</section>`;
 return `<li>${kids.length?'<strong>'+title+'</strong>':title}${insert}${kids.length?'<ul>'+kids.map(k=>treeNode(k,d+1)).join('')+'</ul>':''}</li>`
}
function flow(k,p,a,j){
 const f=F[k],o=FOLIO[k];
 if(o?.type==='scope')return outline();
 if(o?.type==='map'){
  let selected=k==='9e9da74ff49954'&&j===4?4:0;
  return `<article class="prose map"><h1>${esc(o.title)} · BOK</h1>${o.branches.map(([label,kids,img],i)=>`<details class="fold" ${i===selected?'open':''}><summary>${esc(label||'图示')}${I('down')}</summary><div>${img?'<img class="figure" src="'+base+'插图/'+esc(img)+'" alt="原图">':''}${kids.map(k=>treeNode(k)).join('')}</div></details>`).join('')}</article>`
 }
 if(o?.type==='text')return `<article class="prose handout"><h1>${esc(k==='887d5014b53307'?'华师马原复习提纲':o.title)}</h1>${o.pages.map((lines,i)=>`<section id="sheet${i+1}">${lines.map(t=>/^(序言|导论|绪论|第.{1,4}[章节]|[一二三四五六七八九十]+[、，.])/.test(t)&&t.length<48?'<h2>'+esc(t)+'</h2>':/^\d+[.、．]/.test(t)&&t.length<56?'<h3>'+esc(t)+'</h3>':'<p>'+esc(t)+'</p>').join('')}</section>`).join('')}</article>`;
 if(pic(f))return `<div class="photopage"><img src="${src(k)}" alt="${esc(f.name)}" class="figure"></div>`;
 if(f.ext!=='pdf')return external(file(k,p),esc(f.name)+I('out'),'file')
 const N=f.pages||1;
 return `<div class="scans" data-book="${k}">${Array.from({length:N},(_,i)=>{let dim=window.FORMAT?.[k]?.[i]||[1430,2022];return `<img id="sheet${i+1}" width="${dim[0]}" height="${dim[1]}" class="figure" loading="${i+1===p?'eager':'lazy'}" alt="原件第 ${i+1} 页" src="${src(k,i+1)}">`}).join('')}</div>`
}
function crumb(route,title,right=''){
 return `<header class="crumb">${link(route,I('back')+'<span>'+esc(title)+'</span>','previous')}${right}</header>`
}

function walkExplanation(k,key,why) {
  const special=workedSteps[k], ref=relatedConcepts[k];
  const [title,body]=special ? special.slice(1,3) : conceptText[ref]||[];
  const result=special?special[3]:key;
  const head=result?'<strong class="result">'+esc(result)+'</strong>':'';
  const steps=special?special[0]:reasonLines(why);
  const extra=body?'<details class="reason-more"><summary>'+esc(title)+I('down',17)+'</summary><div>'+body+'</div></details>':'';
  return '<div class="reason">'+head+steps+extra+'</div>';
}
function reasonLines(why){
  const lines=[];
  for (const paragraph of why.split(/\n+/)){
    let current='';
    for(const piece of paragraph.split(/(?<=[。！？；])(?=[^」”’）])|(?=[①②③④⑤⑥⑦⑧])/u)){
      if (current && (current.length+piece.length>41 || /^[①②③④⑤⑥⑦⑧]/u.test(piece))){
        lines.push(current);current='';
      }
      current+=piece;
    }
    if(current)lines.push(current);
  }
  return lines.map(line=>'<p>'+esc(line)+'</p>').join('');
}

function handout(keys){
 let last='';
 return keys.map((k,i)=>{
 const q=Q[k];let label,source,text,key,why,proof='',fig='',status='参考解答';
 if(q){
  label=q.t;source=q.o.replace('知径','');text='<p>'+esc(q.s)+'</p>';key=q.a.join(' 或 ');why=q.w;
  if(q.ref)proof=external(file(...q.ref),'查看出处'+I('out',15))
 }else{
  const [eid,idx]=k.split('_'),e=books[eid],r=e.qs[idx];
  label=refTitle(e);source=r[0]+(e.dm?' 题':'')+(r[1]?'　'+r[1]+' 分':'');
  text=(Array.isArray(r[2])?r[2]:[r[2]]).map(b=>typeof b==='string'?'<p>'+esc(b)+'</p>':`<img loading="lazy" class="figure" role="button" tabindex="0" aria-haspopup="dialog" width="${window.PICS[b[0]][0]}" height="${window.PICS[b[0]][1]}" src="${base}题图/${esc(b[0])}" alt="${esc(source)}原题">`).join('');
  key=r[3];why=r[4];fig=(r[6]||'').replace(/clip(\d+)/g,`frag${i}_$1`);
  proof=external(file(e.book,r[7]||e.page||1),e.dm?'教材原页'+I('out',15):'原卷'+I('out',15))+(r[5]?external(file(...r[5]),'附答或批注'+I('out',15)):'');
  status=e.dm?'参考题解':r[5]?'参考解答与附答':'参考解答（非官方）'
 }
 const group=last!==label?'<h2>'+esc(label)+'</h2>':'';last=label;
 return `${group}<article class="exercise" data-star-id="${esc(k)}"><h3>${esc(source)}</h3>${text}<details class="solution"><summary>${status} ${I('down',16)}</summary><div>${walkExplanation(k,key,why)}${fig}<footer>${proof}</footer></div></details></article>`
 }).join('')
}
function questions(a,j,source){
 const x=C[a].chap[j],groups=[['卷面题',x.past||[]],['章节练习',x.qs],['教材题',(x.dm||[]).flatMap(k=>books[k].qs.map((q,i)=>k+'_'+i))]].filter(g=>g[1].length);
 const extra=source==='408'&&x.q408;const i=groups[Number(source)]?Number(source):0;if(!groups.length)return link('p/'+a+'/'+j,'历年试卷与答案');
 return `<article class="problem"><div class="tabs">${groups.map(([name,g],t)=>link('q/'+a+'/'+j+'/'+t,name+' '+g.length,!extra&&i===t?'on':'')).join('')}${x.q408?link('q/'+a+'/'+j+'/408','408 真题 '+x.q408.length,extra?'on':''):''}</div>
 ${extra?refs408(a,j):handout(groups[i][1])}</article>`
}
function rest(a){
 const done=new Set(C[a].chap.flatMap(x=>x.past||[]));
 return E.filter(e=>e.c===a).flatMap(e=>e.qs.map((q,i)=>e.id+'_'+i)).filter(k=>!done.has(k))
}
function papers(a,j){
 const x=C[a],e=E.filter(t=>t.c===a).sort((u,v)=>(v.id===x.paper)-(u.id===x.paper));
 const z=Object.keys(Q).filter(k=>Q[k].extra===a);
 return `<article class="directory">${link('c/'+a+'/'+j,I('back')+esc(C[a].chap[j].title),'previous')}<h1>历年试卷与答案</h1>${[8,9].includes(a)?papers408(a,j):''}
 ${e.map(t=>link('paper/'+a+'/'+j+'/'+t.id,'<span>'+esc(refTitle(t))+'</span>'+countText(t.qs.length),'file')).join('')}
 ${rest(a).length?link('paper/'+a+'/'+j+'/rest','跨章节与未归类题'+countText(rest(a).length),'file'):''}
 ${z.length?link('paper/'+a+'/'+j+'/extra','数组、外排序与 C++ 选练'+countText(z.length),'file'):''}
 <section><h2>试卷原件</h2>${Object.keys(F).filter(k=>F[k].c===a&&F[k].cat==='试卷与答案').map(k=>fileRow('file/'+a+'/'+j+'/'+k+'/p',k,1)).join('')}</section></article>`
}
function full(a,j,id){
 const e=books[id],g=id==='rest'?rest(a):e?e.qs.map((_,idx)=>id+'_'+idx):Object.keys(Q).filter(k=>Q[k].extra===a);
 return crumb('p/'+a+'/'+j,'历年试卷与答案',e?external(file(e.book,e.page||1),'查看原卷'+I('out')):'')+'<div class="problem">'+(e?.note?'<p class="source">'+esc(e.note)+'</p>':'')+handout(g)+'</div>'
}


function collection(a,j,all=false){
 const list=Object.keys(F).filter(k=>all||F[k].c===a||F[k].exam408&&[8,9].includes(a));
 return `<article class="directory archive">${all?'':link('c/'+a+'/'+j,I('back')+esc(C[a].chap[j].title),'previous')}<h1>${all?'全部资料':'全科资料'}</h1><div class="search">${I('magnify',21)}<input id="term" placeholder="搜索资料" type="search" aria-label="搜索资料"></div><div class="filters">${[['','全部'],['百度网盘','百度网盘'],['课件','课件'],['导图','导图'],['笔记','笔记'],['历史 HTML','互动页']].map(([key,t],i)=>`<button data-filter="${key}" class="${i?'':'on'}">${t}</button>`).join('')}</div>
 <div id="found" data-list="${list.join(',')}"></div></article>`
}
const clean=s=>s.normalize('NFKC').toLowerCase().replace(/[\s·_－-]/g,'').replace(/beokayy/gi,'bok');
function findFiles(){
 const list=$('#found').dataset.list.split(','),filter=$('.filters .on').dataset.filter,query=$('#term').value.trim().toLowerCase().split(/\s+/).map(clean);
 const groups=new Map(),isAll=kind==='all';
 for(const k of list){
  const v=F[k],s=clean([v.name,v.nice,v.group,v.cat,v.url,...v.src,C[v.c]?.name,C[v.c]?.short,v.author,...(v.keywords||[]),v.slides?'ppt 课件 幻灯片':'',v.group==='思维导图'?'脑图':''].join(' '));
  if(filter&&!v.cat.includes(filter)&&!v.group.includes(filter)&&!v.src.includes(filter)&&!(filter==='课件'&&v.slides)||!query.every(t=>s.includes(t)))continue;
  const g=(isAll?(C[v.c]?.short||'综合')+' · ':'')+v.group;
  if(!groups.has(g))groups.set(g,[]);
  groups.get(g).push(k)
 }
 $('#found').innerHTML=[...groups].sort(([x],[y])=>x.localeCompare(y,'zh')).map(([t,keys])=>{
 let unique=new Map(),rows=[];
 for(let k of keys.sort((x,y)=>F[x].nice.localeCompare(F[y].nice,'zh',{numeric:true}))){
  const v=F[k],label=v.stack||v.nice,id=v.stack?'gallery:'+label:label;
  if(v.stack&&unique.has(id))continue;
  let n=(unique.get(id)||0)+1;unique.set(id,n);
  let text=n>1?label+(v.ext.startsWith('doc')?'（可编辑）':v.ext==='pdf'&&F[keys.find(x=>F[x].nice===label)].ext!=='pdf'?'（阅读版）':'（版本 '+n+'）'):label;
  rows.push(fileRow('file/'+(isAll?'0':a)+'/'+j+'/'+k+'/'+(isAll?'all':'f'),k,1,text,!!v.stack))
 }
 return `<section class="set"><h2>${esc(t)}</h2>${rows.join('')}</section>`
 }).join('')||'<p>没有匹配的资料。</p>'
}



let reader=null;
function closeTools(){
 cancelAnimationFrame(scrollTick);scrollTick=0
 document.querySelectorAll('dialog').forEach(d=>d.remove());
 reader=null
}
const actBtn=(act,name,ico,more='')=>`<button type="button" data-act="${act}" title="${name}" aria-label="${name}" ${more}>${I(ico,22)}</button>`;
function openReader(a,j,slot,from){
 const isChap=kind==='r',x=C[a]?.chap[j],i=+slot;
 const [k,entry,old]=isChap?x.read[i]:[slot,1,''],f=F[k];
 const group=isChap?x.sets.flatMap(s=>s[1]).find(([n,ids])=>ids.includes(i)):null;
 const title=from==="408"?old:group?.[0]||f.stack||f.nice;
 let back=isChap?'c/'+a+'/'+j:from==='all'?'all':(from||'f')+'/'+a+'/'+j;
 if(from==='408')back='q/'+a+'/'+j+'/408';
 let alt=isChap?x.title:from==='all'?'全部资料':from==='p'?'历年试卷与答案':'全科资料';
 const gallery=f.stack?(group?group[1].map(ix=>x.read[ix][0]):Object.keys(F).filter(t=>F[t].c===f.c&&F[t].group===f.group&&F[t].stack===f.stack).sort((u,v)=>(F[u].ord-F[v].ord)||F[u].nice.localeCompare(F[v].nice,'zh',{numeric:true}))):[];
 let scan=!FOLIO[k]&&!!FORMAT[k],photo=pic(f),key=f.previewKey||k;
 let N=gallery.length||FORMAT[key]?.length||1;
 let start=gallery.length?Math.max(1,gallery.indexOf(k)+1):entry;
 let mode=scan?(f.slides?'one':'long'):photo?'one':'text';
 if(photo&&N===1&&/导图|笔记/.test(f.group))mode='image';
 let dest=saved.get(route);
 let p=Math.min(N,Math.max(1,from==="408"?start:dest?.n||storedPage(route)||start));
 if(dest?.mode&&scan)mode=dest.mode;
 const book=scan&&!f.slides&&N>1;
 reader={key,k,entry:start,book,chapter:isChap,trail:dest?.trail?.slice()||[],gallery,N,p,title,back,alt,scan,photo,mode,zoom:false};
 document.title=title+' · '+(C[f.c]?.short||'复习资料');
 const flip=(scan||photo)&&N>1;
 return `<div class="reading"><header class="tools">
 <div class="leave">${link(back,I('back',21)+'<span>返回</span>','previous')}
 ${flip?actBtn('index','浏览各页','grid'):''}</div>
 <div class="readerName">${esc(title)}</div>
 ${book?'<button type="button" data-act="rewind" class="rewind" hidden></button>':''}
 ${flip?`<div class="pager">${actBtn('prev','上一页','prev')}<span><input id="num" inputmode="numeric" aria-label="跳到页码" value="${p}" maxlength="5" style="width:${Math.max(2,String(N).length)+.75}ch"> / ${N}</span>${actBtn('next','下一页','next')}</div>`:''}
 <div class="toolsEnd">${scan&&N>1?actBtn('mode','连续阅读','pages'):''}${scan||photo?actBtn('zoom','放大','zoom'):''}<a id="original" aria-label="打开原件" title="打开原件" href="${esc(file(gallery[p-1]||k,gallery.length?1:p))}" target="_blank" rel="noopener">${I('out',21)}</a></div></header>
 <div id="surface" data-mode="${mode}">${mode==='text'?(f.ext==='mp4'?`<video controls playsinline preload="metadata" src="${esc(file(k))}"></video>`:flow(k,entry,a,j)):''}</div></div>`
}
function storedPage(s){
 try{return Number(sessionStorage.getItem('book5:'+s))||0}catch{return 0}
}
function imageURL(n){return reader.photo?src(reader.gallery[n-1]||reader.k):src(reader.key,n)}
// A book can have hundreds of pages. Use the same point in the viewport in
// both scroll directions, even when two sheets are visible at the same time.
let scrollTick=0
function readScroll(){
 const r=reader
 if(!r||r.mode!=='long'||r.aligned===scrollY)return
 r.aligned=null
 const sheets=r.sheets
 if(!sheets?.length)return
 const bar=$('.tools').offsetHeight
 const line=bar+Math.min((innerHeight-bar)*.4,sheets[0].clientWidth*.7)
 let lo=0,hi=sheets.length-1
 while(lo<hi){
  const mid=(lo+hi)>>1
  if(sheets[mid].getBoundingClientRect().bottom+7<line)lo=mid+1
  else hi=mid
 }
 const page=scrollY<=1?1:scrollY+innerHeight>=document.documentElement.scrollHeight-1?r.N:lo+1
 if(page!==r.p){r.p=page;infoBar()}
}
window.addEventListener('scroll',()=>{
 if(reader?.mode!=='long'||scrollTick)return
 scrollTick=requestAnimationFrame(()=>{scrollTick=0;readScroll()})
},{passive:true})
function placeInBook(r,offset=0){
 const img=r.sheets?.[r.p-1]
 if(!img)return
 const bounds=img.getBoundingClientRect()
 const y=scrollY+bounds.top-$('.tools').offsetHeight-10+offset*bounds.height
 window.scrollTo({top:Math.max(0,y),behavior:'instant'})
 r.aligned=scrollY
}
function readingOffset(r){
 if(r.mode!=='long')return 0
 const bounds=r.sheets?.[r.p-1]?.getBoundingClientRect()
 return bounds?.height?($('.tools').offsetHeight+10-bounds.top)/bounds.height:0
}
function sizeBook(r){
 // Keep the final sheet reachable at the same top position on tall screens.
 const last=r.sheets[r.N-1]
 last.parentElement.style.paddingBottom=Math.max(0,innerHeight-$('.tools').offsetHeight-last.offsetHeight-80)+'px'
}
window.addEventListener('resize',()=>{
 if(reader?.mode!=='long'||!reader.sheets)return
 const r=reader
 sizeBook(r)
 if(r.width!==innerWidth){r.width=innerWidth;placeInBook(r)}
})
function returnPoint(r){
 if(!r?.book)return null
 const point=r.trail.at(-1)
 if(point&&point.p!==r.p)return point
 return r.chapter && r.entry!==r.p ? {p:r.entry,offset:0}:null
}
function jumpInBook(n){
 const r=reader
 if(!r)return
 const to=Math.min(r.N,Math.max(1,Math.round(n)||r.p))
 if(r.book&&to!==r.p){
  r.trail.push({p:r.p,offset:readingOffset(r)})
  if(r.trail.length>20)r.trail.shift()
 }
 turn(to)
}
function rewindBook(){
 const r=reader,point=returnPoint(r)
 if(!point)return
 if(point===r.trail.at(-1))r.trail.pop()
 else r.trail.length=0
 turn(point.p)
 if(r.mode==='long'&&point.offset)placeInBook(r,point.offset)
}
function showReturnPoint(r){
 const button=$('.tools .rewind')
 if(!button)return
 const point=returnPoint(r)
 button.hidden=!point
 if(point)button.textContent='回到第 '+point.p+' 页'
}

function infoBar(){
 let r=reader;if(!r)return;
 showReturnPoint(r);
 if($('#num')&&document.activeElement!==$('#num'))$('#num').value=r.p;
 for(let [id,disabled] of [['prev',r.p<=1],['next',r.p>=r.N]]){
 const b=$('[data-act="'+id+'"]');if(b)b.disabled=disabled
 }
 const original=$('#original');if(original)original.href=file(r.gallery[r.p-1]||r.k,r.gallery.length?1:r.p);
 const swap=$('[data-act="mode"]');if(swap){let t=r.mode==='one'?'连续阅读':'单页阅读';swap.title=t;swap.setAttribute('aria-label',t);swap.innerHTML=I(r.mode==='one'?'pages':'deck',21)}
 const z=$('[data-act="zoom"]');if(z){let t=r.zoom?'适合窗口':'放大';z.title=t;z.setAttribute('aria-label',t);z.innerHTML=I(r.zoom?'fit':'zoom',21)}
 try{sessionStorage.setItem('book5:'+route,String(r.p))}catch{}
}
function turn(n,animate=true){
 const r=reader;if(!r)return;
 let from=r.p;r.p=Math.max(1,Math.min(Math.round(n)||from,r.N));infoBar();
 const s=$('#surface');
 if(r.mode==='long'){placeInBook(r);return}
 if(r.mode!=='one'&&r.mode!=='image')return;
 if(r.zoom)zoomRead(false);
 const url=imageURL(r.p);
 let im=new Image();im.alt=r.title+' · 第 '+r.p+' 页';im.draggable=false;im.className='single';im.src=url;
 s.replaceChildren(im);s.scrollTo(0,0);
 if(animate&&!reduced.matches&&from!==r.p)im.animate([{opacity:.7,transform:'translateX('+Math.sign(r.p-from)*10+'px)'},{opacity:1,transform:'none'}],{duration:155,easing:'ease-out'});
 for(let n of [r.p+1,r.p-1])if(n>=1&&n<=r.N){let next=new Image();next.src=imageURL(n)}
}
function setupReader(state){
 let r=reader,s=$('#surface');if(!r)return;
 cancelAnimationFrame(scrollTick);scrollTick=0;r.sheets=null;s.dataset.mode=r.mode;r.zoom=false;s.classList.remove('big');
 if(r.mode==='text'){
  let node=$('#sheet'+r.entry);
  if(state)window.scrollTo(0,state.top);else if(node&&r.entry>1)window.scrollTo(0,Math.max(0,node.getBoundingClientRect().top+scrollY-$('.tools').offsetHeight-10));return
 }
 if(r.mode==='long'){
  s.innerHTML=`<div class="scans">${FORMAT[r.key].map(([w,h],idx)=>`<img class="scan" style="aspect-ratio:${w}/${h}" id="sheet${idx+1}" data-n="${idx+1}" width="${w}" height="${h}" loading="${idx+1===r.p?'eager':'lazy'}" alt="第 ${idx+1} 页" src="${src(r.key,idx+1)}">`).join('')}</div>`;
  r.sheets=$$('.scan',s);r.width=innerWidth
  sizeBook(r)
  placeInBook(r,state?.mode==='long'&&variant!=='408'?state.offset:0)
  infoBar()
 }else{
  window.scrollTo(0,0);turn(r.p,false)
 }
}
function zoomRead(on,x,y){
 const r=reader,s=$('#surface');if(!r)return;
 if(r.mode==='long'){let el=$('#sheet'+r.p);if(el)showZoom(el,x||innerWidth/2,y||innerHeight/2);return}
 let im=$('img',s);if(!im)return;
 let b=im.getBoundingClientRect(),box=s.getBoundingClientRect();
 let fx=x?(x-b.x)/b.width:.5,fy=y?(y-b.y)/b.height:.5;
 r.zoom=on;s.classList.toggle('big',on);
 if(on){s.scrollLeft=fx*im.clientWidth-(x?x-box.x:box.width/2);s.scrollTop=fy*im.clientHeight-(y?y-box.y:box.height/2)}
 else s.scrollTo(0,0);infoBar()
}
function showQuestionImage(image){
 const stage=document.createElement('dialog')
 stage.className='questionPreview'
 stage.setAttribute('aria-label',image.alt||'题目大图')
 stage.innerHTML=actBtn('dismiss','关闭大图','cross')
 const copy=document.createElement('img')
 const bounds=image.getBoundingClientRect()
 const w=image.naturalWidth||Number(image.getAttribute('width'))
 const h=image.naturalHeight||Number(image.getAttribute('height'))
 copy.alt=image.alt
 copy.width=w
 copy.height=h
 copy.src=image.currentSrc||image.src
 stage.style.setProperty('--ratio',String(w/h))
 stage.style.setProperty('--limit',Math.max(w*1.15,bounds.width*1.7)+'px')
 const frame=document.createElement('div')
 frame.append(copy)
 stage.append(frame)
 stage.addEventListener('click',()=>stage.close())
 stage.onclose=()=>stage.remove()
 document.body.append(stage)
 stage.showModal()
 // Offer extra magnification only if fitting the whole image leaves small text.
 if(innerWidth<=700||copy.clientWidth<bounds.width*1.12){
  const more=document.createElement('button')
  more.type='button'
  more.className='detailZoom'
  function label(big){
   more.innerHTML=I(big?'fit':'zoom',20)
   more.title=big?'查看整题':'放大细节'
   more.setAttribute('aria-label',more.title)
  }
  label(false)
  more.onclick=e=>{
   e.stopPropagation()
   label(frame.classList.toggle('detail'))
   frame.scrollTo(0,0)
  }
  stage.append(more)
 }
 if(!reduced.matches){
  const box=copy.getBoundingClientRect()
  const x=bounds.left+bounds.width/2-innerWidth/2
  const y=bounds.top+bounds.height/2-innerHeight/2
  const scale=Math.min(1,bounds.width/box.width)
  stage.animate([{opacity:.7,transform:'translate('+x+'px,'+y+'px) scale('+scale+')'},
   {opacity:1,transform:'none'}],{duration:190,easing:'cubic-bezier(.2,.72,.16,1)'})
 }
}

function showZoom(image,x,y){
 if(image.closest('.exercise'))return showQuestionImage(image)
 const stage=document.createElement('dialog');
 stage.className='zoom';stage.innerHTML=actBtn('dismiss','关闭大图','cross')+'<div><img alt="原图"></div>';
 const r=image.getBoundingClientRect(),el=$('div',stage),target=$('img',stage);
 target.onload=()=>{el.scrollLeft=(x-r.left)/r.width*target.width-x;el.scrollTop=(y-r.top)/r.height*target.height-y};
 target.src=image.currentSrc||image.src;stage.onclick=()=>stage.close();stage.onclose=()=>stage.remove();document.body.appendChild(stage);stage.showModal()
}
function thumbs(){
 const d=document.createElement('dialog'),r=reader;
 d.className='thumbs';d.setAttribute('aria-label','浏览各页');
 const rewind=$('.tools .rewind')
 const shortcut=rewind&&!rewind.hidden?rewind.outerHTML:''
 d.innerHTML=`<header>${shortcut}<strong>${esc(r.title)}</strong>${actBtn('dismiss','关闭缩略图','cross')}</header><div>${Array.from({length:r.N},(_,i)=>`<button class="${i+1===r.p?'now':''}" data-pick="${i+1}"><img loading="lazy" alt="" src="${esc(imageURL(i+1))}">${i+1}</button>`).join('')}</div>`;
 document.body.appendChild(d);d.onclose=()=>d.remove();d.showModal();$('.now',d).scrollIntoView({block:'center'});d.addEventListener('click',e=>{if(e.target===d)d.close()})
}
let touch=null,lastWheel=0,wheelDelta=0;
document.addEventListener('touchstart',e=>{
 touch=reader&&!reader.zoom&&e.target.closest('#surface')&&e.touches.length===1?e.touches[0]:null
},{passive:true});
document.addEventListener('touchend',e=>{
 if(!touch||!reader||reader.zoom||reader.mode!=='one'||window.visualViewport?.scale>1.02)return;
 let t=e.changedTouches[0],dx=touch.clientX-t.clientX,dy=touch.clientY-t.clientY;touch=null;
 if(Math.abs(dx)>44&&Math.abs(dx)>Math.abs(dy)*1.4){e.preventDefault();turn(reader.p+Math.sign(dx))}
},{passive:false});
document.addEventListener('wheel',e=>{
 if(!reader||reader.mode!=='one'||reader.zoom||reader.N<=1||e.ctrlKey||!e.target.closest('#surface')||$('dialog[open]'))return;
 e.preventDefault();let ts=performance.now(),dt=ts-lastWheel;lastWheel=ts;
 if(dt>160)wheelDelta=0;if(wheelDelta===null)return;
 wheelDelta+=(Math.abs(e.deltaY)>=Math.abs(e.deltaX)?e.deltaY:e.deltaX)*(e.deltaMode?36:1);
 if(Math.abs(wheelDelta)>36){turn(reader.p+Math.sign(wheelDelta));wheelDelta=null}
},{passive:false});
document.addEventListener('click',e=>{
 let action=e.target.closest('[data-act]')?.dataset.act;
 if(action==='dismiss'){$('dialog[open]')?.close();return}
 if(!reader)return;
 if(action==='rewind'){$('dialog.thumbs[open]')?.close();rewindBook();return}
 if(e.target.closest('[data-pick]')){let n=+e.target.closest('[data-pick]').dataset.pick;$('dialog[open]').close();jumpInBook(n);return}
 if(action==='prev'||action==='next'){readScroll();turn(reader.p+(action==='prev'?-1:1))}
 if(action==='index')thumbs();
 if(action==='mode'){reader.mode=reader.mode==='one'?'long':'one';setupReader()}
 if(action==='zoom')zoomRead(!reader.zoom);
 if(e.target.matches('.single')){
  if(reader.mode==='image'||reader.zoom||reader.N===1)zoomRead(!reader.zoom,e.clientX,e.clientY);
  else turn(reader.p+(e.clientX<innerWidth*.35?-1:1))
 }
 if(e.target.matches('.scan'))showZoom(e.target,e.clientX,e.clientY)
});
document.addEventListener('dblclick',e=>{if(e.target.id==='num')e.target.select()});
document.addEventListener('focusin',e=>{if(e.target.id==='num')e.target.select()});
document.addEventListener('focusout',e=>{if(e.target.id==='num'&&reader)e.target.value=reader.p});
document.addEventListener('keydown',e=>{
 if($('dialog[open]')||e.ctrlKey||e.metaKey||e.altKey)return;
 if((e.key==='Enter'||e.key===' ')&&e.target.matches('.exercise img.figure')){
  e.preventDefault();if(!e.repeat)showQuestionImage(e.target);return
 }
 if(e.target.id==='num'){
  if(e.key==='Enter'){e.preventDefault();let n=Number(e.target.value);e.target.blur();if(Number.isInteger(n)&&n>0)jumpInBook(n)}
  if(e.key==='Escape')e.target.blur();return
 }
 if(e.target.matches('input,textarea,select'))return;
 if(e.key==='Escape'&&!e.repeat){
  if(reader?.zoom){zoomRead(false);return}
  const dest=reader?.back||$('.previous')?.dataset.route;
  if(dest&&dest!=='home')leave(dest);
  else if(['v','q'].includes(kind))go('c/'+a+'/'+j);
  return
 }
 if(!reader||!['one','long'].includes(reader.mode)||reader.zoom)return;
 const moves={ArrowLeft:-1,ArrowRight:1};
 if(reader.mode==='one')Object.assign(moves,{ArrowUp:-1,ArrowDown:1,PageUp:-1,PageDown:1,Home:-reader.N,End:reader.N,' ':e.shiftKey?-1:1});
 if(moves[e.key]!=null&&!(e.key===' '&&e.target.matches('button'))){
  e.preventDefault();readScroll()
  const n=reader.p+moves[e.key]
  if(e.key==='Home'||e.key==='End')jumpInBook(n);else turn(n)
 }
});



let route='',a=0,j=0,kind='',slot='',variant='',depth=0;
let fading,navEffect;
const saved=new Map(),reduced=matchMedia('(prefers-reduced-motion: reduce)');
history.scrollRestoration='manual';
function snapshot(){
 if(!route)return;
 readScroll()
 saved.set(route,{trail:reader?.trail?.slice(),offset:reader?readingOffset(reader):0,top:scrollY,opened:$$('details').map(x=>x.open),term:$('#term')?.value,filter:$('.filters .on')?.dataset.filter,n:reader?.p,mode:reader?.mode})
}
function leave(to){
 if(history.state?.from===to){history.back();return}
 snapshot();history.replaceState({to,depth,from:history.state?.from},'','#'+to);render(to,true)
}
function go(to){
 if(to===route)return;
 const parts=to.split('/'),same=Number(parts[1])===a&&Number(parts[2])===j;
 const swap=same&&['v','q'].includes(kind)&&['c','v','q'].includes(parts[0]);
 if(swap){
  if(history.state?.from===to){history.back();return}
  snapshot();history.replaceState({to,depth,from:history.state?.from},'','#'+to);render(to);return
 }
 if(history.state?.from===to){history.back();return}
 snapshot();const from=route;
 history.pushState({to,from,depth:++depth},'','#'+to);render(to)
}
function render(to,reverse=false){
 clearTimeout(waitTimer)
 pending=''
 if(waitForData(to)){
  closeTools()
  const [,course,chapter]=to.split('/')
  const back=C[course]?.chap[chapter]?'c/'+course+'/'+chapter:'home'
  pending=route=to
  kind='loading';document.body.dataset.kind=kind
  nav.innerHTML=link(back,I('back')+'返回','previous homeback')
  page.className=''
  page.replaceChildren(startup)
  updateNotice()
  return
 }

 let previous=kind,oldA=a,oldJ=j,oldRoute=route;
 if(to==='plan')to='home';
 const startBox=$('.sections .active')?.getBoundingClientRect();
 const bv=$('.book'+(oldA||to.split('/')[1]))?.getBoundingClientRect();
 closeTools();
 [kind,a,j,slot,variant]=to.split('/');a=Number(a)||0;j=Number(j)||0;
 route=to;document.body.dataset.kind=kind;
 let state=saved.get(to),body='';
 const local=C[a],x=local?.chap[j],reading=kind==='r'||kind==='file',remain=a===oldA&&!!a&&!reading&&!!$('aside');
 document.title=(x?local.short+' · '+x.title:kind==='all'?'全部资料':'期末复习资料');
 if(kind==='home')home();
 else{
  nav.innerHTML=reading?'':local?mobile(a,j,kind):link('home',I('back')+'全部科目','homeback');
  if(kind==='all'||kind==='f')body=collection(a,j,kind==='all');
  if(['c','v','q'].includes(kind)&&x)body=chapter(a,j,kind,slot);
  if(kind==='p'&&x)body=papers(a,j);
  if(kind==='paper'&&x)body=full(a,j,slot);
  if(kind==='fav'&&x)body=window.questionFavorites.page(a,j);
  if(reading)body=openReader(a,j,slot,variant);
  if(!body)throw Error('未找到对应资料');
  page.className=reading?'viewer':local?'split':'standalone';
  if(remain){
   const temp=document.createElement('div');temp.innerHTML=side(a,j,kind);
   const source=$$('a',temp);$$('aside a').forEach((b,i)=>{b.className=source[i].className;b.href=source[i].href;b.dataset.route=source[i].dataset.route});
   $('#focus').innerHTML=body;
  }else page.innerHTML=(local&&!reading?side(a,j,kind):'')+`<div id="focus">${body}</div>`;
  if($('#term')){
   if(state){$('#term').value=state.term||'';$$('.filters button').forEach(b=>b.classList.toggle('on',b.dataset.filter===(state.filter||'')))}
   findFiles()
  }
 }
 if(['q','paper','fav'].includes(kind))window.questionFavorites?.mount();
 const holder=$('#focus')||$('.shelf');
 if(state?.opened)$$('details').forEach((s,i)=>{if(state.opened[i]!==undefined)s.open=state.opened[i]});
 window.scrollTo({top:state?.top||0,behavior:'instant'});
 if(reading)setupReader(state);
 const active=$('aside .active'),endBox=active?.getBoundingClientRect();
 if(previous&&!reduced.matches){
  fading?.cancel();navEffect?.cancel();
  const edge=remain?0:reverse?-1:1;
  fading=(reading?$('#surface'):holder).animate([{opacity:.36,transform:'translate('+edge*9+'px,'+(edge===0?5:0)+'px)'},{opacity:1,transform:'none'}],{duration:remain?180:220,easing:'cubic-bezier(.2,.76,.2,1)'});
  if(remain&&startBox&&endBox&&endBox.height&&startBox.height&&startBox.y!==endBox.y){
   const strip=document.createElement('div');strip.className='slide';document.body.appendChild(strip);
   Object.assign(strip.style,{top:endBox.y+'px',left:endBox.x+'px',width:endBox.width+'px',height:endBox.height+'px'});
   active.style.background='none';
   navEffect=strip.animate([{transform:'translateY('+(startBox.top-endBox.top)+'px)',opacity:.95},{transform:'translateY(0)',opacity:.2}],{duration:245,easing:'cubic-bezier(.16,.72,.14,1)'});
   navEffect.onfinish=navEffect.oncancel=()=>{strip.remove();active.style.background=''}
  }
  const target=$('.book'+(a||oldA)),dest=target?.getBoundingClientRect();
  if((previous==='home'||kind==='home')&&bv?.width&&dest?.width){
   const item=document.createElement('span');item.className='travel';item.innerHTML=cover(a||oldA);document.body.appendChild(item);
   const scale=r=>`translate(${r.x}px,${r.y}px) scale(${r.width/188},${r.height/239})`;
   const move=item.animate([{transform:scale(bv)},{transform:scale(dest)}],{duration:350,easing:'cubic-bezier(.22,.78,.16,1)'});
   target.style.opacity='0';move.onfinish=move.oncancel=()=>{item.remove();target.style.opacity=''}
  }
 }
 if(active&&endBox?.height&&endBox.bottom>innerHeight-12)$('aside').scrollTop+=endBox.bottom-innerHeight+20;
 if(active&&endBox?.height&&endBox.top<0)$('aside').scrollTop+=endBox.top-12;
}
document.addEventListener('click',e=>{
 const l=e.target.closest('[data-route]');
 if(l&&!e.altKey&&!e.shiftKey&&!e.metaKey&&!e.ctrlKey&&e.button===0){
  e.preventDefault();
  if(l.classList.contains('previous'))leave(l.dataset.route);else go(l.dataset.route);return
 }
 const tag=e.target.closest('[data-filter]');if(tag){$$('.filters button').forEach(a=>a.classList.toggle('on',a===tag));findFiles();return}
 const image=e.target.closest('.figure');if(image)showZoom(image,e.clientX,e.clientY)
});
document.addEventListener('input',e=>{if(e.target.id==='term')findFiles()});
document.addEventListener('change',e=>{if(e.target.id==='sections')go(e.target.value)});
window.addEventListener('popstate',e=>{
 snapshot();const d=e.state?.depth||0;render(e.state?.to||location.hash.slice(1)||start,d<depth);depth=d
});
function init(){
 const desired=location.hash.slice(1)||start;
 const prior=history.state;depth=prior?.depth||0;
 try{render(desired)}catch(e){
  console.warn('资料位置无法读取',e);
  const subj=Number(desired.split('/')[1]),ch=+desired.split('/')[2];
  if(C[subj])render('c/'+subj+'/'+(C[subj].chap[ch]?ch:0));else render('all')
 }
 history.replaceState({to:route,depth,from:prior?.from},'')
}
init();
