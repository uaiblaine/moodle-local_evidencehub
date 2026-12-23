import{useCallback as we,useEffect as bt,useMemo as Ht,useRef as P,useState as I}from"react";import{useEffect as Tr,useState as Fr}from"react";var Ar=576,hn=e=>{let[t,n]=Fr(!1);return Tr(()=>{let r=e.current;if(!r||typeof ResizeObserver>"u")return;let l=new ResizeObserver(i=>{let a=i[0]?.contentRect.width??r.clientWidth;n(a>0&&a<Ar)});return l.observe(r),()=>l.disconnect()},[e]),t},pn=e=>{try{let t=window.localStorage.getItem(e);return t==="table"||t==="cards"?t:"auto"}catch{return"auto"}},wn=(e,t)=>{try{window.localStorage.setItem(e,t)}catch{}};import{useId as Ir}from"react";var A=(e,t)=>(e||"").split("{$a}").join(t),He=(e,t)=>Object.entries(t).reduce((n,[r,l])=>n.split(`{$a->${r}}`).join(l),e||""),nt=(e,t,n,r)=>A(n===1&&e[`${t}_one`]?e[`${t}_one`]:e[t],r),R=e=>{let t=document.documentElement.lang||void 0;try{return new Intl.NumberFormat(t).format(e)}catch{return String(e)}};var _e=e=>{let t=document.createElement("template");return t.innerHTML=e,(t.content.textContent||"").replace(/\s+/g," ").trim()};import{jsx as re,jsxs as Et}from"react/jsx-runtime";var Dr=(e,t)=>[...new Set([1,e-1,e,e+1,t])].filter(n=>n>=1&&n<=t).sort((n,r)=>n-r),fn=({labels:e,page:t,perpage:n,perpages:r,total:l,shown:i,narrow:a,onPage:b,onPerpage:d})=>{let c=Ir(),v=Math.max(1,Math.ceil(l/n)),u=t+1,g=l>0?t*n+1:0,x=l>0?g+i-1:0,F=[];if(a)F=[re("span",{className:"local-evidencehub-rview-pager-gap",children:He(e.pageof,{page:R(u),pages:R(v)})},"of")];else{let M=Dr(u,v);M.forEach((f,k)=>{k>0&&f-M[k-1]>1&&F.push(re("span",{className:"local-evidencehub-rview-pager-gap","aria-hidden":"true",children:"\u2026"},`gap${f}`)),F.push(re("button",{type:"button","aria-current":f===u?"page":void 0,onClick:()=>b(f-1),children:R(f)},f))})}return Et("div",{className:"local-evidencehub-rview-foot",children:[re("span",{className:"local-evidencehub-rview-num","data-region":"local-evidencehub-range",children:He(e.range,{from:R(g),to:R(x),total:R(l)})}),v>1?Et("nav",{className:"local-evidencehub-rview-pager","aria-label":e.pages,children:[re("button",{type:"button",disabled:u===1,onClick:()=>b(t-1),children:e.previous}),F,re("button",{type:"button",disabled:u===v,onClick:()=>b(t+1),children:e.next})]}):null,Et("span",{className:"local-evidencehub-rview-perpage",children:[re("label",{htmlFor:c,children:e.perpage}),re("select",{id:c,className:"form-select form-select-sm",value:n,onChange:M=>d(Number(M.target.value)),children:r.map(M=>re("option",{value:M,children:R(M)},M))})]})]})};var J=e=>{let t=window.M?.util;t?.js_pending(e);let n=!0;return()=>{n&&(n=!1,t?.js_complete(e))}};import{useRef as Kr}from"react";import{useState as Br}from"react";import{useEffect as Hr,useRef as ot}from"react";var gn=(e,t,n,r,l)=>({defaultWidth:i=>e[i]??t,minimumWidth:i=>n[i]??r,maximum:l}),q=(e,t,n)=>Math.min(e.maximum,Math.max(e.minimumWidth(n),t[n]??e.defaultWidth(n)));import{jsx as E,jsxs as ue}from"react/jsx-runtime";var rt=16,_r={ascending:"\u25B2",descending:"\u25BC",none:""},Or=(e,t)=>e?t==="asc"?"ascending":"descending":"none",Vr=({selection:e,rows:t})=>{let n=ot(null),r=t.filter(a=>!e.locked.has(a.id)),l=r.filter(a=>e.selected.has(a.id)).length,i=r.length>0&&l===r.length;return Hr(()=>{n.current&&(n.current.indeterminate=l>0&&!i)},[l,i]),ue("label",{className:"local-evidencehub-rview-pickwrap",children:[E("input",{ref:n,type:"checkbox",className:"local-evidencehub-rview-pick",checked:i,disabled:r.length===0,onChange:a=>e.onSelectPage(a.target.checked)}),E("span",{className:"visually-hidden",children:e.pagelabel})]})},Ct=({selection:e,row:t})=>e.locked.has(t.id)?E("span",{className:"local-evidencehub-rview-pickwrap local-evidencehub-rview-pick--none"}):ue("label",{className:"local-evidencehub-rview-pickwrap",children:[E("input",{type:"checkbox",className:"local-evidencehub-rview-pick",checked:e.selected.has(t.id),onChange:n=>e.onSelect(t.id,n.target.checked)}),E("span",{className:"visually-hidden",children:e.label(t)})]}),yn=({labels:e,columns:t,lead:n,rows:r,widths:l,sizing:i,sort:a,direction:b,selection:d,renderLead:c,renderCell:v,onSort:u,onWidth:g,onWidthCommit:x})=>{let F=ot(null),M=ot(null),f=ot(null),k=t.reduce((m,w)=>m+q(i,l,w.key),0),ee=m=>{m.currentTarget.classList.toggle("is-scrolled",m.currentTarget.scrollLeft>0)},U=(m,w)=>{let D=M.current?.querySelector(`col[data-col="${CSS.escape(m)}"]`);!D||!M.current||(D.style.width=`${w}px`,M.current.style.width=`${k-q(i,l,m)+w}px`)},ge=(m,w)=>Math.round(Math.min(i.maximum,Math.max(i.minimumWidth(m),w))),le=(m,w)=>{if(m.button!==0)return;m.preventDefault(),m.currentTarget.setPointerCapture(m.pointerId),m.currentTarget.classList.add("is-active");let D=q(i,l,w);f.current={key:w,x:m.clientX,width:D,now:D}},ae=m=>{let w=f.current;if(!w)return;let D=document.documentElement.dir==="rtl",V=(m.clientX-w.x)*(D?-1:1),B=ge(w.key,w.width+V);B!==w.now&&(U(w.key,B),w.now=B)},ie=m=>{let w=f.current;f.current=null,m.currentTarget.classList.remove("is-active"),w&&w.now!==w.width&&g(w.key,w.now)},se=(m,w)=>{let D=document.documentElement.dir==="rtl",V=0;if(m.key==="ArrowRight")V=D?-rt:rt;else if(m.key==="ArrowLeft")V=D?rt:-rt;else if(m.key==="Home"){m.preventDefault(),g(w,null,!0);return}if(V===0)return;m.preventDefault();let B=ge(w,q(i,l,w)+V);B!==q(i,l,w)&&g(w,B,!0)};return E("div",{className:"local-evidencehub-rview-gridframe",ref:F,tabIndex:0,role:"region","aria-label":e.grid,onScroll:ee,children:ue("table",{className:"local-evidencehub-rview-grid",ref:M,style:{width:`${k}px`},children:[E("caption",{className:"visually-hidden",children:e.caption}),E("colgroup",{children:t.map(m=>E("col",{"data-col":m.key,style:{width:`${q(i,l,m.key)}px`}},m.key))}),E("thead",{children:E("tr",{children:t.map(m=>{let w=Or(a===m.key,b),D=E("span",{className:"local-evidencehub-rview-th-title",children:m.title}),V=m.sortable?ue("button",{type:"button",className:"local-evidencehub-rview-sortbtn",onClick:()=>u(m.key),children:[D,E("span",{className:"local-evidencehub-rview-arrow","aria-hidden":"true",children:_r[w]})]}):E("span",{className:"local-evidencehub-rview-plain",children:D});return ue("th",{scope:"col",className:m.key===n?"local-evidencehub-rview-fixed":void 0,"aria-sort":m.sortable?w:void 0,title:m.title,"data-column":m.key,children:[d&&m.key===n?ue("div",{className:"local-evidencehub-rview-lead",children:[E(Vr,{selection:d,rows:r}),V]}):V,E("span",{className:"local-evidencehub-rview-resize",role:"separator","aria-orientation":"vertical","aria-label":A(e.resize,m.title),"aria-valuemin":i.minimumWidth(m.key),"aria-valuemax":i.maximum,"aria-valuenow":q(i,l,m.key),tabIndex:0,onPointerDown:B=>le(B,m.key),onPointerMove:ae,onPointerUp:ie,onPointerCancel:ie,onDoubleClick:()=>{q(i,l,m.key)!==i.defaultWidth(m.key)&&g(m.key,null)},onKeyDown:B=>se(B,m.key),onBlur:x})]},m.key)})})}),E("tbody",{children:r.map(m=>E("tr",{"data-record":m.id,className:d?.selected.has(m.id)?"local-evidencehub-rview-row--selected":void 0,children:t.map(w=>w.key===n?E("th",{scope:"row",className:"local-evidencehub-rview-fixed",children:d?ue("div",{className:"local-evidencehub-rview-lead",children:[E(Ct,{selection:d,row:m}),c(m,w)]}):c(m,w)},w.key):E("td",{children:v(m,w)},w.key))},m.id))})]})})},kn=({columns:e,lead:t,widths:n,sizing:r})=>{let l=e.reduce((a,b)=>a+q(r,n,b.key),0),i=["local-evidencehub-rview-skb--w80","local-evidencehub-rview-skb--w60","local-evidencehub-rview-skb--w40"];return E("div",{className:"local-evidencehub-rview-gridframe","aria-hidden":"true",children:ue("table",{className:"local-evidencehub-rview-grid",style:{width:`${l}px`},children:[E("colgroup",{children:e.map(a=>E("col",{style:{width:`${q(r,n,a.key)}px`}},a.key))}),E("thead",{children:E("tr",{children:e.map(a=>E("th",{className:a.key===t?"local-evidencehub-rview-fixed":void 0,children:E("span",{className:"local-evidencehub-rview-plain",children:E("span",{className:"local-evidencehub-rview-th-title",children:a.title})})},a.key))})}),E("tbody",{children:Array.from({length:8},(a,b)=>E("tr",{className:"local-evidencehub-rview-sk",children:e.map((d,c)=>E("td",{className:d.key===t?"local-evidencehub-rview-fixed":void 0,children:E("span",{className:"local-evidencehub-rview-skb "+i[(b+c)%3]})},d.key))},b))})]})})};import{jsx as z,jsxs as Oe}from"react/jsx-runtime";var Wr=({labels:e,row:t,single:n,selection:r,renderCard:l})=>{let[i,a]=Br(!1),b=l(t),d=!n||i,c=r?.selected.has(t.id)??!1;return Oe("article",{className:"local-evidencehub-rview-card"+(c?" local-evidencehub-rview-card--selected":""),role:"listitem","data-record":t.id,children:[Oe("div",{className:"local-evidencehub-rview-card-l1",children:[r?z(Ct,{selection:r,row:t}):null,b.head]}),b.lines,b.fields.length>0?Oe("div",{className:"local-evidencehub-rview-card-more",children:[n?z("button",{type:"button",className:"btn btn-link btn-sm local-evidencehub-rview-linkbtn","aria-expanded":i,onClick:()=>a(!i),children:i?e.less:e.more}):null,d?z("dl",{className:"local-evidencehub-rview-card-list",children:b.fields.map(v=>Oe("div",{className:"local-evidencehub-rview-card-item",children:[z("dt",{children:v.title}),z("dd",{children:v.content})]},v.key))}):null]}):null]})},Rn=({labels:e,rows:t,single:n,selection:r,renderCard:l})=>z("div",{className:"local-evidencehub-rview-cards"+(n?" local-evidencehub-rview-cards--single":""),role:"list",children:t.map(i=>z(Wr,{labels:e,row:i,single:n,selection:r,renderCard:l},i.id))}),Nn=({single:e})=>z("div",{className:"local-evidencehub-rview-cards"+(e?" local-evidencehub-rview-cards--single":""),"aria-hidden":"true",children:Array.from({length:e?4:6},(t,n)=>Oe("div",{className:"local-evidencehub-rview-card local-evidencehub-rview-sk",children:[z("span",{className:"local-evidencehub-rview-skb local-evidencehub-rview-skb--w60"}),z("span",{className:"local-evidencehub-rview-skb local-evidencehub-rview-skb--w80"}),z("span",{className:"local-evidencehub-rview-skb local-evidencehub-rview-skb--w60"}),z("span",{className:"local-evidencehub-rview-skb local-evidencehub-rview-skb--w40"})]},n))});import{Fragment as Cn,jsx as oe,jsxs as Se}from"react/jsx-runtime";var zr=({labels:e,loaded:t,error:n,problem:r,total:l,filtered:i,cards:a,narrow:b,skeleton:d,children:c,onRetry:v})=>{let u=Se("p",{className:"local-evidencehub-rview-error",role:"alert",children:[r??e.loaderror," ",oe("button",{type:"button",className:"btn btn-sm btn-outline-secondary",onClick:v,children:e.retry})]});return n&&(!t||l===0)?u:t?l===0?Se("div",{className:"local-evidencehub-rview-empty",children:[oe("p",{className:"local-evidencehub-rview-empty-title",children:i?e.nomatch:e.empty}),i?oe("p",{className:"local-evidencehub-rview-empty-text",children:e.nomatchhelp}):null]}):Se("div",{className:"local-evidencehub-rview-dim",children:[n?u:null,c,a?null:oe("p",{className:"local-evidencehub-rview-hint",children:e.scrollhint})]}):Se(Cn,{children:[a?oe(Nn,{single:b}):oe(kn,{...d}),oe("span",{className:"visually-hidden",role:"status",children:e.loading})]})},En=e=>{let t=Kr(null);return Se(Cn,{children:[Se("section",{ref:t,className:"local-evidencehub-rview-region","aria-label":e.labels.caption,"aria-busy":e.loading,"data-region":"local-evidencehub-rows",tabIndex:-1,children:[e.loading&&e.loaded?oe("div",{className:"local-evidencehub-rview-progress"}):null,oe(zr,{...e,onRetry:()=>{t.current?.focus(),e.onRetry()}})]}),e.dock??null]})};import{requireAsync as xn}from"@moodle/lms/core/amd";var Sn=async e=>(await xn("core/first"),xn(e)),Mn=async(e,t,n)=>{try{await(await Sn("local_evidencehub/drawer")).open(e,t,n)}catch(r){try{(await Sn("core/notification")).exception(r)}catch{window.console.error(r)}}};import{useRef as Ur}from"react";import{Fragment as qr,jsx as y,jsxs as K}from"react/jsx-runtime";var Gr="\u2013",lt=({label:e,value:t,sub:n})=>K("div",{className:"local-evidencehub-rview-tile",children:[y("div",{className:"local-evidencehub-rview-tile-label",children:e}),y("div",{className:"local-evidencehub-rview-tile-value",children:t}),y("div",{className:"local-evidencehub-rview-tile-sub",children:n})]}),Pn=({label:e,share:t,figure:n,title:r,disabled:l,onPress:i})=>y("li",{className:"local-evidencehub-rview-hitem",children:K("button",{type:"button",className:"local-evidencehub-rview-hrow",title:r,disabled:l,onClick:i,children:[y("span",{className:"local-evidencehub-rview-hrow-label",children:e}),y("span",{className:"local-evidencehub-rview-track","aria-hidden":"true",children:y("span",{className:"local-evidencehub-rview-fill",style:{width:`${Math.round(Math.min(1,Math.max(0,t))*100)}%`}})}),y("span",{className:"local-evidencehub-rview-hrow-n",children:n})]})}),$r=()=>K("div",{"aria-hidden":"true",children:[y("div",{className:"local-evidencehub-rview-band",children:Array.from({length:4},(e,t)=>K("div",{className:"local-evidencehub-rview-tile local-evidencehub-rview-sk",children:[y("span",{className:"local-evidencehub-rview-skb local-evidencehub-rview-skb--w60"}),y("span",{className:"local-evidencehub-rview-skb local-evidencehub-rview-skb--big"}),y("span",{className:"local-evidencehub-rview-skb local-evidencehub-rview-skb--w80"})]},t))}),y("div",{className:"local-evidencehub-rview-dist",children:[0,1].map(e=>K("div",{className:"local-evidencehub-rview-panel local-evidencehub-rview-sk",children:[y("span",{className:"local-evidencehub-rview-skb local-evidencehub-rview-skb--w40"}),y("span",{className:"local-evidencehub-rview-skb"}),y("span",{className:"local-evidencehub-rview-skb"}),y("span",{className:"local-evidencehub-rview-skb"})]},e))})]}),Ln=e=>{let{labels:t,summary:n,loading:r,error:l,canfilter:i,chosenstatus:a,onStatus:b,onCompetency:d}=e,c=Ur(null),v=()=>{c.current?.focus(),e.onRetry()},u;if(n===null&&l)u=K("p",{className:"local-evidencehub-rview-error",role:"alert",children:[t.loaderror," ",y("button",{type:"button",className:"btn btn-sm btn-outline-secondary",onClick:v,children:t.retry})]});else if(n===null)u=K(qr,{children:[y($r,{}),y("span",{className:"visually-hidden",role:"status",children:t.loadband})]});else{let g=n.rate??null,x=n.distribution.filter(f=>f.count>0||String(f.status)===a),F=Math.max(1,...x.map(f=>f.count)),M=Math.max(1,...n.worst.map(f=>f.count));u=K("div",{className:"local-evidencehub-rview-dim",children:[l?K("p",{className:"local-evidencehub-rview-error",role:"alert",children:[t.loaderror," ",y("button",{type:"button",className:"btn btn-sm btn-outline-secondary",onClick:v,children:t.retry})]}):null,K("div",{className:"local-evidencehub-rview-band",children:[y(lt,{label:t.workers,value:R(n.workers),sub:n.hidden>0?A(t.hiddenworkers,R(n.hidden)):t.workerssub}),y(lt,{label:t.ready,value:g===null?Gr:R(n.ready),sub:g===null?t.readynone:A(t.readysub,R(Math.round(g*100)))}),y(lt,{label:t.attentiontile,value:R(n.attention),sub:A(t.attentionsub,R(n.pairs))}),y(lt,{label:t.expiring,value:R(n.expiring),sub:t.expiringsub})]}),K("div",{className:"local-evidencehub-rview-dist",children:[K("div",{className:"local-evidencehub-rview-panel",children:[y("div",{className:"local-evidencehub-rview-panel-title",children:y("span",{children:t.bystatus})}),y("ul",{className:"local-evidencehub-rview-hlist",children:x.map(f=>y(Pn,{label:f.label,share:f.count/F,figure:R(f.count),title:t.showpairs,disabled:!i,onPress:()=>b(f.status)},f.status))})]}),K("div",{className:"local-evidencehub-rview-panel",children:[y("div",{className:"local-evidencehub-rview-panel-title",children:y("span",{children:t.worst})}),n.worst.length>0?y("ul",{className:"local-evidencehub-rview-hlist",children:n.worst.map(f=>y(Pn,{label:f.name,share:f.count/M,figure:R(f.count),title:t.showpairs,disabled:!i,onPress:()=>d(f.competencyid)},f.competencyid))}):y("p",{className:"local-evidencehub-rview-note",children:t.noworst})]})]})]})}return K("section",{ref:c,className:"local-evidencehub-rview-region local-evidencehub-rview-bandregion","aria-label":t.bandlabel,"aria-busy":r,"data-region":"local-evidencehub-band",tabIndex:-1,children:[r&&n!==null?y("div",{className:"local-evidencehub-rview-progress"}):null,u]})};import{useEffect as Me,useId as lo,useRef as he,useState as St}from"react";import{useId as Yr,useState as Fn}from"react";import{jsx as Tn}from"react/jsx-runtime";var Qr={filter:"M2 3h12l-4.5 5.5V13l-3 1.5V8.5L2 3z",columns:"M2 3h12v10H2zM6.5 3v10M10 3v10",table:"M2 3h12v10H2zM2 6.5h12M2 10h12M6 6.5V13",cards:"M2 3h5v4H2zM9 3h5v4H9zM2 9h5v4H2zM9 9h5v4H9z",auto:"M2 3h7v10H2zM11 3h3v4h-3zM11 9h3v4h-3z",download:"M8 2v8M4.5 7 8 10.5 11.5 7M3 13h10",search:"M7 12A5 5 0 1 0 7 2a5 5 0 0 0 0 10zM10.5 10.5 14 14",close:"M4 4l8 8M12 4l-8 8",eraser:"M9.5 2 14 6.5 7.5 13 3 8.5zM5.6 5.9l4.5 4.5M7.5 13H14",tick:"M3 8.5 6.5 12 13 4.5",chevron:"M4 6l4 4 4-4",reset:"M3 8a5 5 0 1 0 1.5-3.5M3 2.5V5h2.5",queue:"M3 4h10M3 8h10M3 12h6",matrix:"M2.5 2.5h3v3h-3zM6.5 2.5h3v3h-3zM10.5 2.5h3v3h-3zM2.5 6.5h3v3h-3zM6.5 6.5h3v3h-3zM10.5 6.5h3v3h-3zM2.5 10.5h3v3h-3zM6.5 10.5h3v3h-3zM10.5 10.5h3v3h-3z",lock:"M4.5 7.5h7v6h-7zM6 7.5V5.5a2 2 0 0 1 4 0v2"},T=({name:e,className:t})=>Tn("svg",{className:"local-evidencehub-rview-icon"+(t?" "+t:""),viewBox:"0 0 16 16",width:"16",height:"16",fill:"none",stroke:"currentColor",strokeWidth:"1.5",strokeLinecap:"round",strokeLinejoin:"round","aria-hidden":"true",focusable:"false",children:Tn("path",{d:Qr[e]??""})});import{Fragment as to,jsx as H,jsxs as Q}from"react/jsx-runtime";var jr=8,xt=50,Xr=(e,t)=>t===null?e.show:A(e.showcount,R(t)),An=({option:e})=>e.count>=0?H("small",{className:"local-evidencehub-rview-optcount",children:R(e.count)}):null,Jr=(e,t)=>e.options.filter(n=>n.count!==0||n.value===t),Zr=({labels:e,facet:t,shown:n,value:r,headid:l,onChange:i})=>{let[a,b]=Fn(""),[d,c]=Fn(""),v=a.trim().toLocaleLowerCase(),u=t.groupings.length>1?t.groupings:[],g=u.find(k=>String(k.id)===d)?.groups.map(String)??null,x=n.filter(k=>k.value===r),F=n.filter(k=>k.value!==r&&(v===""||k.label.toLocaleLowerCase().includes(v))&&(g===null||g.includes(k.value))),M=A(t.find.label,R(t.options.length)),f=u.length>0?e.moregroupsgrouping:e.moregroups;return Q(to,{children:[Q("div",{className:"local-evidencehub-rview-find",children:[H("input",{type:"search",className:"form-control form-control-sm local-evidencehub-rview-input",placeholder:M,"aria-label":M,value:a,onChange:k=>b(k.target.value)}),u.length>0?Q("select",{className:"form-select form-select-sm local-evidencehub-rview-grouping","aria-label":e.grouping,value:d,onChange:k=>c(k.target.value),children:[H("option",{value:"",children:e.allgroupings}),u.map(k=>H("option",{value:String(k.id),children:k.name},k.id))]}):null]}),Q("div",{className:"local-evidencehub-rview-optlist",role:"group","aria-labelledby":l,children:[[...x,...F.slice(0,xt)].map(k=>Q("button",{type:"button",className:"local-evidencehub-rview-optrow","aria-pressed":k.value===r,onClick:()=>i(t.name,k.value===r?"":k.value),children:[H("span",{className:"local-evidencehub-rview-box","aria-hidden":"true",children:H(T,{name:"tick"})}),H("span",{className:"local-evidencehub-rview-optrow-label",children:k.label})," ",H(An,{option:k})]},k.value)),F.length>xt?H("p",{className:"local-evidencehub-rview-note",children:A(f,R(F.length-xt))}):null,x.length===0&&F.length===0?H("p",{className:"local-evidencehub-rview-note",children:t.find.nomatch}):null]})]})},eo=({labels:e,facet:t,value:n,onChange:r})=>{let l=Yr(),i=Jr(t,n),a=[{value:"",label:e.any,count:-1},...i];if(t.options.length>jr)return Q("div",{className:"local-evidencehub-rview-fgroup",children:[H("span",{className:"local-evidencehub-rview-fpanel-head",id:l,children:t.title}),H(Zr,{labels:e,facet:t,shown:i,value:n,headid:l,onChange:r})]});let b=d=>{let c=a.findIndex(u=>u.value===n),v=-1;d.key==="ArrowRight"||d.key==="ArrowDown"?v=(c+1)%a.length:d.key==="ArrowLeft"||d.key==="ArrowUp"?v=(c-1+a.length)%a.length:d.key==="Home"?v=0:d.key==="End"&&(v=a.length-1),!(v<0)&&(d.preventDefault(),r(t.name,a[v].value),d.currentTarget.querySelectorAll('[role="radio"]')[v]?.focus())};return Q("div",{className:"local-evidencehub-rview-fgroup",children:[H("span",{className:"local-evidencehub-rview-fpanel-head",id:l,children:t.title}),H("div",{className:"local-evidencehub-rview-fpanel-opts",role:"radiogroup","aria-labelledby":l,onKeyDown:b,children:a.map(d=>Q("button",{type:"button",className:"local-evidencehub-rview-fpanel-opt",role:"radio","aria-checked":d.value===n,tabIndex:d.value===n?0:-1,onClick:()=>r(t.name,d.value),children:[d.label," ",H(An,{option:d})]},d.value))})]})},In=({labels:e,id:t,hidden:n,facets:r,values:l,total:i,note:a,onChange:b,onClear:d,onShow:c})=>Q("div",{className:"local-evidencehub-rview-fpanel",id:t,role:"dialog","aria-label":e.filters,hidden:n,children:[Q("div",{className:"local-evidencehub-rview-fpanel-body",children:[r.map(v=>H(eo,{labels:e,facet:v,value:l[v.name]??"",onChange:b},v.name)),a??null]}),Q("div",{className:"local-evidencehub-rview-fpanel-foot",children:[H("button",{type:"button",className:"btn btn-sm btn-outline-secondary",onClick:d,children:e.clearfilters}),H("button",{type:"button",className:"btn btn-sm btn-primary",onClick:c,children:Xr(e,i)})]})]});import{Fragment as no,jsx as Ve,jsxs as Dn}from"react/jsx-runtime";var at=e=>{if(!["ArrowDown","ArrowUp","Home","End"].includes(e.key))return;let t=Array.from(e.currentTarget.querySelectorAll('[role^="menuitem"]'));if(t.length===0)return;e.preventDefault();let n=t.indexOf(document.activeElement),r=0;e.key==="End"?r=t.length-1:e.key==="ArrowDown"?r=(n+1)%t.length:e.key==="ArrowUp"&&(r=(n-1+t.length)%t.length),t[r].focus()},Hn=({heading:e,sets:t,onSet:n})=>t.length===0?null:Dn(no,{children:[Ve("div",{className:"local-evidencehub-rview-menu-head",role:"presentation",children:e}),t.map(r=>Dn("button",{type:"button",className:"local-evidencehub-rview-menu-item",role:"menuitemcheckbox","aria-checked":r.active,tabIndex:-1,"data-preset":r.name,onClick:()=>{r.active||n(r.name)},children:[Ve("span",{className:"local-evidencehub-rview-box","aria-hidden":"true",children:Ve(T,{name:"tick"})}),Ve("span",{className:"local-evidencehub-rview-menu-label",children:r.label})]},r.name)),Ve("div",{className:"local-evidencehub-rview-menu-sep",role:"separator"})]});var ro=400,_n=e=>{let t=!1,n=0,r=null,l=null,i=()=>{r=null,l?.(),l=null},a=()=>{window.clearTimeout(n),t=!1,i()},b=()=>{let c=r;window.clearTimeout(n),t=!1;try{c?.()}finally{i()}};return{listeners:[["pointerdown",()=>{window.clearTimeout(n),t=!0}],["pointerup",()=>{window.clearTimeout(n),n=window.setTimeout(b,ro)}],["click",b],["contextmenu",b],["pointercancel",b],["keydown",c=>{c.key==="Tab"&&b()}]],afterPress:c=>{if(!t){c();return}r=c,l=l??J(e)},forget:i,stop:a}};import{Fragment as oo,jsx as On,jsxs as Vn}from"react/jsx-runtime";var it=({label:e,value:t,options:n,small:r,onChange:l})=>{let i=a=>{let b=n.findIndex(v=>v.value===t),d=-1;if(a.key==="ArrowRight"||a.key==="ArrowDown"?d=(b+1)%n.length:a.key==="ArrowLeft"||a.key==="ArrowUp"?d=(b-1+n.length)%n.length:a.key==="Home"?d=0:a.key==="End"&&(d=n.length-1),d<0)return;a.preventDefault(),l(n[d].value),a.currentTarget.querySelectorAll('[role="radio"]')[d]?.focus()};return On("div",{className:"local-evidencehub-rview-seg"+(r?" local-evidencehub-rview-seg--small":""),role:"radiogroup","aria-label":e,onKeyDown:i,children:n.map(a=>Vn("button",{type:"button",className:"local-evidencehub-rview-seg-cell",role:"radio","aria-checked":a.value===t,tabIndex:a.value===t?0:-1,onClick:()=>l(a.value),children:[a.label,a.count!==void 0?Vn(oo,{children:[" ",On("small",{className:"local-evidencehub-rview-seg-count",children:a.count})]}):null]},a.value))})};import{Fragment as Wn,jsx as p,jsxs as L}from"react/jsx-runtime";var ao=({links:e,tableurl:t,label:n})=>t===""&&e.length===0?null:L(Wn,{children:[p("div",{className:"local-evidencehub-rview-menu-sep",role:"separator"}),e.map(r=>L("a",{className:"local-evidencehub-rview-menu-item",role:"menuitem",tabIndex:-1,href:r.href,children:[p(T,{name:r.icon}),p("span",{className:"local-evidencehub-rview-menu-label",children:r.label})]},r.key)),t!==""?L("a",{className:"local-evidencehub-rview-menu-item",role:"menuitem",tabIndex:-1,href:t,children:[p(T,{name:"table"}),p("span",{className:"local-evidencehub-rview-menu-label",children:n})]}):null]}),Bn=e=>{let{labels:t,chips:n,columns:r}=e,l=lo(),i=he(null),a=he(null),b=he(null),d=he(!1),c=he(null),v=he(null),[u,g]=St(null),[x,F]=St(e.search!==""),M=he({}),[f]=St(()=>_n("local_evidencehub/datareport:fold"));Me(()=>(f.listeners.forEach(([s,S])=>document.addEventListener(s,S,!0)),()=>{f.listeners.forEach(([s,S])=>document.removeEventListener(s,S,!0)),f.stop()}),[f]),Me(()=>{if(u===null)return;let s=S=>{i.current&&!i.current.contains(S.target)&&g(null)};return document.addEventListener("mousedown",s),()=>document.removeEventListener("mousedown",s)},[u]),Me(()=>{if(u===null||u==="filters")return;let s=i.current?.querySelector(`#${CSS.escape(l+u)}`);(s?.querySelector('[aria-checked="true"]:not([aria-disabled="true"])')??s?.querySelector('[role^="menuitem"]:not([aria-disabled="true"])'))?.focus()},[u,l]),Me(()=>{x?a.current?.focus():d.current&&(d.current=!1,b.current?.focus())},[x]),Me(()=>{let s=v.current;if(s===null||s.element.isConnected)return;v.current=null,(c.current?.querySelectorAll(".local-evidencehub-rview-chip")?.[s.at]??M.current.filters)?.focus()}),Me(()=>{let s=S=>{if(S.key!=="/"||S.ctrlKey||S.metaKey||S.altKey||S.defaultPrevented)return;let W=document.activeElement;if(W&&(W.isContentEditable||W.closest("input, textarea, select")))return;let te=i.current?.getBoundingClientRect();!te||te.width===0||te.bottom<=0||te.top>=window.innerHeight||(S.preventDefault(),x?a.current?.focus():(g(null),F(!0)))};return document.addEventListener("keydown",s),()=>document.removeEventListener("keydown",s)},[x]);let k=s=>g(u===s?null:s),ee=(s,S)=>{v.current={element:s,at:S}},U=s=>{d.current=s,F(!1)},ge=s=>{if(!(s.key!=="Escape"||s.defaultPrevented))if(u!==null){s.preventDefault();let S=M.current[u];g(null),S?.focus()}else x&&(s.preventDefault(),U(!0))},le=e.search.trim().length>=e.searchmin,ae=le&&!x,ie=n.length+(ae?1:0),se=e.total===null?"\u2026":nt(t,"count",e.total,R(e.total)),m=e.total!==null&&e.narrow?L(Wn,{children:[p("span",{"aria-hidden":"true",children:R(e.total)}),p("span",{className:"visually-hidden",children:se})]}):se,w=(s,S,W,te,_=!1)=>L("button",{type:"button",className:"local-evidencehub-rview-iconbtn","aria-label":W,"data-local-evidencehub-tip":W,"aria-haspopup":s==="filters"?"dialog":"menu","aria-expanded":u===s&&!_,"aria-disabled":_||void 0,"aria-controls":l+s,ref:ht=>{M.current[s??""]=ht},onClick:()=>_?void 0:k(s),children:[p(T,{name:S}),te]}),D={auto:"auto",table:"table",cards:"cards"}[e.view],V=p(T,{name:"chevron",className:"local-evidencehub-rview-chevron"}),B=n.length>0?A(t.filterson,R(n.length)):t.filters,Le=n.length>0?p("span",{className:"local-evidencehub-rview-badge","aria-hidden":"true",children:R(n.length)}):null,$e=[["auto",t.viewauto,t.viewautohint],["table",t.table,""],["cards",t.cards,""]].filter(([s])=>e.views.includes(s)),de="local-evidencehub-rview-bar"+(e.narrow?" local-evidencehub-rview-bar--narrow":"")+(x?" local-evidencehub-rview-bar--searching":"");return L("div",{className:de,"data-region":"local-evidencehub-bar",ref:i,onKeyDown:ge,children:[p(it,{label:t.scope,value:e.scope,options:e.scopes,onChange:e.onScope}),p("span",{className:"local-evidencehub-rview-bar-spacer"}),L("div",{className:"local-evidencehub-rview-bar-controls",children:[L("div",{className:"local-evidencehub-rview-bar-cluster",children:[p("span",{className:"local-evidencehub-rview-bar-count","data-region":"local-evidencehub-total","aria-live":"polite",children:m}),L("div",{className:"local-evidencehub-rview-capsule",children:[w("filters","filter",B,Le),L("div",{className:"local-evidencehub-rview-anchor",children:[w("columns","columns",t.columns,V),L("div",{className:"local-evidencehub-rview-menu",id:l+"columns",role:"menu","aria-label":t.columns,hidden:u!=="columns",onKeyDown:at,children:[p(Hn,{heading:t.presets,sets:e.sets,onSet:e.onSet}),r.map(s=>s.fixed?L("div",{className:"local-evidencehub-rview-menu-item",role:"menuitemcheckbox","aria-checked":"true","aria-disabled":"true",tabIndex:-1,children:[p("span",{className:"local-evidencehub-rview-box","aria-hidden":"true",children:p(T,{name:"tick"})}),p("span",{className:"local-evidencehub-rview-menu-label",children:s.title}),p("span",{className:"local-evidencehub-rview-menu-hint",children:t.always})]},s.key):L("button",{type:"button",className:"local-evidencehub-rview-menu-item",role:"menuitemcheckbox","aria-checked":s.active,tabIndex:-1,onClick:()=>e.onColumn(s.key,!s.active),children:[p("span",{className:"local-evidencehub-rview-box","aria-hidden":"true",children:p(T,{name:"tick"})}),p("span",{className:"local-evidencehub-rview-menu-label",children:s.title})]},s.key)),p("div",{className:"local-evidencehub-rview-menu-sep",role:"separator"}),L("button",{type:"button",className:"local-evidencehub-rview-menu-item",role:"menuitem",tabIndex:-1,"aria-disabled":e.usedefault,onClick:()=>{e.usedefault||e.onDefaultColumns()},children:[p(T,{name:"columns"}),p("span",{className:"local-evidencehub-rview-menu-label",children:t.defaultcolumns})]}),L("button",{type:"button",className:"local-evidencehub-rview-menu-item",role:"menuitem",tabIndex:-1,"aria-disabled":!e.haswidths,onClick:()=>{e.haswidths&&e.onResetWidths()},children:[p(T,{name:"reset"}),p("span",{className:"local-evidencehub-rview-menu-label",children:t.resetwidths})]})]})]}),L("div",{className:"local-evidencehub-rview-anchor",children:[w("view",D,t.view,V),L("div",{className:"local-evidencehub-rview-menu",id:l+"view",role:"menu","aria-label":t.view,hidden:u!=="view",onKeyDown:at,children:[$e.map(([s,S,W])=>L("button",{type:"button",className:"local-evidencehub-rview-menu-item",role:"menuitemradio","aria-checked":e.view===s,tabIndex:-1,onClick:()=>{e.onView(s),g(null),M.current.view?.focus()},children:[p(T,{name:s}),p("span",{className:"local-evidencehub-rview-menu-label",children:S}),W!==""?p("span",{className:"local-evidencehub-rview-menu-hint",children:W}):null,p(T,{name:"tick",className:"local-evidencehub-rview-tick"})]},s)),p(ao,{links:e.viewlinks??[],tableurl:e.tableurl,label:t.coretable})]})]}),e.downloads.length>0||e.downloadheld?L("div",{className:"local-evidencehub-rview-anchor",children:[w("download","download",t.download,V,e.downloadheld),p("div",{className:"local-evidencehub-rview-menu",id:l+"download",role:"menu","aria-label":t.download,hidden:u!=="download"||e.downloadheld,onKeyDown:at,children:e.downloads.map(s=>L("a",{className:"local-evidencehub-rview-menu-item",role:"menuitem",tabIndex:-1,href:s.href,children:[p(T,{name:"download"}),p("span",{className:"local-evidencehub-rview-menu-label",children:s.label})]},s.key))})]}):null]})]}),p("div",{className:"local-evidencehub-rview-capsule local-evidencehub-rview-searchcap",children:x?L("span",{className:"local-evidencehub-rview-search",children:[e.searching&&le?p("span",{className:"local-evidencehub-rview-spin","aria-hidden":"true"}):p(T,{name:"search"}),p("input",{ref:a,type:"search","aria-label":t.search,placeholder:t.search,autoComplete:"off",value:e.search,onChange:s=>e.onSearch(s.target.value),onKeyDown:s=>{s.key==="Escape"&&(s.preventDefault(),U(!0))},onFocus:f.forget,onBlur:()=>{e.search===""&&f.afterPress(()=>U(!1))}}),e.search!==""?p("button",{type:"button",className:"local-evidencehub-rview-eraser","aria-label":t.cleartext,"data-local-evidencehub-tip":t.cleartext,onMouseDown:s=>s.preventDefault(),onClick:()=>{e.onSearch(""),a.current?.focus()},children:p(T,{name:"eraser"})}):null]}):p("button",{ref:b,type:"button",className:"local-evidencehub-rview-iconbtn","aria-label":t.search,"data-local-evidencehub-tip":t.search,onClick:()=>{g(null),F(!0)},children:p(T,{name:"search"})})}),p(In,{labels:t,id:l+"filters",hidden:u!=="filters",facets:e.facets,values:e.values,total:e.total,note:e.panelnote,onChange:e.onFacet,onClear:e.onClearFilters,onShow:()=>{g(null),M.current.filters?.focus()}})]}),L("div",{ref:c,className:"local-evidencehub-rview-chips","data-region":"local-evidencehub-chips",hidden:ie===0&&!e.aside,children:[n.map((s,S)=>L("button",{type:"button",className:"local-evidencehub-rview-chip","aria-label":A(t.removefilter,s.text),onClick:W=>{ee(W.currentTarget,S),e.onRemoveChip(s.key)},children:[p("span",{children:s.text}),p(T,{name:"close"})]},s.key)),ae?L("button",{type:"button",className:"local-evidencehub-rview-chip","aria-label":A(t.removefilter,A(t.searchchip,e.search.trim())),onClick:s=>{ee(s.currentTarget,n.length),e.onSearch("")},children:[p("span",{children:A(t.searchchip,e.search.trim())}),p(T,{name:"close"})]}):null,ie>1?p("button",{type:"button",className:"local-evidencehub-rview-clearall",onClick:s=>{ee(s.currentTarget,ie),e.onClearAll(),F(!1)},children:t.clearall}):null,e.aside??null]})]})};var Mt="validity:status",st="competency:competency",Kn="user:cohort",Pt=e=>e.facet!==""&&e.options.length>0,zn=e=>{try{let t=JSON.parse(e.values||"{}");return t!==null&&typeof t=="object"?t:{}}catch{return{}}},Un=e=>e.reduce((t,n)=>({...t,...zn(n)}),{}),Be=e=>{if(!e.applied||e.facet==="")return"";let t=zn(e),n=t[`${e.name}_value`];return n==null||Number(t[`${e.name}_operator`]??0)!==1?"":String(n)},ct=(e,t)=>e.map(n=>t===void 0||n.name===t.name?{...n,applied:!1,values:"{}"}:n),Lt=(e,t,n)=>e.map(r=>r.name===t.name?{...r,applied:n!=="",values:JSON.stringify({[`${r.name}_operator`]:n===""?0:1,[`${r.name}_value`]:n})}:r),Gn=e=>{let t=Be(e);return t===""?"":e.options.find(n=>n.value===t)?.label??""};import{Fragment as ho,jsx as We,jsxs as Tt}from"react/jsx-runtime";var io=["auto","table","cards"],so=(e,t)=>{switch(t){case"validity":return e.presetvalidity;case"evidence":return e.presetevidence;default:return t}},co=(e,t)=>{let n={label:e.searchoptions,nomatch:e.nooptionmatch};return t.name===Kn?n={label:e.searchcohorts,nomatch:e.nocohortmatch}:t.name===st&&(n={label:e.searchcompetencies,nomatch:e.nocompetencymatch}),{name:t.name,title:t.title,options:t.options,groupings:[],find:n}},uo=(e,t)=>{let n=Gn(t);return{key:t.name,text:n===""?t.title:He(e.filterchip,{title:t.title,value:n})}},mo=(e,t)=>t==="all"?`${e}&scope=all`:e,vo=(e,t,n,r)=>{let l=new URLSearchParams({scope:e});return t!==""&&l.set("search",t),n!==""&&(l.set("sort",n),l.set("dir",r==="desc"?"desc":"asc")),l.toString()},bo=({labels:e,suspended:t,onAccounts:n})=>Tt("div",{className:"local-evidencehub-rview-fgroup","data-region":"local-evidencehub-accounts",children:[We("span",{className:"local-evidencehub-rview-fpanel-head",children:e.accounts}),We(it,{label:e.accounts,small:!0,value:t?"all":"active",options:[{value:"active",label:e.activeonly},{value:"all",label:e.includesuspended}],onChange:r=>{r==="all"!==t&&n(r==="all")}})]}),$n=e=>{let{labels:t,filters:n,summary:r}=e,l=n.filter(Pt),i=n.filter(u=>!Pt(u)),a=u=>n.find(g=>g.name===u),b=vo(e.scope,e.appliedsearch,e.sort,e.direction),d=e.downloadable&&e.downloadurl!=="",c=d&&!e.downloadheld?e.formats.map(u=>({key:u.value,label:u.label,href:`${e.downloadurl}&${b}&download=${encodeURIComponent(u.value)}`})):[],v=e.presets.map(u=>({name:u.name,label:so(t,u.name),active:u.active}));return We(Bn,{labels:t,narrow:e.narrow,scopes:[{value:"attention",label:t.attention,count:r===null?void 0:R(r.attention)},{value:"all",label:t.all,count:r===null?void 0:R(r.pairs)}],scope:e.scope,total:e.total,facets:l.map(u=>co(t,u)),values:Object.fromEntries(l.map(u=>[u.name,Be(u)])),panelnote:Tt(ho,{children:[We(bo,{labels:t,suspended:e.suspended,onAccounts:e.onAccounts}),i.length>0?Tt("p",{className:"local-evidencehub-rview-note",children:[t.morefiltershelp," ",We("a",{href:e.tableurl,children:t.morefilters})]}):null]}),chips:n.filter(u=>u.applied).map(u=>uo(t,u)),columns:e.columns,sets:v,usedefault:e.usedefault,haswidths:e.haswidths,view:e.view,views:io,tableurl:e.tableurl,viewlinks:e.matrixurl===""?[]:[{key:"matrix",label:t.matrix,href:mo(e.matrixurl,e.scope),icon:"matrix"}],downloads:c,downloadheld:d&&e.downloadheld,search:e.search,searchmin:e.searchmin,searching:e.searching,onScope:u=>e.onScope(u==="all"?"all":"attention"),onSearch:e.onSearch,onFacet:(u,g)=>{let x=a(u);x&&e.onFilter(x,g)},onRemoveChip:u=>{let g=a(u);g&&e.onRemoveFilter(g)},onClearFilters:e.onClearFilters,onClearAll:e.onClearAll,onColumn:e.onColumn,onSet:u=>{let g=e.presets.find(x=>x.name===u);g&&e.onPreset(g)},onDefaultColumns:e.onDefaultColumns,onResetWidths:e.onResetWidths,onView:e.onView})};import{memo as po}from"react";import{Fragment as fo,jsx as Ft}from"react/jsx-runtime";var wo=({html:e,name:t,title:n,decorative:r=!1,block:l=!1})=>Ft(l?"div":"span",{className:t,title:n,"aria-hidden":r||void 0,dangerouslySetInnerHTML:{__html:e}}),Z=po(wo),ut=({parts:e})=>Ft(fo,{children:e.map((t,n)=>Ft(Z,{name:n===0?"local-evidencehub-rview-c":"local-evidencehub-rview-sub",title:_e(t),html:t},n))});import{Fragment as Fo,jsx as pe,jsxs as To}from"react/jsx-runtime";var go={worker:260,competency:240,status:180,expiry:132,count:104,type:200,issuer:200,competencyidnumber:150,framework:200,issuedate:132,expirydate:132,verification:160,changed:160},yo=180,ko={worker:200,expiry:104,issuedate:104,expirydate:104,changed:104},Ro=80,No=800,dt=gn(go,yo,ko,Ro,No),qn=-1,Eo=0,Co=1,xo=2,So=3,Mo=4,Po=5,Lo=e=>{switch(e){case xo:return"success";case So:return"info";case Mo:return"warning";case Po:return"danger";case Co:case Eo:case qn:default:return"neutral"}},Y=(e,t)=>e.cells.find(n=>n.key===t)?.html??"",At=({row:e})=>{let t=Y(e,"status");return t===""?null:To("span",{className:`local-evidencehub-rview-status local-evidencehub-rview-status--${Lo(e.status)}`,title:_e(t),children:[e.status===qn?pe(T,{name:"lock"}):null,pe(Z,{html:t})]})},Qn=({row:e,column:t})=>t==="status"?pe(At,{row:e}):pe(ut,{parts:[Y(e,t)]}),mt=({row:e,label:t,onInspect:n})=>e.inspect?pe("button",{type:"button",className:"btn btn-sm btn-outline-secondary local-evidencehub-rview-inspect","aria-label":e.inspectlabel,"data-userid":e.userid,"data-competencyid":e.competencyid,"data-title":e.drawertitle,onClick:r=>n(r.currentTarget),children:t}):null,vt=({row:e,identity:t})=>pe(Fo,{children:t.map(n=>{let r=Y(e,n.key);return r===""?null:pe(Z,{name:"local-evidencehub-rview-sub",title:_e(r),html:r},n.key)})});import{Fragment as jn,jsx as j,jsxs as Ke}from"react/jsx-runtime";var Ao=["worker","competency","status","expiry","type"],Yn=({row:e,column:t})=>Ke("div",{className:"local-evidencehub-rview-card-line",children:[j("span",{className:"local-evidencehub-rview-card-key",children:t.title}),j(Z,{name:"local-evidencehub-rview-inline",html:Y(e,t.key)})]}),Io=(e,t,n,r,l)=>{let i=c=>t.find(v=>v.key===c),a=i("expiry"),b=i("type"),d=t.filter(c=>!Ao.includes(c.key)&&Y(r,c.key).trim()!=="");return{head:Ke(jn,{children:[Ke("div",{className:"local-evidencehub-rview-card-who",children:[j(Z,{name:"local-evidencehub-rview-card-name",html:Y(r,"worker")}),j(vt,{row:r,identity:n})]}),j(mt,{row:r,label:e.inspect,onInspect:l})]}),lines:Ke(jn,{children:[Ke("div",{className:"local-evidencehub-rview-card-line",children:[j(Z,{name:"local-evidencehub-rview-inline",html:Y(r,"competency")}),i("status")?j(At,{row:r}):null]}),a?j(Yn,{row:r,column:a}):null,b?j(Yn,{row:r,column:b}):null]}),fields:d.map(c=>({key:c.key,title:c.title,content:j(ut,{parts:[Y(r,c.key)]})}))}},Xn=({labels:e,columns:t,identity:n,rows:r,single:l,selection:i,onInspect:a})=>j(Rn,{labels:e,rows:r,single:l,selection:i,renderCard:b=>Io(e,t,n,b,a)});import{jsx as Jn,jsxs as It}from"react/jsx-runtime";var Zn=({labels:e,count:t,workers:n,posting:r,onExport:l})=>It("div",{className:"local-evidencehub-rview-dock",role:"region","aria-label":e.dock,"data-region":"local-evidencehub-dock",children:[It("span",{className:"local-evidencehub-rview-dockcount","aria-live":"polite",children:[A(e.selected,R(t)),It("span",{className:"local-evidencehub-rview-dockworkers",children:[" \xB7 ",nt(e,"selectedworkers",n,R(n))]})]}),Jn("div",{className:"local-evidencehub-rview-dockactions",children:Jn("button",{type:"button",className:"btn btn-primary",disabled:r,onClick:l,children:e.exportdossiers})})]});var ze=(e,t,n)=>{let r=document.createElement("input");r.type="hidden",r.name=t,r.value=n,e.appendChild(r)},er=e=>{let t=document.createElement("form");t.method="post",t.action=e.action,t.hidden=!0,ze(t,"contextid",String(e.contextid)),ze(t,"action","exportdossiers"),ze(t,"sesskey",e.sesskey),ze(t,"templateid",String(e.templateid)),e.pairs.forEach(n=>ze(t,"pairs[]",`${n.userid}:${n.competencyid}`)),document.body.appendChild(t),t.submit(),t.remove()};import{jsx as Ue,jsxs as tr}from"react/jsx-runtime";var nr=({labels:e,columns:t,identity:n,rows:r,widths:l,sort:i,direction:a,selection:b,onInspect:d,onSort:c,onWidth:v,onWidthCommit:u})=>Ue(yn,{labels:e,columns:t,lead:"worker",rows:r,widths:l,sizing:dt,sort:i,direction:a,selection:b,renderLead:g=>tr("div",{className:"local-evidencehub-rview-who",children:[tr("div",{className:"local-evidencehub-rview-who-text",children:[Ue(Z,{name:"local-evidencehub-rview-c",html:Y(g,"worker")}),Ue(vt,{row:g,identity:n})]}),Ue(mt,{row:g,label:e.inspect,onInspect:d})]}),renderCell:(g,x)=>Ue(Qn,{row:g,column:x.key}),onSort:c,onWidth:v,onWidthCommit:u});import{fetchOne as Ge}from"@moodle/lms/core/ajax";var rr=(e,t,n)=>Ge({methodname:"local_evidencehub_report_rows",args:{...e,...t,facets:n}}),or=(e,t,n)=>Ge({methodname:"local_evidencehub_report_summary",args:{...e,scope:t,search:n}}),lr=(e,t,n)=>Ge({methodname:"local_evidencehub_set_report_preference",args:{...e,usedefault:t.usedefault,columns:t.columns,widths:t.widths,suspended:n===null?-1:Number(n)}}),ar=(e,t)=>Ge({methodname:"core_reportbuilder_set_filters",args:{reportid:e,parameters:"{}",values:JSON.stringify(t)}}),Dt=e=>Ge({methodname:"core_reportbuilder_filters_reset",args:{reportid:e,parameters:"{}"}});import{jsx as fe,jsxs as qo}from"react/jsx-runtime";var Do=300,Ho=500,_o=3e3,ir="local_evidencehub_hub_view",Oo=["worker","competency","status","expiry","count","type","issuer"],_t="local_evidencehub/hub:filters",Ot="local_evidencehub/hub:preference",Pe={rows:!1,facets:!1,band:!1},sr={rows:!0,facets:!0,band:!0},Vo=e=>Object.entries(e).map(([t,n])=>({key:t,width:n})),Bo=(e,t,n)=>{let r=Vo(n);return e&&r.length===0?{usedefault:!0,columns:[],widths:[]}:{usedefault:!1,columns:t,widths:r}},Wo=(e,t)=>{if(e===null)return null;let{columns:n,suspended:r}=t,l={...e.preference,suspended:r??e.preference.suspended};if(n===void 0)return{...e,preference:l};let i=new Set(n.keys);return{...e,columns:e.columns.map(a=>a.fixed?a:{...a,active:i.has(a.key)}),presets:e.presets.map(a=>{let b=a.columns.filter(d=>e.columns.some(c=>c.key===d));return{...a,active:b.length===i.size&&b.every(d=>i.has(d))}}),preference:{...l,usedefault:n.usedefault,columns:n.usedefault?[]:n.keys}}},Ko=(e,t,n)=>(e??t?.filters??[]).map(r=>n[r.name]?{...r,options:n[r.name].options}:r),zo=e=>e===null?{allcolumns:[],usedefault:!0,suspended:!1,candecide:!1}:{allcolumns:e.columns,usedefault:e.preference.usedefault,suspended:e.preference.suspended,candecide:e.candecide},Uo=(e,t)=>{let n=t.find(r=>r.name===Mt&&r.applied);return{downloadable:e!==null&&e.total>0,chosenstatus:n?Be(n):""}},Go=(e,t,n,r)=>({loaded:t!==null&&!(n&&t.total===0),total:t?.total??0,problem:r?e.saveerror:e.loaderror}),$o=e=>{let{labels:t,reportid:n}=e,r=Ht(()=>({contextid:e.contextid,templateid:e.templateid}),[e.contextid,e.templateid]),l=P(null),i=hn(l),[a,b]=I(()=>pn(ir)),d={scope:"attention",search:"",page:0,perpage:e.perpage,sort:"",direction:"asc"},c=P(d),[v,u]=I(d),[g,x]=I(""),[F,M]=I(null),[f,k]=I(!0),[ee,U]=I(!1),[ge,le]=I(!1),[ae,ie]=I(null),[se,m]=I(!0),[w,D]=I(!1),[V,B]=I(!1),[Le,$e]=I(!1),de=P(0),s=P(Pe),S=P(Promise.resolve()),W=P(0),te=P({}),_=P({}),[ht,ur]=I(!1),[Vt,dr]=I(!1),[Bt,Wt]=I(!1),ye=P(null),[mr,Kt]=I(null),ce=P({}),[zt,Ut]=I({}),O=Ht(()=>Wo(F,zt),[F,zt]),[pt,vr]=I({}),wt=P({}),[br,hr]=I({}),[Gt,me]=I(()=>new Set),[$t,qt]=I(!1),ft=P(new Map),qe=P(0),Qe=P(0),Ye=P(!1),ke=P(null),Re=P(null),ve=P(null),G=P(null),Qt=P(!1),Ne=P(null),je=P(null),gt=P(!1),Xe=P(()=>{}),Je=P(null),Ze=we((o,h)=>{let N=`${o}:${h}`,C=ft.current.get(N);return C===void 0&&(C=ft.current.size+1,ft.current.set(N,C)),C},[]),Te=we(o=>{wt.current=o,vr(o)},[]),Ee=we((o,h)=>{let N=++qe.current;Ye.current=Ye.current||h,ke.current||(ke.current=J("local_evidencehub/hub:rows")),k(!0),Object.keys(_.current).length===0&&U(!1),rr(r,o,Ye.current).then(C=>{N===qe.current&&(C.counted&&(Ye.current=!1,hr(Object.fromEntries(C.filters.map($=>[$.name,$])))),Qt.current||(Qt.current=!0,Te(Object.fromEntries(C.preference.widths.map($=>[$.key,$.width])))),C.page!==c.current.page&&(c.current={...c.current,page:C.page},u(c.current)),_.current[_t]||(ye.current=null,Kt(null)),_.current[Ot]||(ce.current={},Ut({})),M(C),Wt(!1),me($=>{let De=new Set(C.rows.filter(xe=>xe.selectable).map(xe=>Ze(xe.userid,xe.competencyid))),bn=Array.from($).filter(xe=>C.candecide&&De.has(xe));return bn.length===$.size?$:new Set(bn)}),U(Object.keys(_.current).length>0),le(Object.keys(_.current).length>0),k(!1))}).catch(()=>{N===qe.current&&(U(!0),le(!0),k(!1))})},[r,Ze,Te]),Ce=we(o=>{let h=++Qe.current;Re.current||(Re.current=J("local_evidencehub/hub:band")),m(!0),D(!1),or(r,o.scope,o.search).then(N=>{h===Qe.current&&(ie(N),D(!1),m(!1))}).catch(()=>{h===Qe.current&&(D(!0),m(!1))})},[r]),ne=we(o=>{s.current={rows:s.current.rows||o.rows,facets:s.current.facets||o.facets,band:s.current.band||o.band}},[]),yt=we(o=>{let h=Object.values(_.current);return h.length===0?!1:(ne(o),h.forEach(N=>N()),!0)},[ne]),be=we((o,h)=>{c.current={...c.current,...o},u(c.current),me(new Set);let N={rows:!0,facets:h,band:h};if(de.current>0){ne(N);return}yt(N)||(Ee(c.current,h),h&&Ce(c.current))},[Ee,Ce,ne,yt]);bt(()=>{!f&&ke.current&&(ke.current(),ke.current=null)},[f,F,ee]),bt(()=>{!se&&Re.current&&(Re.current(),Re.current=null)},[se,ae,w]),bt(()=>{Ee(c.current,!0),Ce(c.current)},[Ee,Ce]),bt(()=>()=>{ve.current!==null&&window.clearTimeout(ve.current),Je.current!==null&&window.clearTimeout(Je.current),G.current?.(),Xe.current()},[]);let pr=o=>{b(o),wn(ir,o)},Yt=o=>{x(o),ve.current!==null&&(window.clearTimeout(ve.current),ve.current=null)},wr=o=>{Yt(o);let h=o.trim(),N=h.length>=e.searchmin?h:"";if(N===c.current.search){G.current?.(),G.current=null;return}if(o===""){G.current?.(),G.current=null,be({search:"",page:0},!0);return}G.current||(G.current=J("local_evidencehub/hub:search")),ve.current=window.setTimeout(()=>{ve.current=null,be({search:N,page:0},!0),G.current?.(),G.current=null},Do)},jt=o=>{let h=W.current===0?o():S.current.then(o);return W.current+=1,S.current=h.catch(()=>{}).then(()=>{W.current-=1}),h},Xt=()=>{ur(Object.keys(_.current).length>0),dr(_.current[_t]!==void 0||_.current[Ot]!==void 0&&ce.current.suspended!==void 0)},kt=(o,h,N)=>{let C=()=>kt(o,h,N),$=J(o);de.current+=1,B(!0),te.current[o]=C,delete _.current[o],Object.keys(_.current).length===0&&U(!1),Xt(),ke.current!==null&&ne({...Pe,rows:!0}),qe.current+=1,N&&($e(!0),me(new Set),ne({...Pe,band:Re.current!==null}),Qe.current+=1),jt(h).then(()=>{N&&(c.current={...c.current,page:0},me(new Set),Wt(!0)),ne(N?sr:{...Pe,rows:!0})}).catch(()=>{te.current[o]===C&&(_.current[o]=C,N&&me(new Set))}).finally(()=>{if(de.current-=1,de.current===0){B(!1),$e(!1),Object.keys(_.current).length>0&&(U(!0),le(!0)),Xt();let De=s.current;s.current=Pe,u(c.current),De.rows&&Ee(c.current,De.facets),De.band&&Ce(c.current)}$()})},Jt=o=>{if(!yt(o)){if(de.current>0){ne(o);return}o.rows&&Ee(c.current,o.facets),o.band&&Ce(c.current)}},Rt=(o,h)=>{ye.current=o,Kt(o),kt(_t,h,!0)},Nt=o=>Rt(o,()=>ar(n,Un(o))),X=Ko(mr,O,br),Zt=(o,h)=>{let N=X.find(C=>C.name===o);N&&Nt(Lt(ye.current??X,N,h))},{allcolumns:Fe,usedefault:en,suspended:fr,candecide:gr}=zo(O),tn=Fe.filter(o=>!o.fixed&&o.active).map(o=>o.key),nn=()=>{let{columns:o,suspended:h}=ce.current,{usedefault:N,keys:C}=o??{usedefault:en,keys:tn};return lr(r,Bo(N,C,wt.current),h??null)},et=o=>{ce.current={...ce.current,...o},Ut(ce.current),kt(Ot,nn,ce.current.suspended!==void 0)},rn=()=>{let o=J("local_evidencehub/hub:widths");jt(nn).catch(()=>{}).finally(o)},yr=(o,h)=>{let N=ce.current.columns?.keys??tn;et({columns:{usedefault:!1,keys:h?[...N,o]:N.filter(C=>C!==o)}})},on=()=>{Ne.current!==null&&(window.clearTimeout(Ne.current),Ne.current=null),gt.current&&(gt.current=!1,rn()),je.current?.(),je.current=null};Xe.current=on;let kr=(o,h,N=!1)=>{let C={...wt.current};if(h===null?delete C[o]:C[o]=h,Te(C),gt.current=!0,!N){on();return}Ne.current!==null&&window.clearTimeout(Ne.current),je.current||(je.current=J("local_evidencehub/hub:width")),Ne.current=window.setTimeout(()=>Xe.current(),Ho)},Rr=o=>et({columns:{usedefault:!1,keys:o.columns}}),Nr=o=>{let h=c.current.sort===o&&c.current.direction==="asc"?"desc":"asc";be({sort:o,direction:h,page:0},!1)},ln=o=>{let h=J("local_evidencehub/hub:inspect");Mn(o,e.contextid,e.templateid).finally(h)},Ae=Ht(()=>(O?.rows??[]).map(o=>({...o,id:Ze(o.userid,o.competencyid)})),[O,Ze]),an=gr&&e.exportform!==null,Er=Vt||Bt&&ee,tt=new Set(Ae.filter(o=>Er||!o.selectable).map(o=>o.id)),Ie=Ae.filter(o=>!Le&&!Bt&&Gt.has(o.id)&&!tt.has(o.id)),Cr=(o,h)=>me(N=>{let C=new Set(N);return h&&!tt.has(o)?C.add(o):C.delete(o),C}),xr=o=>me(()=>o?new Set(Ae.filter(h=>!tt.has(h.id)).map(h=>h.id)):new Set),sn=an?{selected:Gt,locked:tt,label:o=>A(t.selectrow,o.drawertitle),pagelabel:t.selectpage,onSelect:Cr,onSelectPage:xr}:void 0,Sr=()=>{e.exportform===null||Ie.length===0||$t||(qt(!0),Je.current=window.setTimeout(()=>{Je.current=null,qt(!1)},_o),er({...e.exportform,contextid:e.contextid,templateid:e.templateid,pairs:Ie.map(o=>({userid:o.userid,competencyid:o.competencyid}))}))},Mr=X.some(o=>o.applied)||v.search!==""||v.scope!=="all",cn=Fe.filter(o=>o.key.startsWith("identity:")),un=Fe.filter(o=>o.key==="worker"||o.key==="competency"||!o.fixed&&o.active),dn=a==="cards"||a==="auto"&&i,mn=null;O!==null&&(mn=dn?fe(Xn,{labels:t,columns:un,identity:cn,rows:Ae,single:i,selection:sn,onInspect:ln}):fe(nr,{labels:t,columns:un,identity:cn,rows:Ae,widths:pt,sort:v.sort,direction:v.direction,selection:sn,onInspect:ln,onSort:Nr,onWidth:kr,onWidthCommit:()=>Xe.current()}));let Pr=Oo.map(o=>({key:o,title:o==="worker"?t.worker:"",sortable:!1,default:!0,active:!0,fixed:o==="worker"})),Lr=new Set(Ie.map(o=>o.userid)).size,vn=Uo(O,X);return qo("div",{className:"local-evidencehub-rview-root",ref:l,"data-region":"local-evidencehub-hubview",children:[fe(Ln,{labels:t,summary:ae,loading:se||Le,error:w,canfilter:O!==null,chosenstatus:vn.chosenstatus,onStatus:o=>Zt(Mt,String(o)),onCompetency:o=>Zt(st,String(o)),onRetry:()=>Jt({...Pe,band:!0})}),fe($n,{labels:t,narrow:i,scope:v.scope,summary:ae,total:O===null?null:O.total,filters:X,columns:Fe.filter(o=>!o.key.startsWith("identity:")),presets:O?.presets??[],usedefault:en,haswidths:Object.keys(pt).length>0,suspended:fr,view:a,search:g,searchmin:e.searchmin,searching:f,matrixurl:e.matrixurl,tableurl:e.tableurl,downloadurl:e.downloadurl,formats:e.formats,appliedsearch:v.search,sort:v.sort,direction:v.direction,downloadable:vn.downloadable,downloadheld:Le||Vt,onScope:o=>be({scope:o,page:0},!0),onSearch:wr,onFilter:(o,h)=>Nt(Lt(ye.current??X,o,h)),onRemoveFilter:o=>Nt(ct(ye.current??X,o)),onClearFilters:()=>Rt(ct(X),()=>Dt(n)),onClearAll:()=>{Yt(""),G.current?.(),G.current=null;let o=c.current.search!=="";c.current={...c.current,search:""},ye.current!==null||X.some(h=>h.applied)?(Rt(ct(X),()=>Dt(n)),o&&ne(sr)):be({page:0},!0)},onAccounts:o=>et({suspended:o}),onColumn:yr,onPreset:Rr,onDefaultColumns:()=>{Te({}),et({columns:{usedefault:!0,keys:Fe.filter(o=>!o.fixed&&o.default).map(o=>o.key)}})},onResetWidths:()=>{Te({}),rn()},onView:pr}),fe(En,{labels:t,loading:f||V,...Go(t,O,ge,ht),error:ee,filtered:Mr,cards:dn,narrow:i,skeleton:{columns:Pr,lead:"worker",widths:pt,sizing:dt},dock:O!==null&&an&&Ie.length>0?fe(Zn,{labels:t,count:Ie.length,workers:Lr,posting:$t,onExport:Sr}):null,onRetry:()=>Jt({rows:!0,facets:!0,band:!1}),children:mn}),O!==null&&O.total>0?fe(fn,{labels:t,page:v.page,perpage:v.perpage,perpages:e.perpages,total:O.total,shown:O.rows.length,narrow:i,onPage:o=>be({page:o},!1),onPerpage:o=>be({perpage:o,page:0},!1)}):null]})},cr=$o;import{jsx as Yo}from"react/jsx-runtime";var Qo=e=>e.mount==="hub"?Yo(cr,{...e}):null,qa=Qo;export{qa as default};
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
 * The data report's icons, drawn in currentColor and always decorative.
 *
 * A component cannot render core's pix icons ({{#pix}} is Mustache), so the few glyphs the bar,
 * the menus and the chips need are inline SVG here, each beside a word or inside a named control.
 *
 * @module     local_evidencehub/datareport/icons
 * @copyright  2026 Anderson Blaine
 * @license    http://www.gnu.org/copyleft/gpl.html GNU GPL v3 or later
 */
