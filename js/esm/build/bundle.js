import{useCallback as pe,useEffect as bt,useMemo as At,useRef as M,useState as A}from"react";import{useEffect as xr,useState as Mr}from"react";var Pr=576,un=e=>{let[t,n]=Mr(!1);return xr(()=>{let r=e.current;if(!r||typeof ResizeObserver>"u")return;let l=new ResizeObserver(i=>{let a=i[0]?.contentRect.width??r.clientWidth;n(a>0&&a<Pr)});return l.observe(r),()=>l.disconnect()},[e]),t},dn=e=>{try{let t=window.localStorage.getItem(e);return t==="table"||t==="cards"?t:"auto"}catch{return"auto"}},mn=(e,t)=>{try{window.localStorage.setItem(e,t)}catch{}};import{useId as Lr}from"react";var F=(e,t)=>(e||"").split("{$a}").join(t),He=(e,t)=>Object.entries(t).reduce((n,[r,l])=>n.split(`{$a->${r}}`).join(l),e||""),nt=(e,t,n,r)=>F(n===1&&e[`${t}_one`]?e[`${t}_one`]:e[t],r),R=e=>{let t=document.documentElement.lang||void 0;try{return new Intl.NumberFormat(t).format(e)}catch{return String(e)}};var De=e=>{let t=document.createElement("template");return t.innerHTML=e,(t.content.textContent||"").replace(/\s+/g," ").trim()};import{jsx as te,jsxs as Nt}from"react/jsx-runtime";var Tr=(e,t)=>[...new Set([1,e-1,e,e+1,t])].filter(n=>n>=1&&n<=t).sort((n,r)=>n-r),vn=({labels:e,page:t,perpage:n,perpages:r,total:l,shown:i,narrow:a,onPage:b,onPerpage:d})=>{let u=Lr(),s=Math.max(1,Math.ceil(l/n)),v=t+1,g=l>0?t*n+1:0,T=l>0?g+i-1:0,I=[];if(a)I=[te("span",{className:"local-evidencehub-rview-pager-gap",children:He(e.pageof,{page:R(v),pages:R(s)})},"of")];else{let x=Tr(v,s);x.forEach((f,k)=>{k>0&&f-x[k-1]>1&&I.push(te("span",{className:"local-evidencehub-rview-pager-gap","aria-hidden":"true",children:"\u2026"},`gap${f}`)),I.push(te("button",{type:"button","aria-current":f===v?"page":void 0,onClick:()=>b(f-1),children:R(f)},f))})}return Nt("div",{className:"local-evidencehub-rview-foot",children:[te("span",{className:"local-evidencehub-rview-num","data-region":"local-evidencehub-range",children:He(e.range,{from:R(g),to:R(T),total:R(l)})}),s>1?Nt("nav",{className:"local-evidencehub-rview-pager","aria-label":e.pages,children:[te("button",{type:"button",disabled:v===1,onClick:()=>b(t-1),children:e.previous}),I,te("button",{type:"button",disabled:v===s,onClick:()=>b(t+1),children:e.next})]}):null,Nt("span",{className:"local-evidencehub-rview-perpage",children:[te("label",{htmlFor:u,children:e.perpage}),te("select",{id:u,className:"form-select form-select-sm",value:n,onChange:x=>d(Number(x.target.value)),children:r.map(x=>te("option",{value:x,children:R(x)},x))})]})]})};var J=e=>{let t=window.M?.util;t?.js_pending(e);let n=!0;return()=>{n&&(n=!1,t?.js_complete(e))}};import{useRef as Or}from"react";import{useState as Dr}from"react";import{useEffect as Ir,useRef as ot}from"react";var bn=(e,t,n,r,l)=>({defaultWidth:i=>e[i]??t,minimumWidth:i=>n[i]??r,maximum:l}),q=(e,t,n)=>Math.min(e.maximum,Math.max(e.minimumWidth(n),t[n]??e.defaultWidth(n)));import{jsx as E,jsxs as ce}from"react/jsx-runtime";var rt=16,Fr={ascending:"\u25B2",descending:"\u25BC",none:""},Ar=(e,t)=>e?t==="asc"?"ascending":"descending":"none",Hr=({selection:e,rows:t})=>{let n=ot(null),r=t.filter(a=>!e.locked.has(a.id)),l=r.filter(a=>e.selected.has(a.id)).length,i=r.length>0&&l===r.length;return Ir(()=>{n.current&&(n.current.indeterminate=l>0&&!i)},[l,i]),ce("label",{className:"local-evidencehub-rview-pickwrap",children:[E("input",{ref:n,type:"checkbox",className:"local-evidencehub-rview-pick",checked:i,disabled:r.length===0,onChange:a=>e.onSelectPage(a.target.checked)}),E("span",{className:"visually-hidden",children:e.pagelabel})]})},Et=({selection:e,row:t})=>e.locked.has(t.id)?E("span",{className:"local-evidencehub-rview-pickwrap local-evidencehub-rview-pick--none"}):ce("label",{className:"local-evidencehub-rview-pickwrap",children:[E("input",{type:"checkbox",className:"local-evidencehub-rview-pick",checked:e.selected.has(t.id),onChange:n=>e.onSelect(t.id,n.target.checked)}),E("span",{className:"visually-hidden",children:e.label(t)})]}),hn=({labels:e,columns:t,lead:n,rows:r,widths:l,sizing:i,sort:a,direction:b,selection:d,renderLead:u,renderCell:s,onSort:v,onWidth:g,onWidthCommit:T})=>{let I=ot(null),x=ot(null),f=ot(null),k=t.reduce((m,w)=>m+q(i,l,w.key),0),re=m=>{m.currentTarget.classList.toggle("is-scrolled",m.currentTarget.scrollLeft>0)},U=(m,w)=>{let H=x.current?.querySelector(`col[data-col="${CSS.escape(m)}"]`);!H||!x.current||(H.style.width=`${w}px`,x.current.style.width=`${k-q(i,l,m)+w}px`)},fe=(m,w)=>Math.round(Math.min(i.maximum,Math.max(i.minimumWidth(m),w))),oe=(m,w)=>{if(m.button!==0)return;m.preventDefault(),m.currentTarget.setPointerCapture(m.pointerId),m.currentTarget.classList.add("is-active");let H=q(i,l,w);f.current={key:w,x:m.clientX,width:H,now:H}},le=m=>{let w=f.current;if(!w)return;let H=document.documentElement.dir==="rtl",O=(m.clientX-w.x)*(H?-1:1),V=fe(w.key,w.width+O);V!==w.now&&(U(w.key,V),w.now=V)},ae=m=>{let w=f.current;f.current=null,m.currentTarget.classList.remove("is-active"),w&&w.now!==w.width&&g(w.key,w.now)},ie=(m,w)=>{let H=document.documentElement.dir==="rtl",O=0;if(m.key==="ArrowRight")O=H?-rt:rt;else if(m.key==="ArrowLeft")O=H?rt:-rt;else if(m.key==="Home"){m.preventDefault(),g(w,null,!0);return}if(O===0)return;m.preventDefault();let V=fe(w,q(i,l,w)+O);V!==q(i,l,w)&&g(w,V,!0)};return E("div",{className:"local-evidencehub-rview-gridframe",ref:I,tabIndex:0,role:"region","aria-label":e.grid,onScroll:re,children:ce("table",{className:"local-evidencehub-rview-grid",ref:x,style:{width:`${k}px`},children:[E("caption",{className:"visually-hidden",children:e.caption}),E("colgroup",{children:t.map(m=>E("col",{"data-col":m.key,style:{width:`${q(i,l,m.key)}px`}},m.key))}),E("thead",{children:E("tr",{children:t.map(m=>{let w=Ar(a===m.key,b),H=E("span",{className:"local-evidencehub-rview-th-title",children:m.title}),O=m.sortable?ce("button",{type:"button",className:"local-evidencehub-rview-sortbtn",onClick:()=>v(m.key),children:[H,E("span",{className:"local-evidencehub-rview-arrow","aria-hidden":"true",children:Fr[w]})]}):E("span",{className:"local-evidencehub-rview-plain",children:H});return ce("th",{scope:"col",className:m.key===n?"local-evidencehub-rview-fixed":void 0,"aria-sort":m.sortable?w:void 0,title:m.title,"data-column":m.key,children:[d&&m.key===n?ce("div",{className:"local-evidencehub-rview-lead",children:[E(Hr,{selection:d,rows:r}),O]}):O,E("span",{className:"local-evidencehub-rview-resize",role:"separator","aria-orientation":"vertical","aria-label":F(e.resize,m.title),"aria-valuemin":i.minimumWidth(m.key),"aria-valuemax":i.maximum,"aria-valuenow":q(i,l,m.key),tabIndex:0,onPointerDown:V=>oe(V,m.key),onPointerMove:le,onPointerUp:ae,onPointerCancel:ae,onDoubleClick:()=>{q(i,l,m.key)!==i.defaultWidth(m.key)&&g(m.key,null)},onKeyDown:V=>ie(V,m.key),onBlur:T})]},m.key)})})}),E("tbody",{children:r.map(m=>E("tr",{"data-record":m.id,className:d?.selected.has(m.id)?"local-evidencehub-rview-row--selected":void 0,children:t.map(w=>w.key===n?E("th",{scope:"row",className:"local-evidencehub-rview-fixed",children:d?ce("div",{className:"local-evidencehub-rview-lead",children:[E(Et,{selection:d,row:m}),u(m,w)]}):u(m,w)},w.key):E("td",{children:s(m,w)},w.key))},m.id))})]})})},pn=({columns:e,lead:t,widths:n,sizing:r})=>{let l=e.reduce((a,b)=>a+q(r,n,b.key),0),i=["local-evidencehub-rview-skb--w80","local-evidencehub-rview-skb--w60","local-evidencehub-rview-skb--w40"];return E("div",{className:"local-evidencehub-rview-gridframe","aria-hidden":"true",children:ce("table",{className:"local-evidencehub-rview-grid",style:{width:`${l}px`},children:[E("colgroup",{children:e.map(a=>E("col",{style:{width:`${q(r,n,a.key)}px`}},a.key))}),E("thead",{children:E("tr",{children:e.map(a=>E("th",{className:a.key===t?"local-evidencehub-rview-fixed":void 0,children:E("span",{className:"local-evidencehub-rview-plain",children:E("span",{className:"local-evidencehub-rview-th-title",children:a.title})})},a.key))})}),E("tbody",{children:Array.from({length:8},(a,b)=>E("tr",{className:"local-evidencehub-rview-sk",children:e.map((d,u)=>E("td",{className:d.key===t?"local-evidencehub-rview-fixed":void 0,children:E("span",{className:"local-evidencehub-rview-skb "+i[(b+u)%3]})},d.key))},b))})]})})};import{jsx as z,jsxs as _e}from"react/jsx-runtime";var _r=({labels:e,row:t,single:n,selection:r,renderCard:l})=>{let[i,a]=Dr(!1),b=l(t),d=!n||i,u=r?.selected.has(t.id)??!1;return _e("article",{className:"local-evidencehub-rview-card"+(u?" local-evidencehub-rview-card--selected":""),role:"listitem","data-record":t.id,children:[_e("div",{className:"local-evidencehub-rview-card-l1",children:[r?z(Et,{selection:r,row:t}):null,b.head]}),b.lines,b.fields.length>0?_e("div",{className:"local-evidencehub-rview-card-more",children:[n?z("button",{type:"button",className:"btn btn-link btn-sm local-evidencehub-rview-linkbtn","aria-expanded":i,onClick:()=>a(!i),children:i?e.less:e.more}):null,d?z("dl",{className:"local-evidencehub-rview-card-list",children:b.fields.map(s=>_e("div",{className:"local-evidencehub-rview-card-item",children:[z("dt",{children:s.title}),z("dd",{children:s.content})]},s.key))}):null]}):null]})},wn=({labels:e,rows:t,single:n,selection:r,renderCard:l})=>z("div",{className:"local-evidencehub-rview-cards"+(n?" local-evidencehub-rview-cards--single":""),role:"list",children:t.map(i=>z(_r,{labels:e,row:i,single:n,selection:r,renderCard:l},i.id))}),fn=({single:e})=>z("div",{className:"local-evidencehub-rview-cards"+(e?" local-evidencehub-rview-cards--single":""),"aria-hidden":"true",children:Array.from({length:e?4:6},(t,n)=>_e("div",{className:"local-evidencehub-rview-card local-evidencehub-rview-sk",children:[z("span",{className:"local-evidencehub-rview-skb local-evidencehub-rview-skb--w60"}),z("span",{className:"local-evidencehub-rview-skb local-evidencehub-rview-skb--w80"}),z("span",{className:"local-evidencehub-rview-skb local-evidencehub-rview-skb--w60"}),z("span",{className:"local-evidencehub-rview-skb local-evidencehub-rview-skb--w40"})]},n))});import{Fragment as yn,jsx as ne,jsxs as Se}from"react/jsx-runtime";var Vr=({labels:e,loaded:t,error:n,problem:r,total:l,filtered:i,cards:a,narrow:b,skeleton:d,children:u,onRetry:s})=>{let v=Se("p",{className:"local-evidencehub-rview-error",role:"alert",children:[r??e.loaderror," ",ne("button",{type:"button",className:"btn btn-sm btn-outline-secondary",onClick:s,children:e.retry})]});return n&&(!t||l===0)?v:t?l===0?Se("div",{className:"local-evidencehub-rview-empty",children:[ne("p",{className:"local-evidencehub-rview-empty-title",children:i?e.nomatch:e.empty}),i?ne("p",{className:"local-evidencehub-rview-empty-text",children:e.nomatchhelp}):null]}):Se("div",{className:"local-evidencehub-rview-dim",children:[n?v:null,u,a?null:ne("p",{className:"local-evidencehub-rview-hint",children:e.scrollhint})]}):Se(yn,{children:[a?ne(fn,{single:b}):ne(pn,{...d}),ne("span",{className:"visually-hidden",role:"status",children:e.loading})]})},gn=e=>{let t=Or(null);return Se(yn,{children:[Se("section",{ref:t,className:"local-evidencehub-rview-region","aria-label":e.labels.caption,"aria-busy":e.loading,"data-region":"local-evidencehub-rows",tabIndex:-1,children:[e.loading&&e.loaded?ne("div",{className:"local-evidencehub-rview-progress"}):null,ne(Vr,{...e,onRetry:()=>{t.current?.focus(),e.onRetry()}})]}),e.dock??null]})};import{requireAsync as kn}from"@moodle/lms/core/amd";var Rn=async e=>(await kn("core/first"),kn(e)),Nn=async(e,t,n)=>{try{await(await Rn("local_evidencehub/drawer")).open(e,t,n)}catch(r){try{(await Rn("core/notification")).exception(r)}catch{window.console.error(r)}}};import{useRef as Br}from"react";import{Fragment as zr,jsx as y,jsxs as K}from"react/jsx-runtime";var Wr="\u2013",lt=({label:e,value:t,sub:n})=>K("div",{className:"local-evidencehub-rview-tile",children:[y("div",{className:"local-evidencehub-rview-tile-label",children:e}),y("div",{className:"local-evidencehub-rview-tile-value",children:t}),y("div",{className:"local-evidencehub-rview-tile-sub",children:n})]}),En=({label:e,share:t,figure:n,title:r,disabled:l,onPress:i})=>y("li",{className:"local-evidencehub-rview-hitem",children:K("button",{type:"button",className:"local-evidencehub-rview-hrow",title:r,disabled:l,onClick:i,children:[y("span",{className:"local-evidencehub-rview-hrow-label",children:e}),y("span",{className:"local-evidencehub-rview-track","aria-hidden":"true",children:y("span",{className:"local-evidencehub-rview-fill",style:{width:`${Math.round(Math.min(1,Math.max(0,t))*100)}%`}})}),y("span",{className:"local-evidencehub-rview-hrow-n",children:n})]})}),Kr=()=>K("div",{"aria-hidden":"true",children:[y("div",{className:"local-evidencehub-rview-band",children:Array.from({length:4},(e,t)=>K("div",{className:"local-evidencehub-rview-tile local-evidencehub-rview-sk",children:[y("span",{className:"local-evidencehub-rview-skb local-evidencehub-rview-skb--w60"}),y("span",{className:"local-evidencehub-rview-skb local-evidencehub-rview-skb--big"}),y("span",{className:"local-evidencehub-rview-skb local-evidencehub-rview-skb--w80"})]},t))}),y("div",{className:"local-evidencehub-rview-dist",children:[0,1].map(e=>K("div",{className:"local-evidencehub-rview-panel local-evidencehub-rview-sk",children:[y("span",{className:"local-evidencehub-rview-skb local-evidencehub-rview-skb--w40"}),y("span",{className:"local-evidencehub-rview-skb"}),y("span",{className:"local-evidencehub-rview-skb"}),y("span",{className:"local-evidencehub-rview-skb"})]},e))})]}),Cn=e=>{let{labels:t,summary:n,loading:r,error:l,canfilter:i,chosenstatus:a,onStatus:b,onCompetency:d}=e,u=Br(null),s=()=>{u.current?.focus(),e.onRetry()},v;if(n===null&&l)v=K("p",{className:"local-evidencehub-rview-error",role:"alert",children:[t.loaderror," ",y("button",{type:"button",className:"btn btn-sm btn-outline-secondary",onClick:s,children:t.retry})]});else if(n===null)v=K(zr,{children:[y(Kr,{}),y("span",{className:"visually-hidden",role:"status",children:t.loadband})]});else{let g=n.rate??null,T=n.distribution.filter(f=>f.count>0||String(f.status)===a),I=Math.max(1,...T.map(f=>f.count)),x=Math.max(1,...n.worst.map(f=>f.count));v=K("div",{className:"local-evidencehub-rview-dim",children:[l?K("p",{className:"local-evidencehub-rview-error",role:"alert",children:[t.loaderror," ",y("button",{type:"button",className:"btn btn-sm btn-outline-secondary",onClick:s,children:t.retry})]}):null,K("div",{className:"local-evidencehub-rview-band",children:[y(lt,{label:t.workers,value:R(n.workers),sub:n.hidden>0?F(t.hiddenworkers,R(n.hidden)):t.workerssub}),y(lt,{label:t.ready,value:g===null?Wr:R(n.ready),sub:g===null?t.readynone:F(t.readysub,R(Math.round(g*100)))}),y(lt,{label:t.attentiontile,value:R(n.attention),sub:F(t.attentionsub,R(n.pairs))}),y(lt,{label:t.expiring,value:R(n.expiring),sub:t.expiringsub})]}),K("div",{className:"local-evidencehub-rview-dist",children:[K("div",{className:"local-evidencehub-rview-panel",children:[y("div",{className:"local-evidencehub-rview-panel-title",children:y("span",{children:t.bystatus})}),y("ul",{className:"local-evidencehub-rview-hlist",children:T.map(f=>y(En,{label:f.label,share:f.count/I,figure:R(f.count),title:t.showpairs,disabled:!i,onPress:()=>b(f.status)},f.status))})]}),K("div",{className:"local-evidencehub-rview-panel",children:[y("div",{className:"local-evidencehub-rview-panel-title",children:y("span",{children:t.worst})}),n.worst.length>0?y("ul",{className:"local-evidencehub-rview-hlist",children:n.worst.map(f=>y(En,{label:f.name,share:f.count/x,figure:R(f.count),title:t.showpairs,disabled:!i,onPress:()=>d(f.competencyid)},f.competencyid))}):y("p",{className:"local-evidencehub-rview-note",children:t.noworst})]})]})]})}return K("section",{ref:u,className:"local-evidencehub-rview-region local-evidencehub-rview-bandregion","aria-label":t.bandlabel,"aria-busy":r,"data-region":"local-evidencehub-band",tabIndex:-1,children:[r&&n!==null?y("div",{className:"local-evidencehub-rview-progress"}):null,v]})};import{useEffect as xe,useId as to,useRef as be,useState as St}from"react";import{useId as Gr,useState as xn}from"react";import{jsx as Sn}from"react/jsx-runtime";var Ur={filter:"M2 3h12l-4.5 5.5V13l-3 1.5V8.5L2 3z",columns:"M2 3h12v10H2zM6.5 3v10M10 3v10",table:"M2 3h12v10H2zM2 6.5h12M2 10h12M6 6.5V13",cards:"M2 3h5v4H2zM9 3h5v4H9zM2 9h5v4H2zM9 9h5v4H9z",auto:"M2 3h7v10H2zM11 3h3v4h-3zM11 9h3v4h-3z",download:"M8 2v8M4.5 7 8 10.5 11.5 7M3 13h10",search:"M7 12A5 5 0 1 0 7 2a5 5 0 0 0 0 10zM10.5 10.5 14 14",close:"M4 4l8 8M12 4l-8 8",eraser:"M9.5 2 14 6.5 7.5 13 3 8.5zM5.6 5.9l4.5 4.5M7.5 13H14",tick:"M3 8.5 6.5 12 13 4.5",chevron:"M4 6l4 4 4-4",reset:"M3 8a5 5 0 1 0 1.5-3.5M3 2.5V5h2.5",queue:"M3 4h10M3 8h10M3 12h6",matrix:"M2.5 2.5h3v3h-3zM6.5 2.5h3v3h-3zM10.5 2.5h3v3h-3zM2.5 6.5h3v3h-3zM6.5 6.5h3v3h-3zM10.5 6.5h3v3h-3zM2.5 10.5h3v3h-3zM6.5 10.5h3v3h-3zM10.5 10.5h3v3h-3z",lock:"M4.5 7.5h7v6h-7zM6 7.5V5.5a2 2 0 0 1 4 0v2"},L=({name:e,className:t})=>Sn("svg",{className:"local-evidencehub-rview-icon"+(t?" "+t:""),viewBox:"0 0 16 16",width:"16",height:"16",fill:"none",stroke:"currentColor",strokeWidth:"1.5",strokeLinecap:"round",strokeLinejoin:"round","aria-hidden":"true",focusable:"false",children:Sn("path",{d:Ur[e]??""})});import{Fragment as Xr,jsx as D,jsxs as Q}from"react/jsx-runtime";var $r=8,Ct=50,qr=(e,t)=>t===null?e.show:F(e.showcount,R(t)),Mn=({option:e})=>e.count>=0?D("small",{className:"local-evidencehub-rview-optcount",children:R(e.count)}):null,Qr=(e,t)=>e.options.filter(n=>n.count!==0||n.value===t),Yr=({labels:e,facet:t,shown:n,value:r,headid:l,onChange:i})=>{let[a,b]=xn(""),[d,u]=xn(""),s=a.trim().toLocaleLowerCase(),v=t.groupings.length>1?t.groupings:[],g=v.find(k=>String(k.id)===d)?.groups.map(String)??null,T=n.filter(k=>k.value===r),I=n.filter(k=>k.value!==r&&(s===""||k.label.toLocaleLowerCase().includes(s))&&(g===null||g.includes(k.value))),x=F(t.find.label,R(t.options.length)),f=v.length>0?e.moregroupsgrouping:e.moregroups;return Q(Xr,{children:[Q("div",{className:"local-evidencehub-rview-find",children:[D("input",{type:"search",className:"form-control form-control-sm local-evidencehub-rview-input",placeholder:x,"aria-label":x,value:a,onChange:k=>b(k.target.value)}),v.length>0?Q("select",{className:"form-select form-select-sm local-evidencehub-rview-grouping","aria-label":e.grouping,value:d,onChange:k=>u(k.target.value),children:[D("option",{value:"",children:e.allgroupings}),v.map(k=>D("option",{value:String(k.id),children:k.name},k.id))]}):null]}),Q("div",{className:"local-evidencehub-rview-optlist",role:"group","aria-labelledby":l,children:[[...T,...I.slice(0,Ct)].map(k=>Q("button",{type:"button",className:"local-evidencehub-rview-optrow","aria-pressed":k.value===r,onClick:()=>i(t.name,k.value===r?"":k.value),children:[D("span",{className:"local-evidencehub-rview-box","aria-hidden":"true",children:D(L,{name:"tick"})}),D("span",{className:"local-evidencehub-rview-optrow-label",children:k.label})," ",D(Mn,{option:k})]},k.value)),I.length>Ct?D("p",{className:"local-evidencehub-rview-note",children:F(f,R(I.length-Ct))}):null,T.length===0&&I.length===0?D("p",{className:"local-evidencehub-rview-note",children:t.find.nomatch}):null]})]})},jr=({labels:e,facet:t,value:n,onChange:r})=>{let l=Gr(),i=Qr(t,n),a=[{value:"",label:e.any,count:-1},...i];if(t.options.length>$r)return Q("div",{className:"local-evidencehub-rview-fgroup",children:[D("span",{className:"local-evidencehub-rview-fpanel-head",id:l,children:t.title}),D(Yr,{labels:e,facet:t,shown:i,value:n,headid:l,onChange:r})]});let b=d=>{let u=a.findIndex(v=>v.value===n),s=-1;d.key==="ArrowRight"||d.key==="ArrowDown"?s=(u+1)%a.length:d.key==="ArrowLeft"||d.key==="ArrowUp"?s=(u-1+a.length)%a.length:d.key==="Home"?s=0:d.key==="End"&&(s=a.length-1),!(s<0)&&(d.preventDefault(),r(t.name,a[s].value),d.currentTarget.querySelectorAll('[role="radio"]')[s]?.focus())};return Q("div",{className:"local-evidencehub-rview-fgroup",children:[D("span",{className:"local-evidencehub-rview-fpanel-head",id:l,children:t.title}),D("div",{className:"local-evidencehub-rview-fpanel-opts",role:"radiogroup","aria-labelledby":l,onKeyDown:b,children:a.map(d=>Q("button",{type:"button",className:"local-evidencehub-rview-fpanel-opt",role:"radio","aria-checked":d.value===n,tabIndex:d.value===n?0:-1,onClick:()=>r(t.name,d.value),children:[d.label," ",D(Mn,{option:d})]},d.value))})]})},Pn=({labels:e,id:t,hidden:n,facets:r,values:l,total:i,note:a,onChange:b,onClear:d,onShow:u})=>Q("div",{className:"local-evidencehub-rview-fpanel",id:t,role:"dialog","aria-label":e.filters,hidden:n,children:[Q("div",{className:"local-evidencehub-rview-fpanel-body",children:[r.map(s=>D(jr,{labels:e,facet:s,value:l[s.name]??"",onChange:b},s.name)),a??null]}),Q("div",{className:"local-evidencehub-rview-fpanel-foot",children:[D("button",{type:"button",className:"btn btn-sm btn-outline-secondary",onClick:d,children:e.clearfilters}),D("button",{type:"button",className:"btn btn-sm btn-primary",onClick:u,children:qr(e,i)})]})]});import{Fragment as Jr,jsx as Oe,jsxs as Ln}from"react/jsx-runtime";var at=e=>{if(!["ArrowDown","ArrowUp","Home","End"].includes(e.key))return;let t=Array.from(e.currentTarget.querySelectorAll('[role^="menuitem"]'));if(t.length===0)return;e.preventDefault();let n=t.indexOf(document.activeElement),r=0;e.key==="End"?r=t.length-1:e.key==="ArrowDown"?r=(n+1)%t.length:e.key==="ArrowUp"&&(r=(n-1+t.length)%t.length),t[r].focus()},Tn=({heading:e,sets:t,onSet:n})=>t.length===0?null:Ln(Jr,{children:[Oe("div",{className:"local-evidencehub-rview-menu-head",role:"presentation",children:e}),t.map(r=>Ln("button",{type:"button",className:"local-evidencehub-rview-menu-item",role:"menuitemcheckbox","aria-checked":r.active,tabIndex:-1,"data-preset":r.name,onClick:()=>{r.active||n(r.name)},children:[Oe("span",{className:"local-evidencehub-rview-box","aria-hidden":"true",children:Oe(L,{name:"tick"})}),Oe("span",{className:"local-evidencehub-rview-menu-label",children:r.label})]},r.name)),Oe("div",{className:"local-evidencehub-rview-menu-sep",role:"separator"})]});var Zr=400,In=e=>{let t=!1,n=0,r=null,l=null,i=()=>{r=null,l?.(),l=null},a=()=>{window.clearTimeout(n),t=!1,i()},b=()=>{let u=r;window.clearTimeout(n),t=!1;try{u?.()}finally{i()}};return{listeners:[["pointerdown",()=>{window.clearTimeout(n),t=!0}],["pointerup",()=>{window.clearTimeout(n),n=window.setTimeout(b,Zr)}],["click",b],["contextmenu",b],["pointercancel",b],["keydown",u=>{u.key==="Tab"&&b()}]],afterPress:u=>{if(!t){u();return}r=u,l=l??J(e)},forget:i,stop:a}};import{Fragment as eo,jsx as Fn,jsxs as An}from"react/jsx-runtime";var it=({label:e,value:t,options:n,small:r,onChange:l})=>{let i=a=>{let b=n.findIndex(s=>s.value===t),d=-1;if(a.key==="ArrowRight"||a.key==="ArrowDown"?d=(b+1)%n.length:a.key==="ArrowLeft"||a.key==="ArrowUp"?d=(b-1+n.length)%n.length:a.key==="Home"?d=0:a.key==="End"&&(d=n.length-1),d<0)return;a.preventDefault(),l(n[d].value),a.currentTarget.querySelectorAll('[role="radio"]')[d]?.focus()};return Fn("div",{className:"local-evidencehub-rview-seg"+(r?" local-evidencehub-rview-seg--small":""),role:"radiogroup","aria-label":e,onKeyDown:i,children:n.map(a=>An("button",{type:"button",className:"local-evidencehub-rview-seg-cell",role:"radio","aria-checked":a.value===t,tabIndex:a.value===t?0:-1,onClick:()=>l(a.value),children:[a.label,a.count!==void 0?An(eo,{children:[" ",Fn("small",{className:"local-evidencehub-rview-seg-count",children:a.count})]}):null]},a.value))})};import{Fragment as Dn,jsx as p,jsxs as P}from"react/jsx-runtime";var no=({links:e,tableurl:t,label:n})=>t===""&&e.length===0?null:P(Dn,{children:[p("div",{className:"local-evidencehub-rview-menu-sep",role:"separator"}),e.map(r=>P("a",{className:"local-evidencehub-rview-menu-item",role:"menuitem",tabIndex:-1,href:r.href,children:[p(L,{name:r.icon}),p("span",{className:"local-evidencehub-rview-menu-label",children:r.label})]},r.key)),t!==""?P("a",{className:"local-evidencehub-rview-menu-item",role:"menuitem",tabIndex:-1,href:t,children:[p(L,{name:"table"}),p("span",{className:"local-evidencehub-rview-menu-label",children:n})]}):null]}),Hn=e=>{let{labels:t,chips:n,columns:r}=e,l=to(),i=be(null),a=be(null),b=be(null),d=be(!1),u=be(null),s=be(null),[v,g]=St(null),[T,I]=St(e.search!==""),x=be({}),[f]=St(()=>In("local_evidencehub/datareport:fold"));xe(()=>(f.listeners.forEach(([c,S])=>document.addEventListener(c,S,!0)),()=>{f.listeners.forEach(([c,S])=>document.removeEventListener(c,S,!0)),f.stop()}),[f]),xe(()=>{if(v===null)return;let c=S=>{i.current&&!i.current.contains(S.target)&&g(null)};return document.addEventListener("mousedown",c),()=>document.removeEventListener("mousedown",c)},[v]),xe(()=>{if(v===null||v==="filters")return;let c=i.current?.querySelector(`#${CSS.escape(l+v)}`);(c?.querySelector('[aria-checked="true"]:not([aria-disabled="true"])')??c?.querySelector('[role^="menuitem"]:not([aria-disabled="true"])'))?.focus()},[v,l]),xe(()=>{T?a.current?.focus():d.current&&(d.current=!1,b.current?.focus())},[T]),xe(()=>{let c=s.current;if(c===null||c.element.isConnected)return;s.current=null,(u.current?.querySelectorAll(".local-evidencehub-rview-chip")?.[c.at]??x.current.filters)?.focus()}),xe(()=>{let c=S=>{if(S.key!=="/"||S.ctrlKey||S.metaKey||S.altKey||S.defaultPrevented)return;let B=document.activeElement;if(B&&(B.isContentEditable||B.closest("input, textarea, select")))return;let Z=i.current?.getBoundingClientRect();!Z||Z.width===0||Z.bottom<=0||Z.top>=window.innerHeight||(S.preventDefault(),T?a.current?.focus():(g(null),I(!0)))};return document.addEventListener("keydown",c),()=>document.removeEventListener("keydown",c)},[T]);let k=c=>g(v===c?null:c),re=(c,S)=>{s.current={element:c,at:S}},U=c=>{d.current=c,I(!1)},fe=c=>{if(!(c.key!=="Escape"||c.defaultPrevented))if(v!==null){c.preventDefault();let S=x.current[v];g(null),S?.focus()}else T&&(c.preventDefault(),U(!0))},oe=e.search.trim().length>=e.searchmin,le=oe&&!T,ae=n.length+(le?1:0),ie=e.total===null?"\u2026":nt(t,"count",e.total,R(e.total)),m=e.total!==null&&e.narrow?P(Dn,{children:[p("span",{"aria-hidden":"true",children:R(e.total)}),p("span",{className:"visually-hidden",children:ie})]}):ie,w=(c,S,B,Z)=>P("button",{type:"button",className:"local-evidencehub-rview-iconbtn","aria-label":B,"data-local-evidencehub-tip":B,"aria-haspopup":c==="filters"?"dialog":"menu","aria-expanded":v===c,"aria-controls":l+c,ref:W=>{x.current[c??""]=W},onClick:()=>k(c),children:[p(L,{name:S}),Z]}),H={auto:"auto",table:"table",cards:"cards"}[e.view],O=p(L,{name:"chevron",className:"local-evidencehub-rview-chevron"}),V=n.length>0?F(t.filterson,R(n.length)):t.filters,Pe=n.length>0?p("span",{className:"local-evidencehub-rview-badge","aria-hidden":"true",children:R(n.length)}):null,Ge=[["auto",t.viewauto,t.viewautohint],["table",t.table,""],["cards",t.cards,""]].filter(([c])=>e.views.includes(c)),ue="local-evidencehub-rview-bar"+(e.narrow?" local-evidencehub-rview-bar--narrow":"")+(T?" local-evidencehub-rview-bar--searching":"");return P("div",{className:ue,"data-region":"local-evidencehub-bar",ref:i,onKeyDown:fe,children:[p(it,{label:t.scope,value:e.scope,options:e.scopes,onChange:e.onScope}),p("span",{className:"local-evidencehub-rview-bar-spacer"}),P("div",{className:"local-evidencehub-rview-bar-controls",children:[P("div",{className:"local-evidencehub-rview-bar-cluster",children:[p("span",{className:"local-evidencehub-rview-bar-count","data-region":"local-evidencehub-total","aria-live":"polite",children:m}),P("div",{className:"local-evidencehub-rview-capsule",children:[w("filters","filter",V,Pe),P("div",{className:"local-evidencehub-rview-anchor",children:[w("columns","columns",t.columns,O),P("div",{className:"local-evidencehub-rview-menu",id:l+"columns",role:"menu","aria-label":t.columns,hidden:v!=="columns",onKeyDown:at,children:[p(Tn,{heading:t.presets,sets:e.sets,onSet:e.onSet}),r.map(c=>c.fixed?P("div",{className:"local-evidencehub-rview-menu-item",role:"menuitemcheckbox","aria-checked":"true","aria-disabled":"true",tabIndex:-1,children:[p("span",{className:"local-evidencehub-rview-box","aria-hidden":"true",children:p(L,{name:"tick"})}),p("span",{className:"local-evidencehub-rview-menu-label",children:c.title}),p("span",{className:"local-evidencehub-rview-menu-hint",children:t.always})]},c.key):P("button",{type:"button",className:"local-evidencehub-rview-menu-item",role:"menuitemcheckbox","aria-checked":c.active,tabIndex:-1,onClick:()=>e.onColumn(c.key,!c.active),children:[p("span",{className:"local-evidencehub-rview-box","aria-hidden":"true",children:p(L,{name:"tick"})}),p("span",{className:"local-evidencehub-rview-menu-label",children:c.title})]},c.key)),p("div",{className:"local-evidencehub-rview-menu-sep",role:"separator"}),P("button",{type:"button",className:"local-evidencehub-rview-menu-item",role:"menuitem",tabIndex:-1,"aria-disabled":e.usedefault,onClick:()=>{e.usedefault||e.onDefaultColumns()},children:[p(L,{name:"columns"}),p("span",{className:"local-evidencehub-rview-menu-label",children:t.defaultcolumns})]}),P("button",{type:"button",className:"local-evidencehub-rview-menu-item",role:"menuitem",tabIndex:-1,"aria-disabled":!e.haswidths,onClick:()=>{e.haswidths&&e.onResetWidths()},children:[p(L,{name:"reset"}),p("span",{className:"local-evidencehub-rview-menu-label",children:t.resetwidths})]})]})]}),P("div",{className:"local-evidencehub-rview-anchor",children:[w("view",H,t.view,O),P("div",{className:"local-evidencehub-rview-menu",id:l+"view",role:"menu","aria-label":t.view,hidden:v!=="view",onKeyDown:at,children:[Ge.map(([c,S,B])=>P("button",{type:"button",className:"local-evidencehub-rview-menu-item",role:"menuitemradio","aria-checked":e.view===c,tabIndex:-1,onClick:()=>{e.onView(c),g(null),x.current.view?.focus()},children:[p(L,{name:c}),p("span",{className:"local-evidencehub-rview-menu-label",children:S}),B!==""?p("span",{className:"local-evidencehub-rview-menu-hint",children:B}):null,p(L,{name:"tick",className:"local-evidencehub-rview-tick"})]},c)),p(no,{links:e.viewlinks??[],tableurl:e.tableurl,label:t.coretable})]})]}),e.downloads.length>0?P("div",{className:"local-evidencehub-rview-anchor",children:[w("download","download",t.download,O),p("div",{className:"local-evidencehub-rview-menu",id:l+"download",role:"menu","aria-label":t.download,hidden:v!=="download",onKeyDown:at,children:e.downloads.map(c=>P("a",{className:"local-evidencehub-rview-menu-item",role:"menuitem",tabIndex:-1,href:c.href,children:[p(L,{name:"download"}),p("span",{className:"local-evidencehub-rview-menu-label",children:c.label})]},c.key))})]}):null]})]}),p("div",{className:"local-evidencehub-rview-capsule local-evidencehub-rview-searchcap",children:T?P("span",{className:"local-evidencehub-rview-search",children:[e.searching&&oe?p("span",{className:"local-evidencehub-rview-spin","aria-hidden":"true"}):p(L,{name:"search"}),p("input",{ref:a,type:"search","aria-label":t.search,placeholder:t.search,autoComplete:"off",value:e.search,onChange:c=>e.onSearch(c.target.value),onKeyDown:c=>{c.key==="Escape"&&(c.preventDefault(),U(!0))},onFocus:f.forget,onBlur:()=>{e.search===""&&f.afterPress(()=>U(!1))}}),e.search!==""?p("button",{type:"button",className:"local-evidencehub-rview-eraser","aria-label":t.cleartext,"data-local-evidencehub-tip":t.cleartext,onMouseDown:c=>c.preventDefault(),onClick:()=>{e.onSearch(""),a.current?.focus()},children:p(L,{name:"eraser"})}):null]}):p("button",{ref:b,type:"button",className:"local-evidencehub-rview-iconbtn","aria-label":t.search,"data-local-evidencehub-tip":t.search,onClick:()=>{g(null),I(!0)},children:p(L,{name:"search"})})}),p(Pn,{labels:t,id:l+"filters",hidden:v!=="filters",facets:e.facets,values:e.values,total:e.total,note:e.panelnote,onChange:e.onFacet,onClear:e.onClearFilters,onShow:()=>{g(null),x.current.filters?.focus()}})]}),P("div",{ref:u,className:"local-evidencehub-rview-chips","data-region":"local-evidencehub-chips",hidden:ae===0&&!e.aside,children:[n.map((c,S)=>P("button",{type:"button",className:"local-evidencehub-rview-chip","aria-label":F(t.removefilter,c.text),onClick:B=>{re(B.currentTarget,S),e.onRemoveChip(c.key)},children:[p("span",{children:c.text}),p(L,{name:"close"})]},c.key)),le?P("button",{type:"button",className:"local-evidencehub-rview-chip","aria-label":F(t.removefilter,F(t.searchchip,e.search.trim())),onClick:c=>{re(c.currentTarget,n.length),e.onSearch("")},children:[p("span",{children:F(t.searchchip,e.search.trim())}),p(L,{name:"close"})]}):null,ae>1?p("button",{type:"button",className:"local-evidencehub-rview-clearall",onClick:c=>{re(c.currentTarget,ae),e.onClearAll(),I(!1)},children:t.clearall}):null,e.aside??null]})]})};var xt="validity:status",st="competency:competency",_n="user:cohort",Mt=e=>e.facet!==""&&e.options.length>0,On=e=>{try{let t=JSON.parse(e.values||"{}");return t!==null&&typeof t=="object"?t:{}}catch{return{}}},Vn=e=>e.reduce((t,n)=>({...t,...On(n)}),{}),Ve=e=>{if(!e.applied||e.facet==="")return"";let t=On(e),n=t[`${e.name}_value`];return n==null||Number(t[`${e.name}_operator`]??0)!==1?"":String(n)},ct=(e,t)=>e.map(n=>t===void 0||n.name===t.name?{...n,applied:!1,values:"{}"}:n),Pt=(e,t,n)=>e.map(r=>r.name===t.name?{...r,applied:n!=="",values:JSON.stringify({[`${r.name}_operator`]:n===""?0:1,[`${r.name}_value`]:n})}:r),Bn=e=>{let t=Ve(e);return t===""?"":e.options.find(n=>n.value===t)?.label??""};import{Fragment as uo,jsx as Be,jsxs as Lt}from"react/jsx-runtime";var ro=["auto","table","cards"],oo=(e,t)=>{switch(t){case"validity":return e.presetvalidity;case"evidence":return e.presetevidence;default:return t}},lo=(e,t)=>{let n={label:e.searchoptions,nomatch:e.nooptionmatch};return t.name===_n?n={label:e.searchcohorts,nomatch:e.nocohortmatch}:t.name===st&&(n={label:e.searchcompetencies,nomatch:e.nocompetencymatch}),{name:t.name,title:t.title,options:t.options,groupings:[],find:n}},ao=(e,t)=>{let n=Bn(t);return{key:t.name,text:n===""?t.title:He(e.filterchip,{title:t.title,value:n})}},io=(e,t)=>t==="all"?`${e}&scope=all`:e,so=(e,t,n,r)=>{let l=new URLSearchParams({scope:e});return t!==""&&l.set("search",t),n!==""&&(l.set("sort",n),l.set("dir",r==="desc"?"desc":"asc")),l.toString()},co=({labels:e,suspended:t,onAccounts:n})=>Lt("div",{className:"local-evidencehub-rview-fgroup","data-region":"local-evidencehub-accounts",children:[Be("span",{className:"local-evidencehub-rview-fpanel-head",children:e.accounts}),Be(it,{label:e.accounts,small:!0,value:t?"all":"active",options:[{value:"active",label:e.activeonly},{value:"all",label:e.includesuspended}],onChange:r=>{r==="all"!==t&&n(r==="all")}})]}),Wn=e=>{let{labels:t,filters:n,summary:r}=e,l=n.filter(Mt),i=n.filter(s=>!Mt(s)),a=s=>n.find(v=>v.name===s),b=so(e.scope,e.appliedsearch,e.sort,e.direction),d=e.downloadable&&e.downloadurl!==""?e.formats.map(s=>({key:s.value,label:s.label,href:`${e.downloadurl}&${b}&download=${encodeURIComponent(s.value)}`})):[],u=e.presets.map(s=>({name:s.name,label:oo(t,s.name),active:s.active}));return Be(Hn,{labels:t,narrow:e.narrow,scopes:[{value:"attention",label:t.attention,count:r===null?void 0:R(r.attention)},{value:"all",label:t.all,count:r===null?void 0:R(r.pairs)}],scope:e.scope,total:e.total,facets:l.map(s=>lo(t,s)),values:Object.fromEntries(l.map(s=>[s.name,Ve(s)])),panelnote:Lt(uo,{children:[Be(co,{labels:t,suspended:e.suspended,onAccounts:e.onAccounts}),i.length>0?Lt("p",{className:"local-evidencehub-rview-note",children:[t.morefiltershelp," ",Be("a",{href:e.tableurl,children:t.morefilters})]}):null]}),chips:n.filter(s=>s.applied).map(s=>ao(t,s)),columns:e.columns,sets:u,usedefault:e.usedefault,haswidths:e.haswidths,view:e.view,views:ro,tableurl:e.tableurl,viewlinks:e.matrixurl===""?[]:[{key:"matrix",label:t.matrix,href:io(e.matrixurl,e.scope),icon:"matrix"}],downloads:d,search:e.search,searchmin:e.searchmin,searching:e.searching,onScope:s=>e.onScope(s==="all"?"all":"attention"),onSearch:e.onSearch,onFacet:(s,v)=>{let g=a(s);g&&e.onFilter(g,v)},onRemoveChip:s=>{let v=a(s);v&&e.onRemoveFilter(v)},onClearFilters:e.onClearFilters,onClearAll:e.onClearAll,onColumn:e.onColumn,onSet:s=>{let v=e.presets.find(g=>g.name===s);v&&e.onPreset(v)},onDefaultColumns:e.onDefaultColumns,onResetWidths:e.onResetWidths,onView:e.onView})};import{Fragment as mo,jsx as Kn}from"react/jsx-runtime";var ut=({parts:e})=>Kn(mo,{children:e.map((t,n)=>Kn("span",{className:n===0?"local-evidencehub-rview-c":"local-evidencehub-rview-sub",title:De(t),dangerouslySetInnerHTML:{__html:t}},n))});import{Fragment as So,jsx as he,jsxs as Co}from"react/jsx-runtime";var vo={worker:260,competency:240,status:180,expiry:132,count:104,type:200,issuer:200,competencyidnumber:150,framework:200,issuedate:132,expirydate:132,verification:160,changed:160},bo=180,ho={worker:200,expiry:104,issuedate:104,expirydate:104,changed:104},po=80,wo=800,dt=bn(vo,bo,ho,po,wo),zn=-1,fo=0,go=1,yo=2,ko=3,Ro=4,No=5,Eo=e=>{switch(e){case yo:return"success";case ko:return"info";case Ro:return"warning";case No:return"danger";case go:case fo:case zn:default:return"neutral"}},Y=(e,t)=>e.cells.find(n=>n.key===t)?.html??"",Tt=({row:e})=>{let t=Y(e,"status");return t===""?null:Co("span",{className:`local-evidencehub-rview-status local-evidencehub-rview-status--${Eo(e.status)}`,title:De(t),children:[e.status===zn?he(L,{name:"lock"}):null,he("span",{dangerouslySetInnerHTML:{__html:t}})]})},Un=({row:e,column:t})=>t==="status"?he(Tt,{row:e}):he(ut,{parts:[Y(e,t)]}),mt=({row:e,label:t,onInspect:n})=>e.inspect?he("button",{type:"button",className:"btn btn-sm btn-outline-secondary local-evidencehub-rview-inspect","aria-label":e.inspectlabel,"data-userid":e.userid,"data-competencyid":e.competencyid,"data-title":e.drawertitle,onClick:r=>n(r.currentTarget),children:t}):null,vt=({row:e,identity:t})=>he(So,{children:t.map(n=>{let r=Y(e,n.key);return r===""?null:he("span",{className:"local-evidencehub-rview-sub",title:De(r),dangerouslySetInnerHTML:{__html:r}},n.key)})});import{Fragment as $n,jsx as j,jsxs as We}from"react/jsx-runtime";var xo=["worker","competency","status","expiry","type"],Gn=({row:e,column:t})=>We("div",{className:"local-evidencehub-rview-card-line",children:[j("span",{className:"local-evidencehub-rview-card-key",children:t.title}),j("span",{className:"local-evidencehub-rview-inline",dangerouslySetInnerHTML:{__html:Y(e,t.key)}})]}),Mo=(e,t,n,r,l)=>{let i=u=>t.find(s=>s.key===u),a=i("expiry"),b=i("type"),d=t.filter(u=>!xo.includes(u.key)&&Y(r,u.key).trim()!=="");return{head:We($n,{children:[We("div",{className:"local-evidencehub-rview-card-who",children:[j("span",{className:"local-evidencehub-rview-card-name",dangerouslySetInnerHTML:{__html:Y(r,"worker")}}),j(vt,{row:r,identity:n})]}),j(mt,{row:r,label:e.inspect,onInspect:l})]}),lines:We($n,{children:[We("div",{className:"local-evidencehub-rview-card-line",children:[j("span",{className:"local-evidencehub-rview-inline",dangerouslySetInnerHTML:{__html:Y(r,"competency")}}),i("status")?j(Tt,{row:r}):null]}),a?j(Gn,{row:r,column:a}):null,b?j(Gn,{row:r,column:b}):null]}),fields:d.map(u=>({key:u.key,title:u.title,content:j(ut,{parts:[Y(r,u.key)]})}))}},qn=({labels:e,columns:t,identity:n,rows:r,single:l,selection:i,onInspect:a})=>j(wn,{labels:e,rows:r,single:l,selection:i,renderCard:b=>Mo(e,t,n,b,a)});import{jsx as Qn,jsxs as It}from"react/jsx-runtime";var Yn=({labels:e,count:t,workers:n,posting:r,onExport:l})=>It("div",{className:"local-evidencehub-rview-dock",role:"region","aria-label":e.dock,"data-region":"local-evidencehub-dock",children:[It("span",{className:"local-evidencehub-rview-dockcount","aria-live":"polite",children:[F(e.selected,R(t)),It("span",{className:"local-evidencehub-rview-dockworkers",children:[" \xB7 ",nt(e,"selectedworkers",n,R(n))]})]}),Qn("div",{className:"local-evidencehub-rview-dockactions",children:Qn("button",{type:"button",className:"btn btn-primary",disabled:r,onClick:l,children:e.exportdossiers})})]});var Ke=(e,t,n)=>{let r=document.createElement("input");r.type="hidden",r.name=t,r.value=n,e.appendChild(r)},jn=e=>{let t=document.createElement("form");t.method="post",t.action=e.action,t.hidden=!0,Ke(t,"contextid",String(e.contextid)),Ke(t,"action","exportdossiers"),Ke(t,"sesskey",e.sesskey),Ke(t,"templateid",String(e.templateid)),e.pairs.forEach(n=>Ke(t,"pairs[]",`${n.userid}:${n.competencyid}`)),document.body.appendChild(t),t.submit(),t.remove()};import{jsx as ze,jsxs as Xn}from"react/jsx-runtime";var Jn=({labels:e,columns:t,identity:n,rows:r,widths:l,sort:i,direction:a,selection:b,onInspect:d,onSort:u,onWidth:s,onWidthCommit:v})=>ze(hn,{labels:e,columns:t,lead:"worker",rows:r,widths:l,sizing:dt,sort:i,direction:a,selection:b,renderLead:g=>Xn("div",{className:"local-evidencehub-rview-who",children:[Xn("div",{className:"local-evidencehub-rview-who-text",children:[ze("span",{className:"local-evidencehub-rview-c",dangerouslySetInnerHTML:{__html:Y(g,"worker")}}),ze(vt,{row:g,identity:n})]}),ze(mt,{row:g,label:e.inspect,onInspect:d})]}),renderCell:(g,T)=>ze(Un,{row:g,column:T.key}),onSort:u,onWidth:s,onWidthCommit:v});import{fetchOne as Ue}from"@moodle/lms/core/ajax";var Zn=(e,t,n)=>Ue({methodname:"local_evidencehub_report_rows",args:{...e,...t,facets:n}}),er=(e,t,n)=>Ue({methodname:"local_evidencehub_report_summary",args:{...e,scope:t,search:n}}),tr=(e,t,n)=>Ue({methodname:"local_evidencehub_set_report_preference",args:{...e,usedefault:t.usedefault,columns:t.columns,widths:t.widths,suspended:n===null?-1:Number(n)}}),nr=(e,t)=>Ue({methodname:"core_reportbuilder_set_filters",args:{reportid:e,parameters:"{}",values:JSON.stringify(t)}}),Ft=e=>Ue({methodname:"core_reportbuilder_filters_reset",args:{reportid:e,parameters:"{}"}});import{jsx as we,jsxs as Wo}from"react/jsx-runtime";var Po=300,Lo=500,To=3e3,rr="local_evidencehub_hub_view",Io=["worker","competency","status","expiry","count","type","issuer"],Ht="local_evidencehub/hub:filters",Dt="local_evidencehub/hub:preference",Me={rows:!1,facets:!1,band:!1},or={rows:!0,facets:!0,band:!0},Fo=e=>Object.entries(e).map(([t,n])=>({key:t,width:n})),Ao=(e,t,n)=>{let r=Fo(n);return e&&r.length===0?{usedefault:!0,columns:[],widths:[]}:{usedefault:!1,columns:t,widths:r}},Ho=(e,t)=>{if(e===null)return null;let{columns:n,suspended:r}=t,l={...e.preference,suspended:r??e.preference.suspended};if(n===void 0)return{...e,preference:l};let i=new Set(n.keys);return{...e,columns:e.columns.map(a=>a.fixed?a:{...a,active:i.has(a.key)}),presets:e.presets.map(a=>{let b=a.columns.filter(d=>e.columns.some(u=>u.key===d));return{...a,active:b.length===i.size&&b.every(d=>i.has(d))}}),preference:{...l,usedefault:n.usedefault,columns:n.usedefault?[]:n.keys}}},Do=(e,t,n)=>(e??t?.filters??[]).map(r=>n[r.name]?{...r,options:n[r.name].options}:r),_o=e=>e===null?{allcolumns:[],usedefault:!0,suspended:!1,candecide:!1}:{allcolumns:e.columns,usedefault:e.preference.usedefault,suspended:e.preference.suspended,candecide:e.candecide},Oo=(e,t,n)=>{let r=t.find(l=>l.name===xt&&l.applied);return{sort:e?.sort??"",direction:e?.direction??"",downloadable:e!==null&&e.total>0&&!n,chosenstatus:r?Ve(r):""}},Vo=(e,t,n,r)=>({loaded:t!==null&&!(n&&t.total===0),total:t?.total??0,problem:r?e.saveerror:e.loaderror}),Bo=e=>{let{labels:t,reportid:n}=e,r=At(()=>({contextid:e.contextid,templateid:e.templateid}),[e.contextid,e.templateid]),l=M(null),i=un(l),[a,b]=A(()=>dn(rr)),d={scope:"attention",search:"",page:0,perpage:e.perpage,sort:"",direction:"asc"},u=M(d),[s,v]=A(d),[g,T]=A(""),[I,x]=A(null),[f,k]=A(!0),[re,U]=A(!1),[fe,oe]=A(!1),[le,ae]=A(null),[ie,m]=A(!0),[w,H]=A(!1),[O,V]=A(!1),[Pe,Ge]=A(!1),ue=M(0),c=M(Me),S=M(Promise.resolve()),B=M(0),Z=M({}),W=M({}),[ar,ir]=A(!1),[_t,sr]=A(!1),ge=M(null),[cr,Ot]=A(null),se=M({}),[Vt,Bt]=A({}),_=At(()=>Ho(I,Vt),[I,Vt]),[ht,ur]=A({}),pt=M({}),[dr,mr]=A({}),[Wt,de]=A(()=>new Set),[Kt,zt]=A(!1),wt=M(new Map),$e=M(0),qe=M(0),Qe=M(!1),ye=M(null),ke=M(null),me=M(null),G=M(null),Ut=M(!1),Re=M(null),Ye=M(null),ft=M(!1),je=M(()=>{}),Xe=M(null),Je=pe((o,h)=>{let N=`${o}:${h}`,C=wt.current.get(N);return C===void 0&&(C=wt.current.size+1,wt.current.set(N,C)),C},[]),Le=pe(o=>{pt.current=o,ur(o)},[]),Ne=pe((o,h)=>{let N=++$e.current;Qe.current=Qe.current||h,ye.current||(ye.current=J("local_evidencehub/hub:rows")),k(!0),Object.keys(W.current).length===0&&U(!1),Zn(r,o,Qe.current).then(C=>{N===$e.current&&(C.counted&&(Qe.current=!1,mr(Object.fromEntries(C.filters.map($=>[$.name,$])))),Ut.current||(Ut.current=!0,Le(Object.fromEntries(C.preference.widths.map($=>[$.key,$.width])))),C.page!==u.current.page&&(u.current={...u.current,page:C.page},v(u.current)),W.current[Ht]||(ge.current=null,Ot(null)),W.current[Dt]||(se.current={},Bt({})),x(C),de($=>{let Ae=new Set(C.rows.filter(Ce=>Ce.selectable).map(Ce=>Je(Ce.userid,Ce.competencyid))),cn=Array.from($).filter(Ce=>C.candecide&&Ae.has(Ce));return cn.length===$.size?$:new Set(cn)}),U(Object.keys(W.current).length>0),oe(Object.keys(W.current).length>0),k(!1))}).catch(()=>{N===$e.current&&(U(!0),oe(!0),k(!1))})},[r,Je,Le]),Ee=pe(o=>{let h=++qe.current;ke.current||(ke.current=J("local_evidencehub/hub:band")),m(!0),H(!1),er(r,o.scope,o.search).then(N=>{h===qe.current&&(ae(N),H(!1),m(!1))}).catch(()=>{h===qe.current&&(H(!0),m(!1))})},[r]),ee=pe(o=>{c.current={rows:c.current.rows||o.rows,facets:c.current.facets||o.facets,band:c.current.band||o.band}},[]),gt=pe(o=>{let h=Object.values(W.current);return h.length===0?!1:(ee(o),h.forEach(N=>N()),!0)},[ee]),ve=pe((o,h)=>{u.current={...u.current,...o},v(u.current),de(new Set);let N={rows:!0,facets:h,band:h};if(ue.current>0){ee(N);return}gt(N)||(Ne(u.current,h),h&&Ee(u.current))},[Ne,Ee,ee,gt]);bt(()=>{!f&&ye.current&&(ye.current(),ye.current=null)},[f,I,re]),bt(()=>{!ie&&ke.current&&(ke.current(),ke.current=null)},[ie,le,w]),bt(()=>{Ne(u.current,!0),Ee(u.current)},[Ne,Ee]),bt(()=>()=>{me.current!==null&&window.clearTimeout(me.current),Xe.current!==null&&window.clearTimeout(Xe.current),G.current?.(),je.current()},[]);let vr=o=>{b(o),mn(rr,o)},Gt=o=>{T(o),me.current!==null&&(window.clearTimeout(me.current),me.current=null)},br=o=>{Gt(o);let h=o.trim(),N=h.length>=e.searchmin?h:"";if(N===u.current.search){G.current?.(),G.current=null;return}if(o===""){G.current?.(),G.current=null,ve({search:"",page:0},!0);return}G.current||(G.current=J("local_evidencehub/hub:search")),me.current=window.setTimeout(()=>{me.current=null,ve({search:N,page:0},!0),G.current?.(),G.current=null},Po)},$t=o=>{let h=B.current===0?o():S.current.then(o);return B.current+=1,S.current=h.catch(()=>{}).then(()=>{B.current-=1}),h},qt=()=>{ir(Object.keys(W.current).length>0),sr(W.current[Ht]!==void 0||W.current[Dt]!==void 0&&se.current.suspended!==void 0)},yt=(o,h,N)=>{let C=()=>yt(o,h,N),$=J(o);ue.current+=1,V(!0),Z.current[o]=C,delete W.current[o],Object.keys(W.current).length===0&&U(!1),qt(),ye.current!==null&&ee({...Me,rows:!0}),$e.current+=1,N&&(Ge(!0),de(new Set),ee({...Me,band:ke.current!==null}),qe.current+=1),$t(h).then(()=>{N&&(u.current={...u.current,page:0},de(new Set)),ee(N?or:{...Me,rows:!0})}).catch(()=>{Z.current[o]===C&&(W.current[o]=C,N&&de(new Set))}).finally(()=>{if(ue.current-=1,ue.current===0){V(!1),Ge(!1),Object.keys(W.current).length>0&&(U(!0),oe(!0)),qt();let Ae=c.current;c.current=Me,v(u.current),Ae.rows&&Ne(u.current,Ae.facets),Ae.band&&Ee(u.current)}$()})},Qt=o=>{if(!gt(o)){if(ue.current>0){ee(o);return}o.rows&&Ne(u.current,o.facets),o.band&&Ee(u.current)}},kt=(o,h)=>{ge.current=o,Ot(o),yt(Ht,h,!0)},Rt=o=>kt(o,()=>nr(n,Vn(o))),X=Do(cr,_,dr),Yt=(o,h)=>{let N=X.find(C=>C.name===o);N&&Rt(Pt(ge.current??X,N,h))},{allcolumns:Te,usedefault:jt,suspended:hr,candecide:pr}=_o(_),Xt=Te.filter(o=>!o.fixed&&o.active).map(o=>o.key),Jt=()=>{let{columns:o,suspended:h}=se.current,{usedefault:N,keys:C}=o??{usedefault:jt,keys:Xt};return tr(r,Ao(N,C,pt.current),h??null)},Ze=o=>{se.current={...se.current,...o},Bt(se.current),yt(Dt,Jt,se.current.suspended!==void 0)},Zt=()=>{let o=J("local_evidencehub/hub:widths");$t(Jt).catch(()=>{}).finally(o)},wr=(o,h)=>{let N=se.current.columns?.keys??Xt;Ze({columns:{usedefault:!1,keys:h?[...N,o]:N.filter(C=>C!==o)}})},en=()=>{Re.current!==null&&(window.clearTimeout(Re.current),Re.current=null),ft.current&&(ft.current=!1,Zt()),Ye.current?.(),Ye.current=null};je.current=en;let fr=(o,h,N=!1)=>{let C={...pt.current};if(h===null?delete C[o]:C[o]=h,Le(C),ft.current=!0,!N){en();return}Re.current!==null&&window.clearTimeout(Re.current),Ye.current||(Ye.current=J("local_evidencehub/hub:width")),Re.current=window.setTimeout(()=>je.current(),Lo)},gr=o=>Ze({columns:{usedefault:!1,keys:o.columns}}),yr=o=>{let h=u.current.sort===o&&u.current.direction==="asc"?"desc":"asc";ve({sort:o,direction:h,page:0},!1)},tn=o=>{let h=J("local_evidencehub/hub:inspect");Nn(o,e.contextid,e.templateid).finally(h)},Ie=At(()=>(_?.rows??[]).map(o=>({...o,id:Je(o.userid,o.competencyid)})),[_,Je]),nn=pr&&e.exportform!==null,et=new Set(Ie.filter(o=>_t||!o.selectable).map(o=>o.id)),Fe=Ie.filter(o=>!Pe&&Wt.has(o.id)&&!et.has(o.id)),kr=(o,h)=>de(N=>{let C=new Set(N);return h&&!et.has(o)?C.add(o):C.delete(o),C}),Rr=o=>de(()=>o?new Set(Ie.filter(h=>!et.has(h.id)).map(h=>h.id)):new Set),rn=nn?{selected:Wt,locked:et,label:o=>F(t.selectrow,o.drawertitle),pagelabel:t.selectpage,onSelect:kr,onSelectPage:Rr}:void 0,Nr=()=>{e.exportform===null||Fe.length===0||Kt||(zt(!0),Xe.current=window.setTimeout(()=>{Xe.current=null,zt(!1)},To),jn({...e.exportform,contextid:e.contextid,templateid:e.templateid,pairs:Fe.map(o=>({userid:o.userid,competencyid:o.competencyid}))}))},Er=X.some(o=>o.applied)||s.search!==""||s.scope!=="all",on=Te.filter(o=>o.key.startsWith("identity:")),ln=Te.filter(o=>o.key==="worker"||o.key==="competency"||!o.fixed&&o.active),an=a==="cards"||a==="auto"&&i,sn=null;_!==null&&(sn=an?we(qn,{labels:t,columns:ln,identity:on,rows:Ie,single:i,selection:rn,onInspect:tn}):we(Jn,{labels:t,columns:ln,identity:on,rows:Ie,widths:ht,sort:s.sort,direction:s.direction,selection:rn,onInspect:tn,onSort:yr,onWidth:fr,onWidthCommit:()=>je.current()}));let Cr=Io.map(o=>({key:o,title:o==="worker"?t.worker:"",sortable:!1,default:!0,active:!0,fixed:o==="worker"})),Sr=new Set(Fe.map(o=>o.userid)).size,tt=Oo(_,X,Pe||_t);return Wo("div",{className:"local-evidencehub-rview-root",ref:l,"data-region":"local-evidencehub-hubview",children:[we(Cn,{labels:t,summary:le,loading:ie||Pe,error:w,canfilter:_!==null,chosenstatus:tt.chosenstatus,onStatus:o=>Yt(xt,String(o)),onCompetency:o=>Yt(st,String(o)),onRetry:()=>Qt({...Me,band:!0})}),we(Wn,{labels:t,narrow:i,scope:s.scope,summary:le,total:_===null?null:_.total,filters:X,columns:Te.filter(o=>!o.key.startsWith("identity:")),presets:_?.presets??[],usedefault:jt,haswidths:Object.keys(ht).length>0,suspended:hr,view:a,search:g,searchmin:e.searchmin,searching:f,matrixurl:e.matrixurl,tableurl:e.tableurl,downloadurl:e.downloadurl,formats:e.formats,appliedsearch:s.search,sort:tt.sort,direction:tt.direction,downloadable:tt.downloadable,onScope:o=>ve({scope:o,page:0},!0),onSearch:br,onFilter:(o,h)=>Rt(Pt(ge.current??X,o,h)),onRemoveFilter:o=>Rt(ct(ge.current??X,o)),onClearFilters:()=>kt(ct(X),()=>Ft(n)),onClearAll:()=>{Gt(""),G.current?.(),G.current=null;let o=u.current.search!=="";u.current={...u.current,search:""},ge.current!==null||X.some(h=>h.applied)?(kt(ct(X),()=>Ft(n)),o&&ee(or)):ve({page:0},!0)},onAccounts:o=>Ze({suspended:o}),onColumn:wr,onPreset:gr,onDefaultColumns:()=>{Le({}),Ze({columns:{usedefault:!0,keys:Te.filter(o=>!o.fixed&&o.default).map(o=>o.key)}})},onResetWidths:()=>{Le({}),Zt()},onView:vr}),we(gn,{labels:t,loading:f||O,...Vo(t,_,fe,ar),error:re,filtered:Er,cards:an,narrow:i,skeleton:{columns:Cr,lead:"worker",widths:ht,sizing:dt},dock:_!==null&&nn&&Fe.length>0?we(Yn,{labels:t,count:Fe.length,workers:Sr,posting:Kt,onExport:Nr}):null,onRetry:()=>Qt({rows:!0,facets:!0,band:!1}),children:sn}),_!==null&&_.total>0?we(vn,{labels:t,page:s.page,perpage:s.perpage,perpages:e.perpages,total:_.total,shown:_.rows.length,narrow:i,onPage:o=>ve({page:o},!1),onPerpage:o=>ve({perpage:o,page:0},!1)}):null]})},lr=Bo;import{jsx as zo}from"react/jsx-runtime";var Ko=e=>e.mount==="hub"?zo(lr,{...e}):null,Va=Ko;export{Va as default};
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
