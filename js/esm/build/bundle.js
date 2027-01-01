import{useCallback as ye,useEffect as ot,useMemo as bn,useRef as L,useState as T}from"react";import{useEffect as Kr,useState as Ur}from"react";var jr=576,Qn=e=>{let[t,n]=Ur(!1);return Kr(()=>{let o=e.current;if(!o||typeof ResizeObserver>"u")return;let r=new ResizeObserver(s=>{let l=s[0]?.contentRect.width??o.clientWidth;n(l>0&&l<jr)});return r.observe(o),()=>r.disconnect()},[e]),t},Yn=e=>{try{let t=window.localStorage.getItem(e);return t==="table"||t==="cards"?t:"auto"}catch{return"auto"}},Jn=(e,t)=>{try{window.localStorage.setItem(e,t)}catch{}};import{useId as qr}from"react";var U=(e,t)=>(e||"").split("{$a}").join(t),_t=(e,t)=>Object.entries(t).reduce((n,[o,r])=>n.split(`{$a->${o}}`).join(r),e||""),Xn=(e,t,n,o)=>U(n===1&&e[`${t}_one`]?e[`${t}_one`]:e[t],o),M=e=>{let t=document.documentElement.lang||void 0;try{return new Intl.NumberFormat(t).format(e)}catch{return String(e)}};var Ke=e=>{let t=document.createElement("template");return t.innerHTML=e,(t.content.textContent||"").replace(/\s+/g," ").trim()};import{jsx as de,jsxs as Vt}from"react/jsx-runtime";var zr=(e,t)=>[...new Set([1,e-1,e,e+1,t])].filter(n=>n>=1&&n<=t).sort((n,o)=>n-o),Zn=({labels:e,page:t,perpage:n,perpages:o,total:r,shown:s,narrow:l,onPage:c,onPerpage:m})=>{let a=qr(),d=Math.max(1,Math.ceil(r/n)),u=t+1,p=r>0?t*n+1:0,h=r>0?p+s-1:0,f=(v,k,w)=>de("button",{type:"button","aria-disabled":k||void 0,onClick:k?void 0:()=>c(w),children:v}),b=[];if(l)b=[de("span",{className:"local-evidencehub-rview-pager-gap",children:_t(e.pageof,{page:M(u),pages:M(d)})},"of")];else{let v=zr(u,d);v.forEach((k,w)=>{w>0&&k-v[w-1]>1&&b.push(de("span",{className:"local-evidencehub-rview-pager-gap","aria-hidden":"true",children:"\u2026"},`gap${k}`)),b.push(de("button",{type:"button","aria-current":k===u?"page":void 0,onClick:()=>c(k-1),children:M(k)},k))})}return Vt("div",{className:"local-evidencehub-rview-foot",children:[de("span",{className:"local-evidencehub-rview-num","data-region":"local-evidencehub-range",children:_t(e.range,{from:M(p),to:M(h),total:M(r)})}),d>1?Vt("nav",{className:"local-evidencehub-rview-pager","aria-label":e.pages,children:[f(e.previous,u===1,t-1),b,f(e.next,u===d,t+1)]}):null,Vt("span",{className:"local-evidencehub-rview-perpage",children:[de("label",{htmlFor:a,children:e.perpage}),de("select",{id:a,className:"form-select form-select-sm",value:n,onChange:v=>m(Number(v.target.value)),children:o.map(v=>de("option",{value:v,children:M(v)},v))})]})]})};var me=e=>{let t=window.M?.util;t?.js_pending(e);let n=!0;return()=>{n&&(n=!1,t?.js_complete(e))}};import{useRef as ts}from"react";import{useState as Zr}from"react";import{useEffect as Qr,useRef as ft}from"react";var eo=(e,t,n,o,r)=>({defaultWidth:s=>e[s]??t,minimumWidth:s=>n[s]??o,maximum:r}),J=(e,t,n)=>Math.min(e.maximum,Math.max(e.minimumWidth(n),t[n]??e.defaultWidth(n)));import{jsx as N,jsxs as pe}from"react/jsx-runtime";var pt=16,Yr={ascending:"\u25B2",descending:"\u25BC",none:""},Jr=(e,t)=>e?t==="asc"?"ascending":"descending":"none",Xr=({selection:e,rows:t})=>{let n=ft(null),o=t.filter(l=>!e.locked.has(l.id)),r=o.filter(l=>e.selected.has(l.id)).length,s=o.length>0&&r===o.length;return Qr(()=>{n.current&&(n.current.indeterminate=r>0&&!s)},[r,s]),pe("label",{className:"local-evidencehub-rview-pickwrap",children:[N("input",{ref:n,type:"checkbox",className:"local-evidencehub-rview-pick",checked:s,disabled:o.length===0,onChange:l=>e.onSelectPage(l.target.checked)}),N("span",{className:"visually-hidden",children:e.pagelabel})]})},$t=({selection:e,row:t})=>e.locked.has(t.id)?N("span",{className:"local-evidencehub-rview-pickwrap local-evidencehub-rview-pick--none"}):pe("label",{className:"local-evidencehub-rview-pickwrap",children:[N("input",{type:"checkbox",className:"local-evidencehub-rview-pick",checked:e.selected.has(t.id),onChange:n=>e.onSelect(t.id,n.target.checked)}),N("span",{className:"visually-hidden",children:e.label(t)})]}),to=({labels:e,columns:t,lead:n,rows:o,widths:r,sizing:s,sort:l,direction:c,selection:m,renderLead:a,renderCell:d,onSort:u,onWidth:p,onWidthCommit:h})=>{let f=ft(null),b=ft(null),v=ft(null),k=t.reduce((g,E)=>g+J(s,r,E.key),0),w=g=>{g.currentTarget.classList.toggle("is-scrolled",g.currentTarget.scrollLeft>0)},C=(g,E)=>{let A=b.current?.querySelector(`col[data-col="${CSS.escape(g)}"]`);!A||!b.current||(A.style.width=`${E}px`,b.current.style.width=`${k-J(s,r,g)+E}px`)},R=(g,E)=>Math.round(Math.min(s.maximum,Math.max(s.minimumWidth(g),E))),I=(g,E)=>{if(g.button!==0)return;g.preventDefault(),g.currentTarget.setPointerCapture(g.pointerId),g.currentTarget.classList.add("is-active");let A=J(s,r,E);v.current={key:E,x:g.clientX,width:A,now:A}},_=g=>{let E=v.current;if(!E)return;let A=document.documentElement.dir==="rtl",G=(g.clientX-E.x)*(A?-1:1),H=R(E.key,E.width+G);H!==E.now&&(C(E.key,H),E.now=H)},j=g=>{let E=v.current;v.current=null,g.currentTarget.classList.remove("is-active"),E&&E.now!==E.width&&p(E.key,E.now)},F=(g,E)=>{let A=document.documentElement.dir==="rtl",G=0;if(g.key==="ArrowRight")G=A?-pt:pt;else if(g.key==="ArrowLeft")G=A?pt:-pt;else if(g.key==="Home"){g.preventDefault(),p(E,null,!0);return}if(G===0)return;g.preventDefault();let H=R(E,J(s,r,E)+G);H!==J(s,r,E)&&p(E,H,!0)};return N("div",{className:"local-evidencehub-rview-gridframe",ref:f,tabIndex:0,role:"region","aria-label":e.grid,onScroll:w,children:pe("table",{className:"local-evidencehub-rview-grid",ref:b,style:{width:`${k}px`},children:[N("caption",{className:"visually-hidden",children:e.caption}),N("colgroup",{children:t.map(g=>N("col",{"data-col":g.key,style:{width:`${J(s,r,g.key)}px`}},g.key))}),N("thead",{children:N("tr",{children:t.map(g=>{let E=Jr(l===g.key,c),A=N("span",{className:"local-evidencehub-rview-th-title",children:g.title}),G=g.sortable?pe("button",{type:"button",className:"local-evidencehub-rview-sortbtn",onClick:()=>u(g.key),children:[A,N("span",{className:"local-evidencehub-rview-arrow","aria-hidden":"true",children:Yr[E]})]}):N("span",{className:"local-evidencehub-rview-plain",children:A});return pe("th",{scope:"col",className:g.key===n?"local-evidencehub-rview-fixed":void 0,"aria-sort":g.sortable?E:void 0,title:g.title,"data-column":g.key,children:[m&&g.key===n?pe("div",{className:"local-evidencehub-rview-lead",children:[N(Xr,{selection:m,rows:o}),G]}):G,N("span",{className:"local-evidencehub-rview-resize",role:"separator","aria-orientation":"vertical","aria-label":U(e.resize,g.title),"aria-valuemin":s.minimumWidth(g.key),"aria-valuemax":s.maximum,"aria-valuenow":J(s,r,g.key),tabIndex:0,onPointerDown:H=>I(H,g.key),onPointerMove:_,onPointerUp:j,onPointerCancel:j,onDoubleClick:()=>{J(s,r,g.key)!==s.defaultWidth(g.key)&&p(g.key,null)},onKeyDown:H=>F(H,g.key),onBlur:h})]},g.key)})})}),N("tbody",{children:o.map(g=>N("tr",{"data-record":g.id,className:m?.selected.has(g.id)?"local-evidencehub-rview-row--selected":void 0,children:t.map(E=>E.key===n?N("th",{scope:"row",className:"local-evidencehub-rview-fixed",children:m?pe("div",{className:"local-evidencehub-rview-lead",children:[N($t,{selection:m,row:g}),a(g,E)]}):a(g,E)},E.key):N("td",{children:d(g,E)},E.key))},g.id))})]})})},no=({columns:e,lead:t,widths:n,sizing:o})=>{let r=e.reduce((l,c)=>l+J(o,n,c.key),0),s=["local-evidencehub-rview-skb--w80","local-evidencehub-rview-skb--w60","local-evidencehub-rview-skb--w40"];return N("div",{className:"local-evidencehub-rview-gridframe","aria-hidden":"true",children:pe("table",{className:"local-evidencehub-rview-grid",style:{width:`${r}px`},children:[N("colgroup",{children:e.map(l=>N("col",{style:{width:`${J(o,n,l.key)}px`}},l.key))}),N("thead",{children:N("tr",{children:e.map(l=>N("th",{className:l.key===t?"local-evidencehub-rview-fixed":void 0,children:N("span",{className:"local-evidencehub-rview-plain",children:N("span",{className:"local-evidencehub-rview-th-title",children:l.title})})},l.key))})}),N("tbody",{children:Array.from({length:8},(l,c)=>N("tr",{className:"local-evidencehub-rview-sk",children:e.map((m,a)=>N("td",{className:m.key===t?"local-evidencehub-rview-fixed":void 0,children:N("span",{className:"local-evidencehub-rview-skb "+s[(c+a)%3]})},m.key))},c))})]})})};import{jsx as q,jsxs as Ue}from"react/jsx-runtime";var es=({labels:e,row:t,single:n,selection:o,renderCard:r})=>{let[s,l]=Zr(!1),c=r(t),m=!n||s,a=o?.selected.has(t.id)??!1;return Ue("article",{className:"local-evidencehub-rview-card"+(a?" local-evidencehub-rview-card--selected":""),role:"listitem","data-record":t.id,children:[Ue("div",{className:"local-evidencehub-rview-card-l1",children:[o?q($t,{selection:o,row:t}):null,c.head]}),c.lines,c.fields.length>0?Ue("div",{className:"local-evidencehub-rview-card-more",children:[n?q("button",{type:"button",className:"btn btn-link btn-sm local-evidencehub-rview-linkbtn","aria-expanded":s,onClick:()=>l(!s),children:s?e.less:e.more}):null,m?q("dl",{className:"local-evidencehub-rview-card-list",children:c.fields.map(d=>Ue("div",{className:"local-evidencehub-rview-card-item",children:[q("dt",{children:d.title}),q("dd",{children:d.content})]},d.key))}):null]}):null]})},oo=({labels:e,rows:t,single:n,selection:o,renderCard:r})=>q("div",{className:"local-evidencehub-rview-cards"+(n?" local-evidencehub-rview-cards--single":""),role:"list",children:t.map(s=>q(es,{labels:e,row:s,single:n,selection:o,renderCard:r},s.id))}),ro=({single:e})=>q("div",{className:"local-evidencehub-rview-cards"+(e?" local-evidencehub-rview-cards--single":""),"aria-hidden":"true",children:Array.from({length:e?4:6},(t,n)=>Ue("div",{className:"local-evidencehub-rview-card local-evidencehub-rview-sk",children:[q("span",{className:"local-evidencehub-rview-skb local-evidencehub-rview-skb--w60"}),q("span",{className:"local-evidencehub-rview-skb local-evidencehub-rview-skb--w80"}),q("span",{className:"local-evidencehub-rview-skb local-evidencehub-rview-skb--w60"}),q("span",{className:"local-evidencehub-rview-skb local-evidencehub-rview-skb--w40"})]},n))});import{Fragment as io,jsx as ie,jsxs as Oe}from"react/jsx-runtime";var ns=({labels:e,loaded:t,error:n,problem:o,total:r,filtered:s,cards:l,narrow:c,skeleton:m,children:a,onRetry:d})=>{let u=Oe("p",{className:"local-evidencehub-rview-error",role:"alert",children:[o??e.loaderror," ",ie("button",{type:"button",className:"btn btn-sm btn-outline-secondary",onClick:d,children:e.retry})]});return n&&(!t||r===0)?u:t?r===0?Oe("div",{className:"local-evidencehub-rview-empty",children:[ie("p",{className:"local-evidencehub-rview-empty-title",children:s?e.nomatch:e.empty}),s?ie("p",{className:"local-evidencehub-rview-empty-text",children:e.nomatchhelp}):null]}):Oe("div",{className:"local-evidencehub-rview-dim",children:[n?u:null,a,l?null:ie("p",{className:"local-evidencehub-rview-hint",children:e.scrollhint})]}):Oe(io,{children:[l?ie(ro,{single:c}):ie(no,{...m}),ie("span",{className:"visually-hidden",role:"status",children:e.loading})]})},so=e=>{let t=ts(null);return Oe(io,{children:[Oe("section",{ref:t,className:"local-evidencehub-rview-region","aria-label":e.labels.caption,"aria-busy":e.loading,"data-region":"local-evidencehub-rows",tabIndex:-1,children:[e.loading&&e.loaded?ie("div",{className:"local-evidencehub-rview-progress"}):null,ie(ns,{...e,onRetry:()=>{t.current?.focus(),e.onRetry()}})]}),e.dock??null]})};import{requireAsync as lo}from"@moodle/lms/core/amd";var ao=async e=>(await lo("core/first"),lo(e)),co=async(e,t,n,o)=>{try{await(await ao("local_evidencehub/drawer")).open(e,t,n,o)}catch(r){try{(await ao("core/notification")).exception(r)}catch{window.console.error(r)}}};import{useRef as os}from"react";import{Fragment as is,jsx as S,jsxs as $}from"react/jsx-runtime";var rs="\u2013",vt=({label:e,value:t,sub:n})=>$("div",{className:"local-evidencehub-rview-tile",children:[S("div",{className:"local-evidencehub-rview-tile-label",children:e}),S("div",{className:"local-evidencehub-rview-tile-value",children:t}),S("div",{className:"local-evidencehub-rview-tile-sub",children:n})]}),uo=({label:e,share:t,figure:n,title:o,disabled:r,onPress:s})=>S("li",{className:"local-evidencehub-rview-hitem",children:$("button",{type:"button",className:"local-evidencehub-rview-hrow",title:o,disabled:r,onClick:s,children:[S("span",{className:"local-evidencehub-rview-hrow-label",children:e}),S("span",{className:"local-evidencehub-rview-track","aria-hidden":"true",children:S("span",{className:"local-evidencehub-rview-fill",style:{width:`${Math.round(Math.min(1,Math.max(0,t))*100)}%`}})}),S("span",{className:"local-evidencehub-rview-hrow-n",children:n})]})}),ss=()=>$("div",{"aria-hidden":"true",children:[S("div",{className:"local-evidencehub-rview-band",children:Array.from({length:4},(e,t)=>$("div",{className:"local-evidencehub-rview-tile local-evidencehub-rview-sk",children:[S("span",{className:"local-evidencehub-rview-skb local-evidencehub-rview-skb--w60"}),S("span",{className:"local-evidencehub-rview-skb local-evidencehub-rview-skb--big"}),S("span",{className:"local-evidencehub-rview-skb local-evidencehub-rview-skb--w80"})]},t))}),S("div",{className:"local-evidencehub-rview-dist",children:[0,1].map(e=>$("div",{className:"local-evidencehub-rview-panel local-evidencehub-rview-sk",children:[S("span",{className:"local-evidencehub-rview-skb local-evidencehub-rview-skb--w40"}),S("span",{className:"local-evidencehub-rview-skb"}),S("span",{className:"local-evidencehub-rview-skb"}),S("span",{className:"local-evidencehub-rview-skb"})]},e))})]}),mo=e=>{let{labels:t,summary:n,loading:o,error:r,canfilter:s,chosenstatus:l,onStatus:c,onCompetency:m}=e,a=os(null),d=()=>{a.current?.focus(),e.onRetry()},u;if(n===null&&r)u=$("p",{className:"local-evidencehub-rview-error",role:"alert",children:[t.loaderror," ",S("button",{type:"button",className:"btn btn-sm btn-outline-secondary",onClick:d,children:t.retry})]});else if(n===null)u=$(is,{children:[S(ss,{}),S("span",{className:"visually-hidden",role:"status",children:t.loadband})]});else{let p=n.rate??null,h=n.distribution.filter(v=>v.count>0||String(v.status)===l),f=Math.max(1,...h.map(v=>v.count)),b=Math.max(1,...n.worst.map(v=>v.count));u=$("div",{className:"local-evidencehub-rview-dim",children:[r?$("p",{className:"local-evidencehub-rview-error",role:"alert",children:[t.loaderror," ",S("button",{type:"button",className:"btn btn-sm btn-outline-secondary",onClick:d,children:t.retry})]}):null,$("div",{className:"local-evidencehub-rview-band",children:[S(vt,{label:t.workers,value:M(n.workers),sub:n.hidden>0?U(t.hiddenworkers,M(n.hidden)):t.workerssub}),S(vt,{label:t.ready,value:p===null?rs:M(n.ready),sub:p===null?t.readynone:U(t.readysub,M(Math.round(p*100)))}),S(vt,{label:t.attentiontile,value:M(n.attention),sub:U(t.attentionsub,M(n.pairs))}),S(vt,{label:t.expiring,value:M(n.expiring),sub:t.expiringsub})]}),$("div",{className:"local-evidencehub-rview-dist",children:[$("div",{className:"local-evidencehub-rview-panel",children:[S("div",{className:"local-evidencehub-rview-panel-title",children:S("span",{children:t.bystatus})}),S("ul",{className:"local-evidencehub-rview-hlist",children:h.map(v=>S(uo,{label:v.label,share:v.count/f,figure:M(v.count),title:U(t.showpairsof,v.label),disabled:!s,onPress:()=>c(v.status)},v.status))})]}),$("div",{className:"local-evidencehub-rview-panel",children:[S("div",{className:"local-evidencehub-rview-panel-title",children:S("span",{children:t.worst})}),n.worst.length>0?S("ul",{className:"local-evidencehub-rview-hlist",children:n.worst.map(v=>S(uo,{label:v.name,share:v.count/b,figure:M(v.count),title:U(t.showpairsof,v.name),disabled:!s,onPress:()=>m(v.competencyid)},v.competencyid))}):S("p",{className:"local-evidencehub-rview-note",children:t.noworst})]})]})]})}return $("section",{ref:a,className:"local-evidencehub-rview-region local-evidencehub-rview-bandregion","aria-label":t.bandlabel,"aria-busy":o,"data-region":"local-evidencehub-band",tabIndex:-1,children:[o&&n!==null?S("div",{className:"local-evidencehub-rview-progress"}):null,u]})};var po=e=>Object.fromEntries(e.filter(([,t])=>t!=="").map(([t,n])=>[t,[n]])),fo=(e,t)=>[...new Set([...Object.keys(e),...Object.keys(t)])].map(n=>[n,t[n]?.[0]??""]).filter(([n,o])=>o!==(e[n]?.[0]??"")),vo=(e,t)=>({catalogue:e.columns.map(n=>({key:n.key,label:n.title,fixed:n.fixed})),shown:e.columns.filter(n=>n.fixed||n.active).map(n=>n.key),sets:e.presets.map(n=>({name:n.name,label:t(n.name),active:n.active})),isDefault:e.usedefault,hasWidths:e.haswidths,onChange:n=>e.columns.filter(o=>!o.fixed&&o.active!==n.includes(o.key)).forEach(o=>e.onColumn(o.key,!o.active)),onSet:n=>e.presets.filter(o=>o.name===n).forEach(o=>e.onPreset(o)),onDefault:e.onDefaultColumns,onResetWidths:e.onResetWidths}),bo=(e,t,n)=>({value:e,automatic:!0,choices:[{value:"table"},{value:"cards"}],links:t,onChange:n});import{useEffect as ps,useId as fs,useRef as vs,useState as bs}from"react";import{useMemo as ls}from"react";import{jsx as as}from"react/jsx-runtime";var W=({assets:e,name:t,className:n=""})=>{let o=Object.hasOwn(e.icons,t)?e.icons[t]:null,r=ls(()=>({__html:o??""}),[o]);return o===null?null:as("span",{className:`local-evidencehub-kit-icon ${n}`.trim(),"aria-hidden":"true",dangerouslySetInnerHTML:r})};import{useLayoutEffect as cs}from"react";var ho="--local-evidencehub-kit-room",us=.7,ds=8,ms=256,bt=(e,t)=>{cs(()=>{let n=e.current;if(!t||!n)return;let o=()=>{let r=window.innerHeight-n.getBoundingClientRect().top-ds;n.style.setProperty(ho,`${Math.min(window.innerHeight*us,Math.max(r,ms))}px`)};return o(),window.addEventListener("resize",o),window.addEventListener("scroll",o,!0),()=>{window.removeEventListener("resize",o),window.removeEventListener("scroll",o,!0),n.style.removeProperty(ho)}},[e,t])};import{Fragment as go,jsx as V,jsxs as Wt}from"react/jsx-runtime";var hs=e=>{let t=Array.from(e.currentTarget.querySelectorAll('[role^="menuitem"]')),n=t.indexOf(document.activeElement),o={ArrowDown:(n+1)%t.length,ArrowUp:(Math.max(n,0)-1+t.length)%t.length,Home:0,End:t.length-1};e.key===" "&&t[n]instanceof HTMLAnchorElement?(e.preventDefault(),t[n].click()):e.key in o&&t.length>0&&(e.preventDefault(),t[o[e.key]].focus())},gs=e=>{try{return["http:","https:"].includes(new URL(e,document.baseURI).protocol)}catch{return!1}},ws=({assets:e,item:t,kind:n,stop:o,reason:r,onFocus:s,onSelect:l})=>{let c=Wt(go,{children:[n==="menuitemcheckbox"?V("span",{className:"local-evidencehub-kit-box","aria-hidden":"true",children:V(W,{assets:e,name:"tick"})}):V(W,{assets:e,name:t.icon??""}),V("span",{className:"local-evidencehub-kit-menu-label",children:t.label}),t.hint?Wt(go,{children:[" ",V("span",{className:"local-evidencehub-kit-menu-hint"+(t.marked?" local-evidencehub-kit-menu-hint--new":""),children:t.hint})]}):null,n==="menuitemradio"?V(W,{assets:e,name:"tick",className:"local-evidencehub-kit-tick"}):null]}),m={className:"local-evidencehub-kit-menu-item"+(t.destructive?" local-evidencehub-kit-menu-item--danger":""),role:n,tabIndex:o?0:-1,"aria-disabled":t.disabled?!0:void 0,"aria-describedby":r,onFocus:s,onClick:l};return t.href===void 0?V("button",{type:"button","aria-checked":n==="menuitem"?void 0:!!t.checked,...m,children:c}):V("a",{href:t.disabled?void 0:t.href,...m,className:`${m.className} dropdown-item`,children:c})},wo=({assets:e,id:t,label:n,open:o,sections:r,onSelect:s})=>{let l=fs(),c=vs(null),[m,a]=bs(null);bt(c,o);let d=r.map(f=>({...f,items:f.items.map(b=>b.href===void 0||gs(b.href)?b:{...b,disabled:!0})})),u=d.flatMap(f=>f.items),p=u.filter(f=>!f.disabled),h=(u.find(f=>f.key===m)??p.find(f=>f.checked)??p[0]??u[0])?.key;return ps(()=>{o?c.current?.querySelector('[tabindex="0"]')?.focus():a(null)},[o]),V("div",{className:"local-evidencehub-kit-menu",id:t,role:"menu","aria-label":n,hidden:!o,ref:c,onKeyDown:hs,children:d.map((f,b)=>{let v=`${l}-${b}`,k=`${v}-note`;return Wt("div",{className:"local-evidencehub-kit-menu-section",role:f.label?"group":"presentation","aria-labelledby":f.label?v:void 0,children:[b>0?V("div",{className:"local-evidencehub-kit-menu-sep",role:"separator"}):null,f.label?V("div",{className:"local-evidencehub-kit-menu-head",id:v,role:"presentation",children:f.label}):null,f.items.map(w=>V(ws,{assets:e,item:w,kind:f.kind,stop:w.key===h,reason:f.note&&w.disabled&&!w.checked?k:void 0,onFocus:()=>a(w.key),onSelect:()=>{w.disabled||s(w)}},w.key)),f.note?V("div",{className:"local-evidencehub-kit-menu-note",id:k,role:"presentation",children:f.note}):null]},v)})})},je=({sections:e,onClose:t,...n})=>V(wo,{...n,sections:e.filter(o=>o.items.length>0).map(({label:o,choices:r,note:s,items:l})=>({label:o,kind:r?"menuitemradio":"menuitem",note:s,items:l})),onSelect:o=>{o.onSelect?.(),t()}}),Gt=({groups:e,actions:t=[],...n})=>V(wo,{...n,sections:[...e.map(o=>({...o,kind:"menuitemcheckbox"})),{kind:"menuitem",items:t}].filter(o=>o.items.length>0),onSelect:o=>o.onSelect?.()});import{useRef as Es}from"react";import{useCallback as ys,useEffect as yo,useRef as ks}from"react";var Rs=(e,t,n)=>{let o=window.getComputedStyle(e.currentTarget).direction==="rtl";switch(e.key){case"Home":return 0;case"End":return n-1;case"ArrowDown":case(o?"ArrowLeft":"ArrowRight"):return(t+1)%n;case"ArrowUp":case(o?"ArrowRight":"ArrowLeft"):return(Math.max(t,0)-1+n)%n;default:return-1}},ht=(e,t)=>{let n=Array.from(e.currentTarget.querySelectorAll('[role="radio"]')),o=n.length===0?-1:Rs(e,n.indexOf(document.activeElement),n.length);o<0||(e.preventDefault(),t(o),n[o].focus())},qe=()=>{let e=ks(null);return yo(()=>{let t=document.activeElement;if(e.current&&(t===null||t===document.body)){let n=e.current();e.current=null,n?.focus()}}),yo(()=>{let t=()=>{e.current=null};return document.addEventListener("pointerdown",t,!0),document.addEventListener("keydown",t,!0),()=>{document.removeEventListener("pointerdown",t,!0),document.removeEventListener("keydown",t,!0)}},[]),ys(t=>{e.current=t},[])};var z=(e,t)=>(e??"").split("{$a}").join(t),gt=(e,t)=>(e??"").replace(/\{\$a->(\w+)\}/g,(n,o)=>Object.hasOwn(t,o)?t[o]:n);function D(e){try{return new Intl.NumberFormat(document.documentElement.lang||void 0).format(e)}catch{return String(e)}}var X=e=>e.normalize("NFD").replace(/\p{M}/gu,"").toLocaleLowerCase().trim();import{jsx as Kt,jsxs as ko}from"react/jsx-runtime";var Ut=({assets:e,chips:t,onClearAll:n,aside:o,fallback:r})=>{let s=Es(null),l=qe(),c=m=>{let a=s.current?.querySelectorAll(".local-evidencehub-kit-chip")??[];return a[Math.min(m,a.length-1)]??r?.()??null};return ko("div",{className:"local-evidencehub-kit-chips","data-region":"local-evidencehub-kit-chips",hidden:t.length===0&&!o,ref:s,children:[t.map((m,a)=>ko("button",{type:"button",className:"local-evidencehub-kit-chip","aria-label":z(e.strings.removefilter,m.text),onClick:()=>{l(()=>c(a)),m.onRemove()},children:[Kt("span",{className:"local-evidencehub-kit-chip-text",children:m.text}),Kt(W,{assets:e,name:"remove"})]},m.key)),t.length>1?Kt("button",{type:"button",className:"local-evidencehub-kit-clearall",onClick:()=>{l(()=>c(0)),n()},children:e.strings.clearall}):null,o]})};import{jsx as Ro}from"react/jsx-runtime";var fe=({value:e,loud:t=!1})=>e===void 0?null:t?Ro("span",{className:"local-evidencehub-kit-badge","aria-hidden":"true",hidden:e===0,children:D(e)}):Ro("small",{className:"local-evidencehub-kit-counter",children:D(e)});import{useCallback as si,useEffect as Jo,useLayoutEffect as sn,useRef as yt,useState as an}from"react";import{createPortal as ii}from"react-dom";var jt=(e,t)=>e.map((n,o)=>({key:`link-${o}`,label:n.label,icon:n.icon??t,href:n.href})),Eo=({strings:e},t)=>{let n=(o,r)=>({label:o,choices:!0,note:r?.choices.find(s=>s.unavailable)?.unavailable,items:(r?.choices??[]).map(s=>({key:`${o}-${s.value}`,label:s.label,icon:s.icon,checked:s.value===r?.value,disabled:!!s.unavailable,onSelect:()=>r?.onChange(s.value)}))});return[n(e.groupby,t.group),n(e.sortby,t.sort)]},qt=({strings:e},t)=>{let n={auto:e.viewauto,table:e.table,cards:e.cards,list:e.list};return[...t.automatic?[{value:"auto",hint:e.viewautohint}]:[],...t.choices].map(r=>({...r,label:r.label??n[r.value]??r.value,icon:r.icon??r.value}))},Co=(e,t)=>{let n=[],o=[];return qt(e,t).forEach(r=>(r.separated?o:n).push({key:`view-${r.value}`,label:r.label,icon:r.icon,hint:r.hint,checked:r.value===t.value,onSelect:()=>t.onChange(r.value)})),[{choices:!0,items:n},{choices:!0,items:o},{items:jt(t.links??[],"table")}]},So=({strings:e},t)=>{let{limit:n}=t,o=new Set(t.shown),r=t.catalogue.filter(a=>!a.fixed&&o.has(a.key)).length,s=n!==void 0&&r>=n.most,l=r<=(n?.least??0),c=a=>t.onChange(t.catalogue.filter(d=>d.fixed||(d.key===a?!o.has(a):o.has(d.key))).map(d=>d.key)),m=[...new Set(t.catalogue.map(a=>a.heading))];return[{label:e.columnsets,items:(t.sets??[]).map(a=>({key:`set-${a.name}`,label:a.label,checked:a.active,onSelect:()=>{a.active||t.onSet?.(a.name)}}))},...m.map(a=>({label:a,note:s?n.note:void 0,items:t.catalogue.filter(d=>d.heading===a).map(d=>({key:`column-${d.key}`,label:d.label,hint:d.hint??(d.fixed&&e.alwaysshown||d.isnew&&e.new||void 0),marked:d.isnew&&!d.hint&&!d.fixed,checked:d.fixed||o.has(d.key),disabled:d.fixed||(o.has(d.key)?l:s),onSelect:()=>c(d.key)}))}))]},xo=({strings:e},t)=>[{key:"default",label:e.defaultcolumns,icon:"columns",disabled:t.isDefault,onSelect:t.onDefault},...t.onResetWidths?[{key:"widths",label:e.resetwidths,icon:"reset",disabled:!t.hasWidths,onSelect:t.onResetWidths}]:[]];var le=(e,t)=>{if(!e)return{};let n=()=>e(t),o=()=>e(null);return{onPointerEnter:r=>{(r.pointerType==="mouse"||r.pointerType==="pen")&&n()},onPointerLeave:o,onFocus:n,onBlur:o}};import{jsx as zt,jsxs as Cs}from"react/jsx-runtime";var Fe=({assets:e,icon:t,label:n,tip:o,chevron:r=!1,badge:s,pressed:l,popup:c,expanded:m,controls:a,held:d=!1,preview:u,onClick:p,onKeyDown:h,ref:f})=>Cs("button",{type:"button",className:"local-evidencehub-kit-iconbtn","aria-label":n,"data-local-evidencehub-kit-tip":o??n,"aria-pressed":l,"aria-haspopup":c,"aria-expanded":m,"aria-controls":a,"aria-disabled":d||void 0,ref:f,onClick:d?void 0:p,onKeyDown:d?void 0:h,...u?le(u.onPreview,u.criterion):{},children:[zt(W,{assets:e,name:t}),r?zt(W,{assets:e,name:"chevron",className:"local-evidencehub-kit-chevron"}):null,zt(fe,{value:s,loud:!0})]});import{jsx as Ae,jsxs as No}from"react/jsx-runtime";var Po=({id:e,assets:t,favourites:n,organise:o,columns:r,view:s,downloads:l,downloadsHeld:c,inforce:m,filters:a,onPreview:d,layer:u,setLayer:p,closeLayer:h})=>{let{strings:f}=t,b=l.length>0||c;if(m===null&&!b&&![n,o,r,s].some(Boolean))return null;let v=(C,R,I)=>{let _=I!==void 0;return No("span",{className:"local-evidencehub-kit-anchor",children:[Ae(Fe,{assets:t,...R,chevron:_,popup:_?"menu":"dialog",expanded:u===C,controls:`${e}-${C}`,onClick:()=>p(u===C?null:C),onKeyDown:j=>{_&&(j.key==="ArrowDown"||j.key==="ArrowUp")&&(j.preventDefault(),p(C))},ref:C==="filters"?a:void 0}),I]})},k=(C,R)=>({assets:t,id:`${e}-${C}`,label:R,open:u===C}),w=s?qt(t,s):[];return No("div",{className:"local-evidencehub-kit-capsule",children:[n?Ae(Fe,{assets:t,icon:n.pressed?"staron":"star",label:n.count===void 0?f.favourites:z(f.favouritescount,D(n.count)),tip:f.favourites,pressed:n.pressed,preview:{criterion:{kind:"favourites"},onPreview:d},onClick:n.onToggle}):null,m===null?null:v("filters",{icon:"filter",label:m>0?z(f.filtersinforce,D(m)):f.filters,badge:m}),o?v("organise",{icon:"organise",label:f.organise},Ae(je,{...k("organise",f.organise),sections:Eo(t,o),onClose:h})):null,r?v("columns",{icon:"columns",label:f.columns},Ae(Gt,{...k("columns",f.columns),groups:So(t,r),actions:xo(t,r)})):null,s?v("view",{icon:(w.find(C=>C.value===s.value)??w[0])?.icon??"list",label:f.view},Ae(je,{...k("view",f.view),sections:Co(t,s),onClose:h})):null,b?v("download",{icon:"download",label:f.download,held:c},Ae(je,{...k("download",f.download),sections:[{items:jt(l,"download")}],onClose:h})):null]})};import{useEffect as Ss,useId as xs,useRef as Mo,useState as Lo}from"react";import{Fragment as Ts,jsx as O,jsxs as oe}from"react/jsx-runtime";var Ns=8,Qt=50,Yt=(e,t,n)=>{let o={...e,[t]:n};return n.length===0&&delete o[t],o},To=(e,t)=>e.options.filter(n=>n.count!==0||t.includes(n.value)),Oo=(e,t,n)=>t.includes(n)?t.filter(o=>o!==n):e.kind==="single"?[n]:[...t,n],Ps=({assets:e,facet:t,shown:n,chosen:o,headid:r,onChoose:s,onPreview:l})=>{let{strings:c}=e,[m,a]=Lo(""),[d,u]=Lo(""),p=Mo(null),h=qe(),f=(t.groupings??[]).length>1?t.groupings??[]:[],b=f.find(R=>R.id===d)?.options??null,v=X(m),k=n.filter(R=>o.includes(R.value)),w=n.filter(R=>!o.includes(R.value)&&X(R.label).includes(v)&&(b===null||b.includes(R.value))),C=z(t.find?.label??c.searchoptions,D(t.total??t.options.length));return oe(Ts,{children:[oe("div",{className:"local-evidencehub-kit-fpanel-find",children:[O("input",{ref:p,type:"search",className:"form-control form-control-sm",placeholder:C,"aria-label":C,autoComplete:"off",value:m,onChange:R=>a(R.target.value)}),f.length>0?oe("select",{className:"form-select form-select-sm","aria-label":c.grouping,value:d,onChange:R=>u(R.target.value),children:[O("option",{value:"",children:c.allgroupings}),f.map(R=>O("option",{value:R.id,children:R.name},R.id))]}):null]}),oe("div",{className:"local-evidencehub-kit-fpanel-list",role:"group","aria-labelledby":r,children:[[...k,...w.slice(0,Qt)].map(R=>oe("button",{type:"button",className:"local-evidencehub-kit-fpanel-row","aria-pressed":o.includes(R.value),onClick:()=>{h(()=>p.current),s(Oo(t,o,R.value))},...le(l,{kind:"facet",facet:t.key,value:R.value}),children:[O("span",{className:"local-evidencehub-kit-box","aria-hidden":"true",children:O(W,{assets:e,name:"tick"})}),O("span",{className:"local-evidencehub-kit-fpanel-label",children:R.label})," ",O(fe,{value:R.count})]},R.value)),w.length>Qt?O("p",{className:"local-evidencehub-kit-note",children:z(f.length>0?c.moregrouping:c.more,D(w.length-Qt))}):null,k.length+w.length===0?O("p",{className:"local-evidencehub-kit-note",children:t.find?.nomatch??c.nomatch}):null]})]})},Ls=({assets:e,facet:t,shown:n,chosen:o,headid:r,onChoose:s,onPreview:l})=>{let c=t.kind==="single",m=c?[{value:"",label:e.strings.any},...n]:n,a=o[0]??"",d=n.some(p=>p.value===a)?a:"",u=p=>{s(c?p===""?[]:[p]:Oo(t,o,p))};return O("div",{className:"local-evidencehub-kit-fpanel-opts",role:c?"radiogroup":"group","aria-labelledby":r,onKeyDown:c?p=>ht(p,h=>u(m[h].value)):void 0,children:m.map(p=>oe("button",{type:"button",className:"local-evidencehub-kit-fpanel-opt",onClick:()=>u(p.value),...p.value===""?{}:le(l,{kind:"facet",facet:t.key,value:p.value}),...c?{role:"radio","aria-checked":p.value===a,tabIndex:p.value===d?0:-1}:{"aria-pressed":o.includes(p.value)},children:[O("span",{className:"local-evidencehub-kit-fpanel-label",children:p.label})," ",O(fe,{value:p.count})]},p.value))})},Ms=({assets:e,facet:t,chosen:n,onChoose:o,onPreview:r})=>{let s=xs(),l=To(t,n),c=t.options.length>Ns?Ps:Ls;return l.length===0?null:oe("div",{className:"local-evidencehub-kit-fpanel-group",children:[O("div",{className:"local-evidencehub-kit-fpanel-head",id:s,children:t.label}),O(c,{assets:e,facet:t,shown:l,chosen:n,headid:s,onChoose:o,onPreview:r}),t.note?O("p",{className:"local-evidencehub-kit-note",children:t.note}):null]})},Jt=({assets:e,id:t,open:n,sheet:o=!1,restored:r=!1,facets:s,values:l,total:c,note:m,onChange:a,onClear:d,onShow:u,onPreview:p})=>{let{strings:h}=e,f=Mo(null),b=qe();bt(f,n&&!o);let v=s.some(w=>w.options.some(C=>C.count!==void 0)),k=s.length>0&&s.every(w=>To(w,l[w.key]??[]).length===0);return Ss(()=>{n&&!r&&f.current?.focus()},[n,o]),oe("div",{className:"local-evidencehub-kit-fpanel"+(o?" local-evidencehub-kit-fpanel--sheet":""),id:t,role:"dialog","aria-label":h.filters,tabIndex:-1,hidden:!n,ref:f,children:[oe("div",{className:"local-evidencehub-kit-fpanel-body",children:[s.map(w=>O(Ms,{assets:e,facet:w,chosen:l[w.key]??[],onChoose:C=>{b(()=>f.current),a(Yt(l,w.key,C))},onPreview:p},w.key)),k?O("p",{className:"local-evidencehub-kit-note",children:h.nomatch}):null,m?O("div",{className:"local-evidencehub-kit-note",children:m}):null]}),oe("div",{className:"local-evidencehub-kit-fpanel-foot",children:[O("button",{type:"button",className:"btn btn-sm btn-outline-secondary",onClick:d,children:h.clearfilters}),O("button",{type:"button",className:"btn btn-sm btn-primary",onClick:u,children:c!==null&&v?z(h.showcount,D(c)):h.show})]})]})};import{useEffect as _s,useRef as Vs}from"react";import{useEffect as wt,useRef as Do}from"react";var Os=5,Fs=8,As=5,Fo=(e,t)=>{let n=e.indexOf(t);if(n<0)return-1;for(;n>=0;){if(n===0||!/[\p{L}\p{N}]/u.test(e.charAt(n-1)))return 0;n=e.indexOf(t,n+1)}return 1},Is=({label:e,group:t=""},n)=>{let o=[Fo(X(e),n),Fo(X(t),n)];return[o[0]===0,o[1]===0,o[0]===1,o[1]===1].indexOf(!0)},Ao=(e,t,n)=>e.map(o=>({suggestion:o,rank:Is(o,t)})).filter(({rank:o})=>o>=0).sort((o,r)=>o.rank-r.rank||(r.suggestion.count??-1)-(o.suggestion.count??-1)).slice(0,n).map(({suggestion:o})=>o),Io=({filters:e,items:t=[]},n,o)=>{let r=X(n),s=e.filter(({count:l})=>l!==0);return r.length<Math.max(o,1)?{filters:s.sort((l,c)=>(c.count??-1)-(l.count??-1)).slice(0,Os),items:[]}:{filters:Ao(s,r,Fs),items:Ao(t,r,As)}},Ho=(e,t)=>{let n=X(t),o=Array.from(e).flatMap((m,a)=>(X(m)||(m.trim()===""?" ":"")).split("").map(d=>({folded:d,place:a}))),r=n===""?-1:o.map(({folded:m})=>m).join("").indexOf(n);if(r<0)return[e,"",""];let s=Array.from(e),l=o[r].place,c=o[r+n.length-1].place+1;return[s.slice(0,l).join(""),s.slice(l,c).join(""),s.slice(c).join("")]};import{Fragment as Bo,jsx as Ie,jsxs as ze}from"react/jsx-runtime";var Hs=({id:e,suggestion:t,typed:n,active:o,onChoose:r,criterion:s,onPreview:l})=>{let{label:c,group:m,count:a}=t,[d,u,p]=Ho(c,n),h=Do(null);return wt(()=>{o&&h.current?.scrollIntoView?.({block:"nearest"})},[o]),ze("div",{className:"local-evidencehub-kit-suggest-option",id:e,role:"option","aria-selected":o,ref:h,onClick:r,...le(l,s),children:[ze("span",{className:"local-evidencehub-kit-suggest-label",title:c,children:[d,u===""?null:Ie("mark",{className:"local-evidencehub-kit-suggest-mark",children:u}),p]}),m?ze(Bo,{children:[" ",Ie("span",{className:"local-evidencehub-kit-suggest-group",children:m})]}):null,a===void 0?null:ze(Bo,{children:[" ",Ie("span",{className:"local-evidencehub-kit-suggest-count",children:D(a)})]})]})},Bs=(e,t)=>{let n=Do(t);wt(()=>{n.current=t}),wt(()=>n.current?.(e),[JSON.stringify(e)]),wt(()=>()=>n.current?.(null),[])},_o=({assets:e,id:t,label:n,offer:o,itemsLabel:r,typed:s,active:l,onChoose:c,onPreview:m})=>{let a=[{name:"filters",kind:"filter",head:s===""?e.strings.startfilter:e.strings.filters,from:0,list:o.filters},{name:"items",kind:"item",head:r,from:o.filters.length,list:o.items}].filter(({list:u})=>u.length>0),d=a.flatMap(({kind:u,list:p})=>p.map(({key:h})=>({kind:u,key:h})));return Bs(d[l]??null,m),Ie("div",{className:"local-evidencehub-kit-suggest",id:t,role:"listbox","aria-label":n,onMouseDown:u=>u.preventDefault(),children:a.map(({name:u,head:p,from:h,list:f})=>ze("div",{role:p?"group":"presentation","aria-labelledby":p?`${t}-${u}`:void 0,children:[p?Ie("div",{className:"local-evidencehub-kit-menu-head",id:`${t}-${u}`,role:"presentation",children:p}):null,f.map((b,v)=>Ie(Hs,{id:`${t}-${h+v}`,suggestion:b,typed:s,active:h+v===l,onChoose:()=>c(h+v),criterion:d[h+v],onPreview:m},b.key))]},u))})};import{useEffect as Vo,useState as $o}from"react";var Ds={filters:[],items:[]},Wo=({value:e,min:t,suggestions:n,onChange:o},r,s)=>{let[l,c]=$o(!0),[m,a]=$o(-1),d=n&&r?Io(n,e,t):Ds,u=d.filters.length+d.items.length,p=l&&u>0,h=p&&m<u?m:-1;Vo(()=>{c(!0),a(-1)},[r]),Vo(()=>a(-1),[e]);let f=b=>{let v=d.filters[b],k=d.items[b-d.filters.length];a(-1),v?(e!==""&&o(""),n?.onFilter(v.key)):k&&(s(),n?.onItem?.(k.key))};return{offer:d,listed:p,active:h,typed:X(e).length<Math.max(t,1)?"":e,show:()=>c(!0),hide:()=>{c(!1),a(-1)},choose:f,keys:b=>{u!==0&&(b.key==="ArrowDown"?(b.preventDefault(),c(!0),a(p?(h+1)%u:0)):b.key==="ArrowUp"&&p?(b.preventDefault(),a(Math.max(h-1,-1))):(b.key==="Enter"||b.key===" ")&&h>=0&&(b.preventDefault(),f(h)))}}};import{Fragment as $s,jsx as ge,jsxs as Go}from"react/jsx-runtime";var Xt=({assets:e,id:t,search:n,open:o,narrow:r=!1,onOpen:s,onEscape:l,onClose:c,onLeave:m,onReturn:a,onPreview:d,button:u,input:p})=>{let h=Vs(o),{offer:f,listed:b,active:v,typed:k,show:w,hide:C,choose:R,keys:I}=Wo(n,o,c);if(_s(()=>{o&&!h.current&&p.current?.focus(),h.current=o},[o,p]),!o)return ge(Fe,{assets:e,icon:"search",label:n.placeholder,onClick:s,ref:u});let _=n.suggestions?{role:"combobox ","aria-autocomplete":"list","aria-expanded":b,"aria-controls":t,"aria-activedescendant":v>=0?`${t}-${v}`:void 0}:{},j=Go("span",{className:"local-evidencehub-kit-search-field",onFocus:a,onBlur:F=>{F.currentTarget.contains(F.relatedTarget)||(C(),m(F.relatedTarget))},children:[n.busy&&n.value.trim().length>=n.min?ge("span",{className:"local-evidencehub-kit-spin","aria-hidden":"true"}):ge(W,{assets:e,name:"search"}),ge("input",{ref:p,type:"search",className:"local-evidencehub-kit-search-input","aria-label":n.placeholder,placeholder:r&&n.short?n.short:n.placeholder,autoComplete:"off",..._,value:n.value,onClick:w,onChange:F=>{w(),n.onChange(F.target.value)},onKeyDown:F=>{I(F),F.key==="Escape"&&(F.preventDefault(),l())}}),n.value!==""?ge("button",{type:"button",className:"local-evidencehub-kit-eraser","aria-label":e.strings.cleartext,"data-local-evidencehub-kit-tip":e.strings.cleartext,onMouseDown:F=>F.preventDefault(),onClick:()=>{n.onChange(""),w(),p.current?.focus()},children:ge(W,{assets:e,name:"eraser"})}):null]});return Go($s,{children:[j,b?ge(_o,{assets:e,id:t,label:n.placeholder,offer:f,itemsLabel:n.suggestions?.itemsLabel,typed:k,active:v,onChoose:R,onPreview:d}):null]})};import{useCallback as Ws,useEffect as Gs,useLayoutEffect as Ks,useRef as Us,useState as js}from"react";import{jsx as Zt,jsxs as Ko}from"react/jsx-runtime";var qs=e=>{let t=e?.querySelector('[aria-checked="true"]');if(!e||!t||t.offsetWidth===0)return null;let n=window.getComputedStyle(e).direction==="rtl"?t.offsetLeft+t.offsetWidth-e.clientWidth:t.offsetLeft;return{width:t.offsetWidth,height:t.offsetHeight,transform:`translate(${n}px, ${t.offsetTop}px)`}},Qe=({label:e,value:t,cells:n,onChange:o,onPreview:r})=>{let s=Us(null),[l,c]=js(null),m=n.filter(u=>u.count!==0||u.value===t),a=m.some(u=>u.value===t)?t:m[0]?.value,d=Ws(()=>{let u=qs(s.current);c(p=>JSON.stringify(p)===JSON.stringify(u)?p:u)},[]);return Ks(d),Gs(()=>{if(!s.current||typeof ResizeObserver>"u")return;let u=new ResizeObserver(d);return u.observe(s.current),()=>u.disconnect()},[d]),Ko("div",{className:"local-evidencehub-kit-root local-evidencehub-kit-seg"+(l?" local-evidencehub-kit-seg--thumb":""),role:"radiogroup","aria-label":e,ref:s,onKeyDown:u=>ht(u,p=>o(m[p].value)),children:[l?Zt("span",{className:"local-evidencehub-kit-seg-thumb","aria-hidden":"true",style:l}):null,m.map(u=>Ko("button",{type:"button",className:"local-evidencehub-kit-seg-cell",role:"radio","aria-checked":u.value===t,tabIndex:u.value===a?0:-1,onClick:()=>o(u.value),...le(r,{kind:"scope",value:u.value}),children:[Zt("span",{children:u.label})," ",Zt(fe,{value:u.count})]},u.value))]})};import{useCallback as tn,useEffect as Js,useLayoutEffect as Xs,useState as nn}from"react";import{useCallback as jo,useEffect as zs,useRef as en}from"react";var Uo=e=>{let t=window.M?.util;t?.js_pending(e);let n=!0;return()=>{n&&(n=!1,t?.js_complete(e))}};var Qs=400,Ys=2e3,Ye=e=>{let t=en(!1),n=en(null),o=en(null),r=jo(()=>{n.current=null,o.current?.(),o.current=null},[]),s=jo(l=>{if(!t.current){l();return}n.current=l,o.current??=Uo(e)},[e]);return zs(()=>{let l=0,c=()=>{window.clearTimeout(l),t.current=!1;try{n.current?.()}finally{r()}},m=()=>{window.clearTimeout(l),t.current=!0,l=window.setTimeout(c,Ys)},a=()=>{window.clearTimeout(l),l=window.setTimeout(c,Qs)},d=u=>{u.key==="Tab"&&c()};return document.addEventListener("pointerdown",m,!0),document.addEventListener("pointerup",a,!0),document.addEventListener("click",c,!0),document.addEventListener("contextmenu",c,!0),document.addEventListener("pointercancel",c,!0),document.addEventListener("dragend",c,!0),window.addEventListener("blur",c),document.addEventListener("keydown",d,!0),()=>{document.removeEventListener("pointerdown",m,!0),document.removeEventListener("pointerup",a,!0),document.removeEventListener("click",c,!0),document.removeEventListener("contextmenu",c,!0),document.removeEventListener("pointercancel",c,!0),document.removeEventListener("dragend",c,!0),window.removeEventListener("blur",c),document.removeEventListener("keydown",d,!0),window.clearTimeout(l),t.current=!1,r()}},[r]),{afterPress:s,forget:r}};var qo=(e,t,n,o=null)=>{let[r,s]=nn(o),[l,c]=nn(o!==null),[m,a]=nn(null),d=r===null?null:`${e}-${r}`,{afterPress:u}=Ye("local-evidencehub-kit-layer"),p=tn(b=>{c(!1),s(b)},[]);r!==null&&!n[r]&&(p(null),a(r)),Xs(()=>{if(m!==null){let b=`${e}-${m}`;document.getElementById(b)?.contains(document.activeElement)&&t.current?.querySelector(`[aria-controls="${CSS.escape(b)}"]`)?.focus(),a(null)}},[e,t,m]);let h=tn(()=>d===null?null:t.current?.querySelector(`[aria-controls="${CSS.escape(d)}"]`)??null,[d,t]),f=tn(()=>{h()?.focus(),p(null)},[h,p]);return Js(()=>{if(d===null)return;let b=k=>{let w=k.target;if(l&&k.type==="focusin"){c(!document.getElementById(d)?.contains(w));return}let C=document.getElementById(d),R=h();C?.contains(w)||R?.contains(w)||(p(null),k.type==="pointerdown"&&u(()=>{let I=document.activeElement;(I===null||I===document.body||C?.contains(I))&&R?.focus({preventScroll:!0})}))},v=k=>{k.key==="Escape"&&!k.defaultPrevented&&(k.preventDefault(),f())};return document.addEventListener("pointerdown",b,!0),document.addEventListener("focusin",b,!0),document.addEventListener("keydown",v),()=>{document.removeEventListener("pointerdown",b,!0),document.removeEventListener("focusin",b,!0),document.removeEventListener("keydown",v)}},[d,l,h,p,f,u]),{layer:r,setLayer:p,closeLayer:f,restored:l}};import{useCallback as zo,useEffect as on,useRef as rn,useState as Zs}from"react";var ei=e=>{let t=e?.getBoundingClientRect();return t!==void 0&&t.width>0&&t.bottom>0&&t.top<window.innerHeight},ti=()=>{let e=document.activeElement;return e instanceof HTMLElement&&(e.isContentEditable||e.matches("input, textarea, select"))},ni=e=>{let t=document.activeElement?.closest('[role="dialog"], [role="alertdialog"], dialog, .modal');return!!(t&&e&&!t.contains(e)&&!e.contains(t))},Qo=(e,t,n)=>{let o=rn(null),r=rn(null),s=rn(!1),[l,c]=Zs(!1),{afterPress:m,forget:a}=Ye("local-evidencehub-kit-fold"),d=t!==void 0,u=d&&l,p=zo(()=>m(()=>c(!1)),[m]),h=zo(()=>{a(),n(),c(!0),r.current?.focus()},[a,n]),f=()=>{a(),s.current=!0,c(!1)},b=()=>{a(),c(!1)};return on(()=>{s.current&&(s.current=!1,o.current?.focus())},[l]),on(()=>{if(!d)return;let w=C=>{C.key!=="/"||C.ctrlKey||C.metaKey||C.altKey||C.defaultPrevented||ti()||ni(e.current)||!ei(e.current)||(C.preventDefault(),h())};return document.addEventListener("keydown",w),()=>document.removeEventListener("keydown",w)},[d,h,e]),on(()=>{if(!u)return;let w=C=>{e.current?.contains(C.target)||p()};return document.addEventListener("pointerdown",w,!0),()=>document.removeEventListener("pointerdown",w,!0)},[u,p,e]),{searching:u,openSearch:h,closeSearch:f,dropSearch:b,leaveSearch:w=>{(t===""||w!==null&&!e.current?.contains(w))&&p()},keepSearch:a,escape:w=>{w.key==="Escape"&&!w.defaultPrevented&&u&&(w.preventDefault(),f())},button:o,input:r}};import{useEffect as oi,useState as ri}from"react";var Yo=()=>{let[e,t]=ri(!1);return oi(()=>{let n=o=>{(o.key==="Escape"||o.key==="Tab")&&t(o.key==="Escape")};return document.addEventListener("keydown",n,!0),()=>document.removeEventListener("keydown",n,!0)},[]),{off:e,pointed:({target:n,relatedTarget:o})=>{let r=n instanceof Element?n.closest("[data-local-evidencehub-kit-tip]"):null;r&&!(o instanceof Node&&r.contains(o))&&t(!1)}}};import{Fragment as hi,jsx as Z,jsxs as kt}from"react/jsx-runtime";var ln=576,li=16,ai=e=>{let t=Array.from(e.children).filter(n=>n.matches(".local-evidencehub-kit-seg, .local-evidencehub-kit-bar-controls"));return t.length<2?0:t.reduce((n,o)=>n+o.getBoundingClientRect().width,li)},ci=(e,t)=>{let[n,o]=an(!1),r=yt(ln);return sn(()=>{let s=e.current;if(t===void 0&&s&&!n&&!s.matches(".local-evidencehub-kit-bar--searching")){r.current=Math.max(r.current,ai(s));let{width:l}=s.getBoundingClientRect();o(l>0&&l<r.current)}}),sn(()=>{let s=e.current;if(t!==void 0||!s)return;let l=()=>{let m=s.getBoundingClientRect().width;m>0&&o(m<r.current)};if(l(),typeof ResizeObserver>"u")return;let c=new ResizeObserver(l);return c.observe(s),()=>c.disconnect()},[e,t]),t??n},ui=()=>{let[e,t]=an(()=>window.innerWidth<ln);return Jo(()=>{let n=()=>t(window.innerWidth<ln);return window.addEventListener("resize",n),()=>window.removeEventListener("resize",n)},[]),e},di=(e,t)=>{let[n,o]=an(null);return sn(()=>{o(t?e.current?.closest(".modal, dialog")??document.body:null)},[e,t]),n},mi=({assets:e,count:t,words:n,narrow:o})=>{let{total:r,text:s,spoken:l,silent:c}=t,m=r===1&&n.thingsOne?n.thingsOne:n.things,a=s??(r===null?"":gt(e.strings.count,{count:D(r),things:m})),d=o&&s===void 0&&r!==null?D(r):a,u=l??a;return Z("span",{className:"local-evidencehub-kit-bar-count","data-region":"local-evidencehub-kit-total","aria-live":c?void 0:"polite",children:d===u?d:kt(hi,{children:[Z("span",{"aria-hidden":"true",children:d}),Z("span",{className:"visually-hidden",children:u})]})})},pi=({assets:e,facets:t=[],values:n,onFacets:o,extraChips:r=[]})=>[...t.flatMap(s=>(n[s.key]??[]).map(l=>({key:JSON.stringify([s.key,l]),text:gt(e.strings.facetchip,{facet:s.label,value:s.options.find(c=>c.value===l)?.label??l}),onRemove:()=>o(Yt(n,s.key,n[s.key].filter(c=>c!==l)))}))),...r.map(s=>({...s,key:`extra-${s.key}`}))],fi=({assets:e,favourites:t})=>t?.pressed?[{key:"favourites",text:e.strings.favourites,onRemove:t.onToggle}]:[],vi=({assets:e,search:t})=>{let n=t?.value.trim()??"";return t&&n!==""&&n.length>=t.min?[{key:"search",text:z(e.strings.searchchip,n),onRemove:()=>t.onChange("")}]:[]},bi=({organise:e,columns:t,view:n,downloads:o=[],downloadsHeld:r},s)=>({filters:s,organise:!!e,columns:!!t,view:!!n,download:o.length>0&&!r}),Rt=e=>{let{id:t,assets:n,count:o,onFacets:r,onPanel:s,onPreview:l,scope:c,favourites:m,facets:a=[],search:d}=e,u=yt(null),p=yt(null),h=ci(u,e.narrow),f=ui(),b=a.length>0||!!e.panelNote,{layer:v,setLayer:k,closeLayer:w,restored:C}=qo(t,u,bi(e,b),e.panelOpen&&b?"filters":null),R=v==="filters",I=Yo(),{searching:_,openSearch:j,closeSearch:F,dropSearch:g,leaveSearch:E,keepSearch:A,escape:G,button:H,input:Re}=Qo(u,d?.value,si(()=>k(null),[k])),Be=yt(R);Jo(()=>{Be.current!==R&&(Be.current=R,s?.(R))},[R,s]);let ae=pi(e),ce=[...fi(e),...ae,..._?[]:vi(e)],Ee=h&&f&&R,Ce=di(u,Ee),De=b?Z(Jt,{assets:n,id:`${t}-filters`,open:R,sheet:Ee,restored:C,facets:a,values:e.values,total:o.total,note:e.panelNote,onChange:r,onClear:()=>e.onClearFilters?e.onClearFilters():r({}),onShow:w,onPreview:l}):null;return kt("div",{className:"local-evidencehub-kit-bar"+(h?" local-evidencehub-kit-bar--narrow":"")+(_?" local-evidencehub-kit-bar--searching":"")+(I.off?" local-evidencehub-kit-bar--quiet":""),id:t,"data-region":"local-evidencehub-kit-bar",role:"group","aria-label":e.label,ref:u,onKeyDown:v===null?G:void 0,onPointerOver:I.pointed,children:[c?Z(Qe,{...c,onPreview:l}):null,Z("span",{className:"local-evidencehub-kit-bar-spacer"}),kt("div",{className:"local-evidencehub-kit-bar-controls",children:[kt("div",{className:"local-evidencehub-kit-bar-cluster",children:[Z(mi,{assets:n,count:o,words:e.words,narrow:h}),Z(Po,{id:t,assets:n,favourites:m,organise:e.organise,columns:e.columns,view:e.view,downloads:e.downloads??[],downloadsHeld:e.downloadsHeld??!1,inforce:b?ae.length:null,filters:p,onPreview:l,layer:v,setLayer:k,closeLayer:w})]}),d?Z("div",{className:"local-evidencehub-kit-capsule local-evidencehub-kit-search",children:Z(Xt,{assets:n,id:`${t}-suggestions`,search:d,open:_,narrow:h,onOpen:j,onEscape:F,onClose:g,onLeave:E,onReturn:A,onPreview:l,button:H,input:Re})}):null,Ee?Ce&&ii(De,Ce):De]}),Z(Ut,{assets:n,chips:ce,onClearAll:e.onClearAll,aside:e.aside,fallback:()=>H.current??Re.current??p.current})]})};import{createRoot as Cc}from"react-dom/client";import{jsx as Nc}from"react/jsx-runtime";var cn="validity:status",Et="competency:competency",Xo="user:cohort",Zo=e=>e.facet!==""&&e.options.length>0,er=e=>{try{let t=JSON.parse(e.values||"{}");return t!==null&&typeof t=="object"?t:{}}catch{return{}}},tr=e=>e.reduce((t,n)=>({...t,...er(n)}),{}),Je=e=>{if(!e.applied||e.facet==="")return"";let t=er(e),n=t[`${e.name}_value`];return n==null||Number(t[`${e.name}_operator`]??0)!==1?"":String(n)},Ct=(e,t)=>e.map(n=>t===void 0||n.name===t.name?{...n,applied:!1,values:"{}"}:n),un=(e,t,n)=>e.map(o=>o.name===t.name?{...o,applied:n!=="",values:JSON.stringify({[`${o.name}_operator`]:n===""?0:1,[`${o.name}_value`]:n})}:o),nr=e=>{let t=Je(e);return t===""?"":e.options.find(n=>n.value===t)?.label??""};import{Fragment as or,jsx as Xe,jsxs as dn}from"react/jsx-runtime";var gi=(e,t)=>{switch(t){case"validity":return e.presetvalidity;case"evidence":return e.presetevidence;default:return t}},wi=(e,t)=>{switch(t){case Xo:return{label:e.searchcohorts,nomatch:e.nocohortmatch};case Et:return{label:e.searchcompetencies,nomatch:e.nocompetencymatch};default:return}},yi=(e,t)=>({key:t.name,label:t.title,kind:"single",options:t.options.map(n=>n.count<0?{value:n.value,label:n.label}:n),find:wi(e,t.name)}),ki=(e,t)=>t==="all"?`${e}&scope=all`:e,Ri=(e,t,n,o)=>{let r=new URLSearchParams({scope:e});return t!==""&&r.set("search",t),n!==""&&(r.set("sort",n),r.set("dir",o==="desc"?"desc":"asc")),r.toString()},Ei=({labels:e,suspended:t,onAccounts:n})=>dn("div",{className:"local-evidencehub-accounts","data-region":"local-evidencehub-accounts",children:[Xe("div",{className:"local-evidencehub-accounts-head",children:e.accounts}),Xe(Qe,{label:e.accounts,value:t?"all":"active",cells:[{value:"active",label:e.activeonly},{value:"all",label:e.includesuspended}],onChange:o=>{o==="all"!==t&&n(o==="all")}})]}),rr=e=>{let{labels:t,assets:n,filters:o,summary:r}=e,s=o.filter(Zo),l=po(s.map(u=>[u.name,nr(u)===""?"":Je(u)])),c=o.filter(u=>u.applied&&!l[u.name]).map(u=>({key:u.name,text:u.title,onRemove:()=>e.onRemoveFilter(u)})),m=Ri(e.scope,e.appliedsearch,e.sort,e.direction),a=e.downloadable&&e.downloadurl!==""?e.formats.map(u=>({label:u.label,href:`${e.downloadurl}&${m}&download=${encodeURIComponent(u.value)}`})):[],d=[{label:t.coretable,href:e.tableurl}];return e.matrixurl!==""&&d.unshift({label:t.matrix,href:ki(e.matrixurl,e.scope),icon:"matrix"}),Xe(Rt,{id:"local-evidencehub-hubbar",label:t.bar,assets:n,words:{things:t.things,thingsOne:t.thing},narrow:e.narrow,count:{total:e.total},scope:{label:t.scope,value:e.scope,cells:[{value:"attention",label:t.attention,count:r?.attention},{value:"all",label:t.all,count:r?.pairs}],onChange:e.onScope},facets:s.map(u=>yi(t,u)),values:l,onFacets:u=>fo(l,u).forEach(([p,h])=>{let f=o.find(b=>b.name===p);f&&h===""?e.onRemoveFilter(f):f&&e.onFilter(f,h)}),panelNote:dn(or,{children:[Xe(Ei,{labels:t,suspended:e.suspended,onAccounts:e.onAccounts}),s.length<o.length?dn(or,{children:[t.morefiltershelp," ",Xe("a",{href:e.tableurl,children:t.morefilters})]}):null]}),extraChips:c,columns:vo(e,u=>gi(t,u)),view:bo(e.view,d,e.onView),downloads:e.downloadheld?[]:a,downloadsHeld:e.downloadheld&&a.length>0,search:{value:e.search,min:e.searchmin,placeholder:t.search,busy:e.searching,onChange:e.onSearch},onClearFilters:e.onClearFilters,onClearAll:e.onClearAll})};import{memo as Ci}from"react";import{Fragment as xi,jsx as mn}from"react/jsx-runtime";var Si=({html:e,name:t,title:n,decorative:o=!1,block:r=!1})=>mn(r?"div":"span",{className:t,title:n,"aria-hidden":o||void 0,dangerouslySetInnerHTML:{__html:e}}),re=Ci(Si),St=({parts:e})=>mn(xi,{children:e.map((t,n)=>mn(re,{name:n===0?"local-evidencehub-rview-c":"local-evidencehub-rview-sub",title:Ke(t),html:t},n))});import{jsx as sr}from"react/jsx-runtime";var Ni={lock:"M4.5 7.5h7v6h-7zM6 7.5V5.5a2 2 0 0 1 4 0v2"},ir=({name:e,className:t})=>sr("svg",{className:"local-evidencehub-rview-icon"+(t?" "+t:""),viewBox:"0 0 16 16",width:"16",height:"16",fill:"none",stroke:"currentColor",strokeWidth:"1.5",strokeLinecap:"round",strokeLinejoin:"round","aria-hidden":"true",focusable:"false",children:sr("path",{d:Ni[e]??""})});import{Fragment as $i,jsx as we,jsxs as Vi}from"react/jsx-runtime";var Pi={worker:260,competency:240,status:180,expiry:132,count:104,type:200,issuer:200,competencyidnumber:150,framework:200,issuedate:132,expirydate:132,verification:160,changed:160},Li=180,Mi={worker:200,expiry:104,issuedate:104,expirydate:104,changed:104},Ti=80,Oi=800,xt=eo(Pi,Li,Mi,Ti,Oi),lr=-1,Fi=0,Ai=1,Ii=2,Hi=3,Bi=4,Di=5,_i=e=>{switch(e){case Ii:return"success";case Hi:return"info";case Bi:return"warning";case Di:return"danger";case Ai:case Fi:case lr:default:return"neutral"}},ee=(e,t)=>e.cells.find(n=>n.key===t)?.html??"",pn=({row:e})=>{let t=ee(e,"status");return t===""?null:Vi("span",{className:`local-evidencehub-rview-status local-evidencehub-rview-status--${_i(e.status)}`,title:Ke(t),children:[e.status===lr?we(ir,{name:"lock"}):null,we(re,{html:t})]})},ar=({row:e,column:t})=>t==="status"?we(pn,{row:e}):we(St,{parts:[ee(e,t)]}),Nt=({row:e,label:t,onInspect:n})=>e.inspect?we("button",{type:"button",className:"btn btn-sm btn-outline-secondary local-evidencehub-rview-inspect","aria-label":e.inspectlabel,"data-userid":e.userid,"data-competencyid":e.competencyid,"data-title":e.drawertitle,onClick:o=>n(o.currentTarget),children:t}):null,Pt=({row:e,identity:t})=>we($i,{children:t.map(n=>{let o=ee(e,n.key);return o===""?null:we(re,{name:"local-evidencehub-rview-sub",title:Ke(o),html:o},n.key)})});import{Fragment as ur,jsx as te,jsxs as Ze}from"react/jsx-runtime";var Wi=["worker","competency","status","expiry","type"],cr=({row:e,column:t})=>Ze("div",{className:"local-evidencehub-rview-card-line",children:[te("span",{className:"local-evidencehub-rview-card-key",children:t.title}),te(re,{name:"local-evidencehub-rview-inline",html:ee(e,t.key)})]}),Gi=(e,t,n,o,r)=>{let s=a=>t.find(d=>d.key===a),l=s("expiry"),c=s("type"),m=t.filter(a=>!Wi.includes(a.key)&&ee(o,a.key).trim()!=="");return{head:Ze(ur,{children:[Ze("div",{className:"local-evidencehub-rview-card-who",children:[te(re,{name:"local-evidencehub-rview-card-name",html:ee(o,"worker")}),te(Pt,{row:o,identity:n})]}),te(Nt,{row:o,label:e.inspect,onInspect:r})]}),lines:Ze(ur,{children:[Ze("div",{className:"local-evidencehub-rview-card-line",children:[te(re,{name:"local-evidencehub-rview-inline",html:ee(o,"competency")}),s("status")?te(pn,{row:o}):null]}),l?te(cr,{row:o,column:l}):null,c?te(cr,{row:o,column:c}):null]}),fields:m.map(a=>({key:a.key,title:a.title,content:te(St,{parts:[ee(o,a.key)]})}))}},dr=({labels:e,columns:t,identity:n,rows:o,single:r,selection:s,onInspect:l})=>te(oo,{labels:e,rows:o,single:r,selection:s,renderCard:c=>Gi(e,t,n,c,l)});import{jsx as mr,jsxs as fn}from"react/jsx-runtime";var pr=({labels:e,count:t,workers:n,posting:o,onExport:r})=>fn("div",{className:"local-evidencehub-rview-dock",role:"region","aria-label":e.dock,"data-region":"local-evidencehub-dock",children:[fn("span",{className:"local-evidencehub-rview-dockcount","aria-live":"polite",children:[U(e.selected,M(t)),fn("span",{className:"local-evidencehub-rview-dockworkers",children:[" \xB7 ",Xn(e,"selectedworkers",n,M(n))]})]}),mr("div",{className:"local-evidencehub-rview-dockactions",children:mr("button",{type:"button",className:`btn btn-primary${o?" disabled":""}`,"aria-disabled":o||void 0,onClick:o?void 0:r,children:e.exportdossiers})})]});var et=(e,t,n)=>{let o=document.createElement("input");o.type="hidden",o.name=t,o.value=n,e.appendChild(o)},fr=e=>{let t=document.createElement("form");t.method="post",t.action=e.action,t.hidden=!0,et(t,"contextid",String(e.contextid)),et(t,"action","exportdossiers"),et(t,"sesskey",e.sesskey),et(t,"templateid",String(e.templateid)),e.pairs.forEach(n=>et(t,"pairs[]",`${n.userid}:${n.competencyid}`)),document.body.appendChild(t),t.submit(),t.remove()};import{jsx as tt,jsxs as vr}from"react/jsx-runtime";var br=({labels:e,columns:t,identity:n,rows:o,widths:r,sort:s,direction:l,selection:c,onInspect:m,onSort:a,onWidth:d,onWidthCommit:u})=>tt(to,{labels:e,columns:t,lead:"worker",rows:o,widths:r,sizing:xt,sort:s,direction:l,selection:c,renderLead:p=>vr("div",{className:"local-evidencehub-rview-who",children:[vr("div",{className:"local-evidencehub-rview-who-text",children:[tt(re,{name:"local-evidencehub-rview-c",html:ee(p,"worker")}),tt(Pt,{row:p,identity:n})]}),tt(Nt,{row:p,label:e.inspect,onInspect:m})]}),renderCell:(p,h)=>tt(ar,{row:p,column:h.key}),onSort:a,onWidth:d,onWidthCommit:u});import{fetchOne as nt}from"@moodle/lms/core/ajax";var hr=(e,t,n)=>nt({methodname:"local_evidencehub_report_rows",args:{...e,...t,facets:n}}),gr=(e,t,n)=>nt({methodname:"local_evidencehub_report_summary",args:{...e,scope:t,search:n}}),wr=(e,t,n)=>nt({methodname:"local_evidencehub_set_report_preference",args:{...e,usedefault:t.usedefault,columns:t.columns,widths:t.widths,suspended:n===null?-1:Number(n)}}),yr=(e,t)=>nt({methodname:"core_reportbuilder_set_filters",args:{reportid:e,parameters:"{}",values:JSON.stringify(t)}}),vn=e=>nt({methodname:"core_reportbuilder_filters_reset",args:{reportid:e,parameters:"{}"}});import{jsx as ke,jsxs as ol}from"react/jsx-runtime";var Ki=300,Ui=500,ji=3e3,kr="local_evidencehub_hub_view",qi=["worker","competency","status","expiry","count","type","issuer"],hn="local_evidencehub/hub:filters",gn="local_evidencehub/hub:preference",He={rows:!1,facets:!1,band:!1},wn={rows:!0,facets:!0,band:!0},zi=e=>Object.entries(e).map(([t,n])=>({key:t,width:n})),Qi=(e,t,n)=>{let o=zi(n);return e&&o.length===0?{usedefault:!0,columns:[],widths:[]}:{usedefault:!1,columns:t,widths:o}},Yi=(e,t)=>{if(e===null)return null;let{columns:n,suspended:o}=t,r={...e.preference,suspended:o??e.preference.suspended};if(n===void 0)return{...e,preference:r};let s=new Set(n.keys);return{...e,columns:e.columns.map(l=>l.fixed?l:{...l,active:s.has(l.key)}),presets:e.presets.map(l=>{let c=l.columns.filter(m=>e.columns.some(a=>a.key===m));return{...l,active:c.length===s.size&&c.every(m=>s.has(m))}}),preference:{...r,usedefault:n.usedefault,columns:n.usedefault?[]:n.keys}}},Ji=(e,t,n)=>(e??t?.filters??[]).map(o=>n[o.name]?{...o,options:n[o.name].options}:o),Xi=e=>e===null?{allcolumns:[],usedefault:!0,suspended:!1,candecide:!1}:{allcolumns:e.columns,usedefault:e.preference.usedefault,suspended:e.preference.suspended,candecide:e.candecide},Zi=(e,t)=>{let n=t.find(o=>o.name===cn&&o.applied);return{downloadable:e!==null&&e.total>0,chosenstatus:n?Je(n):""}},el=(e,t,n,o)=>({loaded:t!==null&&!(n&&t.total===0),total:t?.total??0,problem:o?e.saveerror:e.loaderror}),tl=(e,t)=>e.some(n=>n.applied)||t.search!==""||t.scope!=="all",nl=e=>{let{labels:t,reportid:n}=e,o=bn(()=>({contextid:e.contextid,templateid:e.templateid}),[e.contextid,e.templateid]),r=L(null),s=Qn(r),[l,c]=T(()=>Yn(kr)),m={scope:"attention",search:"",page:0,perpage:e.perpage,sort:"",direction:"asc"},a=L(m),[d,u]=T(m),[p,h]=T(""),[f,b]=T(null),[v,k]=T(!0),[w,C]=T(!1),[R,I]=T(!1),[_,j]=T(null),[F,g]=T(!0),[E,A]=T(!1),[G,H]=T(!1),[Re,Be]=T(!1),ae=L(0),ce=L(He),Ee=L(Promise.resolve()),Ce=L(0),De=L({}),K=L({}),[Er,Cr]=T(!1),[yn,Sr]=T(!1),[kn,Rn]=T(!1),Se=L(null),[xr,En]=T(null),ue=L({}),[Cn,Sn]=T({}),B=bn(()=>Yi(f,Cn),[f,Cn]),[Lt,Nr]=T({}),Mt=L({}),[Pr,Lr]=T({}),[xn,ve]=T(()=>new Set),[Nn,Pn]=T(!1),Tt=L(new Map),rt=L(0),st=L(0),it=L(!1),xe=L(null),Ne=L(null),be=L(null),Q=L(null),Ln=L(!1),Pe=L(null),lt=L(null),Ot=L(!1),at=L(()=>{}),ct=L(null),Ft=L(null),Mn=L(()=>{}),ut=ye((i,y)=>{let x=`${i}:${y}`,P=Tt.current.get(x);return P===void 0&&(P=Tt.current.size+1,Tt.current.set(x,P)),P},[]),_e=ye(i=>{Mt.current=i,Nr(i)},[]),Le=ye((i,y)=>{let x=++rt.current;it.current=it.current||y,xe.current||(xe.current=me("local_evidencehub/hub:rows")),k(!0),Object.keys(K.current).length===0&&C(!1),hr(o,i,it.current).then(P=>{x===rt.current&&(P.counted&&(it.current=!1,Lr(Object.fromEntries(P.filters.map(Y=>[Y.name,Y])))),Ln.current||(Ln.current=!0,_e(Object.fromEntries(P.preference.widths.map(Y=>[Y.key,Y.width])))),P.page!==a.current.page&&(a.current={...a.current,page:P.page},u(a.current)),K.current[hn]||(Se.current=null,En(null)),K.current[gn]||(ue.current={},Sn({})),b(P),Rn(!1),ve(Y=>{let Ge=new Set(P.rows.filter(Te=>Te.selectable).map(Te=>ut(Te.userid,Te.competencyid))),zn=Array.from(Y).filter(Te=>P.candecide&&Ge.has(Te));return zn.length===Y.size?Y:new Set(zn)}),C(Object.keys(K.current).length>0),I(Object.keys(K.current).length>0),k(!1))}).catch(()=>{x===rt.current&&(C(!0),I(!0),k(!1))})},[o,ut,_e]),Me=ye(i=>{let y=++st.current;Ne.current||(Ne.current=me("local_evidencehub/hub:band")),g(!0),A(!1),gr(o,i.scope,i.search).then(x=>{y===st.current&&(j(x),A(!1),g(!1))}).catch(()=>{y===st.current&&(A(!0),g(!1))})},[o]),se=ye(i=>{ce.current={rows:ce.current.rows||i.rows,facets:ce.current.facets||i.facets,band:ce.current.band||i.band}},[]),At=ye(i=>{let y=Object.values(K.current);return y.length===0?!1:(se(i),y.forEach(x=>x()),!0)},[se]),he=ye((i,y)=>{a.current={...a.current,...i},u(a.current),ve(new Set);let x={rows:!0,facets:y,band:y};if(ae.current>0){se(x);return}At(x)||(Le(a.current,y),y&&Me(a.current))},[Le,Me,se,At]);ot(()=>{!v&&xe.current&&(xe.current(),xe.current=null)},[v,f,w]),ot(()=>{!F&&Ne.current&&(Ne.current(),Ne.current=null)},[F,_,E]),ot(()=>{let i=Ft.current;v||i===null||(Ft.current=null,!i.isConnected&&(document.activeElement===null||document.activeElement===document.body)&&r.current?.querySelector('[data-region="local-evidencehub-rows"]')?.focus())},[v,f]),ot(()=>{Le(a.current,!0),Me(a.current)},[Le,Me]),ot(()=>()=>{be.current!==null&&window.clearTimeout(be.current),ct.current!==null&&window.clearTimeout(ct.current),Q.current?.(),at.current()},[]);let Mr=i=>{c(i),Jn(kr,i)},Tn=i=>{h(i),be.current!==null&&(window.clearTimeout(be.current),be.current=null)},Tr=i=>{Tn(i);let y=i.trim(),x=y.length>=e.searchmin?y:"";if(x===a.current.search){Q.current?.(),Q.current=null;return}if(i===""){Q.current?.(),Q.current=null,he({search:"",page:0},!0);return}Q.current||(Q.current=me("local_evidencehub/hub:search")),be.current=window.setTimeout(()=>{be.current=null,he({search:x,page:0},!0),Q.current?.(),Q.current=null},Ki)},On=i=>{let y=Ce.current===0?i():Ee.current.then(i);return Ce.current+=1,Ee.current=y.catch(()=>{}).then(()=>{Ce.current-=1}),y},Fn=()=>{Cr(Object.keys(K.current).length>0),Sr(K.current[hn]!==void 0||K.current[gn]!==void 0&&ue.current.suspended!==void 0)},It=(i,y,x)=>{let P=()=>It(i,y,x),Y=me(i);ae.current+=1,H(!0),De.current[i]=P,delete K.current[i],Object.keys(K.current).length===0&&C(!1),Fn(),xe.current!==null&&se({...He,rows:!0}),rt.current+=1,x&&(Be(!0),ve(new Set),se({...He,band:Ne.current!==null}),st.current+=1),On(y).then(()=>{x&&(a.current={...a.current,page:0},ve(new Set),Rn(!0)),se(x?wn:{...He,rows:!0})}).catch(()=>{De.current[i]===P&&(K.current[i]=P,x&&ve(new Set))}).finally(()=>{if(ae.current-=1,ae.current===0){H(!1),Be(!1),Object.keys(K.current).length>0&&(C(!0),I(!0)),Fn();let Ge=ce.current;ce.current=He,u(a.current),Ge.rows&&Le(a.current,Ge.facets),Ge.band&&Me(a.current)}Y()})},Ht=i=>{if(!At(i)){if(ae.current>0){se(i);return}i.rows&&Le(a.current,i.facets),i.band&&Me(a.current)}};Mn.current=Ht;let Bt=(i,y)=>{Se.current=i,En(i),It(hn,y,!0)},Dt=i=>Bt(i,()=>yr(n,tr(i))),ne=Ji(xr,B,Pr),An=(i,y)=>{let x=ne.find(P=>P.name===i);x&&Dt(un(Se.current??ne,x,y))},{allcolumns:Ve,usedefault:In,suspended:Or,candecide:Fr}=Xi(B),Hn=Ve.filter(i=>!i.fixed&&i.active).map(i=>i.key),Bn=()=>{let{columns:i,suspended:y}=ue.current,{usedefault:x,keys:P}=i??{usedefault:In,keys:Hn};return wr(o,Qi(x,P,Mt.current),y??null)},dt=i=>{ue.current={...ue.current,...i},Sn(ue.current),It(gn,Bn,ue.current.suspended!==void 0)},Dn=()=>{let i=me("local_evidencehub/hub:widths");On(Bn).catch(()=>{}).finally(i)},Ar=(i,y)=>{let x=ue.current.columns?.keys??Hn;dt({columns:{usedefault:!1,keys:y?[...x,i]:x.filter(P=>P!==i)}})},_n=()=>{Pe.current!==null&&(window.clearTimeout(Pe.current),Pe.current=null),Ot.current&&(Ot.current=!1,Dn()),lt.current?.(),lt.current=null};at.current=_n;let Ir=(i,y,x=!1)=>{let P={...Mt.current};if(y===null?delete P[i]:P[i]=y,_e(P),Ot.current=!0,!x){_n();return}Pe.current!==null&&window.clearTimeout(Pe.current),lt.current||(lt.current=me("local_evidencehub/hub:width")),Pe.current=window.setTimeout(()=>at.current(),Ui)},Hr=i=>dt({columns:{usedefault:!1,keys:i.columns}}),Br=i=>{let y=a.current.sort===i&&a.current.direction==="asc"?"desc":"asc";he({sort:i,direction:y,page:0},!1)},Vn=i=>{let y=me("local_evidencehub/hub:inspect");co(i,e.contextid,e.templateid,()=>{Ft.current=i,Mn.current(wn)}).finally(y)},$e=bn(()=>(B?.rows??[]).map(i=>({...i,id:ut(i.userid,i.competencyid)})),[B,ut]),$n=Fr&&e.exportform!==null,Dr=yn||kn&&w,mt=new Set($e.filter(i=>Dr||!i.selectable).map(i=>i.id)),We=$e.filter(i=>!Re&&!kn&&xn.has(i.id)&&!mt.has(i.id)),_r=(i,y)=>ve(x=>{let P=new Set(x);return y&&!mt.has(i)?P.add(i):P.delete(i),P}),Vr=i=>ve(()=>i?new Set($e.filter(y=>!mt.has(y.id)).map(y=>y.id)):new Set),Wn=$n?{selected:xn,locked:mt,label:i=>U(t.selectrow,i.drawertitle),pagelabel:t.selectpage,onSelect:_r,onSelectPage:Vr}:void 0,$r=()=>{e.exportform===null||We.length===0||Nn||(Pn(!0),ct.current=window.setTimeout(()=>{ct.current=null,Pn(!1)},ji),fr({...e.exportform,contextid:e.contextid,templateid:e.templateid,pairs:We.map(i=>({userid:i.userid,competencyid:i.competencyid}))}))},Gn=Ve.filter(i=>i.key.startsWith("identity:")),Kn=Ve.filter(i=>i.key==="worker"||i.key==="competency"||!i.fixed&&i.active),Un=l==="cards"||l==="auto"&&s,jn=null;B!==null&&(jn=Un?ke(dr,{labels:t,columns:Kn,identity:Gn,rows:$e,single:s,selection:Wn,onInspect:Vn}):ke(br,{labels:t,columns:Kn,identity:Gn,rows:$e,widths:Lt,sort:d.sort,direction:d.direction,selection:Wn,onInspect:Vn,onSort:Br,onWidth:Ir,onWidthCommit:()=>at.current()}));let Wr=qi.map(i=>({key:i,title:i==="worker"?t.worker:"",sortable:!1,default:!0,active:!0,fixed:i==="worker"})),Gr=new Set(We.map(i=>i.userid)).size,qn=Zi(B,ne);return ol("div",{className:"local-evidencehub-rview-root",ref:r,"data-region":"local-evidencehub-hubview",children:[ke(mo,{labels:t,summary:_,loading:F||Re,error:E,canfilter:B!==null,chosenstatus:qn.chosenstatus,onStatus:i=>An(cn,String(i)),onCompetency:i=>An(Et,String(i)),onRetry:()=>Ht({...He,band:!0})}),ke(rr,{labels:t,assets:e.assets,narrow:s,scope:d.scope,summary:_,total:B===null?null:B.total,filters:ne,columns:Ve.filter(i=>!i.key.startsWith("identity:")),presets:B?.presets??[],usedefault:In,haswidths:Object.keys(Lt).length>0,suspended:Or,view:l,search:p,searchmin:e.searchmin,searching:v,matrixurl:e.matrixurl,tableurl:e.tableurl,downloadurl:e.downloadurl,formats:e.formats,appliedsearch:d.search,sort:d.sort,direction:d.direction,downloadable:qn.downloadable,downloadheld:Re||yn,onScope:i=>he({scope:i,page:0},!0),onSearch:Tr,onFilter:(i,y)=>Dt(un(Se.current??ne,i,y)),onRemoveFilter:i=>Dt(Ct(Se.current??ne,i)),onClearFilters:()=>Bt(Ct(ne),()=>vn(n)),onClearAll:()=>{Tn(""),Q.current?.(),Q.current=null;let i=a.current.search!=="";a.current={...a.current,search:""},Se.current!==null||ne.some(y=>y.applied)?(Bt(Ct(ne),()=>vn(n)),i&&se(wn)):he({page:0},!0)},onAccounts:i=>dt({suspended:i}),onColumn:Ar,onPreset:Hr,onDefaultColumns:()=>{_e({}),dt({columns:{usedefault:!0,keys:Ve.filter(i=>!i.fixed&&i.default).map(i=>i.key)}})},onResetWidths:()=>{_e({}),Dn()},onView:Mr}),ke(so,{labels:t,loading:v||G,...el(t,B,R,Er),error:w,filtered:tl(ne,d),cards:Un,narrow:s,skeleton:{columns:Wr,lead:"worker",widths:Lt,sizing:xt},dock:B!==null&&$n&&We.length>0?ke(pr,{labels:t,count:We.length,workers:Gr,posting:Nn,onExport:$r}):null,onRetry:()=>Ht({rows:!0,facets:!0,band:!1}),children:jn}),B!==null&&B.total>0?ke(Zn,{labels:t,page:d.page,perpage:d.perpage,perpages:e.perpages,total:B.total,shown:B.rows.length,narrow:s,onPage:i=>he({page:i},!1),onPerpage:i=>he({perpage:i,page:0},!1)}):null]})},Rr=nl;import{jsx as sl}from"react/jsx-runtime";var rl=e=>e.mount==="hub"?sl(Rr,{...e}):null,Ku=rl;export{Ku as default};
/**
 * The narrow step and the reader's view choice, shared by every view of the data report.
 *
 * The narrow step is read from an element's own width, never the window's: the view sits in a page
 * whose drawers and blocks take a width the window does not show (AR-D9; stylelint refuses a
 * container query, which would otherwise say this in CSS).
 *
 * @module     local_evidencehub/datareport/layout
 * @copyright  2026 Anderson Blaine
 * @license    http://www.gnu.org/copyleft/gpl.html GNU GPL v3 or later
 */
