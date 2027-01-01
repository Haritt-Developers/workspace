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
@media(max-width:1000px){.main{grid-template-columns:1fr}.side,.desk{display:none;border:0}.ed[data-tab=p] .side.l,.ed[data-tab=d] .side.r,.ed[data-tab=g] .desk{display:block}.desk{padding:8px}.tabs{display:grid;grid-template-columns:repeat(3,1fr);gap:6px;padding:8px;background:var(--card,#fff);border-top:1px solid var(--line,#E4E1DA)}.tabs button.on{background:#E8461F;color:#fff;border-color:#E8461F}.top{flex-wrap:wrap}.ttl{flex:1 1 60%}}`;

function open(o){
  const B=o.B,tpl=o.tpl;
  const host=document.createElement("div");host.id="hd-editor";
  const cs=getComputedStyle(o.themeFrom);["--card","--soft","--txt","--mut","--line","--field"].forEach(k=>{const v=cs.getPropertyValue(k);if(v)host.style.setProperty(k,v.trim())});
  const root=host.attachShadow({mode:"open"});document.body.appendChild(host);
  const prevOverflow=document.documentElement.style.overflow;document.documentElement.style.overflow="hidden";
  root.innerHTML=`<style>${CSS}</style><div class="ed" data-tab="g">
  <div class="top"><button data-a="back">← Back</button><div class="ttl"><b></b><span>Type on the page. Enter makes a new point.</span></div><button data-a="save">Save draft</button><button class="pri" data-a="review">Review and send →</button></div>
  <div class="tools"><button data-a="undo" title="Undo">↶</button><button data-a="redo" title="Redo">↷</button><i></i><button data-a="bold" title="Bold"><b>B</b></button><i></i><button data-a="head">+ Heading</button><button data-a="point">+ Point</button><button data-a="text">+ Text</button><i></i><button data-a="up" title="Move up">↑</button><button data-a="down" title="Move down">↓</button><button data-a="del">✕ Delete</button></div>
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
      h+=`<div class="sec"><i>${String(n).padStart(2,"0")}</i><span contenteditable="true" data-s="${s}" data-ph="Heading">${esc(x.h)}</span></div>`;
      if(!x.items.some(i=>i.on))x.items.push({t:"",on:true,own:1});
      let k=0;x.items.forEach((it,i)=>{if(!it.on)return;
        if(it.p)h+=`<p class="pp" contenteditable="true" data-s="${s}" data-i="${i}" data-ph="Type text">${toHtml(it.t)}</p>`;
        else h+=`<div class="cl"><i>${n}.${++k}</i><div contenteditable="true" data-s="${s}" data-i="${i}" data-ph="Type a point, or paste a list">${toHtml(it.t)}</div></div>`})});
    if(tpl.v2)h+=`<div class="read"><strong>Please read before you sign</strong><div contenteditable="true" data-top="read">${toHtml((B.readText||"").trim()||o.readText)}</div></div>`;
    bd.insertAdjacentHTML("beforeend",h);
    /* Title and opening line are typed on the page; the boxes below them jump to their field. */
    [["h1","title"],[".intro","intro"]].forEach(([q,k])=>{const el=page.querySelector(q);if(el){el.setAttribute("contenteditable","true");el.dataset.top=k}});
    page.querySelectorAll(".meta>div,.tiles>div,.parties>div").forEach(el=>{el.style.cursor="pointer";el.title="Change in Details";el.dataset.jump=(el.querySelector(".k")||{}).textContent||""});
    $(".ttl b").textContent=B.title||"Agreement"}
  const focus=(s,i,end)=>{const el=page.querySelector(i==null?`[data-s="${s}"]:not([data-i])`:`[data-s="${s}"][data-i="${i}"]`);if(!el)return;el.focus();const r=document.createRange();r.selectNodeContents(el);r.collapse(!end);const g=(root.getSelection?root:document).getSelection();g.removeAllRanges();g.addRange(r);el.scrollIntoView({block:"nearest"});cur={s:+el.dataset.s,i:el.dataset.i==null?null:+el.dataset.i};buttons()};

  /* ---- side panels ---- */
  function drawLeft(){
    $(".side.l").innerHTML='<h4>Points</h4><div class="hint">Tick to put a point on the page.</div>'+B.secs.map((x,s)=>{const list=x.items.map((it,i)=>[it,i]).filter(a=>a[0].t.trim());
      return`<details data-d="${s}"${openSecs.has(s)?" open":""}><summary><span>${esc(x.h)}</span><small>${list.filter(a=>a[0].on).length}/${list.length}</small></summary>${list.map(([it,i])=>`<label class="pt"><input type="checkbox" data-s="${s}" data-i="${i}"${it.on?" checked":""}><span>${esc(it.t.replace(/\{\{(\w+)\}\}/g,(m,k)=>o.values()[k]||"["+(L[k]||k)+"]").replace(/\*\*/g,""))}</span></label>`).join("")}</details>`}).join("");
    $(".side.l").querySelectorAll("details").forEach(e=>e.ontoggle=()=>openSecs[e.open?"add":"delete"](+e.dataset.d));
    $(".side.l").querySelectorAll("input").forEach(c=>c.onchange=()=>{mark();const x=B.secs[c.dataset.s];x.items[c.dataset.i].on=c.checked;x.items=x.items.filter(i=>i.t.trim());if(!x.items.some(i=>i.on))x.open=x.keep=false;else x.keep=true;mark();drawPage();drawLeft()})}
  function drawRight(){
    const defs=o.varDefs();
    $(".side.r").innerHTML='<h4>Details</h4><div class="hint">Change here, the page changes.</div><label class="f">Title</label><input type="text" data-title value="'+esc(B.title)+'">'+
      defs.filter(v=>v.k!=="intro").map(v=>`<label class="f">${esc(v.l)}</label>`+(v.opts?`<select data-v="${v.k}">${v.opts.map(p=>`<option${B.vars[v.k]===p?" selected":""}>${esc(p)}</option>`).join("")}</select>`:`<input type="text" data-v="${v.k}" value="${esc(B.vars[v.k])}">`)).join("")+
      '<h4 style="margin-top:18px">Who signs</h4>'+B.roles.map((r,n)=>`<label class="f">${esc(r.label)}</label><input type="text" data-r="${n}" data-f="name" placeholder="Name" value="${esc(r.name)}"><input type="text" data-r="${n}" data-f="email" placeholder="Email" value="${esc(r.email)}" style="margin-top:6px"><input type="text" data-r="${n}" data-f="phone" placeholder="Mobile" value="${esc(r.phone)}" style="margin-top:6px">`).join("");
    $(".side.r").querySelectorAll("input,select").forEach(e=>e.onchange=()=>{mark();if(e.dataset.v)B.vars[e.dataset.v]=e.value;else if(e.dataset.f)B.roles[e.dataset.r][e.dataset.f]=e.value.trim();else B.title=e.value;mark();drawPage();drawLeft()})}
  const all=()=>{drawPage();drawLeft();drawRight();buttons()};

  /* ---- typing ---- */
  page.addEventListener("focusin",e=>{if(e.target.closest("[data-top]")){mark();cur=null;buttons();return}const el=e.target.closest("[data-s]");if(!el)return;mark();cur={s:+el.dataset.s,i:el.dataset.i==null?null:+el.dataset.i};buttons()});
  const JUMP={"Project":"[data-v=project_name]","Project manager":'[data-f=name]',"Total fee":"[data-v=fee]","Extra fee":"[data-v=fee]","Monthly fee":"[data-v=monthly]","Advance":"[data-v=advance]","Before live":"[data-v=payment_terms]","Tentative go live":"[data-v=timeline]"};
  page.addEventListener("click",e=>{const el=e.target.closest("[data-jump]");if(!el)return;const q=JUMP[el.dataset.jump]||(/Client/.test(el.dataset.jump)?'[data-r="1"][data-f=name]':/provider/.test(el.dataset.jump)?'[data-r="0"][data-f=name]':null),f=q&&$(".side.r "+q);if(!f)return;ed.dataset.tab="d";root.querySelectorAll("[data-t]").forEach(x=>x.classList.toggle("on",x.dataset.t==="d"));f.scrollIntoView({block:"center"});f.focus()});
  page.addEventListener("input",e=>{const t=e.target.closest("[data-top]");if(t){const k=t.dataset.top,x=toText(t).trim();if(k==="title"){B.title=x;$(".ttl b").textContent=x||"Agreement";const f=$("[data-title]");if(f)f.value=x}else if(k==="intro")B.vars.intro=x;else B.readText=x;$('[data-a=undo]').disabled=false;return}
    const el=e.target.closest("[data-s]");if(!el)return;const x=B.secs[el.dataset.s];if(el.dataset.i==null)x.h=toText(el).trim()||"Heading";else{const it=x.items[el.dataset.i];it.t=toText(el);it.own=1}$('[data-a=undo]').disabled=false});
  page.addEventListener("focusout",()=>setTimeout(()=>{if(host.isConnected){mark();drawLeft()}},0));
  const addAfter=(s,i,text,isP)=>{B.secs[s].items.splice(i+1,0,{t:text||"",on:true,own:1,p:isP?1:0});return i+1};
  page.addEventListener("keydown",e=>{if(e.target.closest("[data-top]")){if(e.key==="Enter")e.preventDefault();return}const el=e.target.closest("[data-s]");if(!el)return;const s=+el.dataset.s,i=el.dataset.i==null?null:+el.dataset.i;
    if(e.key==="Enter"){e.preventDefault();mark();
      if(i==null){const f=B.secs[s].items.findIndex(x=>x.on);drawPage();return focus(s,f,1)}
      const g=(root.getSelection?root:document).getSelection();let rest="";if(g.rangeCount){const r=g.getRangeAt(0),t=document.createRange();t.selectNodeContents(el);t.setStart(r.endContainer,r.endOffset);const box=document.createElement("div");box.appendChild(t.extractContents());rest=toText(box).replace(/\*\*\*\*/g,"").trim()}
      B.secs[s].items[i].t=toText(el).trim();const j=addAfter(s,i,rest,B.secs[s].items[i].p);mark();drawPage();focus(s,j)}
    else if(e.key==="Backspace"&&i!=null&&!toText(el).trim()){e.preventDefault();remove(s,i)}
    else if((e.ctrlKey||e.metaKey)&&e.key.toLowerCase()==="z"){e.preventDefault();e.shiftKey?redo():undo()}});
  page.addEventListener("paste",e=>{if(e.target.closest("[data-top]")){e.preventDefault();document.execCommand("insertText",false,e.clipboardData.getData("text/plain").replace(/\s+/g," "));return}const el=e.target.closest("[data-s]");if(!el)return;e.preventDefault();const raw=(e.clipboardData||window.clipboardData).getData("text/plain");
    const lines=raw.split(/\r?\n/).map(x=>x.replace(/^\s*(?:[-•*▪●]|\d+(?:\.\d+)*[.)]|\d+(?:\.\d+)+)\s+/,"").trim()).filter(Boolean);
    if(lines.length<2||el.dataset.i==null){document.execCommand("insertText",false,lines.join(" "));return}
    mark();const s=+el.dataset.s;let i=+el.dataset.i;const first=!toText(el).trim();if(first)B.secs[s].items[i].t=lines.shift();lines.forEach(t=>i=addAfter(s,i,t,B.secs[s].items[el.dataset.i].p));mark();drawPage();drawLeft();focus(s,i,1)});
  function remove(s,i){mark();const x=B.secs[s];
    if(i==null){B.secs.splice(s,1);cur=null;mark();return all()}
    const it=x.items[i];if(it.own||!it.t.trim())x.items.splice(i,1);else it.on=false;
    let p=-1;x.items.forEach((y,k)=>{if(y.on&&k<i)p=k});
    if(!x.items.some(y=>y.on)){x.open=x.keep=false}cur=null;mark();drawPage();drawLeft();if(p>=0)focus(s,p,1);buttons()}
  function move(dir){if(!cur)return;mark();const{s,i}=cur;
    if(i==null){let t=s+dir;while(B.secs[t]&&!shown(B.secs[t]))t+=dir;if(!B.secs[t]||!!B.secs[t].std!==!!B.secs[s].std)return;[B.secs[s],B.secs[t]]=[B.secs[t],B.secs[s]];mark();all();return focus(t,null,1)}
    const a=B.secs[s].items;let t=i+dir;while(a[t]&&!a[t].on)t+=dir;if(!a[t])return;[a[i],a[t]]=[a[t],a[i]];mark();drawPage();focus(s,t,1)}
  function addHeading(){mark();let at=cur?cur.s+1:B.secs.findIndex(x=>x.std);if(at<0)at=B.secs.length;
    const std=!!(cur&&B.secs[cur.s].std);B.secs.splice(at,0,{h:"New heading",std,keep:1,items:[{t:"",on:true,own:1}]});openSecs.clear();mark();drawPage();drawLeft();focus(at,null);const g=(root.getSelection?root:document).getSelection(),r=document.createRange();r.selectNodeContents(page.querySelector(`[data-s="${at}"]:not([data-i])`));g.removeAllRanges();g.addRange(r)}
  function addItem(isP){mark();let s=cur?cur.s:B.secs.findIndex(shown);if(s<0){return addHeading()}const a=B.secs[s].items;const j=addAfter(s,cur&&cur.i!=null?cur.i:a.length-1,"",isP);B.secs[s].keep=1;mark();drawPage();focus(s,j)}

  /* ---- buttons ---- */
  const tidy=()=>{B.secs.forEach(x=>x.items=x.items.filter(i=>i.t.trim()))};
  function close(then){window.removeEventListener("hashchange",gone);document.documentElement.style.overflow=prevOverflow;host.remove();if(then!=="gone")o.done(then)}
  const gone=()=>close("gone");window.addEventListener("hashchange",gone);
  root.querySelector(".tools").addEventListener("mousedown",e=>e.preventDefault());
  root.addEventListener("click",async e=>{const b=e.target.closest("button");if(!b)return;const a=b.dataset.a;
    if(b.dataset.t){ed.dataset.tab=b.dataset.t;root.querySelectorAll("[data-t]").forEach(x=>x.classList.toggle("on",x===b));return}
    if(a==="back"){tidy();close("back")}else if(a==="review"){tidy();close("review")}
    else if(a==="save"){b.disabled=true;b.textContent="Saving...";tidy();const err=await o.save();b.disabled=false;b.textContent=err?"Not saved":"Saved ✓";$(".ttl span").textContent=err||"Draft saved.";drawPage();setTimeout(()=>b.textContent="Save draft",1800)}
    else if(a==="undo")undo();else if(a==="redo")redo();else if(a==="bold"){document.execCommand("bold");const el=root.activeElement;if(el)el.dispatchEvent(new Event("input",{bubbles:true}))}
    else if(a==="head")addHeading();else if(a==="point")addItem(false);else if(a==="text")addItem(true);
    else if(a==="up")move(-1);else if(a==="down")move(1);else if(a==="del"&&cur)remove(cur.s,cur.i)});
  all();last=snap();buttons();
}
window.HDEditor={open};
})();