/**
 * The filter panel (the Design System's filter-panel.md and counter.md): one group per facet.
 *
 * The panel knows facets, not where their values live: it is handed the definitions, the value each is
 * set to ('' for none) and a callback that a view turns into its own write (the course report rewrites
 * core's stored filters; a queue keeps its filters in the page's address). Each option carries the rows
 * it would list under every other filter in force; an option no row would list is hidden unless chosen.
 * A facet with more than eight options is a search over a list capped at fifty, the chosen one pinned
 * on top, with a grouping select when the facet has groupings (section 5b).
 *
 * Strings read from the view's labels: any, filters, clearfilters, show, showcount, grouping,
 * allgroupings, moregroups, moregroupsgrouping.
 *
 * @module     local_evidencehub/datareport/FilterPanel
 * @copyright  2026 Anderson Blaine
 * @license    http://www.gnu.org/copyleft/gpl.html GNU GPL v3 or later
 */
/**
 * The bar's menus (the Design System's menu.md): the keys that move between items, and the Columns
 * menu's sets.
 *
 * @module     local_evidencehub/datareport/menus
 * @copyright  2026 Anderson Blaine
 * @license    http://www.gnu.org/copyleft/gpl.html GNU GPL v3 or later
 */
/**
 * What must wait for the pointer to come up: a change of layout a press causes.
 *
 * A browser sends the click to what the press and the release have in common. A layout that moves between the
 * two (the search folding as the press takes its focus) puts something else under the pointer, and the click is
 * lost. So such a change runs as the click arrives, its target settled and its handlers still to run; without a
 * press it runs at once, which is the keyboard's path.
 *
 * On a touch screen the focus moves, and the click is aimed, after the finger has left: the release alone does
 * not end a press, its click does.
 *
 * Copied from theme_dimensions' filterline/press.ts, over this plugin's own hold; nothing is shared.
 *
 * @module     local_evidencehub/datareport/press
 * @copyright  2026 Anderson Blaine
 * @license    http://www.gnu.org/copyleft/gpl.html GNU GPL v3 or later
 */