/**
 * Words and numbers: filling the strings the props carry, and the wait as the report words it.
 *
 * There is no core/str for an ES module, so the strings arrive translated with their placeholders
 * ("{$a} applications"), and only the client knows the value.
 *
 * @module     local_evidencehub/datareport/str
 * @copyright  2026 Anderson Blaine
 * @license    http://www.gnu.org/copyleft/gpl.html GNU GPL v3 or later
 */
/**
 * The foot of the rows: which rows these are, the pages and the page size (AR-D14: 30, 50 or 100).
 *
 * The server pages (one data query and one count whatever the size); the client never holds more
 * than one page. Narrow, the pages read "Page 2 of 9" between Previous and Next.
 *
 * @module     local_evidencehub/datareport/Pager
 * @copyright  2026 Anderson Blaine
 * @license    http://www.gnu.org/copyleft/gpl.html GNU GPL v3 or later
 */
/**
 * A synchronous hold on Moodle's pending-JavaScript counter, the one Behat waits on.
 *
 * core/ajax holds the counter only while a request is in flight; between its answer and the render
 * that draws it, and across a filter write followed by the reads it causes, nothing would be
 * pending and Behat would read the page as settled before the rows exist. M.util.js_pending, which
 * core/pending itself calls, is on every page and takes effect at once. block_compass's pending.ts
 * is the fleet's precedent.
 *
 * @module     local_evidencehub/datareport/pending
 * @copyright  2026 Anderson Blaine
 * @license    http://www.gnu.org/copyleft/gpl.html GNU GPL v3 or later
 */
