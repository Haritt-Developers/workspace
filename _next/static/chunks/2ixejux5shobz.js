(globalThis.TURBOPACK||(globalThis.TURBOPACK=[])).push(["object"==typeof document?document.currentScript:void 0,63990,a=>{"use strict";let b=`
.ws.ws-dk{--l:#25272C;--bg:#1B1D20;--c:#1A1B1F;--ink:#DADBDF;--mut:#9397A3}
.ws-new.ws-dk{--l:#2E2B27;--bg:#1E1C19}
.ws-dk .ws-top{background:rgba(26,27,31,.92)}
.ws-dk .ws-sw{background:var(--c)}
.ws-dk .ws-dd{background:var(--c)}
.ws-dk .ws-dd button:hover{background:#24211E}
.ws-dk .ws-nav button:hover{background:#24211E}
.ws-dk .ws-nav button.on{background:#381D15}
.ws-dk .ws-tic{background:#381D15}
.ws-dk .ws-pbar{background:#2C2925}
.ws-dk .ws-chat{background:var(--c)}
.ws-dk .ws-chh{background:var(--c)}
.ws-dk .ws-aibt{border:1px solid #59362B;background:#381D15}
.ws-dk .ws-aibt.on{background:var(--c)}
.ws-dk .ws-chl{background:#23201D}
.ws-dk .ws-day span{background:var(--c)}
.ws-dk .ws-onl{color:#84EBAB!important}
.ws-dk .ws-bb.them{background:var(--c)}
.ws-dk .ws-bb.fail{background:#381C16;color:#F0937F}
.ws-dk .ws-chf{background:var(--c)}
.ws-dk .ws-sum b.ok{color:#88E7B1}
.ws-new.ws-dk .ws-st.act{background:#381D15}
@media(max-width:900px){
.ws-dk .ws-bt{background:var(--c)}
}
.ws-dk .ws-st{background:#212226;color:#B9BBC3}
.ws-dk .ws-st.ok{background:#242A27;color:#8DE2C0}
.ws-dk .ws-stg i{background:#25272C}
.ws-dk .ws-stg i.c:after{background:linear-gradient(90deg,transparent,rgba(26,27,31,.55),transparent)}
.ws-dk .ws-tag{background:#391F14}
.ws-dk .ws-b,.ws-dk .ws-qa button,.ws-dk .ws-tg button{border:1px solid #2D2F34;background:var(--c)}
.ws-dk .ws-b.o{background:var(--c)}
.ws-dk .ws-cf{background:#181A1D}
.ws.ws-dk input,.ws.ws-dk textarea,.ws.ws-dk select{border:1px solid #2D2F34;background:var(--c)}
.ws-dk .ws-fr{background:var(--c)}
.ws-dk .ws-frw{background:#222428}
.ws-dk .ws-frw iframe{background:var(--c)}
.ws-dk .ws-fb{border:1px dashed #2D2F34;background:var(--c)}
.ws-dk .ws-bd{color:#B9BBC3}
.ws-dk .ws-th{background:var(--c)}
.ws-dk .ws-m{background:#181A1D}
.ws-dk .ws-m.client{background:#391F14;border-color:#5B3629}
.ws-dk .ws-pin{border:2px solid #303030}
.ws-dk .ws-asp{background:var(--c)}
.ws-dk .ws-asl .q{background:#391F14}
.ws-dk .ws-asl .a{background:#1B1D20}
.ws-dk .ws-chp button{background:var(--c)}
.ws-dk .ws-seg{background:#282622}
.ws-dk .ws-seg button.on{background:var(--c)}
.ws-dk .ws-typing i{background:#4A4D57}
.ws-dk .hx-st{background:#222825;color:#88E7B1}
.ws-dk .hx-st.act{background:#381D15}
.ws-dk .hx3{background:var(--c)}
.ws-dk .hx3s i{background:#2C2925}
.ws-dk .ws-aib{background:radial-gradient(90% 120% at 100% 0%,#3B2014 0%,rgba(255,230,218,0) 60%),var(--c)}
.ws-dk .ws-aib .ws-next{background:#381D15}
.ws-dk .ws-ai{background:linear-gradient(135deg,#201C1B,var(--c) 60%);border:1px solid #5B3629}
.ws-dk .ws-dot{background:#2E3036}
.ws-dk .ws-sk i{background:linear-gradient(90deg,#202125 25%,#181A1D 50%,#202125 75%)}
.ws-dk .ws-nb{background:#391F14}
.ws-dk .ws-chipbtn{background:var(--c);border:1px solid #5B3629}
@media(prefers-reduced-motion:no-preference){
.ws-dk .ws-it:hover{background:#17171B}
.ws-dk .ws-bell{background:var(--c)}
.ws-dk .ws-bl button i{background:#272521}
.ws-dk .ws-bl button.un{background:#201D1B}
}
.ws-dk .cm-side{background:var(--c)}
.ws-dk .cm-st.on{color:#84EBAB}
.ws-dk .cm-b{background:var(--c)}
.ws-dk .cm-b:hover{background:#1E1C19}
.ws-dk .cm-b.on{background:#381D15;border-color:#59362B}
.ws-dk .cm-rq{background:var(--c)}
.ws.ws-dk .cm-chat{background:radial-gradient(1000px 420px at 90% -10%,rgba(232,70,31,.08),transparent 60%),#262420}
.ws-dk .cm-chat .ws-chh{background:rgba(26,27,31,.78)}
.ws-dk .cm-fade{background:linear-gradient(rgba(246,241,234,0),#262420 72%)}
.ws-dk .cm-chips button{background:var(--c);color:#BEBEBE}
.ws-dk .cm-chips button:hover{border-color:#59362B}
.ws-dk .cm-dock .ws-chf{background:var(--c)}
.ws-dk .cm-ro{background:var(--c)}
@media(max-width:900px){
.ws-dk .cm-info{background:var(--c)}
}
.ws-dk .hx4-ai{border:1px solid #5B3629;background:var(--c)}
.ws-dk .hx4-ai:hover{background:#381D15}
.ws-dk .hx-pci{background:#381D15}
.ws-dk .hx-no{background:#262420}
.ws-dk .hx-rii{background:#24211E}
.ws-dk .hx-rii.ok{background:#222825;color:#88E7C1}
.ws-dk .hx-nmi{background:#24211E}
.ws-dk .hx-av{background:#381D15}
.ws-dk .hx-avh{background:#24211E}
.ws-dk .hx-fr em{background:#24211E}
.ws-dk .hx-fi{background:#24211E}
.ws-dk .hx-fi.pdf{background:#381D15}
.ws-dk .hx-fi.zip{background:#3B2E14}
.ws-dk .hx-fi.design{background:#1B1C20}
.ws-dk .hx-fi.fimg{background:#222825;color:#88E7C1}
.ws-dk .ai2{background:radial-gradient(70% 120% at 100% 0%,#3A2013 0%,rgba(255,233,223,0) 60%),var(--c)}
.ws-dk .ai2:before{background:conic-gradient(from var(--ai2a),#3D1F14,#E8461F 18%,#FF9A6B 32%,#3B1F14 50%,#3D1F14 75%,#F7B39C 90%,#3D1F14)}
.ws-dk .upf{background:var(--c)}
.ws-dk .upf-h{background:linear-gradient(180deg,#201D1B,var(--c))}
.ws-dk .upf-tags em{background:#282622;color:#B7B2AA}
.ws-dk .upf-tags em.pr{background:#381D15}
.ws-dk .upf-x:hover{background:#282622}
.ws-dk .upf-no{background:#24211E}
.ws-dk .upf-no i{color:#88E7C1}
.ws-dk .upf-a button:hover{background:#24211E}
.ws-dk .aio{background:radial-gradient(60% 110% at 100% 0%,#1D1339 0%,rgba(238,232,255,0) 62%),var(--c)}
.ws-dk .aio:before{background:conic-gradient(from var(--ai2a),#1D143B,#6A4BFF 18%,#1F1643 32%,#1C1339 50%,#1D143B 75%,#1D1540 90%,#1D143B)}
.ws-dk .aio-ib:hover{background:#1B1338}
.ws-dk .aio-steps li:not(:last-child):after{background:#222126}
.ws-dk .aio-steps i{border:1.5px solid #2F2D34}
.ws-dk .aio-steps em{background:#1B1338}
.ws-dk .aio-r{background:#1F1D1A}
.ws-dk .aio-r.ok .aio-ic{background:#242A27;color:#88E7C1}
.ws-dk .aio-r.now .aio-ic{background:#381D15}
.ws-dk .aio-r.nx .aio-ic{background:#2B2825;color:#A39E97}
.ws-dk .aio-r.you{background:#382313}
.ws-dk .aio-ch li>i{background:#1B1338}
.ws-dk .aio-box.ok{background:#212623;color:#8CE3AF}
.ws-dk .aio-box.ok>svg{color:#88E7C1}
.ws-dk .aio-box.late{background:#392C13;color:#F1CA7E}
.ws-dk .aio-box.nx{background:#382313;color:#E7A888}
.ws-dk .aio-box.plan{background:#1B1A1E;color:#A095DB}
.ws-dk .aio-ask{background:#24211E}
.ws.ws-dk.ws-dk .aio-steps li{color:#9D9AA4}
.ws-dk .ai2-ib:hover{background:#381D15}
.ws-dk .ai2-steps span{background:#23201D}
.ws-dk .ai2-steps i{background:#36322E}
.ws-dk .ai2-steps .on{background:#381D15}
.ws-dk .mx-it:hover{background:#221F1D}
.ws-dk .mx-it.on{background:#381D15}
.ws-dk .mx-itt small.ty{color:#88E7C1}
.ws-dk .mx-ic{background:#262420}
.ws-dk .mx-ic.ai{background:#381D15}
.ws-dk .mx-pill:hover{background:#221F1D}
.ws-dk .mx-bar i{background:#2C2925}
.ws-dk .mx-chip{background:#381D15}
.ws-dk .mx-chip.w{background:#3B2E14;color:#F1C77E}
.ws-dk .mx-ht small.on{color:#88E7C1}
.ws-dk .mx-b.them{background:#262420}
.ws-dk .mx-b.me{background:#3B2014;color:#E3A48C}
.ws-dk .mx-b.fail{background:#371815}
.ws-dk .mb-f i{background:var(--c)}
.ws-dk .mx-typing i{background:#767067}
.ws-dk .mx-menu button:hover{background:#24211E}
.ws-dk .mx-chips button:hover{background:#24211E}
.ws-dk .mx-re{background:#221F1D}
.ws-dk .mx-up{background:#262420}
.ws-dk .mx-up.err{border-color:#5B2F2A}
.ws-dk .mx-att:hover{background:#24211E}
.ws-dk .mx-snd{background:#2C2925}
.ws-dk .mx-fi img,.ws-dk .mx-fi>i{background:#262420}
@media(max-width:900px){
.ws-dk .mx-tabs button{background:#262420}
.ws-dk .mx-tabs button.on{background:#381D15}
.ws-dk .mx-strip{background:#24211E}
}
.ws-dk .ws-dk .mx-snd{color:#A8A59F}
.ws-dk .as-menu>*:hover{background:#24211E}
.ws-dk .as-wa{background:#202622}
.ws-dk .as-sp{border:2px solid #302460}
.ws-dk .as-hx:hover{background:#24211E}
.ws-dk .ai-bt{background:#1C1339}
.ws-dk .ntf-lk:hover{background:#24211E}
.ws-dk .ntf-x:hover{background:#24211E}
.ws-dk .ntf-tabs button{background:#262420}
.ws-dk .ntf-sw{background:#222825;color:#88E7C1}
.ws-dk .ntf-i:hover{background:#1F1D1A}
.ws-dk .ntf-i.un{background:linear-gradient(90deg,#201C1B,var(--c) 75%)}
.ws-dk .ntf-ic{background:#262420}
.ws-dk .ntf-ic.pay{background:#381D15}
.ws-dk .ntf-ic.review{background:#1B1C20}
.ws-dk .ntf-ha button.d:hover{border-color:#5A332B}
.ws-dk .ntf-e span{background:#262420}
.ws-dk .ntf-f button:hover{background:#24211E}
@media(max-width:900px){
.ws-dk .ntf-i.un:hover{background:linear-gradient(90deg,#201C1B,var(--c) 75%)}
}
.ws-dk .ws-dk .ntf-tabs button.on{background:#292623;color:#DBDCE0}
.ws-dk .ws-dk .mx-pill.call,.ws-dk .ws-dk .mx-ib.call{background:#2F2C28;border-color:#34312D;color:#DADBDF}
.ws-dk .pjx-d{background:#2D2A26}
.ws-dk .pjx-d.dn{background:#242A27;color:#88E7C1}
.ws-dk .pjx-d.nw{background:#3A1E14}
.ws-dk .pjx-d.am{background:#3C2E14;color:#F1C77E}
.ws-dk .pjx-d.am b{border:2px solid var(--card,#303030)}
.ws-dk .pjx-pill em{background:var(--c)}
.ws-dk .pjx-pill.dn em{color:#88E7C1}
.ws-dk .pjx-pill.am em{color:#F1C77E}
.ws-dk .pjx-pill.up{background:#2D2A26;color:#CBC7C3}
.ws-dk .pjx-note{background:#3A2D13;color:var(--ink,#DADBDF)}
.ws-dk .cp{--card:#1A1B1F;--ln:#2E2B27;--ln2:#262420;--mu:#9397A3;--ink2:#BEBFC5;--accs:#381D15;--dn:#88E7C1;--oks:#232926;--ams:#3B2C14;--track:#2D2A26}
.ws-dk .cp-pay{background:var(--card,var(--c))}
.ws-dk .cp-pay:before{background:linear-gradient(90deg,#381D15,transparent 55%)}
.ws-dk .cp-pi{background:#381D15}
.ws-dk .cp-pay.paid:before{background:linear-gradient(90deg,#232926,transparent 55%)}
.ws-dk .cp-pay.paid .cp-pi{background:#232926;color:#88E7C1}
.ws-dk .cp-px:hover{background:#262420}
.ws-dk .cp-pn b{color:var(--ink,#E3E1DE)}
.ws-dk .cp-tl li.has.a:hover{background:#3D2F15}
.ws-dk .cp-lnk:hover{background:#3A2016}
.ws-dk .cp-fill:after,.ws-dk .cp-bs.now .cp-bt i:after{background:linear-gradient(100deg,transparent 30%,rgba(26,27,31,.55) 50%,transparent 70%)}
.ws-dk .cp-st.done{background:linear-gradient(180deg,#1A1F1C,var(--card) 70%);border-color:#355042}
.ws-dk .cp-st.now{background:linear-gradient(180deg,#1E1B19,var(--card) 60%)}
.ws-dk .cp-st.later{border:1.5px dashed #34312D}
.ws-dk .cp-st.done .cp-tl li{border-color:#2D3430}
.ws-new.ws-dk{--l:#2A2B30;--bg:#111214;--c:#1A1B1F;--ink:#F3F0EB;--mut:#A39E96;--o:#FF7A52;--o2:#D4582C;--g:linear-gradient(135deg,#B93D1B,#D0542A);--sh:0 1px 0 rgba(255,255,255,.03) inset,0 10px 30px -12px rgba(0,0,0,.6);--card:#1A1B1F;--line:#2C2D33;--mute:#B4AFA7;--okb:rgba(61,214,140,.14);--ok:#3DD68C;--warnb:rgba(255,184,77,.14);--warn:#FFB84D;--chipb:rgba(232,70,31,.18);--chip:#FF9A6D;--dark:#2A2B30;color-scheme:dark;background:var(--bg);color:var(--ink)}
.ws-dk .cp{--card:#1A1B1F;--ink:#F3F0EB;--shd:0 10px 30px -12px rgba(0,0,0,.6)}
.ws-dk .ws-wa{background:#1E9E50;box-shadow:none}
.ws-dk img[src$="logo.png"],.ws-dk img[src$="logo-3d.png"]{filter:none}
`;a.s(["f",0,b])}]);