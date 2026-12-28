import{useCallback as ye,useEffect as tt,useMemo as dn,useRef as L,useState as T}from"react";import{useEffect as $r,useState as Wr}from"react";var Gr=576,Un=e=>{let[t,n]=Wr(!1);return $r(()=>{let o=e.current;if(!o||typeof ResizeObserver>"u")return;let r=new ResizeObserver(s=>{let l=s[0]?.contentRect.width??o.clientWidth;n(l>0&&l<Gr)});return r.observe(o),()=>r.disconnect()},[e]),t},jn=e=>{try{let t=window.localStorage.getItem(e);return t==="table"||t==="cards"?t:"auto"}catch{return"auto"}},qn=(e,t)=>{try{window.localStorage.setItem(e,t)}catch{}};import{useId as Kr}from"react";var U=(e,t)=>(e||"").split("{$a}").join(t),Bt=(e,t)=>Object.entries(t).reduce((n,[o,r])=>n.split(`{$a->${o}}`).join(r),e||""),zn=(e,t,n,o)=>U(n===1&&e[`${t}_one`]?e[`${t}_one`]:e[t],o),M=e=>{let t=document.documentElement.lang||void 0;try{return new Intl.NumberFormat(t).format(e)}catch{return String(e)}};var Ge=e=>{let t=document.createElement("template");return t.innerHTML=e,(t.content.textContent||"").replace(/\s+/g," ").trim()};import{jsx as de,jsxs as Ht}from"react/jsx-runtime";var Ur=(e,t)=>[...new Set([1,e-1,e,e+1,t])].filter(n=>n>=1&&n<=t).sort((n,o)=>n-o),Qn=({labels:e,page:t,perpage:n,perpages:o,total:r,shown:s,narrow:l,onPage:u,onPerpage:a})=>{let d=Kr(),m=Math.max(1,Math.ceil(r/n)),c=t+1,p=r>0?t*n+1:0,f=r>0?p+s-1:0,h=(v,w,R)=>de("button",{type:"button","aria-disabled":w||void 0,onClick:w?void 0:()=>u(R),children:v}),g=[];if(l)g=[de("span",{className:"local-evidencehub-rview-pager-gap",children:Bt(e.pageof,{page:M(c),pages:M(m)})},"of")];else{let v=Ur(c,m);v.forEach((w,R)=>{R>0&&w-v[R-1]>1&&g.push(de("span",{className:"local-evidencehub-rview-pager-gap","aria-hidden":"true",children:"\u2026"},`gap${w}`)),g.push(de("button",{type:"button","aria-current":w===c?"page":void 0,onClick:()=>u(w-1),children:M(w)},w))})}return Ht("div",{className:"local-evidencehub-rview-foot",children:[de("span",{className:"local-evidencehub-rview-num","data-region":"local-evidencehub-range",children:Bt(e.range,{from:M(p),to:M(f),total:M(r)})}),m>1?Ht("nav",{className:"local-evidencehub-rview-pager","aria-label":e.pages,children:[h(e.previous,c===1,t-1),g,h(e.next,c===m,t+1)]}):null,Ht("span",{className:"local-evidencehub-rview-perpage",children:[de("label",{htmlFor:d,children:e.perpage}),de("select",{id:d,className:"form-select form-select-sm",value:n,onChange:v=>a(Number(v.target.value)),children:o.map(v=>de("option",{value:v,children:M(v)},v))})]})]})};var me=e=>{let t=window.M?.util;t?.js_pending(e);let n=!0;return()=>{n&&(n=!1,t?.js_complete(e))}};import{useRef as Xr}from"react";import{useState as Yr}from"react";import{useEffect as jr,useRef as mt}from"react";var Yn=(e,t,n,o,r)=>({defaultWidth:s=>e[s]??t,minimumWidth:s=>n[s]??o,maximum:r}),J=(e,t,n)=>Math.min(e.maximum,Math.max(e.minimumWidth(n),t[n]??e.defaultWidth(n)));import{jsx as N,jsxs as pe}from"react/jsx-runtime";var dt=16,qr={ascending:"\u25B2",descending:"\u25BC",none:""},zr=(e,t)=>e?t==="asc"?"ascending":"descending":"none",Qr=({selection:e,rows:t})=>{let n=mt(null),o=t.filter(l=>!e.locked.has(l.id)),r=o.filter(l=>e.selected.has(l.id)).length,s=o.length>0&&r===o.length;return jr(()=>{n.current&&(n.current.indeterminate=r>0&&!s)},[r,s]),pe("label",{className:"local-evidencehub-rview-pickwrap",children:[N("input",{ref:n,type:"checkbox",className:"local-evidencehub-rview-pick",checked:s,disabled:o.length===0,onChange:l=>e.onSelectPage(l.target.checked)}),N("span",{className:"visually-hidden",children:e.pagelabel})]})},Dt=({selection:e,row:t})=>e.locked.has(t.id)?N("span",{className:"local-evidencehub-rview-pickwrap local-evidencehub-rview-pick--none"}):pe("label",{className:"local-evidencehub-rview-pickwrap",children:[N("input",{type:"checkbox",className:"local-evidencehub-rview-pick",checked:e.selected.has(t.id),onChange:n=>e.onSelect(t.id,n.target.checked)}),N("span",{className:"visually-hidden",children:e.label(t)})]}),Jn=({labels:e,columns:t,lead:n,rows:o,widths:r,sizing:s,sort:l,direction:u,selection:a,renderLead:d,renderCell:m,onSort:c,onWidth:p,onWidthCommit:f})=>{let h=mt(null),g=mt(null),v=mt(null),w=t.reduce((b,k)=>b+J(s,r,k.key),0),R=b=>{b.currentTarget.classList.toggle("is-scrolled",b.currentTarget.scrollLeft>0)},C=(b,k)=>{let F=g.current?.querySelector(`col[data-col="${CSS.escape(b)}"]`);!F||!g.current||(F.style.width=`${k}px`,g.current.style.width=`${w-J(s,r,b)+k}px`)},E=(b,k)=>Math.round(Math.min(s.maximum,Math.max(s.minimumWidth(b),k))),W=(b,k)=>{if(b.button!==0)return;b.preventDefault(),b.currentTarget.setPointerCapture(b.pointerId),b.currentTarget.classList.add("is-active");let F=J(s,r,k);v.current={key:k,x:b.clientX,width:F,now:F}},D=b=>{let k=v.current;if(!k)return;let F=document.documentElement.dir==="rtl",G=(b.clientX-k.x)*(F?-1:1),I=E(k.key,k.width+G);I!==k.now&&(C(k.key,I),k.now=I)},j=b=>{let k=v.current;v.current=null,b.currentTarget.classList.remove("is-active"),k&&k.now!==k.width&&p(k.key,k.now)},O=(b,k)=>{let F=document.documentElement.dir==="rtl",G=0;if(b.key==="ArrowRight")G=F?-dt:dt;else if(b.key==="ArrowLeft")G=F?dt:-dt;else if(b.key==="Home"){b.preventDefault(),p(k,null,!0);return}if(G===0)return;b.preventDefault();let I=E(k,J(s,r,k)+G);I!==J(s,r,k)&&p(k,I,!0)};return N("div",{className:"local-evidencehub-rview-gridframe",ref:h,tabIndex:0,role:"region","aria-label":e.grid,onScroll:R,children:pe("table",{className:"local-evidencehub-rview-grid",ref:g,style:{width:`${w}px`},children:[N("caption",{className:"visually-hidden",children:e.caption}),N("colgroup",{children:t.map(b=>N("col",{"data-col":b.key,style:{width:`${J(s,r,b.key)}px`}},b.key))}),N("thead",{children:N("tr",{children:t.map(b=>{let k=zr(l===b.key,u),F=N("span",{className:"local-evidencehub-rview-th-title",children:b.title}),G=b.sortable?pe("button",{type:"button",className:"local-evidencehub-rview-sortbtn",onClick:()=>c(b.key),children:[F,N("span",{className:"local-evidencehub-rview-arrow","aria-hidden":"true",children:qr[k]})]}):N("span",{className:"local-evidencehub-rview-plain",children:F});return pe("th",{scope:"col",className:b.key===n?"local-evidencehub-rview-fixed":void 0,"aria-sort":b.sortable?k:void 0,title:b.title,"data-column":b.key,children:[a&&b.key===n?pe("div",{className:"local-evidencehub-rview-lead",children:[N(Qr,{selection:a,rows:o}),G]}):G,N("span",{className:"local-evidencehub-rview-resize",role:"separator","aria-orientation":"vertical","aria-label":U(e.resize,b.title),"aria-valuemin":s.minimumWidth(b.key),"aria-valuemax":s.maximum,"aria-valuenow":J(s,r,b.key),tabIndex:0,onPointerDown:I=>W(I,b.key),onPointerMove:D,onPointerUp:j,onPointerCancel:j,onDoubleClick:()=>{J(s,r,b.key)!==s.defaultWidth(b.key)&&p(b.key,null)},onKeyDown:I=>O(I,b.key),onBlur:f})]},b.key)})})}),N("tbody",{children:o.map(b=>N("tr",{"data-record":b.id,className:a?.selected.has(b.id)?"local-evidencehub-rview-row--selected":void 0,children:t.map(k=>k.key===n?N("th",{scope:"row",className:"local-evidencehub-rview-fixed",children:a?pe("div",{className:"local-evidencehub-rview-lead",children:[N(Dt,{selection:a,row:b}),d(b,k)]}):d(b,k)},k.key):N("td",{children:m(b,k)},k.key))},b.id))})]})})},Xn=({columns:e,lead:t,widths:n,sizing:o})=>{let r=e.reduce((l,u)=>l+J(o,n,u.key),0),s=["local-evidencehub-rview-skb--w80","local-evidencehub-rview-skb--w60","local-evidencehub-rview-skb--w40"];return N("div",{className:"local-evidencehub-rview-gridframe","aria-hidden":"true",children:pe("table",{className:"local-evidencehub-rview-grid",style:{width:`${r}px`},children:[N("colgroup",{children:e.map(l=>N("col",{style:{width:`${J(o,n,l.key)}px`}},l.key))}),N("thead",{children:N("tr",{children:e.map(l=>N("th",{className:l.key===t?"local-evidencehub-rview-fixed":void 0,children:N("span",{className:"local-evidencehub-rview-plain",children:N("span",{className:"local-evidencehub-rview-th-title",children:l.title})})},l.key))})}),N("tbody",{children:Array.from({length:8},(l,u)=>N("tr",{className:"local-evidencehub-rview-sk",children:e.map((a,d)=>N("td",{className:a.key===t?"local-evidencehub-rview-fixed":void 0,children:N("span",{className:"local-evidencehub-rview-skb "+s[(u+d)%3]})},a.key))},u))})]})})};import{jsx as q,jsxs as Ke}from"react/jsx-runtime";var Jr=({labels:e,row:t,single:n,selection:o,renderCard:r})=>{let[s,l]=Yr(!1),u=r(t),a=!n||s,d=o?.selected.has(t.id)??!1;return Ke("article",{className:"local-evidencehub-rview-card"+(d?" local-evidencehub-rview-card--selected":""),role:"listitem","data-record":t.id,children:[Ke("div",{className:"local-evidencehub-rview-card-l1",children:[o?q(Dt,{selection:o,row:t}):null,u.head]}),u.lines,u.fields.length>0?Ke("div",{className:"local-evidencehub-rview-card-more",children:[n?q("button",{type:"button",className:"btn btn-link btn-sm local-evidencehub-rview-linkbtn","aria-expanded":s,onClick:()=>l(!s),children:s?e.less:e.more}):null,a?q("dl",{className:"local-evidencehub-rview-card-list",children:u.fields.map(m=>Ke("div",{className:"local-evidencehub-rview-card-item",children:[q("dt",{children:m.title}),q("dd",{children:m.content})]},m.key))}):null]}):null]})},Zn=({labels:e,rows:t,single:n,selection:o,renderCard:r})=>q("div",{className:"local-evidencehub-rview-cards"+(n?" local-evidencehub-rview-cards--single":""),role:"list",children:t.map(s=>q(Jr,{labels:e,row:s,single:n,selection:o,renderCard:r},s.id))}),eo=({single:e})=>q("div",{className:"local-evidencehub-rview-cards"+(e?" local-evidencehub-rview-cards--single":""),"aria-hidden":"true",children:Array.from({length:e?4:6},(t,n)=>Ke("div",{className:"local-evidencehub-rview-card local-evidencehub-rview-sk",children:[q("span",{className:"local-evidencehub-rview-skb local-evidencehub-rview-skb--w60"}),q("span",{className:"local-evidencehub-rview-skb local-evidencehub-rview-skb--w80"}),q("span",{className:"local-evidencehub-rview-skb local-evidencehub-rview-skb--w60"}),q("span",{className:"local-evidencehub-rview-skb local-evidencehub-rview-skb--w40"})]},n))});import{Fragment as no,jsx as ie,jsxs as Te}from"react/jsx-runtime";var Zr=({labels:e,loaded:t,error:n,problem:o,total:r,filtered:s,cards:l,narrow:u,skeleton:a,children:d,onRetry:m})=>{let c=Te("p",{className:"local-evidencehub-rview-error",role:"alert",children:[o??e.loaderror," ",ie("button",{type:"button",className:"btn btn-sm btn-outline-secondary",onClick:m,children:e.retry})]});return n&&(!t||r===0)?c:t?r===0?Te("div",{className:"local-evidencehub-rview-empty",children:[ie("p",{className:"local-evidencehub-rview-empty-title",children:s?e.nomatch:e.empty}),s?ie("p",{className:"local-evidencehub-rview-empty-text",children:e.nomatchhelp}):null]}):Te("div",{className:"local-evidencehub-rview-dim",children:[n?c:null,d,l?null:ie("p",{className:"local-evidencehub-rview-hint",children:e.scrollhint})]}):Te(no,{children:[l?ie(eo,{single:u}):ie(Xn,{...a}),ie("span",{className:"visually-hidden",role:"status",children:e.loading})]})},to=e=>{let t=Xr(null);return Te(no,{children:[Te("section",{ref:t,className:"local-evidencehub-rview-region","aria-label":e.labels.caption,"aria-busy":e.loading,"data-region":"local-evidencehub-rows",tabIndex:-1,children:[e.loading&&e.loaded?ie("div",{className:"local-evidencehub-rview-progress"}):null,ie(Zr,{...e,onRetry:()=>{t.current?.focus(),e.onRetry()}})]}),e.dock??null]})};import{requireAsync as oo}from"@moodle/lms/core/amd";var ro=async e=>(await oo("core/first"),oo(e)),so=async(e,t,n,o)=>{try{await(await ro("local_evidencehub/drawer")).open(e,t,n,o)}catch(r){try{(await ro("core/notification")).exception(r)}catch{window.console.error(r)}}};import{useRef as es}from"react";import{Fragment as os,jsx as S,jsxs as V}from"react/jsx-runtime";var ts="\u2013",pt=({label:e,value:t,sub:n})=>V("div",{className:"local-evidencehub-rview-tile",children:[S("div",{className:"local-evidencehub-rview-tile-label",children:e}),S("div",{className:"local-evidencehub-rview-tile-value",children:t}),S("div",{className:"local-evidencehub-rview-tile-sub",children:n})]}),io=({label:e,share:t,figure:n,title:o,disabled:r,onPress:s})=>S("li",{className:"local-evidencehub-rview-hitem",children:V("button",{type:"button",className:"local-evidencehub-rview-hrow",title:o,disabled:r,onClick:s,children:[S("span",{className:"local-evidencehub-rview-hrow-label",children:e}),S("span",{className:"local-evidencehub-rview-track","aria-hidden":"true",children:S("span",{className:"local-evidencehub-rview-fill",style:{width:`${Math.round(Math.min(1,Math.max(0,t))*100)}%`}})}),S("span",{className:"local-evidencehub-rview-hrow-n",children:n})]})}),ns=()=>V("div",{"aria-hidden":"true",children:[S("div",{className:"local-evidencehub-rview-band",children:Array.from({length:4},(e,t)=>V("div",{className:"local-evidencehub-rview-tile local-evidencehub-rview-sk",children:[S("span",{className:"local-evidencehub-rview-skb local-evidencehub-rview-skb--w60"}),S("span",{className:"local-evidencehub-rview-skb local-evidencehub-rview-skb--big"}),S("span",{className:"local-evidencehub-rview-skb local-evidencehub-rview-skb--w80"})]},t))}),S("div",{className:"local-evidencehub-rview-dist",children:[0,1].map(e=>V("div",{className:"local-evidencehub-rview-panel local-evidencehub-rview-sk",children:[S("span",{className:"local-evidencehub-rview-skb local-evidencehub-rview-skb--w40"}),S("span",{className:"local-evidencehub-rview-skb"}),S("span",{className:"local-evidencehub-rview-skb"}),S("span",{className:"local-evidencehub-rview-skb"})]},e))})]}),lo=e=>{let{labels:t,summary:n,loading:o,error:r,canfilter:s,chosenstatus:l,onStatus:u,onCompetency:a}=e,d=es(null),m=()=>{d.current?.focus(),e.onRetry()},c;if(n===null&&r)c=V("p",{className:"local-evidencehub-rview-error",role:"alert",children:[t.loaderror," ",S("button",{type:"button",className:"btn btn-sm btn-outline-secondary",onClick:m,children:t.retry})]});else if(n===null)c=V(os,{children:[S(ns,{}),S("span",{className:"visually-hidden",role:"status",children:t.loadband})]});else{let p=n.rate??null,f=n.distribution.filter(v=>v.count>0||String(v.status)===l),h=Math.max(1,...f.map(v=>v.count)),g=Math.max(1,...n.worst.map(v=>v.count));c=V("div",{className:"local-evidencehub-rview-dim",children:[r?V("p",{className:"local-evidencehub-rview-error",role:"alert",children:[t.loaderror," ",S("button",{type:"button",className:"btn btn-sm btn-outline-secondary",onClick:m,children:t.retry})]}):null,V("div",{className:"local-evidencehub-rview-band",children:[S(pt,{label:t.workers,value:M(n.workers),sub:n.hidden>0?U(t.hiddenworkers,M(n.hidden)):t.workerssub}),S(pt,{label:t.ready,value:p===null?ts:M(n.ready),sub:p===null?t.readynone:U(t.readysub,M(Math.round(p*100)))}),S(pt,{label:t.attentiontile,value:M(n.attention),sub:U(t.attentionsub,M(n.pairs))}),S(pt,{label:t.expiring,value:M(n.expiring),sub:t.expiringsub})]}),V("div",{className:"local-evidencehub-rview-dist",children:[V("div",{className:"local-evidencehub-rview-panel",children:[S("div",{className:"local-evidencehub-rview-panel-title",children:S("span",{children:t.bystatus})}),S("ul",{className:"local-evidencehub-rview-hlist",children:f.map(v=>S(io,{label:v.label,share:v.count/h,figure:M(v.count),title:U(t.showpairsof,v.label),disabled:!s,onPress:()=>u(v.status)},v.status))})]}),V("div",{className:"local-evidencehub-rview-panel",children:[S("div",{className:"local-evidencehub-rview-panel-title",children:S("span",{children:t.worst})}),n.worst.length>0?S("ul",{className:"local-evidencehub-rview-hlist",children:n.worst.map(v=>S(io,{label:v.name,share:v.count/g,figure:M(v.count),title:U(t.showpairsof,v.name),disabled:!s,onPress:()=>a(v.competencyid)},v.competencyid))}):S("p",{className:"local-evidencehub-rview-note",children:t.noworst})]})]})]})}return V("section",{ref:d,className:"local-evidencehub-rview-region local-evidencehub-rview-bandregion","aria-label":t.bandlabel,"aria-busy":o,"data-region":"local-evidencehub-band",tabIndex:-1,children:[o&&n!==null?S("div",{className:"local-evidencehub-rview-progress"}):null,c]})};var ao=e=>Object.fromEntries(e.filter(([,t])=>t!=="").map(([t,n])=>[t,[n]])),co=(e,t)=>[...new Set([...Object.keys(e),...Object.keys(t)])].map(n=>[n,t[n]?.[0]??""]).filter(([n,o])=>o!==(e[n]?.[0]??"")),uo=(e,t)=>({catalogue:e.columns.map(n=>({key:n.key,label:n.title,fixed:n.fixed})),shown:e.columns.filter(n=>n.fixed||n.active).map(n=>n.key),sets:e.presets.map(n=>({name:n.name,label:t(n.name),active:n.active})),isDefault:e.usedefault,hasWidths:e.haswidths,onChange:n=>e.columns.filter(o=>!o.fixed&&o.active!==n.includes(o.key)).forEach(o=>e.onColumn(o.key,!o.active)),onSet:n=>e.presets.filter(o=>o.name===n).forEach(o=>e.onPreset(o)),onDefault:e.onDefaultColumns,onResetWidths:e.onResetWidths}),mo=(e,t,n)=>({value:e,automatic:!0,choices:[{value:"table"},{value:"cards"}],links:t,onChange:n});import{useEffect as is,useId as ls,useRef as as,useState as cs}from"react";import{useMemo as rs}from"react";import{jsx as ss}from"react/jsx-runtime";var $=({assets:e,name:t,className:n=""})=>{let o=Object.hasOwn(e.icons,t)?e.icons[t]:null,r=rs(()=>({__html:o??""}),[o]);return o===null?null:ss("span",{className:`local-evidencehub-kit-icon ${n}`.trim(),"aria-hidden":"true",dangerouslySetInnerHTML:r})};import{Fragment as po,jsx as _,jsxs as _t}from"react/jsx-runtime";var us=e=>{let t=Array.from(e.currentTarget.querySelectorAll('[role^="menuitem"]')),n=t.indexOf(document.activeElement),o={ArrowDown:(n+1)%t.length,ArrowUp:(Math.max(n,0)-1+t.length)%t.length,Home:0,End:t.length-1};e.key===" "&&t[n]instanceof HTMLAnchorElement?(e.preventDefault(),t[n].click()):e.key in o&&t.length>0&&(e.preventDefault(),t[o[e.key]].focus())},ds=({assets:e,item:t,kind:n,stop:o,reason:r,onFocus:s,onSelect:l})=>{let u=_t(po,{children:[n==="menuitemcheckbox"?_("span",{className:"local-evidencehub-kit-box","aria-hidden":"true",children:_($,{assets:e,name:"tick"})}):_($,{assets:e,name:t.icon??""}),_("span",{className:"local-evidencehub-kit-menu-label",children:t.label}),t.hint?_t(po,{children:[" ",_("span",{className:"local-evidencehub-kit-menu-hint"+(t.marked?" local-evidencehub-kit-menu-hint--new":""),children:t.hint})]}):null,n==="menuitemradio"?_($,{assets:e,name:"tick",className:"local-evidencehub-kit-tick"}):null]}),a={className:"local-evidencehub-kit-menu-item"+(t.destructive?" local-evidencehub-kit-menu-item--danger":""),role:n,tabIndex:o?0:-1,onFocus:s,onClick:l};return t.href===void 0?_("button",{type:"button","aria-checked":n==="menuitem"?void 0:!!t.checked,"aria-disabled":t.disabled?!0:void 0,"aria-describedby":r,...a,children:u}):_("a",{href:t.href,...a,className:`${a.className} dropdown-item`,children:u})},fo=({assets:e,id:t,label:n,open:o,sections:r,onSelect:s})=>{let l=ls(),u=as(null),[a,d]=cs(null),m=r.flatMap(f=>f.items),c=m.filter(f=>!f.disabled),p=(m.find(f=>f.key===a)??c.find(f=>f.checked)??c[0]??m[0])?.key;return is(()=>{o?u.current?.querySelector('[tabindex="0"]')?.focus():d(null)},[o]),_("div",{className:"local-evidencehub-kit-menu",id:t,role:"menu","aria-label":n,hidden:!o,ref:u,onKeyDown:us,children:r.map((f,h)=>{let g=`${l}-${h}`,v=`${g}-note`;return _t("div",{className:"local-evidencehub-kit-menu-section",role:f.label?"group":"presentation","aria-labelledby":f.label?g:void 0,children:[h>0?_("div",{className:"local-evidencehub-kit-menu-sep",role:"separator"}):null,f.label?_("div",{className:"local-evidencehub-kit-menu-head",id:g,role:"presentation",children:f.label}):null,f.items.map(w=>_(ds,{assets:e,item:w,kind:f.kind,stop:w.key===p,reason:f.note&&w.disabled&&!w.checked?v:void 0,onFocus:()=>d(w.key),onSelect:()=>{w.disabled||s(w)}},w.key)),f.note?_("div",{className:"local-evidencehub-kit-menu-note",id:v,role:"presentation",children:f.note}):null]},g)})})},Ue=({sections:e,onClose:t,...n})=>_(fo,{...n,sections:e.filter(o=>o.items.length>0).map(({label:o,choices:r,note:s,items:l})=>({label:o,kind:r?"menuitemradio":"menuitem",note:s,items:l})),onSelect:o=>{o.onSelect?.(),t()}}),Vt=({groups:e,actions:t=[],...n})=>_(fo,{...n,sections:[...e.map(o=>({...o,kind:"menuitemcheckbox"})),{kind:"menuitem",items:t}].filter(o=>o.items.length>0),onSelect:o=>o.onSelect?.()});import{useRef as vs}from"react";import{useCallback as ms,useEffect as vo,useRef as ps}from"react";var fs=(e,t,n)=>{let o=window.getComputedStyle(e.currentTarget).direction==="rtl";switch(e.key){case"Home":return 0;case"End":return n-1;case"ArrowDown":case(o?"ArrowLeft":"ArrowRight"):return(t+1)%n;case"ArrowUp":case(o?"ArrowRight":"ArrowLeft"):return(Math.max(t,0)-1+n)%n;default:return-1}},ft=(e,t)=>{let n=Array.from(e.currentTarget.querySelectorAll('[role="radio"]')),o=n.length===0?-1:fs(e,n.indexOf(document.activeElement),n.length);o<0||(e.preventDefault(),t(o),n[o].focus())},je=()=>{let e=ps(null);return vo(()=>{let t=document.activeElement;if(e.current&&(t===null||t===document.body)){let n=e.current();e.current=null,n?.focus()}}),vo(()=>{let t=()=>{e.current=null};return document.addEventListener("pointerdown",t,!0),document.addEventListener("keydown",t,!0),()=>{document.removeEventListener("pointerdown",t,!0),document.removeEventListener("keydown",t,!0)}},[]),ms(t=>{e.current=t},[])};var z=(e,t)=>(e??"").split("{$a}").join(t),vt=(e,t)=>(e??"").replace(/\{\$a->(\w+)\}/g,(n,o)=>Object.hasOwn(t,o)?t[o]:n);function H(e){try{return new Intl.NumberFormat(document.documentElement.lang||void 0).format(e)}catch{return String(e)}}var X=e=>e.normalize("NFD").replace(/\p{M}/gu,"").toLocaleLowerCase().trim();import{jsx as $t,jsxs as bo}from"react/jsx-runtime";var Wt=({assets:e,chips:t,onClearAll:n,aside:o,fallback:r})=>{let s=vs(null),l=je(),u=a=>{let d=s.current?.querySelectorAll(".local-evidencehub-kit-chip")??[];return d[Math.min(a,d.length-1)]??r?.()??null};return bo("div",{className:"local-evidencehub-kit-chips","data-region":"local-evidencehub-kit-chips",hidden:t.length===0&&!o,ref:s,children:[t.map((a,d)=>bo("button",{type:"button",className:"local-evidencehub-kit-chip","aria-label":z(e.strings.removefilter,a.text),onClick:()=>{l(()=>u(d)),a.onRemove()},children:[$t("span",{className:"local-evidencehub-kit-chip-text",children:a.text}),$t($,{assets:e,name:"remove"})]},a.key)),t.length>1?$t("button",{type:"button",className:"local-evidencehub-kit-clearall",onClick:()=>{l(()=>u(0)),n()},children:e.strings.clearall}):null,o]})};import{jsx as ho}from"react/jsx-runtime";var fe=({value:e,loud:t=!1})=>e===void 0?null:t?ho("span",{className:"local-evidencehub-kit-badge","aria-hidden":"true",hidden:e===0,children:H(e)}):ho("small",{className:"local-evidencehub-kit-counter",children:H(e)});import{useCallback as zs,useEffect as qo,useLayoutEffect as jo,useRef as ht,useState as zo}from"react";import{createPortal as Qs}from"react-dom";var Gt=(e,t)=>e.map((n,o)=>({key:`link-${o}`,label:n.label,icon:n.icon??t,href:n.href})),go=({strings:e},t)=>{let n=(o,r)=>({label:o,choices:!0,note:r?.choices.find(s=>s.unavailable)?.unavailable,items:(r?.choices??[]).map(s=>({key:`${o}-${s.value}`,label:s.label,icon:s.icon,checked:s.value===r?.value,disabled:!!s.unavailable,onSelect:()=>r?.onChange(s.value)}))});return[n(e.groupby,t.group),n(e.sortby,t.sort)]},Kt=({strings:e},t)=>{let n={auto:e.viewauto,table:e.table,cards:e.cards,list:e.list};return[...t.automatic?[{value:"auto",hint:e.viewautohint}]:[],...t.choices].map(r=>({...r,label:r.label??n[r.value]??r.value,icon:r.icon??r.value}))},wo=(e,t)=>{let n=[],o=[];return Kt(e,t).forEach(r=>(r.separated?o:n).push({key:`view-${r.value}`,label:r.label,icon:r.icon,hint:r.hint,checked:r.value===t.value,onSelect:()=>t.onChange(r.value)})),[{choices:!0,items:n},{choices:!0,items:o},{items:Gt(t.links??[],"table")}]},yo=({strings:e},t)=>{let{limit:n}=t,o=new Set(t.shown),r=t.catalogue.filter(a=>!a.fixed&&o.has(a.key)).length,s=n!==void 0&&r>=n.most,l=r<=(n?.least??0),u=a=>t.onChange(t.catalogue.filter(d=>d.fixed||(d.key===a?!o.has(a):o.has(d.key))).map(d=>d.key));return[{label:e.columnsets,items:(t.sets??[]).map(a=>({key:`set-${a.name}`,label:a.label,checked:a.active,onSelect:()=>{a.active||t.onSet?.(a.name)}}))},{note:s?n.note:void 0,items:t.catalogue.map(a=>({key:`column-${a.key}`,label:a.label,hint:a.hint??(a.fixed&&e.alwaysshown||a.isnew&&e.new||void 0),marked:a.isnew&&!a.hint&&!a.fixed,checked:a.fixed||o.has(a.key),disabled:a.fixed||(o.has(a.key)?l:s),onSelect:()=>u(a.key)}))}]},ko=({strings:e},t)=>[{key:"default",label:e.defaultcolumns,icon:"columns",disabled:t.isDefault,onSelect:t.onDefault},...t.onResetWidths?[{key:"widths",label:e.resetwidths,icon:"reset",disabled:!t.hasWidths,onSelect:t.onResetWidths}]:[]];var le=(e,t)=>{if(!e)return{};let n=()=>e(t),o=()=>e(null);return{onPointerEnter:r=>{(r.pointerType==="mouse"||r.pointerType==="pen")&&n()},onPointerLeave:o,onFocus:n,onBlur:o}};import{jsx as Ut,jsxs as bs}from"react/jsx-runtime";var Oe=({assets:e,icon:t,label:n,tip:o,chevron:r=!1,badge:s,pressed:l,popup:u,expanded:a,controls:d,held:m=!1,preview:c,onClick:p,onKeyDown:f,ref:h})=>bs("button",{type:"button",className:"local-evidencehub-kit-iconbtn","aria-label":n,"data-local-evidencehub-kit-tip":o??n,"aria-pressed":l,"aria-haspopup":u,"aria-expanded":a,"aria-controls":d,"aria-disabled":m||void 0,ref:h,onClick:m?void 0:p,onKeyDown:m?void 0:f,...c?le(c.onPreview,c.criterion):{},children:[Ut($,{assets:e,name:t}),r?Ut($,{assets:e,name:"chevron",className:"local-evidencehub-kit-chevron"}):null,Ut(fe,{value:s,loud:!0})]});import{jsx as Fe,jsxs as Ro}from"react/jsx-runtime";var Eo=({id:e,assets:t,favourites:n,organise:o,columns:r,view:s,downloads:l,downloadsHeld:u,inforce:a,filters:d,onPreview:m,layer:c,setLayer:p,closeLayer:f})=>{let{strings:h}=t,g=l.length>0||u;if(a===null&&!g&&![n,o,r,s].some(Boolean))return null;let v=(C,E,W)=>{let D=W!==void 0;return Ro("span",{className:"local-evidencehub-kit-anchor",children:[Fe(Oe,{assets:t,...E,chevron:D,popup:D?"menu":"dialog",expanded:c===C&&!E.held,controls:`${e}-${C}`,onClick:()=>p(c===C?null:C),onKeyDown:j=>{D&&(j.key==="ArrowDown"||j.key==="ArrowUp")&&(j.preventDefault(),p(C))},ref:C==="filters"?d:void 0}),W]})},w=(C,E)=>({assets:t,id:`${e}-${C}`,label:E,open:c===C}),R=s?Kt(t,s):[];return Ro("div",{className:"local-evidencehub-kit-capsule",children:[n?Fe(Oe,{assets:t,icon:n.pressed?"staron":"star",label:n.count===void 0?h.favourites:z(h.favouritescount,H(n.count)),tip:h.favourites,pressed:n.pressed,preview:{criterion:{kind:"favourites"},onPreview:m},onClick:n.onToggle}):null,a===null?null:v("filters",{icon:"filter",label:a>0?z(h.filtersinforce,H(a)):h.filters,badge:a}),o?v("organise",{icon:"organise",label:h.organise},Fe(Ue,{...w("organise",h.organise),sections:go(t,o),onClose:f})):null,r?v("columns",{icon:"columns",label:h.columns},Fe(Vt,{...w("columns",h.columns),groups:yo(t,r),actions:ko(t,r)})):null,s?v("view",{icon:(R.find(C=>C.value===s.value)??R[0])?.icon??"list",label:h.view},Fe(Ue,{...w("view",h.view),sections:wo(t,s),onClose:f})):null,g?v("download",{icon:"download",label:h.download,held:u},Fe(Ue,{...w("download",h.download),open:c==="download"&&!u,sections:[{items:Gt(l,"download")}],onClose:f})):null]})};import{useEffect as hs,useId as gs,useRef as So,useState as Co}from"react";import{Fragment as Es,jsx as A,jsxs as oe}from"react/jsx-runtime";var ws=8,jt=50,qt=(e,t,n)=>{let o={...e,[t]:n};return n.length===0&&delete o[t],o},xo=(e,t,n)=>t.includes(n)?t.filter(o=>o!==n):e.kind==="single"?[n]:[...t,n],ys=({assets:e,facet:t,shown:n,chosen:o,headid:r,onChoose:s,onPreview:l})=>{let{strings:u}=e,[a,d]=Co(""),[m,c]=Co(""),p=So(null),f=je(),h=(t.groupings??[]).length>1?t.groupings??[]:[],g=h.find(E=>E.id===m)?.options??null,v=X(a),w=n.filter(E=>o.includes(E.value)),R=n.filter(E=>!o.includes(E.value)&&X(E.label).includes(v)&&(g===null||g.includes(E.value))),C=z(t.find?.label??u.searchoptions,H(t.total??t.options.length));return oe(Es,{children:[oe("div",{className:"local-evidencehub-kit-fpanel-find",children:[A("input",{ref:p,type:"search",className:"form-control form-control-sm",placeholder:C,"aria-label":C,autoComplete:"off",value:a,onChange:E=>d(E.target.value)}),h.length>0?oe("select",{className:"form-select form-select-sm","aria-label":u.grouping,value:m,onChange:E=>c(E.target.value),children:[A("option",{value:"",children:u.allgroupings}),h.map(E=>A("option",{value:E.id,children:E.name},E.id))]}):null]}),oe("div",{className:"local-evidencehub-kit-fpanel-list",role:"group","aria-labelledby":r,children:[[...w,...R.slice(0,jt)].map(E=>oe("button",{type:"button",className:"local-evidencehub-kit-fpanel-row","aria-pressed":o.includes(E.value),onClick:()=>{f(()=>p.current),s(xo(t,o,E.value))},...le(l,{kind:"facet",facet:t.key,value:E.value}),children:[A("span",{className:"local-evidencehub-kit-box","aria-hidden":"true",children:A($,{assets:e,name:"tick"})}),A("span",{className:"local-evidencehub-kit-fpanel-label",children:E.label})," ",A(fe,{value:E.count})]},E.value)),R.length>jt?A("p",{className:"local-evidencehub-kit-note",children:z(h.length>0?u.moregrouping:u.more,H(R.length-jt))}):null,w.length+R.length===0?A("p",{className:"local-evidencehub-kit-note",children:t.find?.nomatch??u.nomatch}):null]})]})},ks=({assets:e,facet:t,shown:n,chosen:o,headid:r,onChoose:s,onPreview:l})=>{let u=t.kind==="single",a=u?[{value:"",label:e.strings.any},...n]:n,d=o[0]??"",m=n.some(p=>p.value===d)?d:"",c=p=>{s(u?p===""?[]:[p]:xo(t,o,p))};return A("div",{className:"local-evidencehub-kit-fpanel-opts",role:u?"radiogroup":"group","aria-labelledby":r,onKeyDown:u?p=>ft(p,f=>c(a[f].value)):void 0,children:a.map(p=>oe("button",{type:"button",className:"local-evidencehub-kit-fpanel-opt",onClick:()=>c(p.value),...p.value===""?{}:le(l,{kind:"facet",facet:t.key,value:p.value}),...u?{role:"radio","aria-checked":p.value===d,tabIndex:p.value===m?0:-1}:{"aria-pressed":o.includes(p.value)},children:[A("span",{className:"local-evidencehub-kit-fpanel-label",children:p.label})," ",A(fe,{value:p.count})]},p.value))})},Rs=({assets:e,facet:t,chosen:n,onChoose:o,onPreview:r})=>{let s=gs(),l=t.options.filter(a=>a.count!==0||n.includes(a.value)),u=t.options.length>ws?ys:ks;return l.length===0?null:oe("div",{className:"local-evidencehub-kit-fpanel-group",children:[A("div",{className:"local-evidencehub-kit-fpanel-head",id:s,children:t.label}),A(u,{assets:e,facet:t,shown:l,chosen:n,headid:s,onChoose:o,onPreview:r}),t.note?A("p",{className:"local-evidencehub-kit-note",children:t.note}):null]})},zt=({assets:e,id:t,open:n,sheet:o=!1,restored:r=!1,facets:s,values:l,total:u,note:a,onChange:d,onClear:m,onShow:c,onPreview:p})=>{let{strings:f}=e,h=So(null),g=je(),v=s.some(w=>w.options.some(R=>R.count!==void 0));return hs(()=>{n&&!r&&h.current?.focus()},[n,o]),oe("div",{className:"local-evidencehub-kit-fpanel"+(o?" local-evidencehub-kit-fpanel--sheet":""),id:t,role:"dialog","aria-label":f.filters,tabIndex:-1,hidden:!n,ref:h,children:[oe("div",{className:"local-evidencehub-kit-fpanel-body",children:[s.map(w=>A(Rs,{assets:e,facet:w,chosen:l[w.key]??[],onChoose:R=>{g(()=>h.current),d(qt(l,w.key,R))},onPreview:p},w.key)),a?A("div",{className:"local-evidencehub-kit-note",children:a}):null]}),oe("div",{className:"local-evidencehub-kit-fpanel-foot",children:[A("button",{type:"button",className:"btn btn-sm btn-outline-secondary",onClick:m,children:f.clearfilters}),A("button",{type:"button",className:"btn btn-sm btn-primary",onClick:c,children:u!==null&&v?z(f.showcount,H(u)):f.show})]})]})};import{useEffect as Ts,useRef as Os}from"react";import{useEffect as bt,useRef as Oo}from"react";var Cs=5,Ss=8,xs=5,No=(e,t)=>{let n=e.indexOf(t);if(n<0)return-1;for(;n>=0;){if(n===0||!/[\p{L}\p{N}]/u.test(e.charAt(n-1)))return 0;n=e.indexOf(t,n+1)}return 1},Ns=({label:e,group:t=""},n)=>{let o=[No(X(e),n),No(X(t),n)];return[o[0]===0,o[1]===0,o[0]===1,o[1]===1].indexOf(!0)},Po=(e,t,n)=>e.map(o=>({suggestion:o,rank:Ns(o,t)})).filter(({rank:o})=>o>=0).sort((o,r)=>o.rank-r.rank||(r.suggestion.count??-1)-(o.suggestion.count??-1)).slice(0,n).map(({suggestion:o})=>o),Lo=({filters:e,items:t=[]},n,o)=>{let r=X(n),s=e.filter(({count:l})=>l!==0);return r.length<Math.max(o,1)?{filters:s.sort((l,u)=>(u.count??-1)-(l.count??-1)).slice(0,Cs),items:[]}:{filters:Po(s,r,Ss),items:Po(t,r,xs)}},Mo=(e,t)=>{let n=X(t),o=Array.from(e).flatMap((a,d)=>(X(a)||(a.trim()===""?" ":"")).split("").map(m=>({folded:m,place:d}))),r=n===""?-1:o.map(({folded:a})=>a).join("").indexOf(n);if(r<0)return[e,"",""];let s=Array.from(e),l=o[r].place,u=o[r+n.length-1].place+1;return[s.slice(0,l).join(""),s.slice(l,u).join(""),s.slice(u).join("")]};import{Fragment as To,jsx as Ae,jsxs as qe}from"react/jsx-runtime";var Ps=({id:e,suggestion:t,typed:n,active:o,onChoose:r,criterion:s,onPreview:l})=>{let{label:u,group:a,count:d}=t,[m,c,p]=Mo(u,n),f=Oo(null);return bt(()=>{o&&f.current?.scrollIntoView?.({block:"nearest"})},[o]),qe("div",{className:"local-evidencehub-kit-suggest-option",id:e,role:"option","aria-selected":o,ref:f,onClick:r,...le(l,s),children:[qe("span",{className:"local-evidencehub-kit-suggest-label",title:u,children:[m,c===""?null:Ae("mark",{className:"local-evidencehub-kit-suggest-mark",children:c}),p]}),a?qe(To,{children:[" ",Ae("span",{className:"local-evidencehub-kit-suggest-group",children:a})]}):null,d===void 0?null:qe(To,{children:[" ",Ae("span",{className:"local-evidencehub-kit-suggest-count",children:H(d)})]})]})},Ls=(e,t)=>{let n=Oo(t);bt(()=>{n.current=t}),bt(()=>n.current?.(e),[JSON.stringify(e)]),bt(()=>()=>n.current?.(null),[])},Fo=({assets:e,id:t,label:n,offer:o,itemsLabel:r,typed:s,active:l,onChoose:u,onPreview:a})=>{let d=[{name:"filters",kind:"filter",head:s===""?e.strings.startfilter:e.strings.filters,from:0,list:o.filters},{name:"items",kind:"item",head:r,from:o.filters.length,list:o.items}].filter(({list:c})=>c.length>0),m=d.flatMap(({kind:c,list:p})=>p.map(({key:f})=>({kind:c,key:f})));return Ls(m[l]??null,a),Ae("div",{className:"local-evidencehub-kit-suggest",id:t,role:"listbox","aria-label":n,onMouseDown:c=>c.preventDefault(),children:d.map(({name:c,head:p,from:f,list:h})=>qe("div",{role:"group","aria-labelledby":`${t}-${c}`,children:[Ae("div",{className:"local-evidencehub-kit-menu-head",id:`${t}-${c}`,role:"presentation",children:p}),h.map((g,v)=>Ae(Ps,{id:`${t}-${f+v}`,suggestion:g,typed:s,active:f+v===l,onChoose:()=>u(f+v),criterion:m[f+v],onPreview:a},g.key))]},c))})};import{useEffect as Ao,useState as Io}from"react";var Ms={filters:[],items:[]},Bo=({value:e,min:t,suggestions:n,onChange:o},r,s)=>{let[l,u]=Io(!0),[a,d]=Io(-1),m=n&&r?Lo(n,e,t):Ms,c=m.filters.length+m.items.length,p=l&&c>0,f=p&&a<c?a:-1;Ao(()=>{u(!0),d(-1)},[r]),Ao(()=>d(-1),[e]);let h=g=>{let v=m.filters[g],w=m.items[g-m.filters.length];d(-1),v?(e!==""&&o(""),n?.onFilter(v.key)):w&&(s(),n?.onItem?.(w.key))};return{offer:m,listed:p,active:f,typed:X(e).length<Math.max(t,1)?"":e,show:()=>u(!0),hide:()=>{u(!1),d(-1)},choose:h,keys:g=>{c!==0&&(g.key==="ArrowDown"?(g.preventDefault(),u(!0),d(p?(f+1)%c:0)):g.key==="ArrowUp"&&p?(g.preventDefault(),d(Math.max(f-1,-1))):(g.key==="Enter"||g.key===" ")&&f>=0&&(g.preventDefault(),h(f)))}}};import{Fragment as Fs,jsx as ge,jsxs as Ho}from"react/jsx-runtime";var Qt=({assets:e,id:t,search:n,open:o,narrow:r=!1,onOpen:s,onEscape:l,onClose:u,onLeave:a,onReturn:d,onPreview:m,button:c,input:p})=>{let f=Os(o),{offer:h,listed:g,active:v,typed:w,show:R,hide:C,choose:E,keys:W}=Bo(n,o,u);if(Ts(()=>{o&&!f.current&&p.current?.focus(),f.current=o},[o,p]),!o)return ge(Oe,{assets:e,icon:"search",label:n.placeholder,onClick:s,ref:c});let D=n.suggestions?{role:"combobox ","aria-autocomplete":"list","aria-expanded":g,"aria-controls":t,"aria-activedescendant":v>=0?`${t}-${v}`:void 0}:{},j=Ho("span",{className:"local-evidencehub-kit-search-field",onFocus:d,onBlur:O=>{O.currentTarget.contains(O.relatedTarget)||(C(),a(O.relatedTarget))},children:[n.busy&&n.value.trim().length>=n.min?ge("span",{className:"local-evidencehub-kit-spin","aria-hidden":"true"}):ge($,{assets:e,name:"search"}),ge("input",{ref:p,type:"search",className:"local-evidencehub-kit-search-input","aria-label":n.placeholder,placeholder:r&&n.short?n.short:n.placeholder,autoComplete:"off",...D,value:n.value,onClick:R,onChange:O=>{R(),n.onChange(O.target.value)},onKeyDown:O=>{W(O),O.key==="Escape"&&(O.preventDefault(),l())}}),n.value!==""?ge("button",{type:"button",className:"local-evidencehub-kit-eraser","aria-label":e.strings.cleartext,"data-local-evidencehub-kit-tip":e.strings.cleartext,onMouseDown:O=>O.preventDefault(),onClick:()=>{n.onChange(""),R(),p.current?.focus()},children:ge($,{assets:e,name:"eraser"})}):null]});return Ho(Fs,{children:[j,g?ge(Fo,{assets:e,id:t,label:n.placeholder,offer:h,itemsLabel:n.suggestions?.itemsLabel,typed:w,active:v,onChoose:E,onPreview:m}):null]})};import{useCallback as As,useEffect as Is,useLayoutEffect as Bs,useRef as Hs,useState as Ds}from"react";import{jsx as Yt,jsxs as Do}from"react/jsx-runtime";var _s=e=>{let t=e?.querySelector('[aria-checked="true"]');if(!e||!t||t.offsetWidth===0)return null;let n=window.getComputedStyle(e).direction==="rtl"?t.offsetLeft+t.offsetWidth-e.clientWidth:t.offsetLeft;return{width:t.offsetWidth,height:t.offsetHeight,transform:`translate(${n}px, ${t.offsetTop}px)`}},ze=({label:e,value:t,cells:n,onChange:o,onPreview:r})=>{let s=Hs(null),[l,u]=Ds(null),a=n.filter(c=>c.count!==0||c.value===t),d=a.some(c=>c.value===t)?t:a[0]?.value,m=As(()=>{let c=_s(s.current);u(p=>JSON.stringify(p)===JSON.stringify(c)?p:c)},[]);return Bs(m),Is(()=>{if(!s.current||typeof ResizeObserver>"u")return;let c=new ResizeObserver(m);return c.observe(s.current),()=>c.disconnect()},[m]),Do("div",{className:"local-evidencehub-kit-root local-evidencehub-kit-seg"+(l?" local-evidencehub-kit-seg--thumb":""),role:"radiogroup","aria-label":e,ref:s,onKeyDown:c=>ft(c,p=>o(a[p].value)),children:[l?Yt("span",{className:"local-evidencehub-kit-seg-thumb","aria-hidden":"true",style:l}):null,a.map(c=>Do("button",{type:"button",className:"local-evidencehub-kit-seg-cell",role:"radio","aria-checked":c.value===t,tabIndex:c.value===d?0:-1,onClick:()=>o(c.value),...le(r,{kind:"scope",value:c.value}),children:[Yt("span",{children:c.label})," ",Yt(fe,{value:c.count})]},c.value))]})};import{useCallback as Jt,useEffect as Vs,useState as _o}from"react";var Vo=(e,t,n=null)=>{let[o,r]=_o(n),[s,l]=_o(n!==null),u=o===null?null:`${e}-${o}`,a=Jt(c=>{l(!1),r(c)},[]),d=Jt(()=>u===null?null:t.current?.querySelector(`[aria-controls="${CSS.escape(u)}"]`)??null,[u,t]),m=Jt(()=>{d()?.focus(),a(null)},[d,a]);return Vs(()=>{if(u===null)return;let c=f=>{let h=f.target;if(s&&f.type==="focusin"){l(!document.getElementById(u)?.contains(h));return}!document.getElementById(u)?.contains(h)&&!d()?.contains(h)&&a(null)},p=f=>{f.key==="Escape"&&!f.defaultPrevented&&(f.preventDefault(),m())};return document.addEventListener("pointerdown",c,!0),document.addEventListener("focusin",c,!0),document.addEventListener("keydown",p),()=>{document.removeEventListener("pointerdown",c,!0),document.removeEventListener("focusin",c,!0),document.removeEventListener("keydown",p)}},[u,s,d,a,m]),{layer:o,setLayer:a,closeLayer:m,restored:s}};import{useCallback as Go,useEffect as en,useRef as tn,useState as Gs}from"react";import{useCallback as Wo,useEffect as $s,useRef as Xt}from"react";var $o=e=>{let t=window.M?.util;t?.js_pending(e);let n=!0;return()=>{n&&(n=!1,t?.js_complete(e))}};var Ws=400,Zt=e=>{let t=Xt(!1),n=Xt(null),o=Xt(null),r=Wo(()=>{n.current=null,o.current?.(),o.current=null},[]),s=Wo(l=>{if(!t.current){l();return}n.current=l,o.current??=$o(e)},[e]);return $s(()=>{let l=0,u=()=>{window.clearTimeout(l),t.current=!1,n.current?.(),r()},a=()=>{window.clearTimeout(l),t.current=!0},d=()=>{window.clearTimeout(l),l=window.setTimeout(u,Ws)},m=c=>{c.key==="Tab"&&u()};return document.addEventListener("pointerdown",a,!0),document.addEventListener("pointerup",d,!0),document.addEventListener("click",u,!0),document.addEventListener("contextmenu",u,!0),document.addEventListener("pointercancel",u,!0),document.addEventListener("keydown",m,!0),()=>{document.removeEventListener("pointerdown",a,!0),document.removeEventListener("pointerup",d,!0),document.removeEventListener("click",u,!0),document.removeEventListener("contextmenu",u,!0),document.removeEventListener("pointercancel",u,!0),document.removeEventListener("keydown",m,!0),window.clearTimeout(l),t.current=!1,r()}},[r]),{afterPress:s,forget:r}};var Ks=e=>{let t=e?.getBoundingClientRect();return t!==void 0&&t.width>0&&t.bottom>0&&t.top<window.innerHeight},Us=()=>{let e=document.activeElement;return e instanceof HTMLElement&&(e.isContentEditable||e.matches("input, textarea, select"))},Ko=(e,t,n)=>{let o=tn(null),r=tn(null),s=tn(!1),[l,u]=Gs(!1),{afterPress:a,forget:d}=Zt("local-evidencehub-kit-fold"),m=t!==void 0,c=m&&l,p=Go(()=>a(()=>u(!1)),[a]),f=Go(()=>{d(),n(),u(!0),r.current?.focus()},[d,n]),h=()=>{d(),s.current=!0,u(!1)},g=()=>{d(),u(!1)};return en(()=>{s.current&&(s.current=!1,o.current?.focus())},[l]),en(()=>{if(!m)return;let R=C=>{C.key!=="/"||C.ctrlKey||C.metaKey||C.altKey||C.defaultPrevented||Us()||!Ks(e.current)||(C.preventDefault(),f())};return document.addEventListener("keydown",R),()=>document.removeEventListener("keydown",R)},[m,f,e]),en(()=>{if(!c)return;let R=C=>{e.current?.contains(C.target)||p()};return document.addEventListener("pointerdown",R,!0),()=>document.removeEventListener("pointerdown",R,!0)},[c,p,e]),{searching:c,openSearch:f,closeSearch:h,dropSearch:g,leaveSearch:R=>{(t===""||R!==null&&!e.current?.contains(R))&&p()},keepSearch:d,escape:R=>{R.key==="Escape"&&!R.defaultPrevented&&c&&(R.preventDefault(),h())},button:o,input:r}};import{useEffect as js,useState as qs}from"react";var Uo=()=>{let[e,t]=qs(!1);return js(()=>{let n=o=>{(o.key==="Escape"||o.key==="Tab")&&t(o.key==="Escape")};return document.addEventListener("keydown",n,!0),()=>document.removeEventListener("keydown",n,!0)},[]),{off:e,pointed:({target:n,relatedTarget:o})=>{let r=n instanceof Element?n.closest("[data-local-evidencehub-kit-tip]"):null;r&&!(o instanceof Node&&r.contains(o))&&t(!1)}}};import{Fragment as ri,jsx as Z,jsxs as gt}from"react/jsx-runtime";var nn=576,Ys=16,Js=e=>{let t=Array.from(e.children).filter(n=>n.matches(".local-evidencehub-kit-seg, .local-evidencehub-kit-bar-controls"));return t.length<2?0:t.reduce((n,o)=>n+o.getBoundingClientRect().width,Ys)},Xs=(e,t)=>{let[n,o]=zo(!1),r=ht(nn);return jo(()=>{let s=e.current;if(t===void 0&&s&&!n&&!s.matches(".local-evidencehub-kit-bar--searching")){r.current=Math.max(r.current,Js(s));let{width:l}=s.getBoundingClientRect();o(l>0&&l<r.current)}}),jo(()=>{let s=e.current;if(t!==void 0||!s)return;let l=()=>{let a=s.getBoundingClientRect().width;a>0&&o(a<r.current)};if(l(),typeof ResizeObserver>"u")return;let u=new ResizeObserver(l);return u.observe(s),()=>u.disconnect()},[e,t]),t??n},Zs=()=>{let[e,t]=zo(()=>window.innerWidth<nn);return qo(()=>{let n=()=>t(window.innerWidth<nn);return window.addEventListener("resize",n),()=>window.removeEventListener("resize",n)},[]),e},ei=({assets:e,count:t,words:n,narrow:o})=>{let{total:r,text:s,spoken:l,silent:u}=t,a=r===1&&n.thingsOne?n.thingsOne:n.things,d=s??(r===null?"":vt(e.strings.count,{count:H(r),things:a})),m=o&&s===void 0&&r!==null?H(r):d,c=l??d;return Z("span",{className:"local-evidencehub-kit-bar-count","data-region":"local-evidencehub-kit-total","aria-live":u?void 0:"polite",children:m===c?m:gt(ri,{children:[Z("span",{"aria-hidden":"true",children:m}),Z("span",{className:"visually-hidden",children:c})]})})},ti=({assets:e,facets:t=[],values:n,onFacets:o,extraChips:r=[]})=>[...t.flatMap(s=>(n[s.key]??[]).map(l=>({key:JSON.stringify([s.key,l]),text:vt(e.strings.facetchip,{facet:s.label,value:s.options.find(u=>u.value===l)?.label??l}),onRemove:()=>o(qt(n,s.key,n[s.key].filter(u=>u!==l)))}))),...r.map(s=>({...s,key:`extra-${s.key}`}))],ni=({assets:e,favourites:t})=>t?.pressed?[{key:"favourites",text:e.strings.favourites,onRemove:t.onToggle}]:[],oi=({assets:e,search:t})=>{let n=t?.value.trim()??"";return t&&n!==""&&n.length>=t.min?[{key:"search",text:z(e.strings.searchchip,n),onRemove:()=>t.onChange("")}]:[]},wt=e=>{let{id:t,assets:n,count:o,onFacets:r,onPanel:s,onPreview:l,scope:u,favourites:a,facets:d=[],search:m}=e,c=ht(null),p=ht(null),f=Xs(c,e.narrow),h=Zs(),g=d.length>0||!!e.panelNote,{layer:v,setLayer:w,closeLayer:R,restored:C}=Vo(t,c,e.panelOpen&&g?"filters":null),E=v==="filters",W=Uo(),{searching:D,openSearch:j,closeSearch:O,dropSearch:b,leaveSearch:k,keepSearch:F,escape:G,button:I,input:Re}=Ko(c,m?.value,zs(()=>w(null),[w])),Be=ht(E);qo(()=>{Be.current!==E&&(Be.current=E,s?.(E))},[E,s]);let ae=ti(e),ce=[...ni(e),...ae,...D?[]:oi(e)],He=f&&h&&E,Ee=g?Z(zt,{assets:n,id:`${t}-filters`,open:E,sheet:He,restored:C,facets:d,values:e.values,total:o.total,note:e.panelNote,onChange:r,onClear:()=>e.onClearFilters?e.onClearFilters():r({}),onShow:R,onPreview:l}):null;return gt("div",{className:"local-evidencehub-kit-bar"+(f?" local-evidencehub-kit-bar--narrow":"")+(D?" local-evidencehub-kit-bar--searching":"")+(W.off?" local-evidencehub-kit-bar--quiet":""),id:t,"data-region":"local-evidencehub-kit-bar",role:"group","aria-label":e.label,ref:c,onKeyDown:v===null?G:void 0,onPointerOver:W.pointed,children:[u?Z(ze,{...u,onPreview:l}):null,Z("span",{className:"local-evidencehub-kit-bar-spacer"}),gt("div",{className:"local-evidencehub-kit-bar-controls",children:[gt("div",{className:"local-evidencehub-kit-bar-cluster",children:[Z(ei,{assets:n,count:o,words:e.words,narrow:f}),Z(Eo,{id:t,assets:n,favourites:a,organise:e.organise,columns:e.columns,view:e.view,downloads:e.downloads??[],downloadsHeld:e.downloadsHeld??!1,inforce:g?ae.length:null,filters:p,onPreview:l,layer:v,setLayer:w,closeLayer:R})]}),m?Z("div",{className:"local-evidencehub-kit-capsule local-evidencehub-kit-search",children:Z(Qt,{assets:n,id:`${t}-suggestions`,search:m,open:D,narrow:f,onOpen:j,onEscape:O,onClose:b,onLeave:k,onReturn:F,onPreview:l,button:I,input:Re})}):null,He?Qs(Ee,c.current?.closest(".modal, dialog")??document.body):Ee]}),Z(Wt,{assets:n,chips:ce,onClearAll:e.onClearAll,aside:e.aside,fallback:()=>I.current??Re.current??p.current})]})};import{createRoot as ic}from"react-dom/client";import{jsx as cc}from"react/jsx-runtime";var on="validity:status",yt="competency:competency",Qo="user:cohort",Yo=e=>e.facet!==""&&e.options.length>0,Jo=e=>{try{let t=JSON.parse(e.values||"{}");return t!==null&&typeof t=="object"?t:{}}catch{return{}}},Xo=e=>e.reduce((t,n)=>({...t,...Jo(n)}),{}),Qe=e=>{if(!e.applied||e.facet==="")return"";let t=Jo(e),n=t[`${e.name}_value`];return n==null||Number(t[`${e.name}_operator`]??0)!==1?"":String(n)},kt=(e,t)=>e.map(n=>t===void 0||n.name===t.name?{...n,applied:!1,values:"{}"}:n),rn=(e,t,n)=>e.map(o=>o.name===t.name?{...o,applied:n!=="",values:JSON.stringify({[`${o.name}_operator`]:n===""?0:1,[`${o.name}_value`]:n})}:o),Zo=e=>{let t=Qe(e);return t===""?"":e.options.find(n=>n.value===t)?.label??""};import{Fragment as er,jsx as Ye,jsxs as sn}from"react/jsx-runtime";var si=(e,t)=>{switch(t){case"validity":return e.presetvalidity;case"evidence":return e.presetevidence;default:return t}},ii=(e,t)=>{switch(t){case Qo:return{label:e.searchcohorts,nomatch:e.nocohortmatch};case yt:return{label:e.searchcompetencies,nomatch:e.nocompetencymatch};default:return}},li=(e,t)=>({key:t.name,label:t.title,kind:"single",options:t.options.map(n=>n.count<0?{value:n.value,label:n.label}:n),find:ii(e,t.name)}),ai=(e,t)=>t==="all"?`${e}&scope=all`:e,ci=(e,t,n,o)=>{let r=new URLSearchParams({scope:e});return t!==""&&r.set("search",t),n!==""&&(r.set("sort",n),r.set("dir",o==="desc"?"desc":"asc")),r.toString()},ui=({labels:e,suspended:t,onAccounts:n})=>sn("div",{className:"local-evidencehub-accounts","data-region":"local-evidencehub-accounts",children:[Ye("div",{className:"local-evidencehub-accounts-head",children:e.accounts}),Ye(ze,{label:e.accounts,value:t?"all":"active",cells:[{value:"active",label:e.activeonly},{value:"all",label:e.includesuspended}],onChange:o=>{o==="all"!==t&&n(o==="all")}})]}),tr=e=>{let{labels:t,assets:n,filters:o,summary:r}=e,s=o.filter(Yo),l=ao(s.map(c=>[c.name,Zo(c)===""?"":Qe(c)])),u=o.filter(c=>c.applied&&!l[c.name]).map(c=>({key:c.name,text:c.title,onRemove:()=>e.onRemoveFilter(c)})),a=ci(e.scope,e.appliedsearch,e.sort,e.direction),d=e.downloadable&&e.downloadurl!==""?e.formats.map(c=>({label:c.label,href:`${e.downloadurl}&${a}&download=${encodeURIComponent(c.value)}`})):[],m=[{label:t.coretable,href:e.tableurl}];return e.matrixurl!==""&&m.unshift({label:t.matrix,href:ai(e.matrixurl,e.scope),icon:"matrix"}),Ye(wt,{id:"local-evidencehub-hubbar",label:t.bar,assets:n,words:{things:t.things,thingsOne:t.thing},narrow:e.narrow,count:{total:e.total},scope:{label:t.scope,value:e.scope,cells:[{value:"attention",label:t.attention,count:r?.attention},{value:"all",label:t.all,count:r?.pairs}],onChange:e.onScope},facets:s.map(c=>li(t,c)),values:l,onFacets:c=>co(l,c).forEach(([p,f])=>{let h=o.find(g=>g.name===p);h&&f===""?e.onRemoveFilter(h):h&&e.onFilter(h,f)}),panelNote:sn(er,{children:[Ye(ui,{labels:t,suspended:e.suspended,onAccounts:e.onAccounts}),s.length<o.length?sn(er,{children:[t.morefiltershelp," ",Ye("a",{href:e.tableurl,children:t.morefilters})]}):null]}),extraChips:u,columns:uo(e,c=>si(t,c)),view:mo(e.view,m,e.onView),downloads:e.downloadheld?[]:d,downloadsHeld:e.downloadheld&&d.length>0,search:{value:e.search,min:e.searchmin,placeholder:t.search,busy:e.searching,onChange:e.onSearch},onClearFilters:e.onClearFilters,onClearAll:e.onClearAll})};import{memo as di}from"react";import{Fragment as pi,jsx as ln}from"react/jsx-runtime";var mi=({html:e,name:t,title:n,decorative:o=!1,block:r=!1})=>ln(r?"div":"span",{className:t,title:n,"aria-hidden":o||void 0,dangerouslySetInnerHTML:{__html:e}}),re=di(mi),Rt=({parts:e})=>ln(pi,{children:e.map((t,n)=>ln(re,{name:n===0?"local-evidencehub-rview-c":"local-evidencehub-rview-sub",title:Ge(t),html:t},n))});import{jsx as nr}from"react/jsx-runtime";var fi={lock:"M4.5 7.5h7v6h-7zM6 7.5V5.5a2 2 0 0 1 4 0v2"},or=({name:e,className:t})=>nr("svg",{className:"local-evidencehub-rview-icon"+(t?" "+t:""),viewBox:"0 0 16 16",width:"16",height:"16",fill:"none",stroke:"currentColor",strokeWidth:"1.5",strokeLinecap:"round",strokeLinejoin:"round","aria-hidden":"true",focusable:"false",children:nr("path",{d:fi[e]??""})});import{Fragment as Pi,jsx as we,jsxs as Ni}from"react/jsx-runtime";var vi={worker:260,competency:240,status:180,expiry:132,count:104,type:200,issuer:200,competencyidnumber:150,framework:200,issuedate:132,expirydate:132,verification:160,changed:160},bi=180,hi={worker:200,expiry:104,issuedate:104,expirydate:104,changed:104},gi=80,wi=800,Et=Yn(vi,bi,hi,gi,wi),rr=-1,yi=0,ki=1,Ri=2,Ei=3,Ci=4,Si=5,xi=e=>{switch(e){case Ri:return"success";case Ei:return"info";case Ci:return"warning";case Si:return"danger";case ki:case yi:case rr:default:return"neutral"}},ee=(e,t)=>e.cells.find(n=>n.key===t)?.html??"",an=({row:e})=>{let t=ee(e,"status");return t===""?null:Ni("span",{className:`local-evidencehub-rview-status local-evidencehub-rview-status--${xi(e.status)}`,title:Ge(t),children:[e.status===rr?we(or,{name:"lock"}):null,we(re,{html:t})]})},sr=({row:e,column:t})=>t==="status"?we(an,{row:e}):we(Rt,{parts:[ee(e,t)]}),Ct=({row:e,label:t,onInspect:n})=>e.inspect?we("button",{type:"button",className:"btn btn-sm btn-outline-secondary local-evidencehub-rview-inspect","aria-label":e.inspectlabel,"data-userid":e.userid,"data-competencyid":e.competencyid,"data-title":e.drawertitle,onClick:o=>n(o.currentTarget),children:t}):null,St=({row:e,identity:t})=>we(Pi,{children:t.map(n=>{let o=ee(e,n.key);return o===""?null:we(re,{name:"local-evidencehub-rview-sub",title:Ge(o),html:o},n.key)})});import{Fragment as lr,jsx as te,jsxs as Je}from"react/jsx-runtime";var Li=["worker","competency","status","expiry","type"],ir=({row:e,column:t})=>Je("div",{className:"local-evidencehub-rview-card-line",children:[te("span",{className:"local-evidencehub-rview-card-key",children:t.title}),te(re,{name:"local-evidencehub-rview-inline",html:ee(e,t.key)})]}),Mi=(e,t,n,o,r)=>{let s=d=>t.find(m=>m.key===d),l=s("expiry"),u=s("type"),a=t.filter(d=>!Li.includes(d.key)&&ee(o,d.key).trim()!=="");return{head:Je(lr,{children:[Je("div",{className:"local-evidencehub-rview-card-who",children:[te(re,{name:"local-evidencehub-rview-card-name",html:ee(o,"worker")}),te(St,{row:o,identity:n})]}),te(Ct,{row:o,label:e.inspect,onInspect:r})]}),lines:Je(lr,{children:[Je("div",{className:"local-evidencehub-rview-card-line",children:[te(re,{name:"local-evidencehub-rview-inline",html:ee(o,"competency")}),s("status")?te(an,{row:o}):null]}),l?te(ir,{row:o,column:l}):null,u?te(ir,{row:o,column:u}):null]}),fields:a.map(d=>({key:d.key,title:d.title,content:te(Rt,{parts:[ee(o,d.key)]})}))}},ar=({labels:e,columns:t,identity:n,rows:o,single:r,selection:s,onInspect:l})=>te(Zn,{labels:e,rows:o,single:r,selection:s,renderCard:u=>Mi(e,t,n,u,l)});import{jsx as cr,jsxs as cn}from"react/jsx-runtime";var ur=({labels:e,count:t,workers:n,posting:o,onExport:r})=>cn("div",{className:"local-evidencehub-rview-dock",role:"region","aria-label":e.dock,"data-region":"local-evidencehub-dock",children:[cn("span",{className:"local-evidencehub-rview-dockcount","aria-live":"polite",children:[U(e.selected,M(t)),cn("span",{className:"local-evidencehub-rview-dockworkers",children:[" \xB7 ",zn(e,"selectedworkers",n,M(n))]})]}),cr("div",{className:"local-evidencehub-rview-dockactions",children:cr("button",{type:"button",className:`btn btn-primary${o?" disabled":""}`,"aria-disabled":o||void 0,onClick:o?void 0:r,children:e.exportdossiers})})]});var Xe=(e,t,n)=>{let o=document.createElement("input");o.type="hidden",o.name=t,o.value=n,e.appendChild(o)},dr=e=>{let t=document.createElement("form");t.method="post",t.action=e.action,t.hidden=!0,Xe(t,"contextid",String(e.contextid)),Xe(t,"action","exportdossiers"),Xe(t,"sesskey",e.sesskey),Xe(t,"templateid",String(e.templateid)),e.pairs.forEach(n=>Xe(t,"pairs[]",`${n.userid}:${n.competencyid}`)),document.body.appendChild(t),t.submit(),t.remove()};import{jsx as Ze,jsxs as mr}from"react/jsx-runtime";var pr=({labels:e,columns:t,identity:n,rows:o,widths:r,sort:s,direction:l,selection:u,onInspect:a,onSort:d,onWidth:m,onWidthCommit:c})=>Ze(Jn,{labels:e,columns:t,lead:"worker",rows:o,widths:r,sizing:Et,sort:s,direction:l,selection:u,renderLead:p=>mr("div",{className:"local-evidencehub-rview-who",children:[mr("div",{className:"local-evidencehub-rview-who-text",children:[Ze(re,{name:"local-evidencehub-rview-c",html:ee(p,"worker")}),Ze(St,{row:p,identity:n})]}),Ze(Ct,{row:p,label:e.inspect,onInspect:a})]}),renderCell:(p,f)=>Ze(sr,{row:p,column:f.key}),onSort:d,onWidth:m,onWidthCommit:c});import{fetchOne as et}from"@moodle/lms/core/ajax";var fr=(e,t,n)=>et({methodname:"local_evidencehub_report_rows",args:{...e,...t,facets:n}}),vr=(e,t,n)=>et({methodname:"local_evidencehub_report_summary",args:{...e,scope:t,search:n}}),br=(e,t,n)=>et({methodname:"local_evidencehub_set_report_preference",args:{...e,usedefault:t.usedefault,columns:t.columns,widths:t.widths,suspended:n===null?-1:Number(n)}}),hr=(e,t)=>et({methodname:"core_reportbuilder_set_filters",args:{reportid:e,parameters:"{}",values:JSON.stringify(t)}}),un=e=>et({methodname:"core_reportbuilder_filters_reset",args:{reportid:e,parameters:"{}"}});import{jsx as ke,jsxs as Ki}from"react/jsx-runtime";var Ti=300,Oi=500,Fi=3e3,gr="local_evidencehub_hub_view",Ai=["worker","competency","status","expiry","count","type","issuer"],mn="local_evidencehub/hub:filters",pn="local_evidencehub/hub:preference",Ie={rows:!1,facets:!1,band:!1},fn={rows:!0,facets:!0,band:!0},Ii=e=>Object.entries(e).map(([t,n])=>({key:t,width:n})),Bi=(e,t,n)=>{let o=Ii(n);return e&&o.length===0?{usedefault:!0,columns:[],widths:[]}:{usedefault:!1,columns:t,widths:o}},Hi=(e,t)=>{if(e===null)return null;let{columns:n,suspended:o}=t,r={...e.preference,suspended:o??e.preference.suspended};if(n===void 0)return{...e,preference:r};let s=new Set(n.keys);return{...e,columns:e.columns.map(l=>l.fixed?l:{...l,active:s.has(l.key)}),presets:e.presets.map(l=>{let u=l.columns.filter(a=>e.columns.some(d=>d.key===a));return{...l,active:u.length===s.size&&u.every(a=>s.has(a))}}),preference:{...r,usedefault:n.usedefault,columns:n.usedefault?[]:n.keys}}},Di=(e,t,n)=>(e??t?.filters??[]).map(o=>n[o.name]?{...o,options:n[o.name].options}:o),_i=e=>e===null?{allcolumns:[],usedefault:!0,suspended:!1,candecide:!1}:{allcolumns:e.columns,usedefault:e.preference.usedefault,suspended:e.preference.suspended,candecide:e.candecide},Vi=(e,t)=>{let n=t.find(o=>o.name===on&&o.applied);return{downloadable:e!==null&&e.total>0,chosenstatus:n?Qe(n):""}},$i=(e,t,n,o)=>({loaded:t!==null&&!(n&&t.total===0),total:t?.total??0,problem:o?e.saveerror:e.loaderror}),Wi=(e,t)=>e.some(n=>n.applied)||t.search!==""||t.scope!=="all",Gi=e=>{let{labels:t,reportid:n}=e,o=dn(()=>({contextid:e.contextid,templateid:e.templateid}),[e.contextid,e.templateid]),r=L(null),s=Un(r),[l,u]=T(()=>jn(gr)),a={scope:"attention",search:"",page:0,perpage:e.perpage,sort:"",direction:"asc"},d=L(a),[m,c]=T(a),[p,f]=T(""),[h,g]=T(null),[v,w]=T(!0),[R,C]=T(!1),[E,W]=T(!1),[D,j]=T(null),[O,b]=T(!0),[k,F]=T(!1),[G,I]=T(!1),[Re,Be]=T(!1),ae=L(0),ce=L(Ie),He=L(Promise.resolve()),Ee=L(0),vn=L({}),K=L({}),[yr,kr]=T(!1),[bn,Rr]=T(!1),[hn,gn]=T(!1),Ce=L(null),[Er,wn]=T(null),ue=L({}),[yn,kn]=T({}),B=dn(()=>Hi(h,yn),[h,yn]),[xt,Cr]=T({}),Nt=L({}),[Sr,xr]=T({}),[Rn,ve]=T(()=>new Set),[En,Cn]=T(!1),Pt=L(new Map),nt=L(0),ot=L(0),rt=L(!1),Se=L(null),xe=L(null),be=L(null),Q=L(null),Sn=L(!1),Ne=L(null),st=L(null),Lt=L(!1),it=L(()=>{}),lt=L(null),Mt=L(null),xn=L(()=>{}),at=ye((i,y)=>{let x=`${i}:${y}`,P=Pt.current.get(x);return P===void 0&&(P=Pt.current.size+1,Pt.current.set(x,P)),P},[]),De=ye(i=>{Nt.current=i,Cr(i)},[]),Pe=ye((i,y)=>{let x=++nt.current;rt.current=rt.current||y,Se.current||(Se.current=me("local_evidencehub/hub:rows")),w(!0),Object.keys(K.current).length===0&&C(!1),fr(o,i,rt.current).then(P=>{x===nt.current&&(P.counted&&(rt.current=!1,xr(Object.fromEntries(P.filters.map(Y=>[Y.name,Y])))),Sn.current||(Sn.current=!0,De(Object.fromEntries(P.preference.widths.map(Y=>[Y.key,Y.width])))),P.page!==d.current.page&&(d.current={...d.current,page:P.page},c(d.current)),K.current[mn]||(Ce.current=null,wn(null)),K.current[pn]||(ue.current={},kn({})),g(P),gn(!1),ve(Y=>{let We=new Set(P.rows.filter(Me=>Me.selectable).map(Me=>at(Me.userid,Me.competencyid))),Kn=Array.from(Y).filter(Me=>P.candecide&&We.has(Me));return Kn.length===Y.size?Y:new Set(Kn)}),C(Object.keys(K.current).length>0),W(Object.keys(K.current).length>0),w(!1))}).catch(()=>{x===nt.current&&(C(!0),W(!0),w(!1))})},[o,at,De]),Le=ye(i=>{let y=++ot.current;xe.current||(xe.current=me("local_evidencehub/hub:band")),b(!0),F(!1),vr(o,i.scope,i.search).then(x=>{y===ot.current&&(j(x),F(!1),b(!1))}).catch(()=>{y===ot.current&&(F(!0),b(!1))})},[o]),se=ye(i=>{ce.current={rows:ce.current.rows||i.rows,facets:ce.current.facets||i.facets,band:ce.current.band||i.band}},[]),Tt=ye(i=>{let y=Object.values(K.current);return y.length===0?!1:(se(i),y.forEach(x=>x()),!0)},[se]),he=ye((i,y)=>{d.current={...d.current,...i},c(d.current),ve(new Set);let x={rows:!0,facets:y,band:y};if(ae.current>0){se(x);return}Tt(x)||(Pe(d.current,y),y&&Le(d.current))},[Pe,Le,se,Tt]);tt(()=>{!v&&Se.current&&(Se.current(),Se.current=null)},[v,h,R]),tt(()=>{!O&&xe.current&&(xe.current(),xe.current=null)},[O,D,k]),tt(()=>{let i=Mt.current;v||i===null||(Mt.current=null,!i.isConnected&&(document.activeElement===null||document.activeElement===document.body)&&r.current?.querySelector('[data-region="local-evidencehub-rows"]')?.focus())},[v,h]),tt(()=>{Pe(d.current,!0),Le(d.current)},[Pe,Le]),tt(()=>()=>{be.current!==null&&window.clearTimeout(be.current),lt.current!==null&&window.clearTimeout(lt.current),Q.current?.(),it.current()},[]);let Nr=i=>{u(i),qn(gr,i)},Nn=i=>{f(i),be.current!==null&&(window.clearTimeout(be.current),be.current=null)},Pr=i=>{Nn(i);let y=i.trim(),x=y.length>=e.searchmin?y:"";if(x===d.current.search){Q.current?.(),Q.current=null;return}if(i===""){Q.current?.(),Q.current=null,he({search:"",page:0},!0);return}Q.current||(Q.current=me("local_evidencehub/hub:search")),be.current=window.setTimeout(()=>{be.current=null,he({search:x,page:0},!0),Q.current?.(),Q.current=null},Ti)},Pn=i=>{let y=Ee.current===0?i():He.current.then(i);return Ee.current+=1,He.current=y.catch(()=>{}).then(()=>{Ee.current-=1}),y},Ln=()=>{kr(Object.keys(K.current).length>0),Rr(K.current[mn]!==void 0||K.current[pn]!==void 0&&ue.current.suspended!==void 0)},Ot=(i,y,x)=>{let P=()=>Ot(i,y,x),Y=me(i);ae.current+=1,I(!0),vn.current[i]=P,delete K.current[i],Object.keys(K.current).length===0&&C(!1),Ln(),Se.current!==null&&se({...Ie,rows:!0}),nt.current+=1,x&&(Be(!0),ve(new Set),se({...Ie,band:xe.current!==null}),ot.current+=1),Pn(y).then(()=>{x&&(d.current={...d.current,page:0},ve(new Set),gn(!0)),se(x?fn:{...Ie,rows:!0})}).catch(()=>{vn.current[i]===P&&(K.current[i]=P,x&&ve(new Set))}).finally(()=>{if(ae.current-=1,ae.current===0){I(!1),Be(!1),Object.keys(K.current).length>0&&(C(!0),W(!0)),Ln();let We=ce.current;ce.current=Ie,c(d.current),We.rows&&Pe(d.current,We.facets),We.band&&Le(d.current)}Y()})},Ft=i=>{if(!Tt(i)){if(ae.current>0){se(i);return}i.rows&&Pe(d.current,i.facets),i.band&&Le(d.current)}};xn.current=Ft;let At=(i,y)=>{Ce.current=i,wn(i),Ot(mn,y,!0)},It=i=>At(i,()=>hr(n,Xo(i))),ne=Di(Er,B,Sr),Mn=(i,y)=>{let x=ne.find(P=>P.name===i);x&&It(rn(Ce.current??ne,x,y))},{allcolumns:_e,usedefault:Tn,suspended:Lr,candecide:Mr}=_i(B),On=_e.filter(i=>!i.fixed&&i.active).map(i=>i.key),Fn=()=>{let{columns:i,suspended:y}=ue.current,{usedefault:x,keys:P}=i??{usedefault:Tn,keys:On};return br(o,Bi(x,P,Nt.current),y??null)},ct=i=>{ue.current={...ue.current,...i},kn(ue.current),Ot(pn,Fn,ue.current.suspended!==void 0)},An=()=>{let i=me("local_evidencehub/hub:widths");Pn(Fn).catch(()=>{}).finally(i)},Tr=(i,y)=>{let x=ue.current.columns?.keys??On;ct({columns:{usedefault:!1,keys:y?[...x,i]:x.filter(P=>P!==i)}})},In=()=>{Ne.current!==null&&(window.clearTimeout(Ne.current),Ne.current=null),Lt.current&&(Lt.current=!1,An()),st.current?.(),st.current=null};it.current=In;let Or=(i,y,x=!1)=>{let P={...Nt.current};if(y===null?delete P[i]:P[i]=y,De(P),Lt.current=!0,!x){In();return}Ne.current!==null&&window.clearTimeout(Ne.current),st.current||(st.current=me("local_evidencehub/hub:width")),Ne.current=window.setTimeout(()=>it.current(),Oi)},Fr=i=>ct({columns:{usedefault:!1,keys:i.columns}}),Ar=i=>{let y=d.current.sort===i&&d.current.direction==="asc"?"desc":"asc";he({sort:i,direction:y,page:0},!1)},Bn=i=>{let y=me("local_evidencehub/hub:inspect");so(i,e.contextid,e.templateid,()=>{Mt.current=i,xn.current(fn)}).finally(y)},Ve=dn(()=>(B?.rows??[]).map(i=>({...i,id:at(i.userid,i.competencyid)})),[B,at]),Hn=Mr&&e.exportform!==null,Ir=bn||hn&&R,ut=new Set(Ve.filter(i=>Ir||!i.selectable).map(i=>i.id)),$e=Ve.filter(i=>!Re&&!hn&&Rn.has(i.id)&&!ut.has(i.id)),Br=(i,y)=>ve(x=>{let P=new Set(x);return y&&!ut.has(i)?P.add(i):P.delete(i),P}),Hr=i=>ve(()=>i?new Set(Ve.filter(y=>!ut.has(y.id)).map(y=>y.id)):new Set),Dn=Hn?{selected:Rn,locked:ut,label:i=>U(t.selectrow,i.drawertitle),pagelabel:t.selectpage,onSelect:Br,onSelectPage:Hr}:void 0,Dr=()=>{e.exportform===null||$e.length===0||En||(Cn(!0),lt.current=window.setTimeout(()=>{lt.current=null,Cn(!1)},Fi),dr({...e.exportform,contextid:e.contextid,templateid:e.templateid,pairs:$e.map(i=>({userid:i.userid,competencyid:i.competencyid}))}))},_n=_e.filter(i=>i.key.startsWith("identity:")),Vn=_e.filter(i=>i.key==="worker"||i.key==="competency"||!i.fixed&&i.active),$n=l==="cards"||l==="auto"&&s,Wn=null;B!==null&&(Wn=$n?ke(ar,{labels:t,columns:Vn,identity:_n,rows:Ve,single:s,selection:Dn,onInspect:Bn}):ke(pr,{labels:t,columns:Vn,identity:_n,rows:Ve,widths:xt,sort:m.sort,direction:m.direction,selection:Dn,onInspect:Bn,onSort:Ar,onWidth:Or,onWidthCommit:()=>it.current()}));let _r=Ai.map(i=>({key:i,title:i==="worker"?t.worker:"",sortable:!1,default:!0,active:!0,fixed:i==="worker"})),Vr=new Set($e.map(i=>i.userid)).size,Gn=Vi(B,ne);return Ki("div",{className:"local-evidencehub-rview-root",ref:r,"data-region":"local-evidencehub-hubview",children:[ke(lo,{labels:t,summary:D,loading:O||Re,error:k,canfilter:B!==null,chosenstatus:Gn.chosenstatus,onStatus:i=>Mn(on,String(i)),onCompetency:i=>Mn(yt,String(i)),onRetry:()=>Ft({...Ie,band:!0})}),ke(tr,{labels:t,assets:e.assets,narrow:s,scope:m.scope,summary:D,total:B===null?null:B.total,filters:ne,columns:_e.filter(i=>!i.key.startsWith("identity:")),presets:B?.presets??[],usedefault:Tn,haswidths:Object.keys(xt).length>0,suspended:Lr,view:l,search:p,searchmin:e.searchmin,searching:v,matrixurl:e.matrixurl,tableurl:e.tableurl,downloadurl:e.downloadurl,formats:e.formats,appliedsearch:m.search,sort:m.sort,direction:m.direction,downloadable:Gn.downloadable,downloadheld:Re||bn,onScope:i=>he({scope:i,page:0},!0),onSearch:Pr,onFilter:(i,y)=>It(rn(Ce.current??ne,i,y)),onRemoveFilter:i=>It(kt(Ce.current??ne,i)),onClearFilters:()=>At(kt(ne),()=>un(n)),onClearAll:()=>{Nn(""),Q.current?.(),Q.current=null;let i=d.current.search!=="";d.current={...d.current,search:""},Ce.current!==null||ne.some(y=>y.applied)?(At(kt(ne),()=>un(n)),i&&se(fn)):he({page:0},!0)},onAccounts:i=>ct({suspended:i}),onColumn:Tr,onPreset:Fr,onDefaultColumns:()=>{De({}),ct({columns:{usedefault:!0,keys:_e.filter(i=>!i.fixed&&i.default).map(i=>i.key)}})},onResetWidths:()=>{De({}),An()},onView:Nr}),ke(to,{labels:t,loading:v||G,...$i(t,B,E,yr),error:R,filtered:Wi(ne,m),cards:$n,narrow:s,skeleton:{columns:_r,lead:"worker",widths:xt,sizing:Et},dock:B!==null&&Hn&&$e.length>0?ke(ur,{labels:t,count:$e.length,workers:Vr,posting:En,onExport:Dr}):null,onRetry:()=>Ft({rows:!0,facets:!0,band:!1}),children:Wn}),B!==null&&B.total>0?ke(Qn,{labels:t,page:m.page,perpage:m.perpage,perpages:e.perpages,total:B.total,shown:B.rows.length,narrow:s,onPage:i=>he({page:i},!1),onPerpage:i=>he({perpage:i,page:0},!1)}):null]})},wr=Gi;import{jsx as ji}from"react/jsx-runtime";var Ui=e=>e.mount==="hub"?ji(wr,{...e}):null,xu=Ui;export{xu as default};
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
 * The menus a button of the bar opens: actions and groups of choices, or independent on/off choices.
 *
 * One item holds the tab stop, the chosen one until the arrows move it; an opened menu takes the focus on it. The
 * arrows go through every item of every section and wrap; an item with nothing to do is reached and does nothing.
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
 * is left out unless it is chosen, and so is a facet with no option to draw.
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
 * The one open layer of a bar: which it is, and what closes it.
 *
 * Generated copy of local_dimensionskit: change it there and run mdl kit sync, never here.
 *
 * @module     local_evidencehub/dimensionskit/useLayer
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