/**
 * Column widths: a view's policy built from its tables, and the width a column is drawn at.
 *
 * @module     local_evidencehub/datareport/sizing
 * @copyright  2026 Anderson Blaine
 * @license    http://www.gnu.org/copyleft/gpl.html GNU GPL v3 or later
 */
/**
 * The bounded grid (section 5b of the study): a real table in a frame that scrolls both ways.
 *
 * table-layout fixed with a col per column, so the widths are exact and the browser does not measure
 * every cell; the heading row sticks to the top of the frame and the lead column (the view's first,
 * named by `lead`) to its left, with a shadow on its edge once the frame has scrolled sideways.
 * Sortable headings are buttons, the order in aria-sort. Each heading's right edge is a separator that
 * resizes its column: a drag changes the col element alone and is saved once, on release, in the
 * reader's preference (AR-D13); the arrow keys move it by 16 px, saved once too, after the last key or
 * when the handle loses the focus; a double click restores the default.
 *
 * What a cell holds is the view's: `renderLead` draws the lead column's cell, `renderCell` every other.
 * A view that selects rows passes a selection, whose boxes lead the lead column's heading and cells,
 * each in a label of its own (visually hidden text) so it is named the way a form control is; a view
 * without one draws none.
 *
 * Strings read from the view's labels: grid, caption, resize.
 *
 * @module     local_evidencehub/datareport/Grid
 * @copyright  2026 Anderson Blaine
 * @license    http://www.gnu.org/copyleft/gpl.html GNU GPL v3 or later
 */