/**
 * A segmented control (the Design System's segmented-control.md): one of two to four visible values.
 *
 * A radiogroup with one tab stop, the chosen cell; the arrow keys, Home and End move to another cell
 * and choose it. A value may carry a count, drawn quietly after its label (counter.md).
 *
 * @module     local_evidencehub/datareport/Segmented
 * @copyright  2026 Anderson Blaine
 * @license    http://www.gnu.org/copyleft/gpl.html GNU GPL v3 or later
 */
/**
 * The filter bar above the rows (the Design System's filter-bar.md, chip.md, menu.md, filter-panel.md).
 *
 * The scope, the count, a capsule of icon buttons - Filters with its loud counter, Columns, View and,
 * where a view offers one, Download - and the search by name in a capsule of its own, folded to its
 * button until pressed or `/` is typed; the chips of what is in force on a row of their own, then
 * "Clear all". One layer is open at a time; Escape or a press outside closes it and gives the focus
 * back to its button. Each menu hangs under its own button, the panel under the row of controls (never
 * under the chips); at the narrow step (the view's container under 576 px) the menus hang from the
 * controls' end, the scope takes a line of its own after them, and the open search takes the line.
 *
 * The open search: Escape closes it whatever it holds, the text staying in force, and gives the focus
 * back to its button; leaving it empty closes it too, under a press only as the click arrives
 * ({@see ./press}): the capsule beside it moves; the eraser clears the text and keeps it open. The text in
 * force shows as a chip only while the field is closed, so it is never said twice.
 *
 * What differs between views arrives as props: the scope's values, the facets and their values with
 * the callback that writes a change where the view keeps its filters, the chips of the filters in
 * force, the column catalogue and its sets, the View choices and the link to the view's server table,
 * and the Download links (none: no Download button). Columns starts with the sets, each handed to the
 * view as the reader's choice, then lists the catalogue, a fixed column always shown, and ends with
 * the default columns and "Reset column widths". A view may put a link of its own at the end of the
 * chips' row (`aside`: the queue's "Open the report"), which then shows with no chip in force too.
 *
 * Strings read from the view's labels: scope, count (and count_one), filters, filterson, columns,
 * presets, always, defaultcolumns, resetwidths, view, viewauto, viewautohint, table, cards, coretable,
 * download, search, cleartext, removefilter, searchchip, clearall, and FilterPanel's.
 *
 * @module     local_evidencehub/datareport/Bar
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
 * The hub's filter bar: the shared bar (datareport/Bar) with the hub's vocabulary.
 *
 * The scope is "Needs attention" (every status but compliant, the default) or "All", each with its count
 * from the summary (decision 3). Filters draws the report's facets, which live in core's store
 * (core_reportbuilder_set_filters, filters.ts): status, cohort, competency, type of evidence, verification
 * and "Valid until", each option with the pairs it would list under every other criterion in force, a facet
 * above eight options as a searched list. Under them, "Accounts" ("Active only" or "Include suspended"),
 * which is not a stored filter but the reader's preference (decision 5), and a note leading to core's table
 * view for the filter the panel does not draw (the worker's name). Columns starts with the two sets
 * (Validity, Deciding evidence), then the catalogue, the worker and the competency always shown. View is
 * Automatic, Table or Cards, then the matrix (in the same scope) and core's table view. Download is the capsule's last
 * button (D114): a menu of the site's enabled formats, each a link to index.php's download branch with the scope, the
 * search and the sort in force, so the file holds what the list shows; the report applies the stored filters and the
 * columns itself. It is offered only once rows have arrived and while there are any. No More menu: the dossiers are
 * the dock's (the selection variant).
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
