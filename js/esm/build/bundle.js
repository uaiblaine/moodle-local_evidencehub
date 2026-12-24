import{useCallback as we,useEffect as Ge,useMemo as _t,useRef as M,useState as I}from"react";import{useEffect as Fr,useState as Ir}from"react";var Dr=576,fn=e=>{let[t,n]=Ir(!1);return Fr(()=>{let r=e.current;if(!r||typeof ResizeObserver>"u")return;let l=new ResizeObserver(i=>{let a=i[0]?.contentRect.width??r.clientWidth;n(a>0&&a<Dr)});return l.observe(r),()=>l.disconnect()},[e]),t},gn=e=>{try{let t=window.localStorage.getItem(e);return t==="table"||t==="cards"?t:"auto"}catch{return"auto"}},yn=(e,t)=>{try{window.localStorage.setItem(e,t)}catch{}};import{useId as Hr}from"react";var L=(e,t)=>(e||"").split("{$a}").join(t),He=(e,t)=>Object.entries(t).reduce((n,[r,l])=>n.split(`{$a->${r}}`).join(l),e||""),rt=(e,t,n,r)=>L(n===1&&e[`${t}_one`]?e[`${t}_one`]:e[t],r),R=e=>{let t=document.documentElement.lang||void 0;try{return new Intl.NumberFormat(t).format(e)}catch{return String(e)}};var Oe=e=>{let t=document.createElement("template");return t.innerHTML=e,(t.content.textContent||"").replace(/\s+/g," ").trim()};import{jsx as ce,jsxs as xt}from"react/jsx-runtime";var Or=(e,t)=>[...new Set([1,e-1,e,e+1,t])].filter(n=>n>=1&&n<=t).sort((n,r)=>n-r),kn=({labels:e,page:t,perpage:n,perpages:r,total:l,shown:i,narrow:a,onPage:h,onPerpage:d})=>{let c=Hr(),v=Math.max(1,Math.ceil(l/n)),u=t+1,y=l>0?t*n+1:0,x=l>0?y+i-1:0,F=(b,g,K)=>ce("button",{type:"button","aria-disabled":g||void 0,onClick:g?void 0:()=>h(K),children:b}),A=[];if(a)A=[ce("span",{className:"local-evidencehub-rview-pager-gap",children:He(e.pageof,{page:R(u),pages:R(v)})},"of")];else{let b=Or(u,v);b.forEach((g,K)=>{K>0&&g-b[K-1]>1&&A.push(ce("span",{className:"local-evidencehub-rview-pager-gap","aria-hidden":"true",children:"\u2026"},`gap${g}`)),A.push(ce("button",{type:"button","aria-current":g===u?"page":void 0,onClick:()=>h(g-1),children:R(g)},g))})}return xt("div",{className:"local-evidencehub-rview-foot",children:[ce("span",{className:"local-evidencehub-rview-num","data-region":"local-evidencehub-range",children:He(e.range,{from:R(y),to:R(x),total:R(l)})}),v>1?xt("nav",{className:"local-evidencehub-rview-pager","aria-label":e.pages,children:[F(e.previous,u===1,t-1),A,F(e.next,u===v,t+1)]}):null,xt("span",{className:"local-evidencehub-rview-perpage",children:[ce("label",{htmlFor:c,children:e.perpage}),ce("select",{id:c,className:"form-select form-select-sm",value:n,onChange:b=>d(Number(b.target.value)),children:r.map(b=>ce("option",{value:b,children:R(b)},b))})]})]})};var Z=e=>{let t=window.M?.util;t?.js_pending(e);let n=!0;return()=>{n&&(n=!1,t?.js_complete(e))}};import{useRef as Ur}from"react";import{useState as Kr}from"react";import{useEffect as _r,useRef as lt}from"react";var Rn=(e,t,n,r,l)=>({defaultWidth:i=>e[i]??t,minimumWidth:i=>n[i]??r,maximum:l}),Q=(e,t,n)=>Math.min(e.maximum,Math.max(e.minimumWidth(n),t[n]??e.defaultWidth(n)));import{jsx as E,jsxs as ue}from"react/jsx-runtime";var ot=16,Vr={ascending:"\u25B2",descending:"\u25BC",none:""},Br=(e,t)=>e?t==="asc"?"ascending":"descending":"none",Wr=({selection:e,rows:t})=>{let n=lt(null),r=t.filter(a=>!e.locked.has(a.id)),l=r.filter(a=>e.selected.has(a.id)).length,i=r.length>0&&l===r.length;return _r(()=>{n.current&&(n.current.indeterminate=l>0&&!i)},[l,i]),ue("label",{className:"local-evidencehub-rview-pickwrap",children:[E("input",{ref:n,type:"checkbox",className:"local-evidencehub-rview-pick",checked:i,disabled:r.length===0,onChange:a=>e.onSelectPage(a.target.checked)}),E("span",{className:"visually-hidden",children:e.pagelabel})]})},St=({selection:e,row:t})=>e.locked.has(t.id)?E("span",{className:"local-evidencehub-rview-pickwrap local-evidencehub-rview-pick--none"}):ue("label",{className:"local-evidencehub-rview-pickwrap",children:[E("input",{type:"checkbox",className:"local-evidencehub-rview-pick",checked:e.selected.has(t.id),onChange:n=>e.onSelect(t.id,n.target.checked)}),E("span",{className:"visually-hidden",children:e.label(t)})]}),Nn=({labels:e,columns:t,lead:n,rows:r,widths:l,sizing:i,sort:a,direction:h,selection:d,renderLead:c,renderCell:v,onSort:u,onWidth:y,onWidthCommit:x})=>{let F=lt(null),A=lt(null),b=lt(null),g=t.reduce((m,f)=>m+Q(i,l,f.key),0),K=m=>{m.currentTarget.classList.toggle("is-scrolled",m.currentTarget.scrollLeft>0)},$=(m,f)=>{let D=A.current?.querySelector(`col[data-col="${CSS.escape(m)}"]`);!D||!A.current||(D.style.width=`${f}px`,A.current.style.width=`${g-Q(i,l,m)+f}px`)},ge=(m,f)=>Math.round(Math.min(i.maximum,Math.max(i.minimumWidth(m),f))),oe=(m,f)=>{if(m.button!==0)return;m.preventDefault(),m.currentTarget.setPointerCapture(m.pointerId),m.currentTarget.classList.add("is-active");let D=Q(i,l,f);b.current={key:f,x:m.clientX,width:D,now:D}},le=m=>{let f=b.current;if(!f)return;let D=document.documentElement.dir==="rtl",V=(m.clientX-f.x)*(D?-1:1),B=ge(f.key,f.width+V);B!==f.now&&($(f.key,B),f.now=B)},ae=m=>{let f=b.current;b.current=null,m.currentTarget.classList.remove("is-active"),f&&f.now!==f.width&&y(f.key,f.now)},ie=(m,f)=>{let D=document.documentElement.dir==="rtl",V=0;if(m.key==="ArrowRight")V=D?-ot:ot;else if(m.key==="ArrowLeft")V=D?ot:-ot;else if(m.key==="Home"){m.preventDefault(),y(f,null,!0);return}if(V===0)return;m.preventDefault();let B=ge(f,Q(i,l,f)+V);B!==Q(i,l,f)&&y(f,B,!0)};return E("div",{className:"local-evidencehub-rview-gridframe",ref:F,tabIndex:0,role:"region","aria-label":e.grid,onScroll:K,children:ue("table",{className:"local-evidencehub-rview-grid",ref:A,style:{width:`${g}px`},children:[E("caption",{className:"visually-hidden",children:e.caption}),E("colgroup",{children:t.map(m=>E("col",{"data-col":m.key,style:{width:`${Q(i,l,m.key)}px`}},m.key))}),E("thead",{children:E("tr",{children:t.map(m=>{let f=Br(a===m.key,h),D=E("span",{className:"local-evidencehub-rview-th-title",children:m.title}),V=m.sortable?ue("button",{type:"button",className:"local-evidencehub-rview-sortbtn",onClick:()=>u(m.key),children:[D,E("span",{className:"local-evidencehub-rview-arrow","aria-hidden":"true",children:Vr[f]})]}):E("span",{className:"local-evidencehub-rview-plain",children:D});return ue("th",{scope:"col",className:m.key===n?"local-evidencehub-rview-fixed":void 0,"aria-sort":m.sortable?f:void 0,title:m.title,"data-column":m.key,children:[d&&m.key===n?ue("div",{className:"local-evidencehub-rview-lead",children:[E(Wr,{selection:d,rows:r}),V]}):V,E("span",{className:"local-evidencehub-rview-resize",role:"separator","aria-orientation":"vertical","aria-label":L(e.resize,m.title),"aria-valuemin":i.minimumWidth(m.key),"aria-valuemax":i.maximum,"aria-valuenow":Q(i,l,m.key),tabIndex:0,onPointerDown:B=>oe(B,m.key),onPointerMove:le,onPointerUp:ae,onPointerCancel:ae,onDoubleClick:()=>{Q(i,l,m.key)!==i.defaultWidth(m.key)&&y(m.key,null)},onKeyDown:B=>ie(B,m.key),onBlur:x})]},m.key)})})}),E("tbody",{children:r.map(m=>E("tr",{"data-record":m.id,className:d?.selected.has(m.id)?"local-evidencehub-rview-row--selected":void 0,children:t.map(f=>f.key===n?E("th",{scope:"row",className:"local-evidencehub-rview-fixed",children:d?ue("div",{className:"local-evidencehub-rview-lead",children:[E(St,{selection:d,row:m}),c(m,f)]}):c(m,f)},f.key):E("td",{children:v(m,f)},f.key))},m.id))})]})})},En=({columns:e,lead:t,widths:n,sizing:r})=>{let l=e.reduce((a,h)=>a+Q(r,n,h.key),0),i=["local-evidencehub-rview-skb--w80","local-evidencehub-rview-skb--w60","local-evidencehub-rview-skb--w40"];return E("div",{className:"local-evidencehub-rview-gridframe","aria-hidden":"true",children:ue("table",{className:"local-evidencehub-rview-grid",style:{width:`${l}px`},children:[E("colgroup",{children:e.map(a=>E("col",{style:{width:`${Q(r,n,a.key)}px`}},a.key))}),E("thead",{children:E("tr",{children:e.map(a=>E("th",{className:a.key===t?"local-evidencehub-rview-fixed":void 0,children:E("span",{className:"local-evidencehub-rview-plain",children:E("span",{className:"local-evidencehub-rview-th-title",children:a.title})})},a.key))})}),E("tbody",{children:Array.from({length:8},(a,h)=>E("tr",{className:"local-evidencehub-rview-sk",children:e.map((d,c)=>E("td",{className:d.key===t?"local-evidencehub-rview-fixed":void 0,children:E("span",{className:"local-evidencehub-rview-skb "+i[(h+c)%3]})},d.key))},h))})]})})};import{jsx as U,jsxs as _e}from"react/jsx-runtime";var zr=({labels:e,row:t,single:n,selection:r,renderCard:l})=>{let[i,a]=Kr(!1),h=l(t),d=!n||i,c=r?.selected.has(t.id)??!1;return _e("article",{className:"local-evidencehub-rview-card"+(c?" local-evidencehub-rview-card--selected":""),role:"listitem","data-record":t.id,children:[_e("div",{className:"local-evidencehub-rview-card-l1",children:[r?U(St,{selection:r,row:t}):null,h.head]}),h.lines,h.fields.length>0?_e("div",{className:"local-evidencehub-rview-card-more",children:[n?U("button",{type:"button",className:"btn btn-link btn-sm local-evidencehub-rview-linkbtn","aria-expanded":i,onClick:()=>a(!i),children:i?e.less:e.more}):null,d?U("dl",{className:"local-evidencehub-rview-card-list",children:h.fields.map(v=>_e("div",{className:"local-evidencehub-rview-card-item",children:[U("dt",{children:v.title}),U("dd",{children:v.content})]},v.key))}):null]}):null]})},Cn=({labels:e,rows:t,single:n,selection:r,renderCard:l})=>U("div",{className:"local-evidencehub-rview-cards"+(n?" local-evidencehub-rview-cards--single":""),role:"list",children:t.map(i=>U(zr,{labels:e,row:i,single:n,selection:r,renderCard:l},i.id))}),xn=({single:e})=>U("div",{className:"local-evidencehub-rview-cards"+(e?" local-evidencehub-rview-cards--single":""),"aria-hidden":"true",children:Array.from({length:e?4:6},(t,n)=>_e("div",{className:"local-evidencehub-rview-card local-evidencehub-rview-sk",children:[U("span",{className:"local-evidencehub-rview-skb local-evidencehub-rview-skb--w60"}),U("span",{className:"local-evidencehub-rview-skb local-evidencehub-rview-skb--w80"}),U("span",{className:"local-evidencehub-rview-skb local-evidencehub-rview-skb--w60"}),U("span",{className:"local-evidencehub-rview-skb local-evidencehub-rview-skb--w40"})]},n))});import{Fragment as Mn,jsx as re,jsxs as Se}from"react/jsx-runtime";var $r=({labels:e,loaded:t,error:n,problem:r,total:l,filtered:i,cards:a,narrow:h,skeleton:d,children:c,onRetry:v})=>{let u=Se("p",{className:"local-evidencehub-rview-error",role:"alert",children:[r??e.loaderror," ",re("button",{type:"button",className:"btn btn-sm btn-outline-secondary",onClick:v,children:e.retry})]});return n&&(!t||l===0)?u:t?l===0?Se("div",{className:"local-evidencehub-rview-empty",children:[re("p",{className:"local-evidencehub-rview-empty-title",children:i?e.nomatch:e.empty}),i?re("p",{className:"local-evidencehub-rview-empty-text",children:e.nomatchhelp}):null]}):Se("div",{className:"local-evidencehub-rview-dim",children:[n?u:null,c,a?null:re("p",{className:"local-evidencehub-rview-hint",children:e.scrollhint})]}):Se(Mn,{children:[a?re(xn,{single:h}):re(En,{...d}),re("span",{className:"visually-hidden",role:"status",children:e.loading})]})},Sn=e=>{let t=Ur(null);return Se(Mn,{children:[Se("section",{ref:t,className:"local-evidencehub-rview-region","aria-label":e.labels.caption,"aria-busy":e.loading,"data-region":"local-evidencehub-rows",tabIndex:-1,children:[e.loading&&e.loaded?re("div",{className:"local-evidencehub-rview-progress"}):null,re($r,{...e,onRetry:()=>{t.current?.focus(),e.onRetry()}})]}),e.dock??null]})};import{requireAsync as Pn}from"@moodle/lms/core/amd";var Ln=async e=>(await Pn("core/first"),Pn(e)),Tn=async(e,t,n,r)=>{try{await(await Ln("local_evidencehub/drawer")).open(e,t,n,r)}catch(l){try{(await Ln("core/notification")).exception(l)}catch{window.console.error(l)}}};import{useRef as Gr}from"react";import{Fragment as Yr,jsx as k,jsxs as z}from"react/jsx-runtime";var qr="\u2013",at=({label:e,value:t,sub:n})=>z("div",{className:"local-evidencehub-rview-tile",children:[k("div",{className:"local-evidencehub-rview-tile-label",children:e}),k("div",{className:"local-evidencehub-rview-tile-value",children:t}),k("div",{className:"local-evidencehub-rview-tile-sub",children:n})]}),An=({label:e,share:t,figure:n,title:r,disabled:l,onPress:i})=>k("li",{className:"local-evidencehub-rview-hitem",children:z("button",{type:"button",className:"local-evidencehub-rview-hrow",title:r,disabled:l,onClick:i,children:[k("span",{className:"local-evidencehub-rview-hrow-label",children:e}),k("span",{className:"local-evidencehub-rview-track","aria-hidden":"true",children:k("span",{className:"local-evidencehub-rview-fill",style:{width:`${Math.round(Math.min(1,Math.max(0,t))*100)}%`}})}),k("span",{className:"local-evidencehub-rview-hrow-n",children:n})]})}),Qr=()=>z("div",{"aria-hidden":"true",children:[k("div",{className:"local-evidencehub-rview-band",children:Array.from({length:4},(e,t)=>z("div",{className:"local-evidencehub-rview-tile local-evidencehub-rview-sk",children:[k("span",{className:"local-evidencehub-rview-skb local-evidencehub-rview-skb--w60"}),k("span",{className:"local-evidencehub-rview-skb local-evidencehub-rview-skb--big"}),k("span",{className:"local-evidencehub-rview-skb local-evidencehub-rview-skb--w80"})]},t))}),k("div",{className:"local-evidencehub-rview-dist",children:[0,1].map(e=>z("div",{className:"local-evidencehub-rview-panel local-evidencehub-rview-sk",children:[k("span",{className:"local-evidencehub-rview-skb local-evidencehub-rview-skb--w40"}),k("span",{className:"local-evidencehub-rview-skb"}),k("span",{className:"local-evidencehub-rview-skb"}),k("span",{className:"local-evidencehub-rview-skb"})]},e))})]}),Fn=e=>{let{labels:t,summary:n,loading:r,error:l,canfilter:i,chosenstatus:a,onStatus:h,onCompetency:d}=e,c=Gr(null),v=()=>{c.current?.focus(),e.onRetry()},u;if(n===null&&l)u=z("p",{className:"local-evidencehub-rview-error",role:"alert",children:[t.loaderror," ",k("button",{type:"button",className:"btn btn-sm btn-outline-secondary",onClick:v,children:t.retry})]});else if(n===null)u=z(Yr,{children:[k(Qr,{}),k("span",{className:"visually-hidden",role:"status",children:t.loadband})]});else{let y=n.rate??null,x=n.distribution.filter(b=>b.count>0||String(b.status)===a),F=Math.max(1,...x.map(b=>b.count)),A=Math.max(1,...n.worst.map(b=>b.count));u=z("div",{className:"local-evidencehub-rview-dim",children:[l?z("p",{className:"local-evidencehub-rview-error",role:"alert",children:[t.loaderror," ",k("button",{type:"button",className:"btn btn-sm btn-outline-secondary",onClick:v,children:t.retry})]}):null,z("div",{className:"local-evidencehub-rview-band",children:[k(at,{label:t.workers,value:R(n.workers),sub:n.hidden>0?L(t.hiddenworkers,R(n.hidden)):t.workerssub}),k(at,{label:t.ready,value:y===null?qr:R(n.ready),sub:y===null?t.readynone:L(t.readysub,R(Math.round(y*100)))}),k(at,{label:t.attentiontile,value:R(n.attention),sub:L(t.attentionsub,R(n.pairs))}),k(at,{label:t.expiring,value:R(n.expiring),sub:t.expiringsub})]}),z("div",{className:"local-evidencehub-rview-dist",children:[z("div",{className:"local-evidencehub-rview-panel",children:[k("div",{className:"local-evidencehub-rview-panel-title",children:k("span",{children:t.bystatus})}),k("ul",{className:"local-evidencehub-rview-hlist",children:x.map(b=>k(An,{label:b.label,share:b.count/F,figure:R(b.count),title:L(t.showpairsof,b.label),disabled:!i,onPress:()=>h(b.status)},b.status))})]}),z("div",{className:"local-evidencehub-rview-panel",children:[k("div",{className:"local-evidencehub-rview-panel-title",children:k("span",{children:t.worst})}),n.worst.length>0?k("ul",{className:"local-evidencehub-rview-hlist",children:n.worst.map(b=>k(An,{label:b.name,share:b.count/A,figure:R(b.count),title:L(t.showpairsof,b.name),disabled:!i,onPress:()=>d(b.competencyid)},b.competencyid))}):k("p",{className:"local-evidencehub-rview-note",children:t.noworst})]})]})]})}return z("section",{ref:c,className:"local-evidencehub-rview-region local-evidencehub-rview-bandregion","aria-label":t.bandlabel,"aria-busy":r,"data-region":"local-evidencehub-band",tabIndex:-1,children:[r&&n!==null?k("div",{className:"local-evidencehub-rview-progress"}):null,u]})};import{useEffect as Me,useId as io,useRef as he,useState as Pt}from"react";import{useId as Xr,useState as Dn}from"react";import{jsx as In}from"react/jsx-runtime";var jr={filter:"M2 3h12l-4.5 5.5V13l-3 1.5V8.5L2 3z",columns:"M2 3h12v10H2zM6.5 3v10M10 3v10",table:"M2 3h12v10H2zM2 6.5h12M2 10h12M6 6.5V13",cards:"M2 3h5v4H2zM9 3h5v4H9zM2 9h5v4H2zM9 9h5v4H9z",auto:"M2 3h7v10H2zM11 3h3v4h-3zM11 9h3v4h-3z",download:"M8 2v8M4.5 7 8 10.5 11.5 7M3 13h10",search:"M7 12A5 5 0 1 0 7 2a5 5 0 0 0 0 10zM10.5 10.5 14 14",close:"M4 4l8 8M12 4l-8 8",eraser:"M9.5 2 14 6.5 7.5 13 3 8.5zM5.6 5.9l4.5 4.5M7.5 13H14",tick:"M3 8.5 6.5 12 13 4.5",chevron:"M4 6l4 4 4-4",reset:"M3 8a5 5 0 1 0 1.5-3.5M3 2.5V5h2.5",queue:"M3 4h10M3 8h10M3 12h6",matrix:"M2.5 2.5h3v3h-3zM6.5 2.5h3v3h-3zM10.5 2.5h3v3h-3zM2.5 6.5h3v3h-3zM6.5 6.5h3v3h-3zM10.5 6.5h3v3h-3zM2.5 10.5h3v3h-3zM6.5 10.5h3v3h-3zM10.5 10.5h3v3h-3z",lock:"M4.5 7.5h7v6h-7zM6 7.5V5.5a2 2 0 0 1 4 0v2"},T=({name:e,className:t})=>In("svg",{className:"local-evidencehub-rview-icon"+(t?" "+t:""),viewBox:"0 0 16 16",width:"16",height:"16",fill:"none",stroke:"currentColor",strokeWidth:"1.5",strokeLinecap:"round",strokeLinejoin:"round","aria-hidden":"true",focusable:"false",children:In("path",{d:jr[e]??""})});import{Fragment as ro,jsx as H,jsxs as Y}from"react/jsx-runtime";var Jr=8,Mt=50,Zr=(e,t)=>t===null?e.show:L(e.showcount,R(t)),Hn=({option:e})=>e.count>=0?H("small",{className:"local-evidencehub-rview-optcount",children:R(e.count)}):null,eo=(e,t)=>e.options.filter(n=>n.count!==0||n.value===t),to=({labels:e,facet:t,shown:n,value:r,headid:l,onChange:i})=>{let[a,h]=Dn(""),[d,c]=Dn(""),v=a.trim().toLocaleLowerCase(),u=t.groupings.length>1?t.groupings:[],y=u.find(g=>String(g.id)===d)?.groups.map(String)??null,x=n.filter(g=>g.value===r),F=n.filter(g=>g.value!==r&&(v===""||g.label.toLocaleLowerCase().includes(v))&&(y===null||y.includes(g.value))),A=L(t.find.label,R(t.options.length)),b=u.length>0?e.moregroupsgrouping:e.moregroups;return Y(ro,{children:[Y("div",{className:"local-evidencehub-rview-find",children:[H("input",{type:"search",className:"form-control form-control-sm local-evidencehub-rview-input",placeholder:A,"aria-label":A,value:a,onChange:g=>h(g.target.value)}),u.length>0?Y("select",{className:"form-select form-select-sm local-evidencehub-rview-grouping","aria-label":e.grouping,value:d,onChange:g=>c(g.target.value),children:[H("option",{value:"",children:e.allgroupings}),u.map(g=>H("option",{value:String(g.id),children:g.name},g.id))]}):null]}),Y("div",{className:"local-evidencehub-rview-optlist",role:"group","aria-labelledby":l,children:[[...x,...F.slice(0,Mt)].map(g=>Y("button",{type:"button",className:"local-evidencehub-rview-optrow","aria-pressed":g.value===r,onClick:()=>i(t.name,g.value===r?"":g.value),children:[H("span",{className:"local-evidencehub-rview-box","aria-hidden":"true",children:H(T,{name:"tick"})}),H("span",{className:"local-evidencehub-rview-optrow-label",children:g.label})," ",H(Hn,{option:g})]},g.value)),F.length>Mt?H("p",{className:"local-evidencehub-rview-note",children:L(b,R(F.length-Mt))}):null,x.length===0&&F.length===0?H("p",{className:"local-evidencehub-rview-note",children:t.find.nomatch}):null]})]})},no=({labels:e,facet:t,value:n,onChange:r})=>{let l=Xr(),i=eo(t,n),a=[{value:"",label:e.any,count:-1},...i];if(t.options.length>Jr)return Y("div",{className:"local-evidencehub-rview-fgroup",children:[H("span",{className:"local-evidencehub-rview-fpanel-head",id:l,children:t.title}),H(to,{labels:e,facet:t,shown:i,value:n,headid:l,onChange:r})]});let h=d=>{let c=a.findIndex(u=>u.value===n),v=-1;d.key==="ArrowRight"||d.key==="ArrowDown"?v=(c+1)%a.length:d.key==="ArrowLeft"||d.key==="ArrowUp"?v=(c-1+a.length)%a.length:d.key==="Home"?v=0:d.key==="End"&&(v=a.length-1),!(v<0)&&(d.preventDefault(),r(t.name,a[v].value),d.currentTarget.querySelectorAll('[role="radio"]')[v]?.focus())};return Y("div",{className:"local-evidencehub-rview-fgroup",children:[H("span",{className:"local-evidencehub-rview-fpanel-head",id:l,children:t.title}),H("div",{className:"local-evidencehub-rview-fpanel-opts",role:"radiogroup","aria-labelledby":l,onKeyDown:h,children:a.map(d=>Y("button",{type:"button",className:"local-evidencehub-rview-fpanel-opt",role:"radio","aria-checked":d.value===n,tabIndex:d.value===n?0:-1,onClick:()=>r(t.name,d.value),children:[d.label," ",H(Hn,{option:d})]},d.value))})]})},On=({labels:e,id:t,hidden:n,facets:r,values:l,total:i,note:a,onChange:h,onClear:d,onShow:c})=>Y("div",{className:"local-evidencehub-rview-fpanel",id:t,role:"dialog","aria-label":e.filters,hidden:n,children:[Y("div",{className:"local-evidencehub-rview-fpanel-body",children:[r.map(v=>H(no,{labels:e,facet:v,value:l[v.name]??"",onChange:h},v.name)),a??null]}),Y("div",{className:"local-evidencehub-rview-fpanel-foot",children:[H("button",{type:"button",className:"btn btn-sm btn-outline-secondary",onClick:d,children:e.clearfilters}),H("button",{type:"button",className:"btn btn-sm btn-primary",onClick:c,children:Zr(e,i)})]})]});import{Fragment as oo,jsx as Ve,jsxs as _n}from"react/jsx-runtime";var it=e=>{if(!["ArrowDown","ArrowUp","Home","End"].includes(e.key))return;let t=Array.from(e.currentTarget.querySelectorAll('[role^="menuitem"]'));if(t.length===0)return;e.preventDefault();let n=t.indexOf(document.activeElement),r=0;e.key==="End"?r=t.length-1:e.key==="ArrowDown"?r=(n+1)%t.length:e.key==="ArrowUp"&&(r=(n-1+t.length)%t.length),t[r].focus()},Vn=({heading:e,sets:t,onSet:n})=>t.length===0?null:_n(oo,{children:[Ve("div",{className:"local-evidencehub-rview-menu-head",role:"presentation",children:e}),t.map(r=>_n("button",{type:"button",className:"local-evidencehub-rview-menu-item",role:"menuitemcheckbox","aria-checked":r.active,tabIndex:-1,"data-preset":r.name,onClick:()=>{r.active||n(r.name)},children:[Ve("span",{className:"local-evidencehub-rview-box","aria-hidden":"true",children:Ve(T,{name:"tick"})}),Ve("span",{className:"local-evidencehub-rview-menu-label",children:r.label})]},r.name)),Ve("div",{className:"local-evidencehub-rview-menu-sep",role:"separator"})]});var lo=400,Bn=e=>{let t=!1,n=0,r=null,l=null,i=()=>{r=null,l?.(),l=null},a=()=>{window.clearTimeout(n),t=!1,i()},h=()=>{let c=r;window.clearTimeout(n),t=!1;try{c?.()}finally{i()}};return{listeners:[["pointerdown",()=>{window.clearTimeout(n),t=!0}],["pointerup",()=>{window.clearTimeout(n),n=window.setTimeout(h,lo)}],["click",h],["contextmenu",h],["pointercancel",h],["keydown",c=>{c.key==="Tab"&&h()}]],afterPress:c=>{if(!t){c();return}r=c,l=l??Z(e)},forget:i,stop:a}};import{Fragment as ao,jsx as Wn,jsxs as Kn}from"react/jsx-runtime";var st=({label:e,value:t,options:n,small:r,onChange:l})=>{let i=a=>{let h=n.findIndex(v=>v.value===t),d=-1;if(a.key==="ArrowRight"||a.key==="ArrowDown"?d=(h+1)%n.length:a.key==="ArrowLeft"||a.key==="ArrowUp"?d=(h-1+n.length)%n.length:a.key==="Home"?d=0:a.key==="End"&&(d=n.length-1),d<0)return;a.preventDefault(),l(n[d].value),a.currentTarget.querySelectorAll('[role="radio"]')[d]?.focus()};return Wn("div",{className:"local-evidencehub-rview-seg"+(r?" local-evidencehub-rview-seg--small":""),role:"radiogroup","aria-label":e,onKeyDown:i,children:n.map(a=>Kn("button",{type:"button",className:"local-evidencehub-rview-seg-cell",role:"radio","aria-checked":a.value===t,tabIndex:a.value===t?0:-1,onClick:()=>l(a.value),children:[a.label,a.count!==void 0?Kn(ao,{children:[" ",Wn("small",{className:"local-evidencehub-rview-seg-count",children:a.count})]}):null]},a.value))})};import{Fragment as Un,jsx as w,jsxs as P}from"react/jsx-runtime";var so=({links:e,tableurl:t,label:n})=>t===""&&e.length===0?null:P(Un,{children:[w("div",{className:"local-evidencehub-rview-menu-sep",role:"separator"}),e.map(r=>P("a",{className:"local-evidencehub-rview-menu-item",role:"menuitem",tabIndex:-1,href:r.href,children:[w(T,{name:r.icon}),w("span",{className:"local-evidencehub-rview-menu-label",children:r.label})]},r.key)),t!==""?P("a",{className:"local-evidencehub-rview-menu-item",role:"menuitem",tabIndex:-1,href:t,children:[w(T,{name:"table"}),w("span",{className:"local-evidencehub-rview-menu-label",children:n})]}):null]}),zn=e=>{let{labels:t,chips:n,columns:r}=e,l=io(),i=he(null),a=he(null),h=he(null),d=he(!1),c=he(null),v=he(null),[u,y]=Pt(null),[x,F]=Pt(e.search!==""),A=he({}),[b]=Pt(()=>Bn("local_evidencehub/datareport:fold"));Me(()=>(b.listeners.forEach(([s,S])=>document.addEventListener(s,S,!0)),()=>{b.listeners.forEach(([s,S])=>document.removeEventListener(s,S,!0)),b.stop()}),[b]),Me(()=>{if(u===null)return;let s=S=>{i.current&&!i.current.contains(S.target)&&y(null)};return document.addEventListener("mousedown",s),()=>document.removeEventListener("mousedown",s)},[u]),Me(()=>{if(u===null||u==="filters")return;let s=i.current?.querySelector(`#${CSS.escape(l+u)}`);(s?.querySelector('[aria-checked="true"]:not([aria-disabled="true"])')??s?.querySelector('[role^="menuitem"]:not([aria-disabled="true"])'))?.focus()},[u,l]),Me(()=>{x?a.current?.focus():d.current&&(d.current=!1,h.current?.focus())},[x]),Me(()=>{let s=v.current;if(s===null||s.element.isConnected)return;v.current=null,(c.current?.querySelectorAll(".local-evidencehub-rview-chip")?.[s.at]??A.current.filters)?.focus()}),Me(()=>{let s=S=>{if(S.key!=="/"||S.ctrlKey||S.metaKey||S.altKey||S.defaultPrevented)return;let W=document.activeElement;if(W&&(W.isContentEditable||W.closest("input, textarea, select")))return;let te=i.current?.getBoundingClientRect();!te||te.width===0||te.bottom<=0||te.top>=window.innerHeight||(S.preventDefault(),x?a.current?.focus():(y(null),F(!0)))};return document.addEventListener("keydown",s),()=>document.removeEventListener("keydown",s)},[x]);let g=s=>y(u===s?null:s),K=(s,S)=>{v.current={element:s,at:S}},$=s=>{d.current=s,F(!1)},ge=s=>{if(!(s.key!=="Escape"||s.defaultPrevented))if(u!==null){s.preventDefault();let S=A.current[u];y(null),S?.focus()}else x&&(s.preventDefault(),$(!0))},oe=e.search.trim().length>=e.searchmin,le=oe&&!x,ae=n.length+(le?1:0),ie=e.total===null?"\u2026":rt(t,"count",e.total,R(e.total)),m=e.total!==null&&e.narrow?P(Un,{children:[w("span",{"aria-hidden":"true",children:R(e.total)}),w("span",{className:"visually-hidden",children:ie})]}):ie,f=(s,S,W,te,O=!1)=>P("button",{type:"button",className:"local-evidencehub-rview-iconbtn","aria-label":W,"data-local-evidencehub-tip":W,"aria-haspopup":s==="filters"?"dialog":"menu","aria-expanded":u===s&&!O,"aria-disabled":O||void 0,"aria-controls":l+s,ref:ht=>{A.current[s??""]=ht},onClick:()=>O?void 0:g(s),children:[w(T,{name:S}),te]}),D={auto:"auto",table:"table",cards:"cards"}[e.view],V=w(T,{name:"chevron",className:"local-evidencehub-rview-chevron"}),B=n.length>0?L(t.filterson,R(n.length)):t.filters,Le=n.length>0?w("span",{className:"local-evidencehub-rview-badge","aria-hidden":"true",children:R(n.length)}):null,qe=[["auto",t.viewauto,t.viewautohint],["table",t.table,""],["cards",t.cards,""]].filter(([s])=>e.views.includes(s)),de="local-evidencehub-rview-bar"+(e.narrow?" local-evidencehub-rview-bar--narrow":"")+(x?" local-evidencehub-rview-bar--searching":"");return P("div",{className:de,"data-region":"local-evidencehub-bar",ref:i,onKeyDown:ge,children:[w(st,{label:t.scope,value:e.scope,options:e.scopes,onChange:e.onScope}),w("span",{className:"local-evidencehub-rview-bar-spacer"}),P("div",{className:"local-evidencehub-rview-bar-controls",children:[P("div",{className:"local-evidencehub-rview-bar-cluster",children:[w("span",{className:"local-evidencehub-rview-bar-count","data-region":"local-evidencehub-total","aria-live":"polite",children:m}),P("div",{className:"local-evidencehub-rview-capsule",children:[f("filters","filter",B,Le),P("div",{className:"local-evidencehub-rview-anchor",children:[f("columns","columns",t.columns,V),P("div",{className:"local-evidencehub-rview-menu",id:l+"columns",role:"menu","aria-label":t.columns,hidden:u!=="columns",onKeyDown:it,children:[w(Vn,{heading:t.presets,sets:e.sets,onSet:e.onSet}),r.map(s=>s.fixed?P("div",{className:"local-evidencehub-rview-menu-item",role:"menuitemcheckbox","aria-checked":"true","aria-disabled":"true",tabIndex:-1,children:[w("span",{className:"local-evidencehub-rview-box","aria-hidden":"true",children:w(T,{name:"tick"})}),w("span",{className:"local-evidencehub-rview-menu-label",children:s.title}),w("span",{className:"local-evidencehub-rview-menu-hint",children:t.always})]},s.key):P("button",{type:"button",className:"local-evidencehub-rview-menu-item",role:"menuitemcheckbox","aria-checked":s.active,tabIndex:-1,onClick:()=>e.onColumn(s.key,!s.active),children:[w("span",{className:"local-evidencehub-rview-box","aria-hidden":"true",children:w(T,{name:"tick"})}),w("span",{className:"local-evidencehub-rview-menu-label",children:s.title})]},s.key)),w("div",{className:"local-evidencehub-rview-menu-sep",role:"separator"}),P("button",{type:"button",className:"local-evidencehub-rview-menu-item",role:"menuitem",tabIndex:-1,"aria-disabled":e.usedefault,onClick:()=>{e.usedefault||e.onDefaultColumns()},children:[w(T,{name:"columns"}),w("span",{className:"local-evidencehub-rview-menu-label",children:t.defaultcolumns})]}),P("button",{type:"button",className:"local-evidencehub-rview-menu-item",role:"menuitem",tabIndex:-1,"aria-disabled":!e.haswidths,onClick:()=>{e.haswidths&&e.onResetWidths()},children:[w(T,{name:"reset"}),w("span",{className:"local-evidencehub-rview-menu-label",children:t.resetwidths})]})]})]}),P("div",{className:"local-evidencehub-rview-anchor",children:[f("view",D,t.view,V),P("div",{className:"local-evidencehub-rview-menu",id:l+"view",role:"menu","aria-label":t.view,hidden:u!=="view",onKeyDown:it,children:[qe.map(([s,S,W])=>P("button",{type:"button",className:"local-evidencehub-rview-menu-item",role:"menuitemradio","aria-checked":e.view===s,tabIndex:-1,onClick:()=>{e.onView(s),y(null),A.current.view?.focus()},children:[w(T,{name:s}),w("span",{className:"local-evidencehub-rview-menu-label",children:S}),W!==""?w("span",{className:"local-evidencehub-rview-menu-hint",children:W}):null,w(T,{name:"tick",className:"local-evidencehub-rview-tick"})]},s)),w(so,{links:e.viewlinks??[],tableurl:e.tableurl,label:t.coretable})]})]}),e.downloads.length>0||e.downloadheld?P("div",{className:"local-evidencehub-rview-anchor",children:[f("download","download",t.download,V,e.downloadheld),w("div",{className:"local-evidencehub-rview-menu",id:l+"download",role:"menu","aria-label":t.download,hidden:u!=="download"||e.downloadheld,onKeyDown:it,children:e.downloads.map(s=>P("a",{className:"local-evidencehub-rview-menu-item",role:"menuitem",tabIndex:-1,href:s.href,children:[w(T,{name:"download"}),w("span",{className:"local-evidencehub-rview-menu-label",children:s.label})]},s.key))})]}):null]})]}),w("div",{className:"local-evidencehub-rview-capsule local-evidencehub-rview-searchcap",children:x?P("span",{className:"local-evidencehub-rview-search",children:[e.searching&&oe?w("span",{className:"local-evidencehub-rview-spin","aria-hidden":"true"}):w(T,{name:"search"}),w("input",{ref:a,type:"search","aria-label":t.search,placeholder:t.search,autoComplete:"off",value:e.search,onChange:s=>e.onSearch(s.target.value),onKeyDown:s=>{s.key==="Escape"&&(s.preventDefault(),$(!0))},onFocus:b.forget,onBlur:()=>{e.search===""&&b.afterPress(()=>$(!1))}}),e.search!==""?w("button",{type:"button",className:"local-evidencehub-rview-eraser","aria-label":t.cleartext,"data-local-evidencehub-tip":t.cleartext,onMouseDown:s=>s.preventDefault(),onClick:()=>{e.onSearch(""),a.current?.focus()},children:w(T,{name:"eraser"})}):null]}):w("button",{ref:h,type:"button",className:"local-evidencehub-rview-iconbtn","aria-label":t.search,"data-local-evidencehub-tip":t.search,onClick:()=>{y(null),F(!0)},children:w(T,{name:"search"})})}),w(On,{labels:t,id:l+"filters",hidden:u!=="filters",facets:e.facets,values:e.values,total:e.total,note:e.panelnote,onChange:e.onFacet,onClear:e.onClearFilters,onShow:()=>{y(null),A.current.filters?.focus()}})]}),P("div",{ref:c,className:"local-evidencehub-rview-chips","data-region":"local-evidencehub-chips",hidden:ae===0&&!e.aside,children:[n.map((s,S)=>P("button",{type:"button",className:"local-evidencehub-rview-chip","aria-label":L(t.removefilter,s.text),onClick:W=>{K(W.currentTarget,S),e.onRemoveChip(s.key)},children:[w("span",{children:s.text}),w(T,{name:"close"})]},s.key)),le?P("button",{type:"button",className:"local-evidencehub-rview-chip","aria-label":L(t.removefilter,L(t.searchchip,e.search.trim())),onClick:s=>{K(s.currentTarget,n.length),e.onSearch("")},children:[w("span",{children:L(t.searchchip,e.search.trim())}),w(T,{name:"close"})]}):null,ae>1?w("button",{type:"button",className:"local-evidencehub-rview-clearall",onClick:s=>{K(s.currentTarget,ae),e.onClearAll(),F(!1)},children:t.clearall}):null,e.aside??null]})]})};var Lt="validity:status",ct="competency:competency",$n="user:cohort",Tt=e=>e.facet!==""&&e.options.length>0,Gn=e=>{try{let t=JSON.parse(e.values||"{}");return t!==null&&typeof t=="object"?t:{}}catch{return{}}},qn=e=>e.reduce((t,n)=>({...t,...Gn(n)}),{}),Be=e=>{if(!e.applied||e.facet==="")return"";let t=Gn(e),n=t[`${e.name}_value`];return n==null||Number(t[`${e.name}_operator`]??0)!==1?"":String(n)},ut=(e,t)=>e.map(n=>t===void 0||n.name===t.name?{...n,applied:!1,values:"{}"}:n),At=(e,t,n)=>e.map(r=>r.name===t.name?{...r,applied:n!=="",values:JSON.stringify({[`${r.name}_operator`]:n===""?0:1,[`${r.name}_value`]:n})}:r),Qn=e=>{let t=Be(e);return t===""?"":e.options.find(n=>n.value===t)?.label??""};import{Fragment as wo,jsx as We,jsxs as Ft}from"react/jsx-runtime";var co=["auto","table","cards"],uo=(e,t)=>{switch(t){case"validity":return e.presetvalidity;case"evidence":return e.presetevidence;default:return t}},mo=(e,t)=>{let n={label:e.searchoptions,nomatch:e.nooptionmatch};return t.name===$n?n={label:e.searchcohorts,nomatch:e.nocohortmatch}:t.name===ct&&(n={label:e.searchcompetencies,nomatch:e.nocompetencymatch}),{name:t.name,title:t.title,options:t.options,groupings:[],find:n}},vo=(e,t)=>{let n=Qn(t);return{key:t.name,text:n===""?t.title:He(e.filterchip,{title:t.title,value:n})}},bo=(e,t)=>t==="all"?`${e}&scope=all`:e,ho=(e,t,n,r)=>{let l=new URLSearchParams({scope:e});return t!==""&&l.set("search",t),n!==""&&(l.set("sort",n),l.set("dir",r==="desc"?"desc":"asc")),l.toString()},po=({labels:e,suspended:t,onAccounts:n})=>Ft("div",{className:"local-evidencehub-rview-fgroup","data-region":"local-evidencehub-accounts",children:[We("span",{className:"local-evidencehub-rview-fpanel-head",children:e.accounts}),We(st,{label:e.accounts,small:!0,value:t?"all":"active",options:[{value:"active",label:e.activeonly},{value:"all",label:e.includesuspended}],onChange:r=>{r==="all"!==t&&n(r==="all")}})]}),Yn=e=>{let{labels:t,filters:n,summary:r}=e,l=n.filter(Tt),i=n.filter(u=>!Tt(u)),a=u=>n.find(y=>y.name===u),h=ho(e.scope,e.appliedsearch,e.sort,e.direction),d=e.downloadable&&e.downloadurl!=="",c=d&&!e.downloadheld?e.formats.map(u=>({key:u.value,label:u.label,href:`${e.downloadurl}&${h}&download=${encodeURIComponent(u.value)}`})):[],v=e.presets.map(u=>({name:u.name,label:uo(t,u.name),active:u.active}));return We(zn,{labels:t,narrow:e.narrow,scopes:[{value:"attention",label:t.attention,count:r===null?void 0:R(r.attention)},{value:"all",label:t.all,count:r===null?void 0:R(r.pairs)}],scope:e.scope,total:e.total,facets:l.map(u=>mo(t,u)),values:Object.fromEntries(l.map(u=>[u.name,Be(u)])),panelnote:Ft(wo,{children:[We(po,{labels:t,suspended:e.suspended,onAccounts:e.onAccounts}),i.length>0?Ft("p",{className:"local-evidencehub-rview-note",children:[t.morefiltershelp," ",We("a",{href:e.tableurl,children:t.morefilters})]}):null]}),chips:n.filter(u=>u.applied).map(u=>vo(t,u)),columns:e.columns,sets:v,usedefault:e.usedefault,haswidths:e.haswidths,view:e.view,views:co,tableurl:e.tableurl,viewlinks:e.matrixurl===""?[]:[{key:"matrix",label:t.matrix,href:bo(e.matrixurl,e.scope),icon:"matrix"}],downloads:c,downloadheld:d&&e.downloadheld,search:e.search,searchmin:e.searchmin,searching:e.searching,onScope:u=>e.onScope(u==="all"?"all":"attention"),onSearch:e.onSearch,onFacet:(u,y)=>{let x=a(u);x&&e.onFilter(x,y)},onRemoveChip:u=>{let y=a(u);y&&e.onRemoveFilter(y)},onClearFilters:e.onClearFilters,onClearAll:e.onClearAll,onColumn:e.onColumn,onSet:u=>{let y=e.presets.find(x=>x.name===u);y&&e.onPreset(y)},onDefaultColumns:e.onDefaultColumns,onResetWidths:e.onResetWidths,onView:e.onView})};import{memo as fo}from"react";import{Fragment as yo,jsx as It}from"react/jsx-runtime";var go=({html:e,name:t,title:n,decorative:r=!1,block:l=!1})=>It(l?"div":"span",{className:t,title:n,"aria-hidden":r||void 0,dangerouslySetInnerHTML:{__html:e}}),ee=fo(go),dt=({parts:e})=>It(yo,{children:e.map((t,n)=>It(ee,{name:n===0?"local-evidencehub-rview-c":"local-evidencehub-rview-sub",title:Oe(t),html:t},n))});import{Fragment as Io,jsx as pe,jsxs as Fo}from"react/jsx-runtime";var ko={worker:260,competency:240,status:180,expiry:132,count:104,type:200,issuer:200,competencyidnumber:150,framework:200,issuedate:132,expirydate:132,verification:160,changed:160},Ro=180,No={worker:200,expiry:104,issuedate:104,expirydate:104,changed:104},Eo=80,Co=800,mt=Rn(ko,Ro,No,Eo,Co),jn=-1,xo=0,So=1,Mo=2,Po=3,Lo=4,To=5,Ao=e=>{switch(e){case Mo:return"success";case Po:return"info";case Lo:return"warning";case To:return"danger";case So:case xo:case jn:default:return"neutral"}},j=(e,t)=>e.cells.find(n=>n.key===t)?.html??"",Dt=({row:e})=>{let t=j(e,"status");return t===""?null:Fo("span",{className:`local-evidencehub-rview-status local-evidencehub-rview-status--${Ao(e.status)}`,title:Oe(t),children:[e.status===jn?pe(T,{name:"lock"}):null,pe(ee,{html:t})]})},Xn=({row:e,column:t})=>t==="status"?pe(Dt,{row:e}):pe(dt,{parts:[j(e,t)]}),vt=({row:e,label:t,onInspect:n})=>e.inspect?pe("button",{type:"button",className:"btn btn-sm btn-outline-secondary local-evidencehub-rview-inspect","aria-label":e.inspectlabel,"data-userid":e.userid,"data-competencyid":e.competencyid,"data-title":e.drawertitle,onClick:r=>n(r.currentTarget),children:t}):null,bt=({row:e,identity:t})=>pe(Io,{children:t.map(n=>{let r=j(e,n.key);return r===""?null:pe(ee,{name:"local-evidencehub-rview-sub",title:Oe(r),html:r},n.key)})});import{Fragment as Zn,jsx as X,jsxs as Ke}from"react/jsx-runtime";var Do=["worker","competency","status","expiry","type"],Jn=({row:e,column:t})=>Ke("div",{className:"local-evidencehub-rview-card-line",children:[X("span",{className:"local-evidencehub-rview-card-key",children:t.title}),X(ee,{name:"local-evidencehub-rview-inline",html:j(e,t.key)})]}),Ho=(e,t,n,r,l)=>{let i=c=>t.find(v=>v.key===c),a=i("expiry"),h=i("type"),d=t.filter(c=>!Do.includes(c.key)&&j(r,c.key).trim()!=="");return{head:Ke(Zn,{children:[Ke("div",{className:"local-evidencehub-rview-card-who",children:[X(ee,{name:"local-evidencehub-rview-card-name",html:j(r,"worker")}),X(bt,{row:r,identity:n})]}),X(vt,{row:r,label:e.inspect,onInspect:l})]}),lines:Ke(Zn,{children:[Ke("div",{className:"local-evidencehub-rview-card-line",children:[X(ee,{name:"local-evidencehub-rview-inline",html:j(r,"competency")}),i("status")?X(Dt,{row:r}):null]}),a?X(Jn,{row:r,column:a}):null,h?X(Jn,{row:r,column:h}):null]}),fields:d.map(c=>({key:c.key,title:c.title,content:X(dt,{parts:[j(r,c.key)]})}))}},er=({labels:e,columns:t,identity:n,rows:r,single:l,selection:i,onInspect:a})=>X(Cn,{labels:e,rows:r,single:l,selection:i,renderCard:h=>Ho(e,t,n,h,a)});import{jsx as tr,jsxs as Ht}from"react/jsx-runtime";var nr=({labels:e,count:t,workers:n,posting:r,onExport:l})=>Ht("div",{className:"local-evidencehub-rview-dock",role:"region","aria-label":e.dock,"data-region":"local-evidencehub-dock",children:[Ht("span",{className:"local-evidencehub-rview-dockcount","aria-live":"polite",children:[L(e.selected,R(t)),Ht("span",{className:"local-evidencehub-rview-dockworkers",children:[" \xB7 ",rt(e,"selectedworkers",n,R(n))]})]}),tr("div",{className:"local-evidencehub-rview-dockactions",children:tr("button",{type:"button",className:`btn btn-primary${r?" disabled":""}`,"aria-disabled":r||void 0,onClick:r?void 0:l,children:e.exportdossiers})})]});var ze=(e,t,n)=>{let r=document.createElement("input");r.type="hidden",r.name=t,r.value=n,e.appendChild(r)},rr=e=>{let t=document.createElement("form");t.method="post",t.action=e.action,t.hidden=!0,ze(t,"contextid",String(e.contextid)),ze(t,"action","exportdossiers"),ze(t,"sesskey",e.sesskey),ze(t,"templateid",String(e.templateid)),e.pairs.forEach(n=>ze(t,"pairs[]",`${n.userid}:${n.competencyid}`)),document.body.appendChild(t),t.submit(),t.remove()};import{jsx as Ue,jsxs as or}from"react/jsx-runtime";var lr=({labels:e,columns:t,identity:n,rows:r,widths:l,sort:i,direction:a,selection:h,onInspect:d,onSort:c,onWidth:v,onWidthCommit:u})=>Ue(Nn,{labels:e,columns:t,lead:"worker",rows:r,widths:l,sizing:mt,sort:i,direction:a,selection:h,renderLead:y=>or("div",{className:"local-evidencehub-rview-who",children:[or("div",{className:"local-evidencehub-rview-who-text",children:[Ue(ee,{name:"local-evidencehub-rview-c",html:j(y,"worker")}),Ue(bt,{row:y,identity:n})]}),Ue(vt,{row:y,label:e.inspect,onInspect:d})]}),renderCell:(y,x)=>Ue(Xn,{row:y,column:x.key}),onSort:c,onWidth:v,onWidthCommit:u});import{fetchOne as $e}from"@moodle/lms/core/ajax";var ar=(e,t,n)=>$e({methodname:"local_evidencehub_report_rows",args:{...e,...t,facets:n}}),ir=(e,t,n)=>$e({methodname:"local_evidencehub_report_summary",args:{...e,scope:t,search:n}}),sr=(e,t,n)=>$e({methodname:"local_evidencehub_set_report_preference",args:{...e,usedefault:t.usedefault,columns:t.columns,widths:t.widths,suspended:n===null?-1:Number(n)}}),cr=(e,t)=>$e({methodname:"core_reportbuilder_set_filters",args:{reportid:e,parameters:"{}",values:JSON.stringify(t)}}),Ot=e=>$e({methodname:"core_reportbuilder_filters_reset",args:{reportid:e,parameters:"{}"}});import{jsx as fe,jsxs as Yo}from"react/jsx-runtime";var Oo=300,_o=500,Vo=3e3,ur="local_evidencehub_hub_view",Bo=["worker","competency","status","expiry","count","type","issuer"],Vt="local_evidencehub/hub:filters",Bt="local_evidencehub/hub:preference",Pe={rows:!1,facets:!1,band:!1},Wt={rows:!0,facets:!0,band:!0},Wo=e=>Object.entries(e).map(([t,n])=>({key:t,width:n})),Ko=(e,t,n)=>{let r=Wo(n);return e&&r.length===0?{usedefault:!0,columns:[],widths:[]}:{usedefault:!1,columns:t,widths:r}},zo=(e,t)=>{if(e===null)return null;let{columns:n,suspended:r}=t,l={...e.preference,suspended:r??e.preference.suspended};if(n===void 0)return{...e,preference:l};let i=new Set(n.keys);return{...e,columns:e.columns.map(a=>a.fixed?a:{...a,active:i.has(a.key)}),presets:e.presets.map(a=>{let h=a.columns.filter(d=>e.columns.some(c=>c.key===d));return{...a,active:h.length===i.size&&h.every(d=>i.has(d))}}),preference:{...l,usedefault:n.usedefault,columns:n.usedefault?[]:n.keys}}},Uo=(e,t,n)=>(e??t?.filters??[]).map(r=>n[r.name]?{...r,options:n[r.name].options}:r),$o=e=>e===null?{allcolumns:[],usedefault:!0,suspended:!1,candecide:!1}:{allcolumns:e.columns,usedefault:e.preference.usedefault,suspended:e.preference.suspended,candecide:e.candecide},Go=(e,t)=>{let n=t.find(r=>r.name===Lt&&r.applied);return{downloadable:e!==null&&e.total>0,chosenstatus:n?Be(n):""}},qo=(e,t,n,r)=>({loaded:t!==null&&!(n&&t.total===0),total:t?.total??0,problem:r?e.saveerror:e.loaderror}),Qo=e=>{let{labels:t,reportid:n}=e,r=_t(()=>({contextid:e.contextid,templateid:e.templateid}),[e.contextid,e.templateid]),l=M(null),i=fn(l),[a,h]=I(()=>gn(ur)),d={scope:"attention",search:"",page:0,perpage:e.perpage,sort:"",direction:"asc"},c=M(d),[v,u]=I(d),[y,x]=I(""),[F,A]=I(null),[b,g]=I(!0),[K,$]=I(!1),[ge,oe]=I(!1),[le,ae]=I(null),[ie,m]=I(!0),[f,D]=I(!1),[V,B]=I(!1),[Le,qe]=I(!1),de=M(0),s=M(Pe),S=M(Promise.resolve()),W=M(0),te=M({}),O=M({}),[ht,mr]=I(!1),[Kt,vr]=I(!1),[zt,Ut]=I(!1),ye=M(null),[br,$t]=I(null),se=M({}),[Gt,qt]=I({}),_=_t(()=>zo(F,Gt),[F,Gt]),[pt,hr]=I({}),wt=M({}),[pr,wr]=I({}),[Qt,me]=I(()=>new Set),[Yt,jt]=I(!1),ft=M(new Map),Qe=M(0),Ye=M(0),je=M(!1),ke=M(null),Re=M(null),ve=M(null),G=M(null),Xt=M(!1),Ne=M(null),Xe=M(null),gt=M(!1),Je=M(()=>{}),Ze=M(null),yt=M(null),Jt=M(()=>{}),et=we((o,p)=>{let N=`${o}:${p}`,C=ft.current.get(N);return C===void 0&&(C=ft.current.size+1,ft.current.set(N,C)),C},[]),Te=we(o=>{wt.current=o,hr(o)},[]),Ee=we((o,p)=>{let N=++Qe.current;je.current=je.current||p,ke.current||(ke.current=Z("local_evidencehub/hub:rows")),g(!0),Object.keys(O.current).length===0&&$(!1),ar(r,o,je.current).then(C=>{N===Qe.current&&(C.counted&&(je.current=!1,wr(Object.fromEntries(C.filters.map(q=>[q.name,q])))),Xt.current||(Xt.current=!0,Te(Object.fromEntries(C.preference.widths.map(q=>[q.key,q.width])))),C.page!==c.current.page&&(c.current={...c.current,page:C.page},u(c.current)),O.current[Vt]||(ye.current=null,$t(null)),O.current[Bt]||(se.current={},qt({})),A(C),Ut(!1),me(q=>{let De=new Set(C.rows.filter(xe=>xe.selectable).map(xe=>et(xe.userid,xe.competencyid))),wn=Array.from(q).filter(xe=>C.candecide&&De.has(xe));return wn.length===q.size?q:new Set(wn)}),$(Object.keys(O.current).length>0),oe(Object.keys(O.current).length>0),g(!1))}).catch(()=>{N===Qe.current&&($(!0),oe(!0),g(!1))})},[r,et,Te]),Ce=we(o=>{let p=++Ye.current;Re.current||(Re.current=Z("local_evidencehub/hub:band")),m(!0),D(!1),ir(r,o.scope,o.search).then(N=>{p===Ye.current&&(ae(N),D(!1),m(!1))}).catch(()=>{p===Ye.current&&(D(!0),m(!1))})},[r]),ne=we(o=>{s.current={rows:s.current.rows||o.rows,facets:s.current.facets||o.facets,band:s.current.band||o.band}},[]),kt=we(o=>{let p=Object.values(O.current);return p.length===0?!1:(ne(o),p.forEach(N=>N()),!0)},[ne]),be=we((o,p)=>{c.current={...c.current,...o},u(c.current),me(new Set);let N={rows:!0,facets:p,band:p};if(de.current>0){ne(N);return}kt(N)||(Ee(c.current,p),p&&Ce(c.current))},[Ee,Ce,ne,kt]);Ge(()=>{!b&&ke.current&&(ke.current(),ke.current=null)},[b,F,K]),Ge(()=>{!ie&&Re.current&&(Re.current(),Re.current=null)},[ie,le,f]),Ge(()=>{let o=yt.current;b||o===null||(yt.current=null,!o.isConnected&&(document.activeElement===null||document.activeElement===document.body)&&l.current?.querySelector('[data-region="local-evidencehub-rows"]')?.focus())},[b,F]),Ge(()=>{Ee(c.current,!0),Ce(c.current)},[Ee,Ce]),Ge(()=>()=>{ve.current!==null&&window.clearTimeout(ve.current),Ze.current!==null&&window.clearTimeout(Ze.current),G.current?.(),Je.current()},[]);let fr=o=>{h(o),yn(ur,o)},Zt=o=>{x(o),ve.current!==null&&(window.clearTimeout(ve.current),ve.current=null)},gr=o=>{Zt(o);let p=o.trim(),N=p.length>=e.searchmin?p:"";if(N===c.current.search){G.current?.(),G.current=null;return}if(o===""){G.current?.(),G.current=null,be({search:"",page:0},!0);return}G.current||(G.current=Z("local_evidencehub/hub:search")),ve.current=window.setTimeout(()=>{ve.current=null,be({search:N,page:0},!0),G.current?.(),G.current=null},Oo)},en=o=>{let p=W.current===0?o():S.current.then(o);return W.current+=1,S.current=p.catch(()=>{}).then(()=>{W.current-=1}),p},tn=()=>{mr(Object.keys(O.current).length>0),vr(O.current[Vt]!==void 0||O.current[Bt]!==void 0&&se.current.suspended!==void 0)},Rt=(o,p,N)=>{let C=()=>Rt(o,p,N),q=Z(o);de.current+=1,B(!0),te.current[o]=C,delete O.current[o],Object.keys(O.current).length===0&&$(!1),tn(),ke.current!==null&&ne({...Pe,rows:!0}),Qe.current+=1,N&&(qe(!0),me(new Set),ne({...Pe,band:Re.current!==null}),Ye.current+=1),en(p).then(()=>{N&&(c.current={...c.current,page:0},me(new Set),Ut(!0)),ne(N?Wt:{...Pe,rows:!0})}).catch(()=>{te.current[o]===C&&(O.current[o]=C,N&&me(new Set))}).finally(()=>{if(de.current-=1,de.current===0){B(!1),qe(!1),Object.keys(O.current).length>0&&($(!0),oe(!0)),tn();let De=s.current;s.current=Pe,u(c.current),De.rows&&Ee(c.current,De.facets),De.band&&Ce(c.current)}q()})},Nt=o=>{if(!kt(o)){if(de.current>0){ne(o);return}o.rows&&Ee(c.current,o.facets),o.band&&Ce(c.current)}};Jt.current=Nt;let Et=(o,p)=>{ye.current=o,$t(o),Rt(Vt,p,!0)},Ct=o=>Et(o,()=>cr(n,qn(o))),J=Uo(br,_,pr),nn=(o,p)=>{let N=J.find(C=>C.name===o);N&&Ct(At(ye.current??J,N,p))},{allcolumns:Ae,usedefault:rn,suspended:yr,candecide:kr}=$o(_),on=Ae.filter(o=>!o.fixed&&o.active).map(o=>o.key),ln=()=>{let{columns:o,suspended:p}=se.current,{usedefault:N,keys:C}=o??{usedefault:rn,keys:on};return sr(r,Ko(N,C,wt.current),p??null)},tt=o=>{se.current={...se.current,...o},qt(se.current),Rt(Bt,ln,se.current.suspended!==void 0)},an=()=>{let o=Z("local_evidencehub/hub:widths");en(ln).catch(()=>{}).finally(o)},Rr=(o,p)=>{let N=se.current.columns?.keys??on;tt({columns:{usedefault:!1,keys:p?[...N,o]:N.filter(C=>C!==o)}})},sn=()=>{Ne.current!==null&&(window.clearTimeout(Ne.current),Ne.current=null),gt.current&&(gt.current=!1,an()),Xe.current?.(),Xe.current=null};Je.current=sn;let Nr=(o,p,N=!1)=>{let C={...wt.current};if(p===null?delete C[o]:C[o]=p,Te(C),gt.current=!0,!N){sn();return}Ne.current!==null&&window.clearTimeout(Ne.current),Xe.current||(Xe.current=Z("local_evidencehub/hub:width")),Ne.current=window.setTimeout(()=>Je.current(),_o)},Er=o=>tt({columns:{usedefault:!1,keys:o.columns}}),Cr=o=>{let p=c.current.sort===o&&c.current.direction==="asc"?"desc":"asc";be({sort:o,direction:p,page:0},!1)},cn=o=>{let p=Z("local_evidencehub/hub:inspect");Tn(o,e.contextid,e.templateid,()=>{yt.current=o,Jt.current(Wt)}).finally(p)},Fe=_t(()=>(_?.rows??[]).map(o=>({...o,id:et(o.userid,o.competencyid)})),[_,et]),un=kr&&e.exportform!==null,xr=Kt||zt&&K,nt=new Set(Fe.filter(o=>xr||!o.selectable).map(o=>o.id)),Ie=Fe.filter(o=>!Le&&!zt&&Qt.has(o.id)&&!nt.has(o.id)),Sr=(o,p)=>me(N=>{let C=new Set(N);return p&&!nt.has(o)?C.add(o):C.delete(o),C}),Mr=o=>me(()=>o?new Set(Fe.filter(p=>!nt.has(p.id)).map(p=>p.id)):new Set),dn=un?{selected:Qt,locked:nt,label:o=>L(t.selectrow,o.drawertitle),pagelabel:t.selectpage,onSelect:Sr,onSelectPage:Mr}:void 0,Pr=()=>{e.exportform===null||Ie.length===0||Yt||(jt(!0),Ze.current=window.setTimeout(()=>{Ze.current=null,jt(!1)},Vo),rr({...e.exportform,contextid:e.contextid,templateid:e.templateid,pairs:Ie.map(o=>({userid:o.userid,competencyid:o.competencyid}))}))},Lr=J.some(o=>o.applied)||v.search!==""||v.scope!=="all",mn=Ae.filter(o=>o.key.startsWith("identity:")),vn=Ae.filter(o=>o.key==="worker"||o.key==="competency"||!o.fixed&&o.active),bn=a==="cards"||a==="auto"&&i,hn=null;_!==null&&(hn=bn?fe(er,{labels:t,columns:vn,identity:mn,rows:Fe,single:i,selection:dn,onInspect:cn}):fe(lr,{labels:t,columns:vn,identity:mn,rows:Fe,widths:pt,sort:v.sort,direction:v.direction,selection:dn,onInspect:cn,onSort:Cr,onWidth:Nr,onWidthCommit:()=>Je.current()}));let Tr=Bo.map(o=>({key:o,title:o==="worker"?t.worker:"",sortable:!1,default:!0,active:!0,fixed:o==="worker"})),Ar=new Set(Ie.map(o=>o.userid)).size,pn=Go(_,J);return Yo("div",{className:"local-evidencehub-rview-root",ref:l,"data-region":"local-evidencehub-hubview",children:[fe(Fn,{labels:t,summary:le,loading:ie||Le,error:f,canfilter:_!==null,chosenstatus:pn.chosenstatus,onStatus:o=>nn(Lt,String(o)),onCompetency:o=>nn(ct,String(o)),onRetry:()=>Nt({...Pe,band:!0})}),fe(Yn,{labels:t,narrow:i,scope:v.scope,summary:le,total:_===null?null:_.total,filters:J,columns:Ae.filter(o=>!o.key.startsWith("identity:")),presets:_?.presets??[],usedefault:rn,haswidths:Object.keys(pt).length>0,suspended:yr,view:a,search:y,searchmin:e.searchmin,searching:b,matrixurl:e.matrixurl,tableurl:e.tableurl,downloadurl:e.downloadurl,formats:e.formats,appliedsearch:v.search,sort:v.sort,direction:v.direction,downloadable:pn.downloadable,downloadheld:Le||Kt,onScope:o=>be({scope:o,page:0},!0),onSearch:gr,onFilter:(o,p)=>Ct(At(ye.current??J,o,p)),onRemoveFilter:o=>Ct(ut(ye.current??J,o)),onClearFilters:()=>Et(ut(J),()=>Ot(n)),onClearAll:()=>{Zt(""),G.current?.(),G.current=null;let o=c.current.search!=="";c.current={...c.current,search:""},ye.current!==null||J.some(p=>p.applied)?(Et(ut(J),()=>Ot(n)),o&&ne(Wt)):be({page:0},!0)},onAccounts:o=>tt({suspended:o}),onColumn:Rr,onPreset:Er,onDefaultColumns:()=>{Te({}),tt({columns:{usedefault:!0,keys:Ae.filter(o=>!o.fixed&&o.default).map(o=>o.key)}})},onResetWidths:()=>{Te({}),an()},onView:fr}),fe(Sn,{labels:t,loading:b||V,...qo(t,_,ge,ht),error:K,filtered:Lr,cards:bn,narrow:i,skeleton:{columns:Tr,lead:"worker",widths:pt,sizing:mt},dock:_!==null&&un&&Ie.length>0?fe(nr,{labels:t,count:Ie.length,workers:Ar,posting:Yt,onExport:Pr}):null,onRetry:()=>Nt({rows:!0,facets:!0,band:!1}),children:hn}),_!==null&&_.total>0?fe(kn,{labels:t,page:v.page,perpage:v.perpage,perpages:e.perpages,total:_.total,shown:_.rows.length,narrow:i,onPage:o=>be({page:o},!1),onPerpage:o=>be({perpage:o,page:0},!1)}):null]})},dr=Qo;import{jsx as Xo}from"react/jsx-runtime";var jo=e=>e.mount==="hub"?Xo(dr,{...e}):null,Ya=jo;export{Ya as default};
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