/**
 * The card view (AR-D9): the same rows, page and order as the grid, one article each.
 *
 * A card is a first line (who, and the row's action), the view's fixed lines, then the other chosen
 * fields in a list, at once on a wide screen (a grid of 17.5rem cards) and behind "More" on a narrow
 * one (one column). What each part holds is the view's (`renderCard`); a view that selects rows passes
 * a selection, whose box leads the first line.
 *
 * Strings read from the view's labels: more, less.
 *
 * @module     local_evidencehub/datareport/Cards
 * @copyright  2026 Anderson Blaine
 * @license    http://www.gnu.org/copyleft/gpl.html GNU GPL v3 or later
 */
/**
 * The rows' region: what it holds while the rows load, fail, are none, or are there.
 *
 * The first load draws a skeleton of the grid or of the cards, with aria-busy and a status for
 * assistive technology; later loads keep the old rows, dimmed, under a 2 px progress line. A failed
 * read says so with a retry, above the old rows when there are some and in place of the empty state, which
 * would answer for criteria nobody read. No rows is the empty state, worded for a filtered view or an
 * empty one. The rows themselves (the view's grid or cards) are the children; a dock the view keeps under
 * them (a queue's decision bar) follows the region.
 *
 * The retry's press leaves the focus on the region: the error goes as the retry starts, its button with it.
 *
 * Strings read from the view's labels: caption, loading, loaderror (where the view names no problem), retry,
 * empty, nomatch, nomatchhelp, scrollhint.
 *
 * @module     local_evidencehub/datareport/Rows
 * @copyright  2026 Anderson Blaine
 * @license    http://www.gnu.org/copyleft/gpl.html GNU GPL v3 or later
 */
