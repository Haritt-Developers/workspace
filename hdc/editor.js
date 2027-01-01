/* Full page contract editor. Works on the builder's own data (B.secs, B.vars, B.roles), so Review, Save draft and Send stay the same. */
(function(){
const esc=s=>String(s==null?"":s).replace(/[&<>"]/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;"}[c]));
const CSS=`:host{all:initial}*{box-sizing:border-box;margin:0;padding:0}
.ed{position:fixed;inset:0;z-index:2147483000;display:flex;flex-direction:column;background:var(--soft,#F4F3F0);color:var(--txt,#15130F);font:13px/1.45 Inter,system-ui,sans-serif}
button,input,select{font:inherit;color:inherit}button{cursor:pointer;border:1px solid var(--line,#E4E1DA);background:var(--card,#fff);border-radius:9px;padding:7px 12px;font-weight:600;white-space:nowrap;transition:background .15s,border-color .15s}button:hover{border-color:#E8461F}button:disabled{opacity:.4;cursor:default}
button.pri{background:#E8461F;border-color:#E8461F;color:#fff}
.top,.tools{display:flex;align-items:center;gap:8px;padding:8px 14px;background:var(--card,#fff);border-bottom:1px solid var(--line,#E4E1DA)}.tools{overflow-x:auto}.tools i{width:1px;align-self:stretch;background:var(--line,#E4E1DA);flex:none}
.ttl{flex:1;min-width:0}.ttl b{display:block;font-size:14.5px;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}.ttl span{color:var(--mut,#6E6A63);font-size:11.5px}
.main{flex:1;display:grid;grid-template-columns:290px minmax(0,1fr) 290px;min-height:0}
.side{overflow:auto;background:var(--card,#fff);padding:14px;overscroll-behavior:contain}.side.l{border-right:1px solid var(--line,#E4E1DA)}.side.r{border-left:1px solid var(--line,#E4E1DA)}
.side h4{font-size:13.5px;margin-bottom:2px}.side .hint{color:var(--mut,#6E6A63);font-size:11.5px;margin-bottom:10px}
details{border-top:1px solid var(--line,#E4E1DA)}summary{cursor:pointer;padding:10px 0;font-weight:600;display:flex;gap:8px;justify-content:space-between}summary small{color:var(--mut,#6E6A63);font-weight:400}
label.pt{display:flex;gap:8px;padding:5px 0;cursor:pointer;font-size:12.5px}label.pt input{accent-color:#E8461F;margin-top:3px;flex:none}
label.f{display:block;font-size:11.5px;font-weight:600;color:var(--mut,#6E6A63);margin:10px 0 4px}
.side input[type=text],.side select{width:100%;border:1px solid var(--line,#E4E1DA);background:var(--field,var(--card,#fff));border-radius:8px;padding:8px 10px}
.desk{overflow:auto;padding:22px;overscroll-behavior:contain}.page{width:100%;max-width:794px;margin:0 auto;box-shadow:0 3px 18px rgba(0,0,0,.16);background:#fff}
[contenteditable=true]{outline:0;border-radius:4px;min-width:20px}[contenteditable=true]:hover{background:#FFF6F2}[contenteditable=true]:focus{background:#FFF1EA;box-shadow:0 0 0 1px #F3B49D}
.v2 [data-ph]:empty::before{content:attr(data-ph);color:#b0aaa0}.v2 .sec span[contenteditable]{flex:1}
.v2 .tk{background:#FDEBE3;border-radius:3px;padding:0 3px}
.tabs{display:none}
.page .v2 .bd{padding-left:58px;padding-right:58px}
.page .xs{position:relative}.page .row,.page .sec{position:relative;align-items:flex-start}.page .sec{align-items:center}
.page button.dh{position:absolute;left:-30px;top:1px;width:24px;height:22px;padding:0;border:0;background:none;color:#b0aaa0;cursor:grab;touch-action:none;font-size:14px;line-height:22px}
.page button.ic,.side button.ic{flex:none;width:24px;height:22px;padding:0;border:1px solid transparent;border-radius:6px;background:none;color:#8a847a;font-size:12px;line-height:20px}
.page button.ic:hover{border-color:#E8461F;color:#E8461F}.page .row>.ic{margin-left:6px}.page .acts{display:flex;gap:2px;margin-left:8px}
.page .row>.ic,.page .row>.dh,.page .sec>.dh,.page .acts{opacity:0;transition:opacity .12s}.page .row:hover>*,.page .sec:hover>*,.page .row:focus-within>*,.page .xs:focus-within .sec>*{opacity:1}
.page button.add,.side button.add{display:block;border:1px dashed #E4C3B5;background:none;color:#C93A15;font-size:11.5px;padding:4px 12px;margin:5px 0 0 46px;border-radius:7px}
.page button.add.big{width:100%;margin:18px 0 0;padding:9px}
.page .sel{display:none;margin:3px 8px 0 0;accent-color:#E8461F}.picking .page .sel{display:block}
.dragging{opacity:.35}.drop-line{position:fixed;height:3px;background:#E8461F;border-radius:3px;pointer-events:none;z-index:2147483001}
.side .ol{display:flex;gap:4px;align-items:flex-start}.side .ol>button.dh{border:0;background:none;color:#b0aaa0;cursor:grab;touch-action:none;padding:9px 2px 0;font-size:13px}.side .ol>details{flex:1;min-width:0}
.side button.add{margin:6px 0 0;width:100%;text-align:left}
@media(hover:none){.page .row>.ic,.page .row>.dh,.page .sec>.dh,.page .acts{opacity:1}}
@media(max-width:600px){.page .v2 .bd{padding-left:34px;padding-right:10px}.page button.dh{left:-28px}.page .acts{gap:0}.page button.add{margin-left:30px}}
@media(max-width:1000px){.main{grid-template-columns:1fr}.side,.desk{display:none;border:0}.ed[data-tab=p] .side.l,.ed[data-tab=d] .side.r,.ed[data-tab=g] .desk{display:block}.desk{padding:8px}.tabs{display:grid;grid-template-columns:repeat(3,1fr);gap:6px;padding:8px;background:var(--card,#fff);border-top:1px solid var(--line,#E4E1DA)}.tabs button.on{background:#E8461F;color:#fff;border-color:#E8461F}}
/* phones: one line on top, clear of the clock and the home bar; fields at 16px so the iPhone does not zoom; controls only beside the line being typed */
@media(max-width:820px){.ed{font-size:14px}button{border-radius:99px;min-height:40px}
.top{padding:calc(8px + env(safe-area-inset-top,0px)) 10px 8px;gap:6px}.top [data-a=back]{width:40px;padding:0;font-size:0;flex:none}.top [data-a=back]::before{content:"←";font-size:18px}.top button{padding:0 13px}.ttl b{font-size:15px}.ttl span{display:block;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}
.w{display:none}
.tools{padding:6px 10px;scrollbar-width:none;touch-action:pan-x;-webkit-mask-image:linear-gradient(90deg,#000 88%,transparent);mask-image:linear-gradient(90deg,#000 88%,transparent)}.tools::after{content:"";flex:none;width:40px}.tools button{flex:none;min-width:40px}
.tabs{padding:8px 10px calc(8px + env(safe-area-inset-bottom,0px))}
.side input[type=text],.side select{font-size:16px;min-height:44px;border-radius:12px}label.pt{font-size:14.5px;padding:9px 0;gap:10px}label.pt input,.page .sel{width:20px;height:20px}summary{min-height:44px;align-items:center}.side button.add,.page button.add{min-height:40px;font-size:13px}
[contenteditable=true]{-webkit-user-select:text;user-select:text}.page [contenteditable=true]:focus{font-size:16px}
.page button.dh{height:36px;top:-6px}.side .ol>button.dh{min-width:34px}
.page button.ic{width:36px;height:36px;min-height:36px;font-size:15px}.page .row>.ic{display:none;margin:-6px 0 0 4px}.page .row:focus-within>.ic{display:block}
.page .sec .acts{display:none}.page .xs:focus-within .sec{flex-wrap:wrap}.page .xs:focus-within .sec .acts{display:flex;width:100%;justify-content:flex-end}}`;

function open(o){
  const B=o.B,tpl=o.tpl;
  const host=document.createElement("div");host.id="hd-editor";
  const cs=getComputedStyle(o.themeFrom);["--card","--soft","--txt","--mut","--line","--field"].forEach(k=>{const v=cs.getPropertyValue(k);if(v)host.style.setProperty(k,v.trim())});
  const root=host.attachShadow({mode:"open"});document.body.appendChild(host);
  const prevOverflow=document.documentElement.style.overflow;document.documentElement.style.overflow="hidden";
  root.innerHTML=`<style>${CSS}</style><div class="ed" data-tab="g">
  <div class="top"><button data-a="back">← Back</button><div class="ttl"><b></b><span>${matchMedia("(max-width:820px)").matches?"Tap a line to type":"Type on the page. Drag ⠿ to move. Enter makes a new point."}</span></div><button data-a="save">Save<span class="w"> draft</span></button><button class="pri" data-a="review">Review<span class="w"> and send</span> →</button></div>
  <div class="tools"><button data-a="def" hidden>★ Save as default</button><button data-a="undo" title="Undo">↶</button><button data-a="redo" title="Redo">↷</button><i></i><button data-a="bold" title="Bold"><b>B</b></button><i></i><button data-a="head">+ Heading</button><button data-a="point">+ Point</button><button data-a="text">+ Text</button><i></i><button data-a="up" title="Move up">↑</button><button data-a="down" title="Move down">↓</button><button data-a="del">✕ Delete</button><i></i><button data-a="pick">☐ Select many</button><button data-a="wipe" hidden>Delete selected</button></div>
  <div class="main"><aside class="side l"></aside><div class="desk"><div class="page"></div></div><aside class="side r"></aside></div>
  <div class="tabs"><button data-t="p">Points</button><button data-t="g" class="on">Page</button><button data-t="d">Details</button></div></div>`;
  const $=q=>root.querySelector(q),ed=$(".ed"),page=$(".page");
  let cur=null,last="",past=[],next=[];
  const openSecs=new Set([0]);

  /* ---- history ---- */
  const snap=()=>JSON.stringify({s:B.secs,v:B.vars,t:B.title,r:B.readText||""});
  const mark=()=>{const n=snap();if(n!==last){if(last)past.push(last);last=n;next=[];if(past.length>100)past.shift()}buttons()};
  const restore=j=>{const x=JSON.parse(j);B.secs=x.s;B.vars=x.v;B.title=x.t;B.readText=x.r;last=j;cur=null;all()};
  const undo=()=>{mark();if(!past.length)return;next.push(last);restore(past.pop())};
  const redo=()=>{if(!next.length)return;past.push(last);restore(next.pop())};
  const buttons=()=>{$('[data-a=undo]').disabled=!past.length&&snap()===last;$('[data-a=redo]').disabled=!next.length;["up","down","del"].forEach(a=>$(`[data-a=${a}]`).disabled=!cur)};

  /* ---- text <-> page ---- */
  const labels=()=>{const m={};o.varDefs().forEach(v=>m[v.k]=v.l);return m};
  let L={};
  const toHtml=t=>esc(t).replace(/\{\{(\w+)\}\}/g,(m,k)=>`<span class="tk" contenteditable="false" data-k="${k}">${esc(o.values()[k]||"["+(L[k]||k)+"]")}</span>`).replace(/\*\*(.+?)\*\*/g,"<b>$1</b>");
  const toText=el=>{let s="";el.childNodes.forEach(n=>{if(n.nodeType===3)s+=n.textContent;else if(n.nodeType===1){if(n.dataset.k)s+="{{"+n.dataset.k+"}}";else{const inner=toText(n),bold=/^(B|STRONG)$/.test(n.tagName)||+n.style.fontWeight>=600||n.style.fontWeight==="bold";s+=bold&&inner.trim()?"**"+inner.replace(/\*\*/g,"")+"**":(n.tagName==="BR"?" ":inner)}}});return s.replace(/[\u00a0\n]/g," ")};

  /* ---- page ---- */
  const shown=x=>x.items.some(i=>i.on)||x.open||x.keep;
  function drawPage(){
    const d=o.preview();L=labels();
    page.innerHTML=o.html(Object.assign({},d.DOC,{items:[]}),d.v,d.S);
    const bd=page.querySelector(".bd");let n=0,std=false,h="";
    B.secs.forEach((x,s)=>{if(!shown(x))return;n++;
      if(x.std&&!std){std=true;h+='<div class="std">Standard terms</div>'}
      h+=`<div class="xs" data-sec="${s}"><div class="sec"><button class="dh" data-drag="sec" data-s="${s}" title="Drag section">⠿</button><i>${String(n).padStart(2,"0")}</i><span contenteditable="true" data-s="${s}" data-ph="Heading">${esc(x.h)}</span><div class="acts"><button class="ic" data-x="secup" data-s="${s}" title="Section up">↑</button><button class="ic" data-x="secdown" data-s="${s}" title="Section down">↓</button><button class="ic" data-x="dup" data-s="${s}" title="Duplicate section">⧉</button><button class="ic" data-x="secrm" data-s="${s}" title="Delete section">✕</button></div></div>`;
      if(!x.items.some(i=>i.on))x.items.push({t:"",on:true,own:1});
      let k=0;x.items.forEach((it,i)=>{if(!it.on)return;
        const ctl=`<button class="dh" data-drag="pt" data-s="${s}" data-i="${i}" title="Drag point">⠿</button><input type="checkbox" class="sel" data-s="${s}" data-i="${i}"${picked.has(it)?" checked":""}>`,rm=`<button class="ic" data-x="rm" data-s="${s}" data-i="${i}" title="Delete point">✕</button>`;
        if(it.p)h+=`<div class="row" data-row="${i}" style="display:flex">${ctl}<p class="pp" contenteditable="true" data-s="${s}" data-i="${i}" data-ph="Type text" style="flex:1">${toHtml(it.t)}</p>${rm}</div>`;
        else h+=`<div class="cl row" data-row="${i}">${ctl}<i>${n}.${++k}</i><div contenteditable="true" data-s="${s}" data-i="${i}" data-ph="Type a point, or paste a list">${toHtml(it.t)}</div>${rm}</div>`});
      h+=`<button class="add" data-x="add" data-s="${s}">+ Point</button></div>`});
    h+='<button class="add big" data-x="newsec">+ Heading</button>';
    if(tpl.v2)h+=`<div class="read"><strong>Please read before you sign</strong><div contenteditable="true" data-top="read">${toHtml((B.readText||"").trim()||o.readText)}</div></div>`;
    bd.insertAdjacentHTML("beforeend",h);
    /* Title and opening line are typed on the page; the boxes below them jump to their field. */
    [["h1","title"],[".intro","intro"]].forEach(([q,k])=>{const el=page.querySelector(q);if(el){el.setAttribute("contenteditable","true");el.dataset.top=k}});
    page.querySelectorAll(".meta>div,.tiles>div,.parties>div").forEach(el=>{el.style.cursor="pointer";el.title="Change in Details";el.dataset.jump=(el.querySelector(".k")||{}).textContent||""});
    $(".ttl b").textContent=B.title||"Agreement"}
  const focus=(s,i,end)=>{const el=page.querySelector(i==null?`[contenteditable][data-s="${s}"]:not([data-i])`:`[contenteditable][data-s="${s}"][data-i="${i}"]`);if(!el)return;el.focus();const r=document.createRange();r.selectNodeContents(el);r.collapse(!end);const g=(root.getSelection?root:document).getSelection();g.removeAllRanges();g.addRange(r);el.scrollIntoView({block:"nearest"});cur={s:+el.dataset.s,i:el.dataset.i==null?null:+el.dataset.i};buttons()};

  /* ---- side panels ---- */
  function drawLeft(){
    $(".side.l").innerHTML='<h4>Points</h4><div class="hint">Tick to put a point on the page.</div>'+B.secs.map((x,s)=>{const list=x.items.map((it,i)=>[it,i]).filter(a=>a[0].t.trim());
      return`<div class="ol" data-sec="${s}"><button class="dh" data-drag="sec" data-s="${s}" title="Drag section">⠿</button><details data-d="${s}"${openSecs.has(s)?" open":""}><summary><span>${esc(x.h)}</span><small>${list.filter(a=>a[0].on).length}/${list.length}</small></summary>${list.map(([it,i])=>`<label class="pt"><input type="checkbox" data-s="${s}" data-i="${i}"${it.on?" checked":""}><span>${esc(it.t.replace(/\{\{(\w+)\}\}/g,(m,k)=>o.values()[k]||"["+(L[k]||k)+"]").replace(/\*\*/g,""))}</span></label>`).join("")}</details></div>`}).join("")+missing().map((m,n)=>`<button class="add" data-x="back" data-s="${n}">+ ${esc(m.h)}</button>`).join("")+'<button class="add" data-x="newsec">+ New heading</button>';
    $(".side.l").querySelectorAll("details").forEach(e=>e.ontoggle=()=>openSecs[e.open?"add":"delete"](+e.dataset.d));
    $(".side.l").querySelectorAll("input").forEach(c=>c.onchange=()=>{mark();const x=B.secs[c.dataset.s];x.items[c.dataset.i].on=c.checked;x.items=x.items.filter(i=>i.t.trim());x.keep=x.items.some(i=>i.on);if(!x.keep)x.open=false;mark();drawPage();drawLeft()})}
  function drawRight(){
    const defs=o.varDefs();
    $(".side.r").innerHTML='<h4>Details</h4><div class="hint">Change here, the page changes.</div><label class="f">Title</label><input type="text" data-title value="'+esc(B.title)+'">'+
      defs.filter(v=>v.k!=="intro").map(v=>`<label class="f">${esc(v.l)}</label>`+(v.opts?`<select data-v="${v.k}">${v.opts.map(p=>`<option${B.vars[v.k]===p?" selected":""}>${esc(p)}</option>`).join("")}</select>`:`<input type="text" data-v="${v.k}" value="${esc(B.vars[v.k])}">`)).join("")+
      '<h4 style="margin-top:18px">Who signs</h4>'+B.roles.map((r,n)=>`<label class="f">${esc(r.label)}</label><input type="text" data-r="${n}" data-f="name" placeholder="Name" value="${esc(r.name)}"><input type="text" data-r="${n}" data-f="email" placeholder="Email" value="${esc(r.email)}" style="margin-top:6px"><input type="text" data-r="${n}" data-f="phone" placeholder="Mobile" value="${esc(r.phone)}" style="margin-top:6px">`).join("");
    $(".side.r").querySelectorAll("input,select").forEach(e=>e.onchange=()=>{mark();if(e.dataset.v)B.vars[e.dataset.v]=e.value;else if(e.dataset.f)B.roles[e.dataset.r][e.dataset.f]=e.value.trim();else B.title=e.value;mark();drawPage();drawLeft()})}
  const all=()=>{drawPage();drawLeft();drawRight();buttons()};

  /* ---- typing ---- */
  page.addEventListener("focusin",e=>{if(e.target.closest("[data-top]")){mark();cur=null;buttons();return}const el=e.target.closest("[contenteditable][data-s]");if(!el)return;mark();cur={s:+el.dataset.s,i:el.dataset.i==null?null:+el.dataset.i};buttons()});
  const JUMP={"Project":"[data-v=project_name]","Project manager":'[data-f=name]',"Total fee":"[data-v=fee]","Extra fee":"[data-v=fee]","Monthly fee":"[data-v=monthly]","Advance":"[data-v=advance]","Before live":"[data-v=payment_terms]","Tentative go live":"[data-v=timeline]"};
  page.addEventListener("click",e=>{const el=e.target.closest("[data-jump]");if(!el)return;const q=JUMP[el.dataset.jump]||(/Client/.test(el.dataset.jump)?'[data-r="1"][data-f=name]':/provider/.test(el.dataset.jump)?'[data-r="0"][data-f=name]':null),f=q&&$(".side.r "+q);if(!f)return;ed.dataset.tab="d";root.querySelectorAll("[data-t]").forEach(x=>x.classList.toggle("on",x.dataset.t==="d"));f.scrollIntoView({block:"center"});f.focus()});
  page.addEventListener("input",e=>{const t=e.target.closest("[data-top]");if(t){const k=t.dataset.top,x=toText(t).trim();if(k==="title"){B.title=x;$(".ttl b").textContent=x||"Agreement";const f=$("[data-title]");if(f)f.value=x}else if(k==="intro")B.vars.intro=x;else B.readText=x;$('[data-a=undo]').disabled=false;return}
    const el=e.target.closest("[contenteditable][data-s]");if(!el)return;const x=B.secs[el.dataset.s];if(el.dataset.i==null)x.h=toText(el).trim()||"Heading";else{const it=x.items[el.dataset.i];it.t=toText(el);it.own=1}$('[data-a=undo]').disabled=false});
  page.addEventListener("focusout",()=>setTimeout(()=>{if(host.isConnected){mark();drawLeft()}},0));
  const addAfter=(s,i,text,isP)=>{B.secs[s].items.splice(i+1,0,{t:text||"",on:true,own:1,p:isP?1:0});return i+1};
  page.addEventListener("keydown",e=>{if(e.target.closest("[data-top]")){if(e.key==="Enter")e.preventDefault();return}const el=e.target.closest("[contenteditable][data-s]");if(!el)return;const s=+el.dataset.s,i=el.dataset.i==null?null:+el.dataset.i;
    if(e.key==="Enter"){e.preventDefault();mark();
      if(i==null){const f=B.secs[s].items.findIndex(x=>x.on);drawPage();return focus(s,f,1)}
      const g=(root.getSelection?root:document).getSelection();let rest="";if(g.rangeCount){const r=g.getRangeAt(0),t=document.createRange();t.selectNodeContents(el);t.setStart(r.endContainer,r.endOffset);const box=document.createElement("div");box.appendChild(t.extractContents());rest=toText(box).replace(/\*\*\*\*/g,"").trim()}
      B.secs[s].items[i].t=toText(el).trim();const j=addAfter(s,i,rest,B.secs[s].items[i].p);mark();drawPage();focus(s,j)}
    else if(e.key==="Backspace"&&i!=null&&!toText(el).trim()){e.preventDefault();remove(s,i)}
    else if(e.altKey&&(e.key==="ArrowUp"||e.key==="ArrowDown")){e.preventDefault();cur={s,i};move(e.key==="ArrowUp"?-1:1)}
    else if((e.ctrlKey||e.metaKey)&&e.key.toLowerCase()==="z"){e.preventDefault();e.shiftKey?redo():undo()}});
  page.addEventListener("paste",e=>{if(e.target.closest("[data-top]")){e.preventDefault();document.execCommand("insertText",false,e.clipboardData.getData("text/plain").replace(/\s+/g," "));return}const el=e.target.closest("[contenteditable][data-s]");if(!el)return;e.preventDefault();const raw=(e.clipboardData||window.clipboardData).getData("text/plain");
    const lines=raw.split(/\r?\n/).map(x=>x.replace(/^\s*(?:[-•*▪●]|\d+(?:\.\d+)*[.)]|\d+(?:\.\d+)+)\s+/,"").trim()).filter(Boolean);
    if(lines.length<2||el.dataset.i==null){document.execCommand("insertText",false,lines.join(" "));return}
    mark();const s=+el.dataset.s;let i=+el.dataset.i;const first=!toText(el).trim();if(first)B.secs[s].items[i].t=lines.shift();lines.forEach(t=>i=addAfter(s,i,t,B.secs[s].items[el.dataset.i].p));mark();drawPage();drawLeft();focus(s,i,1)});
  const drop=(x,it)=>{if(it.own||!it.t.trim())x.items.splice(x.items.indexOf(it),1);else it.on=false;x.keep=true};
  function remove(s,i){mark();const x=B.secs[s];
    if(i==null){B.secs.splice(s,1);openSecs.clear();cur=null;mark();return all()}
    let p=-1;drop(x,x.items[i]);x.items.forEach((y,k)=>{if(y.on&&k<i)p=k});
    cur=null;mark();drawPage();drawLeft();if(p>=0)focus(s,p,1);buttons()}
  /* A section belongs to the standard terms when the one above it does. */
  function moveSec(from,to){if(to===from||to===from+1)return;mark();const[x]=B.secs.splice(from,1);const at=to>from?to-1:to;B.secs.splice(at,0,x);x.std=!!(at&&B.secs[at-1].std);openSecs.clear();cur=null;mark();all()}
  function movePoint(fs,fi,ts,ti){mark();const a=B.secs[fs].items,b=B.secs[ts].items,it=a[fi],before=b[ti];if(before===it)return;a.splice(fi,1);const at=before?b.indexOf(before):b.length;b.splice(at,0,it);it.own=1;B.secs[fs].keep=B.secs[ts].keep=true;b.splice(0,b.length,...b.filter(y=>y===it||y.t.trim()||!y.on));cur=null;mark();drawPage();drawLeft();buttons()}
  function move(dir){if(!cur)return;const{s,i}=cur;
    if(i==null){let t=s+dir;while(B.secs[t]&&!shown(B.secs[t]))t+=dir;if(!B.secs[t])return;moveSec(s,dir<0?t:t+1);const n=t;return focus(n,null,1)}
    mark();const a=B.secs[s].items;let t=i+dir;while(a[t]&&!a[t].on)t+=dir;if(!a[t])return;[a[i],a[t]]=[a[t],a[i]];mark();drawPage();focus(s,t,1)}
  function duplicate(s){mark();const x=B.secs[s],c=JSON.parse(JSON.stringify(x));c.scope=false;c.keep=1;c.h=x.h+" (copy)";c.items.forEach(i=>i.own=1);B.secs.splice(s+1,0,c);openSecs.clear();mark();all()}
  function addAtEnd(s){mark();const a=B.secs[s].items;let j=a.findIndex(y=>y.on&&!y.t.trim());if(j<0){a.push({t:"",on:true,own:1});j=a.length-1}B.secs[s].keep=1;mark();drawPage();focus(s,j)}
  const missing=()=>(tpl.secs||[]).filter(t=>t.std&&!B.secs.some(x=>x.h===t.h));
  function addBack(n){const t=missing()[n];if(!t)return;mark();B.secs.push({h:t.h,std:true,keep:1,items:t.pts.map(q=>({t:q.replace(/^~/,""),on:q[0]!=="~"}))});mark();all();const el=page.querySelector(`[data-sec="${B.secs.length-1}"]`);if(el)el.scrollIntoView({block:"center"})}

  /* ---- drag and drop (mouse and touch) ---- */
  const line=document.createElement("div");line.className="drop-line";line.hidden=true;ed.appendChild(line);
  let drag=null;
  function target(x,y){const el=root.elementFromPoint(x,y);if(!el)return null;const box=el.closest("[data-sec]");
    if(!box){if(drag.type==="sec"&&el.closest(".page")){return{ts:B.secs.length,rect:page.querySelector(".add.big").getBoundingClientRect(),after:false}}return null}
    if(box.classList.contains("ol")!==drag.side)return null;const ts=+box.dataset.sec;
    if(drag.type==="sec"){const r=box.getBoundingClientRect(),after=y>r.top+r.height/2;return{ts:after?ts+1:ts,rect:r,after}}
    const row=el.closest("[data-row]");
    if(row){const r=row.getBoundingClientRect(),after=y>r.top+r.height/2,i=+row.dataset.row;return{ts,ti:after?i+1:i,rect:r,after}}
    const head=el.closest(".sec");const r=(head||box).getBoundingClientRect();const first=B.secs[ts].items.findIndex(q=>q.on);return{ts,ti:head?Math.max(0,first):B.secs[ts].items.length,rect:r,after:true}}
  let raf=0,pt=null;
  const scroller=()=>drag.side?$(".side.l"):$(".desk");
  function tick(){if(!drag)return;const box=scroller(),r=box.getBoundingClientRect(),y=pt.y;const v=y<r.top+60?-(r.top+60-y)/4:y>r.bottom-60?(y-r.bottom+60)/4:0;if(v){box.scrollTop+=v;show()}raf=requestAnimationFrame(tick)}
  function show(){const t=target(pt.x,pt.y);drag.to=t;line.hidden=!t;if(t)Object.assign(line.style,{left:t.rect.left+"px",width:t.rect.width+"px",top:(t.after?t.rect.bottom:t.rect.top)-1+"px"})}
  root.addEventListener("pointerdown",e=>{const h=e.target.closest("[data-drag]");if(!h)return;e.preventDefault();if(root.activeElement)root.activeElement.blur();
    const s=+h.dataset.s,i=h.dataset.i==null?null:+h.dataset.i;drag={type:h.dataset.drag==="sec"?"sec":"pt",side:!!h.closest(".side"),s,i,el:h.closest(i==null?"[data-sec]":"[data-row]"),h};pt={x:e.clientX,y:e.clientY};drag.el.classList.add("dragging");try{h.setPointerCapture(e.pointerId)}catch(_){}raf=requestAnimationFrame(tick)});
  root.addEventListener("pointermove",e=>{if(!drag)return;e.preventDefault();pt={x:e.clientX,y:e.clientY};show()});
  function end(ok){if(!drag)return;const d=drag;drag=null;cancelAnimationFrame(raf);line.hidden=true;d.el.classList.remove("dragging");if(!ok||!d.to)return;if(d.type==="sec")moveSec(d.s,d.to.ts);else movePoint(d.s,d.i,d.to.ts,d.to.ti)}
  root.addEventListener("pointerup",()=>end(true));root.addEventListener("pointercancel",()=>end(false));

  /* ---- select many ---- */
  const picked=new Set();
  const count=()=>{const b=$('[data-a=wipe]');b.hidden=!ed.classList.contains("picking");b.textContent=`Delete selected (${picked.size})`;b.disabled=!picked.size};
  page.addEventListener("change",e=>{const c=e.target.closest(".sel");if(!c)return;const it=B.secs[c.dataset.s].items[c.dataset.i];picked[c.checked?"add":"delete"](it);count()});
  function pick(){ed.classList.toggle("picking");picked.clear();drawPage();count();$('[data-a=pick]').textContent=ed.classList.contains("picking")?"Done selecting":"☐ Select many"}
  function wipe(){mark();B.secs.forEach(x=>x.items.filter(i=>picked.has(i)).forEach(i=>drop(x,i)));picked.clear();cur=null;mark();drawPage();drawLeft();count();buttons()}

  function addHeading(){mark();let at=cur?cur.s+1:B.secs.findIndex(x=>x.std);if(at<0)at=B.secs.length;
    const std=!!(cur&&B.secs[cur.s].std);B.secs.splice(at,0,{h:"New heading",std,keep:1,items:[{t:"",on:true,own:1}]});openSecs.clear();mark();drawPage();drawLeft();focus(at,null);const g=(root.getSelection?root:document).getSelection(),r=document.createRange();r.selectNodeContents(page.querySelector(`[contenteditable][data-s="${at}"]:not([data-i])`));g.removeAllRanges();g.addRange(r)}
  function addItem(isP){mark();let s=cur?cur.s:B.secs.findIndex(shown);if(s<0){return addHeading()}const a=B.secs[s].items;const j=addAfter(s,cur&&cur.i!=null?cur.i:a.length-1,"",isP);B.secs[s].keep=1;mark();drawPage();focus(s,j)}

  /* ---- buttons ---- */
  const tidy=()=>{B.secs.forEach(x=>x.items=x.items.filter(i=>i.t.trim()))};
  function close(then){window.removeEventListener("hashchange",gone);leave();document.documentElement.style.overflow=prevOverflow;host.remove();if(then!=="gone")o.done(then)}
  /* the phone's own Back closes the editor only: Android tells a CloseWatcher, elsewhere one history step stands for the editor */
  let watch=null,stepped=false;
  const popped=()=>{stepped=false;tidy();close("back")};
  const leave=()=>{if(watch){watch.onclose=null;watch.destroy();watch=null}window.removeEventListener("popstate",popped);if(stepped){stepped=false;if(history.state&&history.state.hded)history.back()}};
  if(window.CloseWatcher){watch=new CloseWatcher();watch.onclose=()=>{watch=null;tidy();close("back")}}
  else if(matchMedia("(max-width:820px)").matches){history.pushState({hded:1},"");stepped=true;window.addEventListener("popstate",popped)}
  const gone=()=>close("gone");window.addEventListener("hashchange",gone);
  root.querySelector(".tools").addEventListener("mousedown",e=>e.preventDefault());
  page.addEventListener("mousedown",e=>{if(e.target.closest("button:not(.dh)"))e.preventDefault()});
  $("[data-a=def]").hidden=!o.canDefault;
  root.addEventListener("click",async e=>{const b=e.target.closest("button");if(!b)return;const a=b.dataset.a;
    if(b.dataset.t){ed.dataset.tab=b.dataset.t;root.querySelectorAll("[data-t]").forEach(x=>x.classList.toggle("on",x===b));return}
    const x=b.dataset.x,n=+b.dataset.s;
    if(x){if(x==="rm")remove(n,+b.dataset.i);else if(x==="secrm")remove(n,null);else if(x==="dup")duplicate(n);else if(x==="add")addAtEnd(n);else if(x==="newsec"){cur=null;ed.dataset.tab="g";root.querySelectorAll("[data-t]").forEach(t=>t.classList.toggle("on",t.dataset.t==="g"));addHeading(true)}else if(x==="back")addBack(n);else if(x==="secup"||x==="secdown"){cur={s:n,i:null};move(x==="secup"?-1:1)}return}
    if(a==="pick")pick();else if(a==="wipe")wipe();else if(a==="back"){tidy();close("back")}else if(a==="review"){tidy();close("review")}
    else if(a==="save"){b.disabled=true;b.textContent="Saving...";tidy();const err=await o.save();b.disabled=false;b.textContent=err?"Not saved":"Saved ✓";$(".ttl span").textContent=err||"Draft saved.";drawPage();setTimeout(()=>b.innerHTML='Save<span class="w"> draft</span>',1800)}
    else if(a==="def"){tidy();if(confirm("Save as default?\n\n"+o.askDefault)){b.disabled=true;const ok=await o.setDefault();b.disabled=false;$(".ttl span").textContent=ok?"Saved as default ✓":"Could not save the default.";}drawPage()}
    else if(a==="undo")undo();else if(a==="redo")redo();else if(a==="bold"){document.execCommand("bold");const el=root.activeElement;if(el)el.dispatchEvent(new Event("input",{bubbles:true}))}
    else if(a==="head")addHeading();else if(a==="point")addItem(false);else if(a==="text")addItem(true);
    else if(a==="up")move(-1);else if(a==="down")move(1);else if(a==="del"&&cur)remove(cur.s,cur.i)});
  all();last=snap();buttons();
}
window.HDEditor={open};
})();