/**
 * The one door from the hub's ES modules to the plugin's AMD drawer.
 *
 * A component cannot import an AMD module: the import map Moodle serves resolves `@moodle/lms/`, react and
 * react-dom, and nothing of RequireJS. The inspection drawer is an AMD core/modal subclass
 * (amd/src/drawer.js), so it is reached through core's own loader (`@moodle/lms/core/amd`), here only, and
 * never copied: the list and the matrix open the same drawer. Every module the view may load is a key of
 * `Modules`, so any other name is a type error under the tsc gate.
 *
 * @module     local_evidencehub/hub/amd
 * @copyright  2026 Anderson Blaine
 * @license    http://www.gnu.org/copyleft/gpl.html GNU GPL v3 or later
 */
/**
 * The hub's band: the readiness of the listed workers (study, section 2.6, decision 7).
 *
 * Four tiles - the workers, with the workers hidden by permissions as the sub-line when there are any; the
 * ready workers with the rate; the pairs needing attention of all the pairs; the pairs expiring in 30 days -
 * and two panels: the pairs by status and the competencies with most open pairs. Each line of a panel is a
 * button that sets the report's status or competency filter, its number written as text beside its bar.
 * There is no compact band: every figure is already over the reader's own workers. A figure with no value
 * reads "–". A status counting no pair is left out of the distribution unless it is the status filter in force.
 *
 * Every number is the server's (reportengine::summary()), over the report's own rows under every criterion
 * but the scope and the status filter.
 *
 * @module     local_evidencehub/hub/Band
 * @copyright  2026 Anderson Blaine
 * @license    http://www.gnu.org/copyleft/gpl.html GNU GPL v3 or later
 */
/**
 * A data report's facts in the filter bar's shape: the columns, the views, and what a change means.
 *
 * The bar hands back the whole of what is now in force, and a view writes one change at a time (core's stored filters,
 * a column of the preference), so the whole is read here as its changes. Shaped after enrol_apply's.
 *
 * @module     local_evidencehub/datareport/barprops
 * @copyright  2026 Anderson Blaine
 * @license    http://www.gnu.org/copyleft/gpl.html GNU GPL v3 or later
 */
/**
 * An icon of the assets, always decorative: the control it is in has the name.
 *
 * The only place that writes HTML. It takes a key of the assets' icons and no markup, so nothing but what PHP's
 * renderer wrote there can reach it.
 *
 * Generated copy of local_dimensionskit: change it there and run mdl kit sync, never here.
 *
 * @module     local_evidencehub/dimensionskit/Icon
 * @copyright  2026 Anderson Blaine
 * @license    http://www.gnu.org/copyleft/gpl.html GNU GPL v3 or later
 */
/**
 * The room an open layer has: from its own top edge down to the window's end.
 *
 * A bar low on the page leaves less than the layer's largest height under it, and the layer's foot fell under the
 * window's edge. Its height follows the room as the page scrolls and the window changes, down to a floor under which
 * the page scrolls instead.
 *
 * Generated copy of local_dimensionskit: change it there and run mdl kit sync, never here.
 *
 * @module     local_evidencehub/dimensionskit/useRoom
 * @copyright  2026 Anderson Blaine
 * @license    http://www.gnu.org/copyleft/gpl.html GNU GPL v3 or later
 */
/**
 * The menus a button of the bar opens: actions and groups of choices, or independent on/off choices.
 *
 * One item holds the tab stop, the chosen one until the arrows move it; an opened menu takes the focus on it. The
 * arrows go through every item of every section and wrap; an item with nothing to do is reached and does nothing. A
 * link to anything but a page of the web is such an item: the addresses come from the surface's data.
 *
 * Generated copy of local_dimensionskit: change it there and run mdl kit sync, never here.
 *
 * @module     local_evidencehub/dimensionskit/Menu
 * @copyright  2026 Anderson Blaine
 * @license    http://www.gnu.org/copyleft/gpl.html GNU GPL v3 or later
 */
/**
 * Where the keyboard goes: along a group of choices, and after the control it was on has gone.
 *
 * Generated copy of local_dimensionskit: change it there and run mdl kit sync, never here.
 *
 * @module     local_evidencehub/dimensionskit/focus
 * @copyright  2026 Anderson Blaine
 * @license    http://www.gnu.org/copyleft/gpl.html GNU GPL v3 or later
 */
/**
 * Words and numbers: filling the strings the props carry, and comparing what a reader types.
 *
 * The strings arrive translated with their placeholders ("{$a} more"), and only the client knows the value. A value
 * goes into its sentence here, before any markup: the finished sentence is a text node or an attribute.
 *
 * Generated copy of local_dimensionskit: change it there and run mdl kit sync, never here.
 *
 * @module     local_evidencehub/dimensionskit/str
 * @copyright  2026 Anderson Blaine
 * @license    http://www.gnu.org/copyleft/gpl.html GNU GPL v3 or later
 */
/**
 * The filters in force, each removed with one press, then "Clear all" from two up.
 *
 * The row stays in the page while it is empty, hidden: a chip that goes leaves the keyboard on the chip that takes
 * its place, or where the row's owner says when none is left.
 *
 * Generated copy of local_dimensionskit: change it there and run mdl kit sync, never here.
 *
 * @module     local_evidencehub/dimensionskit/Chips
 * @copyright  2026 Anderson Blaine
 * @license    http://www.gnu.org/copyleft/gpl.html GNU GPL v3 or later
 */
/**
 * A number that counts items: quiet beside what it counts, or loud on Filters.
 *
 * Generated copy of local_dimensionskit: change it there and run mdl kit sync, never here.
 *
 * @module     local_evidencehub/dimensionskit/Counter
 * @copyright  2026 Anderson Blaine
 * @license    http://www.gnu.org/copyleft/gpl.html GNU GPL v3 or later
 */
/**
 * What the bar's four menus hold, from the props a surface gives: Organise, Columns, View and Download.
 *
 * Generated copy of local_dimensionskit: change it there and run mdl kit sync, never here.
 *
 * @module     local_evidencehub/dimensionskit/barMenus
 * @copyright  2026 Anderson Blaine
 * @license    http://www.gnu.org/copyleft/gpl.html GNU GPL v3 or later
 */
/**
 * What a control would keep, said while the reader points at it or the keyboard is on it.
 *
 * Generated copy of local_dimensionskit: change it there and run mdl kit sync, never here.
 *
 * @module     local_evidencehub/dimensionskit/preview
 * @copyright  2026 Anderson Blaine
 * @license    http://www.gnu.org/copyleft/gpl.html GNU GPL v3 or later
 */
/**
 * A control with an icon and no visible word: its accessible name, and the tooltip that repeats it.
 *
 * Generated copy of local_dimensionskit: change it there and run mdl kit sync, never here.
 *
 * @module     local_evidencehub/dimensionskit/IconButton
 * @copyright  2026 Anderson Blaine
 * @license    http://www.gnu.org/copyleft/gpl.html GNU GPL v3 or later
 */
/**
 * The bar's capsule of icon buttons: the favourites star, Filters, then Organise, Columns, View and Download, each menu
 * under its own button.
 *
 * Generated copy of local_dimensionskit: change it there and run mdl kit sync, never here.
 *
 * @module     local_evidencehub/dimensionskit/Capsule
 * @copyright  2026 Anderson Blaine
 * @license    http://www.gnu.org/copyleft/gpl.html GNU GPL v3 or later
 */
/**
 * The filter panel: a group per facet, and a foot that clears or closes. Each press applies at once.
 *
 * A facet of up to eight options draws them: a radio group led by "Any" for one value, pressed toggles for several.
 * A longer one is a searched list of at most fifty rows, the chosen ones on top. An option that would list nothing
 * is left out unless it is chosen, and so is a facet with no option to draw; where that leaves no facet, the panel says
 * that no option matches.
 *
 * Generated copy of local_dimensionskit: change it there and run mdl kit sync, never here.
 *
 * @module     local_evidencehub/dimensionskit/FilterPanel
 * @copyright  2026 Anderson Blaine
 * @license    http://www.gnu.org/copyleft/gpl.html GNU GPL v3 or later
 */
/**
 * What the open search offers for a text, and in what order.
 *
 * Generated copy of local_dimensionskit: change it there and run mdl kit sync, never here.
 *
 * @module     local_evidencehub/dimensionskit/suggest
 * @copyright  2026 Anderson Blaine
 * @license    http://www.gnu.org/copyleft/gpl.html GNU GPL v3 or later
 */
/**
 * The list under the open search: filters to put in force, then items to go to.
 *
 * The focus stays in the field, whose aria-activedescendant names the active option: a press here never takes it.
 *
 * Generated copy of local_dimensionskit: change it there and run mdl kit sync, never here.
 *
 * @module     local_evidencehub/dimensionskit/SuggestionList
 * @copyright  2026 Anderson Blaine
 * @license    http://www.gnu.org/copyleft/gpl.html GNU GPL v3 or later
 */
/**
 * The suggestions of an open search: what is offered, which option is active, and what the field's keys do.
 *
 * Generated copy of local_dimensionskit: change it there and run mdl kit sync, never here.
 *
 * @module     local_evidencehub/dimensionskit/useSuggestions
 * @copyright  2026 Anderson Blaine
 * @license    http://www.gnu.org/copyleft/gpl.html GNU GPL v3 or later
 */
/**
 * The search in place: a button that opens into a field, and the eraser that empties the field and keeps it open.
 *
 * Its owner decides when it folds, since that moves what is around it; Escape alone folds it at once from here, the
 * text staying in force, and gives the keyboard back to the button. Where the surface offers suggestions the field is
 * the combobox of the list under it.
 *
 * Generated copy of local_dimensionskit: change it there and run mdl kit sync, never here.
 *
 * @module     local_evidencehub/dimensionskit/SearchField
 * @copyright  2026 Anderson Blaine
 * @license    http://www.gnu.org/copyleft/gpl.html GNU GPL v3 or later
 */
/**
 * A segmented control: one of two to four visible values, each with its count where the surface counts.
 *
 * A radio group with one tab stop. The chosen cell's ground is one thumb that slides to it; until the cells have a
 * size to measure, the chosen cell carries the ground itself.
 *
 * Generated copy of local_dimensionskit: change it there and run mdl kit sync, never here.
 *
 * @module     local_evidencehub/dimensionskit/Segmented
 * @copyright  2026 Anderson Blaine
 * @license    http://www.gnu.org/copyleft/gpl.html GNU GPL v3 or later
 */
/**
 * A synchronous hold on Moodle's pending-JavaScript counter, the one Behat waits on.
 *
 * M.util.js_pending is what core/pending itself calls; it is on every page and takes effect at once.
 *
 * Generated copy of local_dimensionskit: change it there and run mdl kit sync, never here.
 *
 * @module     local_evidencehub/dimensionskit/pending
 * @copyright  2026 Anderson Blaine
 * @license    http://www.gnu.org/copyleft/gpl.html GNU GPL v3 or later
 */
/**
 * What must wait for the pointer to come up: a change of layout a press causes.
 *
 * A browser sends the click to what the press and the release have in common. A layout that moves between the
 * two (a field folding as the press takes its focus) puts something else under the pointer, and the click is
 * lost. So such a change runs as the click arrives, its target settled and its handlers still to run; without a
 * press it runs at once, which is the keyboard's path.
 *
 * On a touch screen the focus moves, and the click is aimed, after the finger has left: the release alone does
 * not end a press, its click does.
 *
 * Generated copy of local_dimensionskit: change it there and run mdl kit sync, never here.
 *
 * @module     local_evidencehub/dimensionskit/usePress
 * @copyright  2026 Anderson Blaine
 * @license    http://www.gnu.org/copyleft/gpl.html GNU GPL v3 or later
 */
/**
 * The one open layer of a bar: which it is, and what closes it. A layer the bar no longer offers is closed, not hidden:
 * it takes no key while it is away and does not open by itself when it is offered again.
 *
 * Generated copy of local_dimensionskit: change it there and run mdl kit sync, never here.
 *
 * @module     local_evidencehub/dimensionskit/useLayer
 * @copyright  2026 Anderson Blaine
 * @license    http://www.gnu.org/copyleft/gpl.html GNU GPL v3 or later
 */
/**
 * The search in place: when it opens and when it folds.
 *
 * The search opens on its button and on `/`. It folds on Escape, and when the reader leaves it, which waits for the
 * click of a press. A text left in it stays in force.
 *
 * Generated copy of local_dimensionskit: change it there and run mdl kit sync, never here.
 *
 * @module     local_evidencehub/dimensionskit/useSearch
 * @copyright  2026 Anderson Blaine
 * @license    http://www.gnu.org/copyleft/gpl.html GNU GPL v3 or later
 */
/**
 * The bar's tooltips, put off by Escape until the reader comes to a button again.
 *
 * A tooltip shown by hover or focus must be dismissible without moving either (WCAG 1.4.13), and the Escape that closes
 * a menu gives the focus back to its button, which would raise that button's tooltip. The key is only listened to: it
 * still closes whatever is open.
 *
 * Generated copy of local_dimensionskit: change it there and run mdl kit sync, never here.
 *
 * @module     local_evidencehub/dimensionskit/useTips
 * @copyright  2026 Anderson Blaine
 * @license    http://www.gnu.org/copyleft/gpl.html GNU GPL v3 or later
 */
/**
 * The filter bar: the scope, the count, a capsule of icon buttons, the search in place, and the chips in force.
 *
 * One layer is open at a time. A layer closes on Escape, which gives the focus back to its button, and on a press or
 * a focus anywhere but in it and on its button. Several bars may share a page, drawn by this module or by another
 * copy of it, so they agree through the document alone: `/` belongs to the first bar on screen that takes it.
 *
 * At the narrow step (a container under 576 px, or one the line does not fit) the scope goes to a line of its own, the
 * menus hang from the controls' end and the open search takes the line. The panel is a sheet on a narrow screen alone:
 * in a side column of a wide one it hangs under the controls, as wide as the column.
 *
 * Generated copy of local_dimensionskit: change it there and run mdl kit sync, never here.
 *
 * @module     local_evidencehub/dimensionskit/FilterBar
 * @copyright  2026 Anderson Blaine
 * @license    http://www.gnu.org/copyleft/gpl.html GNU GPL v3 or later
 */
/**
 * The bar on a page that is not React: an island over an element the page's template drew.
 *
 * The element carries the bar's data, everything in the props but the functions, as JSON in
 * data-local-evidencehub-kit-props. The page keeps what is in force: a callback changes it there, and the page hands the
 * bar the data that changed with update(). The bar never reads the page, and the page never reaches into the bar.
 *
 * Generated copy of local_dimensionskit: change it there and run mdl kit sync, never here.
 *
 * @module     local_evidencehub/dimensionskit/mount
 * @copyright  2026 Anderson Blaine
 * @license    http://www.gnu.org/copyleft/gpl.html GNU GPL v3 or later
 */
/**
 * The kit's one public module: the filter bar, its parts, and what a surface needs to feed them.
 *
 * The colours and sizes come from tokens the bar, a menu, the panel and the segmented control declare on themselves.
 * Any other part drawn outside a bar goes inside an element of the class local-evidencehub-kit-root, or it is drawn bare.
 *
 * Generated copy of local_dimensionskit: change it there and run mdl kit sync, never here.
 *
 * @module     local_evidencehub/dimensionskit/index
 * @copyright  2026 Anderson Blaine
 * @license    http://www.gnu.org/copyleft/gpl.html GNU GPL v3 or later
 */
/**
 * The plugin's one door to the filter bar kit: nothing else imports the folder.
 *
 * @module     local_evidencehub/kit
 * @copyright  2026 Anderson Blaine
 * @license    http://www.gnu.org/copyleft/gpl.html GNU GPL v3 or later
 */
/**
 * The report's filters as core stores them, read and rewritten for the panel, the chips and the band.
 *
 * Core keeps every filter value of a report for a user in one store, keyed "<filter>_<field>", and
 * core_reportbuilder_set_filters REPLACES that whole set. So a change to one filter is made on the whole list
 * (withChoice(), without()), which the view draws at once, and written as every value of it (allValues()). Every
 * filter the panel draws is a choice of one option from a list (the rows answer names its facet
 * "choice"): core's select and the plugin's reader_select, cohort and validuntil, which all store
 * "<filter>_operator" and "<filter>_value" and read EQUAL_TO with one value. The worker's name, a text
 * filter, is set in core's table view and appears here as a chip that removes it.
 *
 * @module     local_evidencehub/hub/filters
 * @copyright  2026 Anderson Blaine
 * @license    http://www.gnu.org/copyleft/gpl.html GNU GPL v3 or later
 */
/**
 * The hub's filter bar: the kit's bar with the hub's facts and nouns.
 *
 * The scope is "Needs attention" (every status but compliant, the default) or "All", each with its count
 * from the summary (decision 3). Filters draws the report's facets, which live in core's store
 * (core_reportbuilder_set_filters, filters.ts): status, cohort, competency, type of evidence, verification
 * and "Valid until", each option with the pairs it would list under every other criterion in force. Under them,
 * "Accounts" ("Active only" or "Include suspended"), which is not a stored filter but the reader's preference
 * (decision 5), so it makes no chip and Filters does not count it, and a note leading to core's table view for
 * the filter the panel does not draw (the worker's name). A filter whose value the panel does not offer shows as a
 * chip that removes it. Columns starts with the two sets (Validity, Deciding evidence), the worker and the
 * competency always shown. View is Automatic, Table or Cards, then the matrix (in the same scope) and core's table
 * view. Download is a menu of the site's enabled formats, each a link to index.php's download branch with the
 * scope, the search and the sort in force, so the file holds what the list shows; the report applies the stored
 * filters and the columns itself. It is offered only once rows have arrived and while there are any, and held while
 * a choice is not stored, when the file would be of other rows. No More menu: the dossiers are the dock's (the
 * selection variant).
 *
 * @module     local_evidencehub/hub/Bar
 * @copyright  2026 Anderson Blaine
 * @license    http://www.gnu.org/copyleft/gpl.html GNU GPL v3 or later
 */
/**
 * A cell drawn from the server's formatted HTML, one fact per line.
 *
 * A data report's cells are formatted on the server, where the masking and the escaping ran, so a cell
 * is inserted as HTML and never built here. A cell that holds several facts has them joined by a
 * newline; the first line is the cell's line and the others its sub-lines. Every line ends in an
 * ellipsis, its whole text in its title.
 *
 * @module     local_evidencehub/datareport/cells
 * @copyright  2026 Anderson Blaine
 * @license    http://www.gnu.org/copyleft/gpl.html GNU GPL v3 or later
 */
/**
 * The rows' icons, drawn in currentColor and always decorative, each beside a word.
 *
 * A component cannot render core's pix icons ({{#pix}} is Mustache), so the glyph is inline SVG here; the filter
 * bar's arrive rendered in its assets.
 *
 * @module     local_evidencehub/datareport/icons
 * @copyright  2026 Anderson Blaine
 * @license    http://www.gnu.org/copyleft/gpl.html GNU GPL v3 or later
 */
/**
 * The hub's cells as the grid and the cards draw them, and the columns' widths.
 *
 * A cell is the report's own formatted HTML (format_row(): the masking and the escaping already ran on the
 * server, as on core's table), so it is inserted as HTML and never built here. Two cells are drawn around
 * it: the status, as a status label whose tone is read from the row's effective status code (study,
 * decision 15), and the worker, with the identity fields the reader's report shows under the name and the
 * Inspect action at the cell's end where the server says the reader may open the pair's drawer.
 *
 * @module     local_evidencehub/hub/cells
 * @copyright  2026 Anderson Blaine
 * @license    http://www.gnu.org/copyleft/gpl.html GNU GPL v3 or later
 */
/**
 * The hub's cards: the shared card view (datareport/Cards) with the hub's fixed lines (study, section 2.7).
 *
 * The worker with their identity lines and the Inspect action; the competency with the status label; "Valid
 * until"; the type of evidence. Every other chosen column follows in the card's list, behind "More" on a
 * narrow container, a field with nothing in it left out. A fixed line whose column the reader hid is left
 * out too: a card shows what the grid would.
 *
 * @module     local_evidencehub/hub/Cards
 * @copyright  2026 Anderson Blaine
 * @license    http://www.gnu.org/copyleft/gpl.html GNU GPL v3 or later
 */
/**
 * The bulk dock under the hub's rows (the Design System's data-report.md, "Bulk dock", D133 to D135).
 *
 * The count of the rows selected on this page, then how many workers they name: a dossier is per worker,
 * so two pairs of one worker are one dossier (the plugin's addition to the mould's count). One action,
 * "Export dossiers", the page's only one, so a solid fill. It needs no more input, so it opens no dialog
 * (D135): it posts the form at once (export.ts). Drawn only while something is selected; the view keeps it
 * out otherwise.
 *
 * @module     local_evidencehub/hub/Dock
 * @copyright  2026 Anderson Blaine
 * @license    http://www.gnu.org/copyleft/gpl.html GNU GPL v3 or later
 */
/**
 * The dossier export is a real form posted to index.php's own branch, never a web service.
 *
 * The form carries what that branch reads, under its own names: `contextid`, `action=exportdossiers`, `sesskey`,
 * the `templateid`, and one `pairs[]` per selected row, `<userid>:<competencyid>` (dossier_export::posted_workers()
 * reads the workers out of them). The server then requires the POST and the sesskey, `exportdossier` in the
 * context, the template offered there, at most the configured number of workers, and keeps only the posted workers
 * of the template's pair set this reader may view, suspended accounts as the reader's preference lists them
 * (dossier_export::selection()): what the client selected decides nothing on the server. A small export answers
 * with the ZIP, which the browser saves while the page stays; a larger one redirects back to the list with a
 * notification.
 *
 * @module     local_evidencehub/hub/export
 * @copyright  2026 Anderson Blaine
 * @license    http://www.gnu.org/copyleft/gpl.html GNU GPL v3 or later
 */
/**
 * The hub's grid: the shared bounded grid (datareport/Grid) with the hub's cells.
 *
 * The lead column is the worker: their name linked to their evidence page as the report formats it, the
 * identity fields the reader's report shows under it, and the Inspect action at the cell's end. The status
 * is a status label; every other cell is the report's formatted HTML. A reader who may export dossiers gets
 * the selection (the Design System's selection variant), which the view builds and passes.
 *
 * @module     local_evidencehub/hub/Grid
 * @copyright  2026 Anderson Blaine
 * @license    http://www.gnu.org/copyleft/gpl.html GNU GPL v3 or later
 */
/**
 * The only module of the hub's view that talks to the server's web services.
 *
 * Every call goes through core's ES module @moodle/lms/core/ajax (a component cannot import an AMD
 * module), and every call is ONE request of its own (fetchOne), never a batch: core keeps one instance
 * of a report per user for the whole request, so a rows call batched after a filter or preference write
 * would read the report built before it (the preference writer never builds the report for that reason,
 * classes/external/set_report_preference.php). Core's ajax holds Behat's pending counter while each
 * request is in flight; the view holds it across the render that follows (datareport/pending.ts).
 *
 * The report is identified by its context and template (hub_pairs, the template being its item): core's
 * filter services rebuild it from its persistent, whose context and item it already holds, and take no
 * parameter of the hub's.
 *
 * @module     local_evidencehub/hub/repository
 * @copyright  2026 Anderson Blaine
 * @license    http://www.gnu.org/copyleft/gpl.html GNU GPL v3 or later
 */
/**
 * The evidence hub's list of pairs, drawn in React (stage E3 of docs/design/data-report-study.md).
 *
 * index.php renders the shell (local_evidencehub\output\hub_report_view) with configuration and strings;
 * the rows and the figures come from the plugin's web services, which read the system report hub_pairs
 * headlessly, so access, the reader's cut, the restriction, the stored filters and the chosen columns are
 * the report's, as on core's table. Three regions load on their own:
 *
 * - the rows (local_evidencehub_report_rows): a sort or a page reloads them alone;
 * - the band (local_evidencehub_report_summary): a filter, the scope or the search reload it with the rows;
 * - the grid (local_evidencehub_set_report_preference): a column change is written, and the rows are read
 *   again only once the write has landed, because the report reads the columns in initialise(). The
 *   "Accounts" choice is written there too, and then both regions are read again.
 *
 * The newest choice wins. What the reader asked for is drawn at the press and kept in a ref (wanted, gridasked), so a
 * second choice made before the first is back is built on it. The writes go one after another, whatever they write;
 * nothing is read while one waits, a read it makes stale is dropped, and one read after the last write is
 * everybody's. A read that fails says so with a retry. A write that fails stays pending, kind by kind (the filters,
 * the preference): the rows say so, the control keeps the choice, and the next thing the reader does, the retry
 * included, sends it again first. What else was asked meanwhile is read whether it lands or not. While a filter or
 * the accounts chosen are not stored, the rows are not those the chips name: they are neither downloaded nor selected.
 *
 * One request is in flight per region in effect: core's ajax cannot abort, so each region numbers its
 * requests and drops any answer but the newest. The search is sent 300 ms after the last key, from two
 * characters. The first load draws skeletons with aria-busy; later ones keep the old rows, dimmed, under a
 * 2 px line. The view (Automatic, Table, Cards) is remembered in this browser only, and Automatic is the
 * cards under a 576 px container.
 *
 * A reader who may export dossiers (the rows answer's candecide) gets the selection variant: a box per
 * selectable row and one for the page, and the dock under the rows while anything is selected. The
 * selection belongs to the page on screen (D131): any other page, page size, scope, filter, search, sort or
 * accounts choice empties it, and a re-read of the same rows keeps only the ids still selectable.
 *
 * A pair has no id of its own: its key is the worker and the competency. The shared parts key rows by a
 * number, so each pair gets one the first time this view meets it, kept for the view's life, so a re-read
 * of the same pair finds its selection again.
 *
 * @module     local_evidencehub/hub/HubView
 * @copyright  2026 Anderson Blaine
 * @license    http://www.gnu.org/copyleft/gpl.html GNU GPL v3 or later
 */
/**
 * The bundle's entry: every React view of the plugin, one chosen per mount by its props.
 *
 * Core's react_autoinit mounts the DEFAULT export of the module a mount names, and the fleet's bundle step
 * builds one entry into one file (js/esm/bundle.json), so every view of the plugin is reached through this
 * one component: each template names @moodle/lms/local_evidencehub/bundle, and its props name the view in
 * `mount`. Today there is one, the hub's list of pairs (hub_report_view, mounted by index.php); another view
 * is one more branch here and a template whose props name it, sharing the data report's parts.
 *
 * @module     local_evidencehub/views
 * @copyright  2026 Anderson Blaine
 * @license    http://www.gnu.org/copyleft/gpl.html GNU GPL v3 or later
 */
//# sourceMappingURL=bundle.js.map
