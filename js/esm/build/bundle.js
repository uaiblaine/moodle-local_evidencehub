import{useCallback as me,useEffect as ut,useMemo as Tt,useRef as x,useState as H}from"react";import{useEffect as yr,useState as kr}from"react";var Rr=576,rn=e=>{let[t,n]=kr(!1);return yr(()=>{let r=e.current;if(!r||typeof ResizeObserver>"u")return;let l=new ResizeObserver(s=>{let a=s[0]?.contentRect.width??r.clientWidth;n(a>0&&a<Rr)});return l.observe(r),()=>l.disconnect()},[e]),t},on=e=>{try{let t=window.localStorage.getItem(e);return t==="table"||t==="cards"?t:"auto"}catch{return"auto"}},an=(e,t)=>{try{window.localStorage.setItem(e,t)}catch{}};import{useId as Nr}from"react";var F=(e,t)=>(e||"").split("{$a}").join(t),Le=(e,t)=>Object.entries(t).reduce((n,[r,l])=>n.split(`{$a->${r}}`).join(l),e||""),Je=(e,t,n,r)=>F(n===1&&e[`${t}_one`]?e[`${t}_one`]:e[t],r),R=e=>{let t=document.documentElement.lang||void 0;try{return new Intl.NumberFormat(t).format(e)}catch{return String(e)}};var Te=e=>{let t=document.createElement("template");return t.innerHTML=e,(t.content.textContent||"").replace(/\s+/g," ").trim()};import{jsx as te,jsxs as yt}from"react/jsx-runtime";var Er=(e,t)=>[...new Set([1,e-1,e,e+1,t])].filter(n=>n>=1&&n<=t).sort((n,r)=>n-r),ln=({labels:e,page:t,perpage:n,perpages:r,total:l,shown:s,narrow:a,onPage:v,onPerpage:m})=>{let c=Nr(),i=Math.max(1,Math.ceil(l/n)),p=t+1,E=l>0?t*n+1:0,_=l>0?E+s-1:0,M=[];if(a)M=[te("span",{className:"local-evidencehub-rview-pager-gap",children:Le(e.pageof,{page:R(p),pages:R(i)})},"of")];else{let f=Er(p,i);f.forEach((T,y)=>{y>0&&T-f[y-1]>1&&M.push(te("span",{className:"local-evidencehub-rview-pager-gap","aria-hidden":"true",children:"\u2026"},`gap${T}`)),M.push(te("button",{type:"button","aria-current":T===p?"page":void 0,onClick:()=>v(T-1),children:R(T)},T))})}return yt("div",{className:"local-evidencehub-rview-foot",children:[te("span",{className:"local-evidencehub-rview-num","data-region":"local-evidencehub-range",children:Le(e.range,{from:R(E),to:R(_),total:R(l)})}),i>1?yt("nav",{className:"local-evidencehub-rview-pager","aria-label":e.pages,children:[te("button",{type:"button",disabled:p===1,onClick:()=>v(t-1),children:e.previous}),M,te("button",{type:"button",disabled:p===i,onClick:()=>v(t+1),children:e.next})]}):null,yt("span",{className:"local-evidencehub-rview-perpage",children:[te("label",{htmlFor:c,children:e.perpage}),te("select",{id:c,className:"form-select form-select-sm",value:n,onChange:f=>m(Number(f.target.value)),children:r.map(f=>te("option",{value:f,children:R(f)},f))})]})]})};var J=e=>{let t=window.M?.util;t?.js_pending(e);let n=!0;return()=>{n&&(n=!1,t?.js_complete(e))}};import{useState as Pr}from"react";import{useEffect as Cr,useRef as et}from"react";var sn=(e,t,n,r,l)=>({defaultWidth:s=>e[s]??t,minimumWidth:s=>n[s]??r,maximum:l}),U=(e,t,n)=>Math.min(e.maximum,Math.max(e.minimumWidth(n),t[n]??e.defaultWidth(n)));import{jsx as N,jsxs as oe}from"react/jsx-runtime";var Ze=16,Sr={ascending:"\u25B2",descending:"\u25BC",none:""},xr=(e,t)=>e?t==="asc"?"ascending":"descending":"none",Mr=({selection:e,rows:t})=>{let n=et(null),r=t.filter(a=>!e.locked.has(a.id)),l=r.filter(a=>e.selected.has(a.id)).length,s=r.length>0&&l===r.length;return Cr(()=>{n.current&&(n.current.indeterminate=l>0&&!s)},[l,s]),oe("label",{className:"local-evidencehub-rview-pickwrap",children:[N("input",{ref:n,type:"checkbox",className:"local-evidencehub-rview-pick",checked:s,disabled:r.length===0,onChange:a=>e.onSelectPage(a.target.checked)}),N("span",{className:"visually-hidden",children:e.pagelabel})]})},kt=({selection:e,row:t})=>e.locked.has(t.id)?N("span",{className:"local-evidencehub-rview-pickwrap local-evidencehub-rview-pick--none"}):oe("label",{className:"local-evidencehub-rview-pickwrap",children:[N("input",{type:"checkbox",className:"local-evidencehub-rview-pick",checked:e.selected.has(t.id),onChange:n=>e.onSelect(t.id,n.target.checked)}),N("span",{className:"visually-hidden",children:e.label(t)})]}),cn=({labels:e,columns:t,lead:n,rows:r,widths:l,sizing:s,sort:a,direction:v,selection:m,renderLead:c,renderCell:i,onSort:p,onWidth:E,onWidthCommit:_})=>{let M=et(null),f=et(null),T=et(null),y=t.reduce((d,w)=>d+U(s,l,w.key),0),ae=d=>{d.currentTarget.classList.toggle("is-scrolled",d.currentTarget.scrollLeft>0)},re=(d,w)=>{let A=f.current?.querySelector(`col[data-col="${CSS.escape(d)}"]`);!A||!f.current||(A.style.width=`${w}px`,f.current.style.width=`${y-U(s,l,d)+w}px`)},Z=(d,w)=>Math.round(Math.min(s.maximum,Math.max(s.minimumWidth(d),w))),be=(d,w)=>{if(d.button!==0)return;d.preventDefault(),d.currentTarget.setPointerCapture(d.pointerId),d.currentTarget.classList.add("is-active");let A=U(s,l,w);T.current={key:w,x:d.clientX,width:A,now:A}},le=d=>{let w=T.current;if(!w)return;let A=document.documentElement.dir==="rtl",B=(d.clientX-w.x)*(A?-1:1),O=Z(w.key,w.width+B);O!==w.now&&(re(w.key,O),w.now=O)},z=d=>{let w=T.current;T.current=null,d.currentTarget.classList.remove("is-active"),w&&w.now!==w.width&&E(w.key,w.now)},he=(d,w)=>{let A=document.documentElement.dir==="rtl",B=0;if(d.key==="ArrowRight")B=A?-Ze:Ze;else if(d.key==="ArrowLeft")B=A?Ze:-Ze;else if(d.key==="Home"){d.preventDefault(),E(w,null,!0);return}if(B===0)return;d.preventDefault();let O=Z(w,U(s,l,w)+B);O!==U(s,l,w)&&E(w,O,!0)};return N("div",{className:"local-evidencehub-rview-gridframe",ref:M,tabIndex:0,role:"region","aria-label":e.grid,onScroll:ae,children:oe("table",{className:"local-evidencehub-rview-grid",ref:f,style:{width:`${y}px`},children:[N("caption",{className:"visually-hidden",children:e.caption}),N("colgroup",{children:t.map(d=>N("col",{"data-col":d.key,style:{width:`${U(s,l,d.key)}px`}},d.key))}),N("thead",{children:N("tr",{children:t.map(d=>{let w=xr(a===d.key,v),A=N("span",{className:"local-evidencehub-rview-th-title",children:d.title}),B=d.sortable?oe("button",{type:"button",className:"local-evidencehub-rview-sortbtn",onClick:()=>p(d.key),children:[A,N("span",{className:"local-evidencehub-rview-arrow","aria-hidden":"true",children:Sr[w]})]}):N("span",{className:"local-evidencehub-rview-plain",children:A});return oe("th",{scope:"col",className:d.key===n?"local-evidencehub-rview-fixed":void 0,"aria-sort":d.sortable?w:void 0,title:d.title,"data-column":d.key,children:[m&&d.key===n?oe("div",{className:"local-evidencehub-rview-lead",children:[N(Mr,{selection:m,rows:r}),B]}):B,N("span",{className:"local-evidencehub-rview-resize",role:"separator","aria-orientation":"vertical","aria-label":F(e.resize,d.title),"aria-valuemin":s.minimumWidth(d.key),"aria-valuemax":s.maximum,"aria-valuenow":U(s,l,d.key),tabIndex:0,onPointerDown:O=>be(O,d.key),onPointerMove:le,onPointerUp:z,onPointerCancel:z,onDoubleClick:()=>{U(s,l,d.key)!==s.defaultWidth(d.key)&&E(d.key,null)},onKeyDown:O=>he(O,d.key),onBlur:_})]},d.key)})})}),N("tbody",{children:r.map(d=>N("tr",{"data-record":d.id,className:m?.selected.has(d.id)?"local-evidencehub-rview-row--selected":void 0,children:t.map(w=>w.key===n?N("th",{scope:"row",className:"local-evidencehub-rview-fixed",children:m?oe("div",{className:"local-evidencehub-rview-lead",children:[N(kt,{selection:m,row:d}),c(d,w)]}):c(d,w)},w.key):N("td",{children:i(d,w)},w.key))},d.id))})]})})},un=({columns:e,lead:t,widths:n,sizing:r})=>{let l=e.reduce((a,v)=>a+U(r,n,v.key),0),s=["local-evidencehub-rview-skb--w80","local-evidencehub-rview-skb--w60","local-evidencehub-rview-skb--w40"];return N("div",{className:"local-evidencehub-rview-gridframe","aria-hidden":"true",children:oe("table",{className:"local-evidencehub-rview-grid",style:{width:`${l}px`},children:[N("colgroup",{children:e.map(a=>N("col",{style:{width:`${U(r,n,a.key)}px`}},a.key))}),N("thead",{children:N("tr",{children:e.map(a=>N("th",{className:a.key===t?"local-evidencehub-rview-fixed":void 0,children:N("span",{className:"local-evidencehub-rview-plain",children:N("span",{className:"local-evidencehub-rview-th-title",children:a.title})})},a.key))})}),N("tbody",{children:Array.from({length:8},(a,v)=>N("tr",{className:"local-evidencehub-rview-sk",children:e.map((m,c)=>N("td",{className:m.key===t?"local-evidencehub-rview-fixed":void 0,children:N("span",{className:"local-evidencehub-rview-skb "+s[(v+c)%3]})},m.key))},v))})]})})};import{jsx as K,jsxs as Ie}from"react/jsx-runtime";var Lr=({labels:e,row:t,single:n,selection:r,renderCard:l})=>{let[s,a]=Pr(!1),v=l(t),m=!n||s,c=r?.selected.has(t.id)??!1;return Ie("article",{className:"local-evidencehub-rview-card"+(c?" local-evidencehub-rview-card--selected":""),role:"listitem","data-record":t.id,children:[Ie("div",{className:"local-evidencehub-rview-card-l1",children:[r?K(kt,{selection:r,row:t}):null,v.head]}),v.lines,v.fields.length>0?Ie("div",{className:"local-evidencehub-rview-card-more",children:[n?K("button",{type:"button",className:"btn btn-link btn-sm local-evidencehub-rview-linkbtn","aria-expanded":s,onClick:()=>a(!s),children:s?e.less:e.more}):null,m?K("dl",{className:"local-evidencehub-rview-card-list",children:v.fields.map(i=>Ie("div",{className:"local-evidencehub-rview-card-item",children:[K("dt",{children:i.title}),K("dd",{children:i.content})]},i.key))}):null]}):null]})},dn=({labels:e,rows:t,single:n,selection:r,renderCard:l})=>K("div",{className:"local-evidencehub-rview-cards"+(n?" local-evidencehub-rview-cards--single":""),role:"list",children:t.map(s=>K(Lr,{labels:e,row:s,single:n,selection:r,renderCard:l},s.id))}),mn=({single:e})=>K("div",{className:"local-evidencehub-rview-cards"+(e?" local-evidencehub-rview-cards--single":""),"aria-hidden":"true",children:Array.from({length:e?4:6},(t,n)=>Ie("div",{className:"local-evidencehub-rview-card local-evidencehub-rview-sk",children:[K("span",{className:"local-evidencehub-rview-skb local-evidencehub-rview-skb--w60"}),K("span",{className:"local-evidencehub-rview-skb local-evidencehub-rview-skb--w80"}),K("span",{className:"local-evidencehub-rview-skb local-evidencehub-rview-skb--w60"}),K("span",{className:"local-evidencehub-rview-skb local-evidencehub-rview-skb--w40"})]},n))});import{Fragment as bn,jsx as ne,jsxs as Ee}from"react/jsx-runtime";var Tr=({labels:e,loaded:t,error:n,total:r,filtered:l,cards:s,narrow:a,skeleton:v,children:m,onRetry:c})=>{let i=Ee("p",{className:"local-evidencehub-rview-error",role:"alert",children:[e.loaderror," ",ne("button",{type:"button",className:"btn btn-sm btn-outline-secondary",onClick:c,children:e.retry})]});return n&&(!t||r===0)?i:t?r===0?Ee("div",{className:"local-evidencehub-rview-empty",children:[ne("p",{className:"local-evidencehub-rview-empty-title",children:l?e.nomatch:e.empty}),l?ne("p",{className:"local-evidencehub-rview-empty-text",children:e.nomatchhelp}):null]}):Ee("div",{className:"local-evidencehub-rview-dim",children:[n?i:null,m,s?null:ne("p",{className:"local-evidencehub-rview-hint",children:e.scrollhint})]}):Ee(bn,{children:[s?ne(mn,{single:a}):ne(un,{...v}),ne("span",{className:"visually-hidden",role:"status",children:e.loading})]})},vn=e=>Ee(bn,{children:[Ee("section",{className:"local-evidencehub-rview-region","aria-label":e.labels.caption,"aria-busy":e.loading,"data-region":"local-evidencehub-rows",children:[e.loading&&e.loaded?ne("div",{className:"local-evidencehub-rview-progress"}):null,ne(Tr,{...e})]}),e.dock??null]});import{requireAsync as hn}from"@moodle/lms/core/amd";var pn=async e=>(await hn("core/first"),hn(e)),wn=async(e,t,n)=>{try{await(await pn("local_evidencehub/drawer")).open(e,t,n)}catch(r){try{(await pn("core/notification")).exception(r)}catch{window.console.error(r)}}};import{Fragment as Ar,jsx as g,jsxs as V}from"react/jsx-runtime";var Ir="\u2013",tt=({label:e,value:t,sub:n})=>V("div",{className:"local-evidencehub-rview-tile",children:[g("div",{className:"local-evidencehub-rview-tile-label",children:e}),g("div",{className:"local-evidencehub-rview-tile-value",children:t}),g("div",{className:"local-evidencehub-rview-tile-sub",children:n})]}),fn=({label:e,share:t,figure:n,title:r,disabled:l,onPress:s})=>g("li",{className:"local-evidencehub-rview-hitem",children:V("button",{type:"button",className:"local-evidencehub-rview-hrow",title:r,disabled:l,onClick:s,children:[g("span",{className:"local-evidencehub-rview-hrow-label",children:e}),g("span",{className:"local-evidencehub-rview-track","aria-hidden":"true",children:g("span",{className:"local-evidencehub-rview-fill",style:{width:`${Math.round(Math.min(1,Math.max(0,t))*100)}%`}})}),g("span",{className:"local-evidencehub-rview-hrow-n",children:n})]})}),Fr=()=>V("div",{"aria-hidden":"true",children:[g("div",{className:"local-evidencehub-rview-band",children:Array.from({length:4},(e,t)=>V("div",{className:"local-evidencehub-rview-tile local-evidencehub-rview-sk",children:[g("span",{className:"local-evidencehub-rview-skb local-evidencehub-rview-skb--w60"}),g("span",{className:"local-evidencehub-rview-skb local-evidencehub-rview-skb--big"}),g("span",{className:"local-evidencehub-rview-skb local-evidencehub-rview-skb--w80"})]},t))}),g("div",{className:"local-evidencehub-rview-dist",children:[0,1].map(e=>V("div",{className:"local-evidencehub-rview-panel local-evidencehub-rview-sk",children:[g("span",{className:"local-evidencehub-rview-skb local-evidencehub-rview-skb--w40"}),g("span",{className:"local-evidencehub-rview-skb"}),g("span",{className:"local-evidencehub-rview-skb"}),g("span",{className:"local-evidencehub-rview-skb"})]},e))})]}),gn=e=>{let{labels:t,summary:n,loading:r,error:l,canfilter:s,chosenstatus:a,onStatus:v,onCompetency:m,onRetry:c}=e,i;if(n===null&&l)i=V("p",{className:"local-evidencehub-rview-error",role:"alert",children:[t.loaderror," ",g("button",{type:"button",className:"btn btn-sm btn-outline-secondary",onClick:c,children:t.retry})]});else if(n===null)i=V(Ar,{children:[g(Fr,{}),g("span",{className:"visually-hidden",role:"status",children:t.loadband})]});else{let p=n.rate??null,E=n.distribution.filter(f=>f.count>0||String(f.status)===a),_=Math.max(1,...E.map(f=>f.count)),M=Math.max(1,...n.worst.map(f=>f.count));i=V("div",{className:"local-evidencehub-rview-dim",children:[l?V("p",{className:"local-evidencehub-rview-error",role:"alert",children:[t.loaderror," ",g("button",{type:"button",className:"btn btn-sm btn-outline-secondary",onClick:c,children:t.retry})]}):null,V("div",{className:"local-evidencehub-rview-band",children:[g(tt,{label:t.workers,value:R(n.workers),sub:n.hidden>0?F(t.hiddenworkers,R(n.hidden)):t.workerssub}),g(tt,{label:t.ready,value:p===null?Ir:R(n.ready),sub:p===null?t.readynone:F(t.readysub,R(Math.round(p*100)))}),g(tt,{label:t.attentiontile,value:R(n.attention),sub:F(t.attentionsub,R(n.pairs))}),g(tt,{label:t.expiring,value:R(n.expiring),sub:t.expiringsub})]}),V("div",{className:"local-evidencehub-rview-dist",children:[V("div",{className:"local-evidencehub-rview-panel",children:[g("div",{className:"local-evidencehub-rview-panel-title",children:g("span",{children:t.bystatus})}),g("ul",{className:"local-evidencehub-rview-hlist",children:E.map(f=>g(fn,{label:f.label,share:f.count/_,figure:R(f.count),title:t.showpairs,disabled:!s,onPress:()=>v(f.status)},f.status))})]}),V("div",{className:"local-evidencehub-rview-panel",children:[g("div",{className:"local-evidencehub-rview-panel-title",children:g("span",{children:t.worst})}),n.worst.length>0?g("ul",{className:"local-evidencehub-rview-hlist",children:n.worst.map(f=>g(fn,{label:f.name,share:f.count/M,figure:R(f.count),title:t.showpairs,disabled:!s,onPress:()=>m(f.competencyid)},f.competencyid))}):g("p",{className:"local-evidencehub-rview-note",children:t.noworst})]})]})]})}return V("section",{className:"local-evidencehub-rview-region local-evidencehub-rview-bandregion","aria-label":t.bandlabel,"aria-busy":r,"data-region":"local-evidencehub-band",children:[r&&n!==null?g("div",{className:"local-evidencehub-rview-progress"}):null,i]})};import{useEffect as Ae,useId as Ur,useRef as De,useState as Nt}from"react";import{useId as _r,useState as kn}from"react";import{jsx as yn}from"react/jsx-runtime";var Dr={filter:"M2 3h12l-4.5 5.5V13l-3 1.5V8.5L2 3z",columns:"M2 3h12v10H2zM6.5 3v10M10 3v10",table:"M2 3h12v10H2zM2 6.5h12M2 10h12M6 6.5V13",cards:"M2 3h5v4H2zM9 3h5v4H9zM2 9h5v4H2zM9 9h5v4H9z",auto:"M2 3h7v10H2zM11 3h3v4h-3zM11 9h3v4h-3z",download:"M8 2v8M4.5 7 8 10.5 11.5 7M3 13h10",search:"M7 12A5 5 0 1 0 7 2a5 5 0 0 0 0 10zM10.5 10.5 14 14",close:"M4 4l8 8M12 4l-8 8",eraser:"M9.5 2 14 6.5 7.5 13 3 8.5zM5.6 5.9l4.5 4.5M7.5 13H14",tick:"M3 8.5 6.5 12 13 4.5",chevron:"M4 6l4 4 4-4",reset:"M3 8a5 5 0 1 0 1.5-3.5M3 2.5V5h2.5",queue:"M3 4h10M3 8h10M3 12h6",matrix:"M2.5 2.5h3v3h-3zM6.5 2.5h3v3h-3zM10.5 2.5h3v3h-3zM2.5 6.5h3v3h-3zM6.5 6.5h3v3h-3zM10.5 6.5h3v3h-3zM2.5 10.5h3v3h-3zM6.5 10.5h3v3h-3zM10.5 10.5h3v3h-3z",lock:"M4.5 7.5h7v6h-7zM6 7.5V5.5a2 2 0 0 1 4 0v2"},L=({name:e,className:t})=>yn("svg",{className:"local-evidencehub-rview-icon"+(t?" "+t:""),viewBox:"0 0 16 16",width:"16",height:"16",fill:"none",stroke:"currentColor",strokeWidth:"1.5",strokeLinecap:"round",strokeLinejoin:"round","aria-hidden":"true",focusable:"false",children:yn("path",{d:Dr[e]??""})});import{Fragment as Kr,jsx as D,jsxs as q}from"react/jsx-runtime";var Hr=8,Rt=50,Or=(e,t)=>t===null?e.show:F(e.showcount,R(t)),Rn=({option:e})=>e.count>=0?D("small",{className:"local-evidencehub-rview-optcount",children:R(e.count)}):null,Vr=(e,t)=>e.options.filter(n=>n.count!==0||n.value===t),Br=({labels:e,facet:t,shown:n,value:r,headid:l,onChange:s})=>{let[a,v]=kn(""),[m,c]=kn(""),i=a.trim().toLocaleLowerCase(),p=t.groupings.length>1?t.groupings:[],E=p.find(y=>String(y.id)===m)?.groups.map(String)??null,_=n.filter(y=>y.value===r),M=n.filter(y=>y.value!==r&&(i===""||y.label.toLocaleLowerCase().includes(i))&&(E===null||E.includes(y.value))),f=F(t.find.label,R(t.options.length)),T=p.length>0?e.moregroupsgrouping:e.moregroups;return q(Kr,{children:[q("div",{className:"local-evidencehub-rview-find",children:[D("input",{type:"search",className:"form-control form-control-sm local-evidencehub-rview-input",placeholder:f,"aria-label":f,value:a,onChange:y=>v(y.target.value)}),p.length>0?q("select",{className:"form-select form-select-sm local-evidencehub-rview-grouping","aria-label":e.grouping,value:m,onChange:y=>c(y.target.value),children:[D("option",{value:"",children:e.allgroupings}),p.map(y=>D("option",{value:String(y.id),children:y.name},y.id))]}):null]}),q("div",{className:"local-evidencehub-rview-optlist",role:"group","aria-labelledby":l,children:[[..._,...M.slice(0,Rt)].map(y=>q("button",{type:"button",className:"local-evidencehub-rview-optrow","aria-pressed":y.value===r,onClick:()=>s(t.name,y.value===r?"":y.value),children:[D("span",{className:"local-evidencehub-rview-box","aria-hidden":"true",children:D(L,{name:"tick"})}),D("span",{className:"local-evidencehub-rview-optrow-label",children:y.label})," ",D(Rn,{option:y})]},y.value)),M.length>Rt?D("p",{className:"local-evidencehub-rview-note",children:F(T,R(M.length-Rt))}):null,_.length===0&&M.length===0?D("p",{className:"local-evidencehub-rview-note",children:t.find.nomatch}):null]})]})},Wr=({labels:e,facet:t,value:n,onChange:r})=>{let l=_r(),s=Vr(t,n),a=[{value:"",label:e.any,count:-1},...s];if(t.options.length>Hr)return q("div",{className:"local-evidencehub-rview-fgroup",children:[D("span",{className:"local-evidencehub-rview-fpanel-head",id:l,children:t.title}),D(Br,{labels:e,facet:t,shown:s,value:n,headid:l,onChange:r})]});let v=m=>{let c=a.findIndex(p=>p.value===n),i=-1;m.key==="ArrowRight"||m.key==="ArrowDown"?i=(c+1)%a.length:m.key==="ArrowLeft"||m.key==="ArrowUp"?i=(c-1+a.length)%a.length:m.key==="Home"?i=0:m.key==="End"&&(i=a.length-1),!(i<0)&&(m.preventDefault(),r(t.name,a[i].value),m.currentTarget.querySelectorAll('[role="radio"]')[i]?.focus())};return q("div",{className:"local-evidencehub-rview-fgroup",children:[D("span",{className:"local-evidencehub-rview-fpanel-head",id:l,children:t.title}),D("div",{className:"local-evidencehub-rview-fpanel-opts",role:"radiogroup","aria-labelledby":l,onKeyDown:v,children:a.map(m=>q("button",{type:"button",className:"local-evidencehub-rview-fpanel-opt",role:"radio","aria-checked":m.value===n,tabIndex:m.value===n?0:-1,onClick:()=>r(t.name,m.value),children:[m.label," ",D(Rn,{option:m})]},m.value))})]})},Nn=({labels:e,id:t,hidden:n,facets:r,values:l,total:s,note:a,onChange:v,onClear:m,onShow:c})=>q("div",{className:"local-evidencehub-rview-fpanel",id:t,role:"dialog","aria-label":e.filters,hidden:n,children:[q("div",{className:"local-evidencehub-rview-fpanel-body",children:[r.map(i=>D(Wr,{labels:e,facet:i,value:l[i.name]??"",onChange:v},i.name)),a??null]}),q("div",{className:"local-evidencehub-rview-fpanel-foot",children:[D("button",{type:"button",className:"btn btn-sm btn-outline-secondary",onClick:m,children:e.clearfilters}),D("button",{type:"button",className:"btn btn-sm btn-primary",onClick:c,children:Or(e,s)})]})]});import{Fragment as zr,jsx as Fe,jsxs as En}from"react/jsx-runtime";var nt=e=>{if(!["ArrowDown","ArrowUp","Home","End"].includes(e.key))return;let t=Array.from(e.currentTarget.querySelectorAll('[role^="menuitem"]'));if(t.length===0)return;e.preventDefault();let n=t.indexOf(document.activeElement),r=0;e.key==="End"?r=t.length-1:e.key==="ArrowDown"?r=(n+1)%t.length:e.key==="ArrowUp"&&(r=(n-1+t.length)%t.length),t[r].focus()},Cn=({heading:e,sets:t,onSet:n})=>t.length===0?null:En(zr,{children:[Fe("div",{className:"local-evidencehub-rview-menu-head",role:"presentation",children:e}),t.map(r=>En("button",{type:"button",className:"local-evidencehub-rview-menu-item",role:"menuitemcheckbox","aria-checked":r.active,tabIndex:-1,"data-preset":r.name,onClick:()=>{r.active||n(r.name)},children:[Fe("span",{className:"local-evidencehub-rview-box","aria-hidden":"true",children:Fe(L,{name:"tick"})}),Fe("span",{className:"local-evidencehub-rview-menu-label",children:r.label})]},r.name)),Fe("div",{className:"local-evidencehub-rview-menu-sep",role:"separator"})]});var Gr=400,Sn=e=>{let t=!1,n=0,r=null,l=null,s=()=>{r=null,l?.(),l=null},a=()=>{window.clearTimeout(n),t=!1,s()},v=()=>{let c=r;window.clearTimeout(n),t=!1;try{c?.()}finally{s()}};return{listeners:[["pointerdown",()=>{window.clearTimeout(n),t=!0}],["pointerup",()=>{window.clearTimeout(n),n=window.setTimeout(v,Gr)}],["click",v],["contextmenu",v],["pointercancel",v],["keydown",c=>{c.key==="Tab"&&v()}]],afterPress:c=>{if(!t){c();return}r=c,l=l??J(e)},forget:s,stop:a}};import{Fragment as $r,jsx as xn,jsxs as Mn}from"react/jsx-runtime";var rt=({label:e,value:t,options:n,small:r,onChange:l})=>{let s=a=>{let v=n.findIndex(i=>i.value===t),m=-1;if(a.key==="ArrowRight"||a.key==="ArrowDown"?m=(v+1)%n.length:a.key==="ArrowLeft"||a.key==="ArrowUp"?m=(v-1+n.length)%n.length:a.key==="Home"?m=0:a.key==="End"&&(m=n.length-1),m<0)return;a.preventDefault(),l(n[m].value),a.currentTarget.querySelectorAll('[role="radio"]')[m]?.focus()};return xn("div",{className:"local-evidencehub-rview-seg"+(r?" local-evidencehub-rview-seg--small":""),role:"radiogroup","aria-label":e,onKeyDown:s,children:n.map(a=>Mn("button",{type:"button",className:"local-evidencehub-rview-seg-cell",role:"radio","aria-checked":a.value===t,tabIndex:a.value===t?0:-1,onClick:()=>l(a.value),children:[a.label,a.count!==void 0?Mn($r,{children:[" ",xn("small",{className:"local-evidencehub-rview-seg-count",children:a.count})]}):null]},a.value))})};import{Fragment as Ln,jsx as h,jsxs as P}from"react/jsx-runtime";var qr=({links:e,tableurl:t,label:n})=>t===""&&e.length===0?null:P(Ln,{children:[h("div",{className:"local-evidencehub-rview-menu-sep",role:"separator"}),e.map(r=>P("a",{className:"local-evidencehub-rview-menu-item",role:"menuitem",tabIndex:-1,href:r.href,children:[h(L,{name:r.icon}),h("span",{className:"local-evidencehub-rview-menu-label",children:r.label})]},r.key)),t!==""?P("a",{className:"local-evidencehub-rview-menu-item",role:"menuitem",tabIndex:-1,href:t,children:[h(L,{name:"table"}),h("span",{className:"local-evidencehub-rview-menu-label",children:n})]}):null]}),Pn=e=>{let{labels:t,chips:n,columns:r}=e,l=Ur(),s=De(null),a=De(null),v=De(null),m=De(!1),[c,i]=Nt(null),[p,E]=Nt(e.search!==""),_=De({}),[M]=Nt(()=>Sn("local_evidencehub/datareport:fold"));Ae(()=>(M.listeners.forEach(([u,S])=>document.addEventListener(u,S,!0)),()=>{M.listeners.forEach(([u,S])=>document.removeEventListener(u,S,!0)),M.stop()}),[M]),Ae(()=>{if(c===null)return;let u=S=>{s.current&&!s.current.contains(S.target)&&i(null)};return document.addEventListener("mousedown",u),()=>document.removeEventListener("mousedown",u)},[c]),Ae(()=>{if(c===null||c==="filters")return;let u=s.current?.querySelector(`#${CSS.escape(l+c)}`);(u?.querySelector('[aria-checked="true"]:not([aria-disabled="true"])')??u?.querySelector('[role^="menuitem"]:not([aria-disabled="true"])'))?.focus()},[c,l]),Ae(()=>{p?a.current?.focus():m.current&&(m.current=!1,v.current?.focus())},[p]),Ae(()=>{let u=S=>{if(S.key!=="/"||S.ctrlKey||S.metaKey||S.altKey||S.defaultPrevented)return;let W=document.activeElement;if(W&&(W.isContentEditable||W.closest("input, textarea, select")))return;let X=s.current?.getBoundingClientRect();!X||X.width===0||X.bottom<=0||X.top>=window.innerHeight||(S.preventDefault(),p?a.current?.focus():(i(null),E(!0)))};return document.addEventListener("keydown",u),()=>document.removeEventListener("keydown",u)},[p]);let f=u=>i(c===u?null:u),T=u=>{m.current=u,E(!1)},y=u=>{if(!(u.key!=="Escape"||u.defaultPrevented))if(c!==null){u.preventDefault();let S=_.current[c];i(null),S?.focus()}else p&&(u.preventDefault(),T(!0))},ae=e.search.trim().length>=e.searchmin,re=ae&&!p,Z=n.length+(re?1:0),be=e.total===null?"\u2026":Je(t,"count",e.total,R(e.total)),le=e.total!==null&&e.narrow?P(Ln,{children:[h("span",{"aria-hidden":"true",children:R(e.total)}),h("span",{className:"visually-hidden",children:be})]}):be,z=(u,S,W,X)=>P("button",{type:"button",className:"local-evidencehub-rview-iconbtn","aria-label":W,"data-local-evidencehub-tip":W,"aria-haspopup":u==="filters"?"dialog":"menu","aria-expanded":c===u,"aria-controls":l+u,ref:ze=>{_.current[u??""]=ze},onClick:()=>f(u),children:[h(L,{name:S}),X]}),he={auto:"auto",table:"table",cards:"cards"}[e.view],d=h(L,{name:"chevron",className:"local-evidencehub-rview-chevron"}),w=n.length>0?F(t.filterson,R(n.length)):t.filters,A=n.length>0?h("span",{className:"local-evidencehub-rview-badge","aria-hidden":"true",children:R(n.length)}):null,B=[["auto",t.viewauto,t.viewautohint],["table",t.table,""],["cards",t.cards,""]].filter(([u])=>e.views.includes(u)),O="local-evidencehub-rview-bar"+(e.narrow?" local-evidencehub-rview-bar--narrow":"")+(p?" local-evidencehub-rview-bar--searching":"");return P("div",{className:O,"data-region":"local-evidencehub-bar",ref:s,onKeyDown:y,children:[h(rt,{label:t.scope,value:e.scope,options:e.scopes,onChange:e.onScope}),h("span",{className:"local-evidencehub-rview-bar-spacer"}),P("div",{className:"local-evidencehub-rview-bar-controls",children:[P("div",{className:"local-evidencehub-rview-bar-cluster",children:[h("span",{className:"local-evidencehub-rview-bar-count","data-region":"local-evidencehub-total","aria-live":"polite",children:le}),P("div",{className:"local-evidencehub-rview-capsule",children:[z("filters","filter",w,A),P("div",{className:"local-evidencehub-rview-anchor",children:[z("columns","columns",t.columns,d),P("div",{className:"local-evidencehub-rview-menu",id:l+"columns",role:"menu","aria-label":t.columns,hidden:c!=="columns",onKeyDown:nt,children:[h(Cn,{heading:t.presets,sets:e.sets,onSet:e.onSet}),r.map(u=>u.fixed?P("div",{className:"local-evidencehub-rview-menu-item",role:"menuitemcheckbox","aria-checked":"true","aria-disabled":"true",tabIndex:-1,children:[h("span",{className:"local-evidencehub-rview-box","aria-hidden":"true",children:h(L,{name:"tick"})}),h("span",{className:"local-evidencehub-rview-menu-label",children:u.title}),h("span",{className:"local-evidencehub-rview-menu-hint",children:t.always})]},u.key):P("button",{type:"button",className:"local-evidencehub-rview-menu-item",role:"menuitemcheckbox","aria-checked":u.active,tabIndex:-1,onClick:()=>e.onColumn(u.key,!u.active),children:[h("span",{className:"local-evidencehub-rview-box","aria-hidden":"true",children:h(L,{name:"tick"})}),h("span",{className:"local-evidencehub-rview-menu-label",children:u.title})]},u.key)),h("div",{className:"local-evidencehub-rview-menu-sep",role:"separator"}),P("button",{type:"button",className:"local-evidencehub-rview-menu-item",role:"menuitem",tabIndex:-1,"aria-disabled":e.usedefault,onClick:()=>{e.usedefault||e.onDefaultColumns()},children:[h(L,{name:"columns"}),h("span",{className:"local-evidencehub-rview-menu-label",children:t.defaultcolumns})]}),P("button",{type:"button",className:"local-evidencehub-rview-menu-item",role:"menuitem",tabIndex:-1,"aria-disabled":!e.haswidths,onClick:()=>{e.haswidths&&e.onResetWidths()},children:[h(L,{name:"reset"}),h("span",{className:"local-evidencehub-rview-menu-label",children:t.resetwidths})]})]})]}),P("div",{className:"local-evidencehub-rview-anchor",children:[z("view",he,t.view,d),P("div",{className:"local-evidencehub-rview-menu",id:l+"view",role:"menu","aria-label":t.view,hidden:c!=="view",onKeyDown:nt,children:[B.map(([u,S,W])=>P("button",{type:"button",className:"local-evidencehub-rview-menu-item",role:"menuitemradio","aria-checked":e.view===u,tabIndex:-1,onClick:()=>{e.onView(u),i(null),_.current.view?.focus()},children:[h(L,{name:u}),h("span",{className:"local-evidencehub-rview-menu-label",children:S}),W!==""?h("span",{className:"local-evidencehub-rview-menu-hint",children:W}):null,h(L,{name:"tick",className:"local-evidencehub-rview-tick"})]},u)),h(qr,{links:e.viewlinks??[],tableurl:e.tableurl,label:t.coretable})]})]}),e.downloads.length>0?P("div",{className:"local-evidencehub-rview-anchor",children:[z("download","download",t.download,d),h("div",{className:"local-evidencehub-rview-menu",id:l+"download",role:"menu","aria-label":t.download,hidden:c!=="download",onKeyDown:nt,children:e.downloads.map(u=>P("a",{className:"local-evidencehub-rview-menu-item",role:"menuitem",tabIndex:-1,href:u.href,children:[h(L,{name:"download"}),h("span",{className:"local-evidencehub-rview-menu-label",children:u.label})]},u.key))})]}):null]})]}),h("div",{className:"local-evidencehub-rview-capsule local-evidencehub-rview-searchcap",children:p?P("span",{className:"local-evidencehub-rview-search",children:[e.searching&&ae?h("span",{className:"local-evidencehub-rview-spin","aria-hidden":"true"}):h(L,{name:"search"}),h("input",{ref:a,type:"search","aria-label":t.search,placeholder:t.search,autoComplete:"off",value:e.search,onChange:u=>e.onSearch(u.target.value),onKeyDown:u=>{u.key==="Escape"&&(u.preventDefault(),T(!0))},onFocus:M.forget,onBlur:()=>{e.search===""&&M.afterPress(()=>T(!1))}}),e.search!==""?h("button",{type:"button",className:"local-evidencehub-rview-eraser","aria-label":t.cleartext,"data-local-evidencehub-tip":t.cleartext,onMouseDown:u=>u.preventDefault(),onClick:()=>{e.onSearch(""),a.current?.focus()},children:h(L,{name:"eraser"})}):null]}):h("button",{ref:v,type:"button",className:"local-evidencehub-rview-iconbtn","aria-label":t.search,"data-local-evidencehub-tip":t.search,onClick:()=>{i(null),E(!0)},children:h(L,{name:"search"})})}),h(Nn,{labels:t,id:l+"filters",hidden:c!=="filters",facets:e.facets,values:e.values,total:e.total,note:e.panelnote,onChange:e.onFacet,onClear:e.onClearFilters,onShow:()=>{i(null),_.current.filters?.focus()}})]}),P("div",{className:"local-evidencehub-rview-chips","data-region":"local-evidencehub-chips",hidden:Z===0&&!e.aside,children:[n.map(u=>P("button",{type:"button",className:"local-evidencehub-rview-chip","aria-label":F(t.removefilter,u.text),onClick:()=>e.onRemoveChip(u.key),children:[h("span",{children:u.text}),h(L,{name:"close"})]},u.key)),re?P("button",{type:"button",className:"local-evidencehub-rview-chip","aria-label":F(t.removefilter,F(t.searchchip,e.search.trim())),onClick:()=>e.onSearch(""),children:[h("span",{children:F(t.searchchip,e.search.trim())}),h(L,{name:"close"})]}):null,Z>1?h("button",{type:"button",className:"local-evidencehub-rview-clearall",onClick:()=>{e.onClearAll(),E(!1)},children:t.clearall}):null,e.aside??null]})]})};var Et="validity:status",ot="competency:competency",Tn="user:cohort",Ct=e=>e.facet!==""&&e.options.length>0,In=e=>{try{let t=JSON.parse(e.values||"{}");return t!==null&&typeof t=="object"?t:{}}catch{return{}}},Fn=e=>e.reduce((t,n)=>({...t,...In(n)}),{}),_e=e=>{if(!e.applied||e.facet==="")return"";let t=In(e),n=t[`${e.name}_value`];return n==null||Number(t[`${e.name}_operator`]??0)!==1?"":String(n)},at=(e,t)=>e.map(n=>t===void 0||n.name===t.name?{...n,applied:!1,values:"{}"}:n),St=(e,t,n)=>e.map(r=>r.name===t.name?{...r,applied:n!=="",values:JSON.stringify({[`${r.name}_operator`]:n===""?0:1,[`${r.name}_value`]:n})}:r),An=e=>{let t=_e(e);return t===""?"":e.options.find(n=>n.value===t)?.label??""};import{Fragment as to,jsx as He,jsxs as xt}from"react/jsx-runtime";var Qr=["auto","table","cards"],Yr=(e,t)=>{switch(t){case"validity":return e.presetvalidity;case"evidence":return e.presetevidence;default:return t}},Xr=(e,t)=>{let n={label:e.searchoptions,nomatch:e.nooptionmatch};return t.name===Tn?n={label:e.searchcohorts,nomatch:e.nocohortmatch}:t.name===ot&&(n={label:e.searchcompetencies,nomatch:e.nocompetencymatch}),{name:t.name,title:t.title,options:t.options,groupings:[],find:n}},jr=(e,t)=>{let n=An(t);return{key:t.name,text:n===""?t.title:Le(e.filterchip,{title:t.title,value:n})}},Jr=(e,t)=>t==="all"?`${e}&scope=all`:e,Zr=(e,t,n,r)=>{let l=new URLSearchParams({scope:e});return t!==""&&l.set("search",t),n!==""&&(l.set("sort",n),l.set("dir",r==="desc"?"desc":"asc")),l.toString()},eo=({labels:e,suspended:t,onAccounts:n})=>xt("div",{className:"local-evidencehub-rview-fgroup","data-region":"local-evidencehub-accounts",children:[He("span",{className:"local-evidencehub-rview-fpanel-head",children:e.accounts}),He(rt,{label:e.accounts,small:!0,value:t?"all":"active",options:[{value:"active",label:e.activeonly},{value:"all",label:e.includesuspended}],onChange:r=>{r==="all"!==t&&n(r==="all")}})]}),Dn=e=>{let{labels:t,filters:n,summary:r}=e,l=n.filter(Ct),s=n.filter(i=>!Ct(i)),a=i=>n.find(p=>p.name===i),v=Zr(e.scope,e.appliedsearch,e.sort,e.direction),m=e.downloadable&&e.downloadurl!==""?e.formats.map(i=>({key:i.value,label:i.label,href:`${e.downloadurl}&${v}&download=${encodeURIComponent(i.value)}`})):[],c=e.presets.map(i=>({name:i.name,label:Yr(t,i.name),active:i.active}));return He(Pn,{labels:t,narrow:e.narrow,scopes:[{value:"attention",label:t.attention,count:r===null?void 0:R(r.attention)},{value:"all",label:t.all,count:r===null?void 0:R(r.pairs)}],scope:e.scope,total:e.total,facets:l.map(i=>Xr(t,i)),values:Object.fromEntries(l.map(i=>[i.name,_e(i)])),panelnote:xt(to,{children:[He(eo,{labels:t,suspended:e.suspended,onAccounts:e.onAccounts}),s.length>0?xt("p",{className:"local-evidencehub-rview-note",children:[t.morefiltershelp," ",He("a",{href:e.tableurl,children:t.morefilters})]}):null]}),chips:n.filter(i=>i.applied).map(i=>jr(t,i)),columns:e.columns,sets:c,usedefault:e.usedefault,haswidths:e.haswidths,view:e.view,views:Qr,tableurl:e.tableurl,viewlinks:e.matrixurl===""?[]:[{key:"matrix",label:t.matrix,href:Jr(e.matrixurl,e.scope),icon:"matrix"}],downloads:m,search:e.search,searchmin:e.searchmin,searching:e.searching,onScope:i=>e.onScope(i==="all"?"all":"attention"),onSearch:e.onSearch,onFacet:(i,p)=>{let E=a(i);E&&e.onFilter(E,p)},onRemoveChip:i=>{let p=a(i);p&&e.onRemoveFilter(p)},onClearFilters:e.onClearFilters,onClearAll:e.onClearAll,onColumn:e.onColumn,onSet:i=>{let p=e.presets.find(E=>E.name===i);p&&e.onPreset(p)},onDefaultColumns:e.onDefaultColumns,onResetWidths:e.onResetWidths,onView:e.onView})};import{Fragment as no,jsx as _n}from"react/jsx-runtime";var lt=({parts:e})=>_n(no,{children:e.map((t,n)=>_n("span",{className:n===0?"local-evidencehub-rview-c":"local-evidencehub-rview-sub",title:Te(t),dangerouslySetInnerHTML:{__html:t}},n))});import{Fragment as wo,jsx as de,jsxs as po}from"react/jsx-runtime";var ro={worker:260,competency:240,status:180,expiry:132,count:104,type:200,issuer:200,competencyidnumber:150,framework:200,issuedate:132,expirydate:132,verification:160,changed:160},oo=180,ao={worker:200,expiry:104,issuedate:104,expirydate:104,changed:104},lo=80,io=800,it=sn(ro,oo,ao,lo,io),Hn=-1,so=0,co=1,uo=2,mo=3,vo=4,bo=5,ho=e=>{switch(e){case uo:return"success";case mo:return"info";case vo:return"warning";case bo:return"danger";case co:case so:case Hn:default:return"neutral"}},Q=(e,t)=>e.cells.find(n=>n.key===t)?.html??"",Mt=({row:e})=>{let t=Q(e,"status");return t===""?null:po("span",{className:`local-evidencehub-rview-status local-evidencehub-rview-status--${ho(e.status)}`,title:Te(t),children:[e.status===Hn?de(L,{name:"lock"}):null,de("span",{dangerouslySetInnerHTML:{__html:t}})]})},On=({row:e,column:t})=>t==="status"?de(Mt,{row:e}):de(lt,{parts:[Q(e,t)]}),st=({row:e,label:t,onInspect:n})=>e.inspect?de("button",{type:"button",className:"btn btn-sm btn-outline-secondary local-evidencehub-rview-inspect","aria-label":e.inspectlabel,"data-userid":e.userid,"data-competencyid":e.competencyid,"data-title":e.drawertitle,onClick:r=>n(r.currentTarget),children:t}):null,ct=({row:e,identity:t})=>de(wo,{children:t.map(n=>{let r=Q(e,n.key);return r===""?null:de("span",{className:"local-evidencehub-rview-sub",title:Te(r),dangerouslySetInnerHTML:{__html:r}},n.key)})});import{Fragment as Bn,jsx as Y,jsxs as Oe}from"react/jsx-runtime";var fo=["worker","competency","status","expiry","type"],Vn=({row:e,column:t})=>Oe("div",{className:"local-evidencehub-rview-card-line",children:[Y("span",{className:"local-evidencehub-rview-card-key",children:t.title}),Y("span",{className:"local-evidencehub-rview-inline",dangerouslySetInnerHTML:{__html:Q(e,t.key)}})]}),go=(e,t,n,r,l)=>{let s=c=>t.find(i=>i.key===c),a=s("expiry"),v=s("type"),m=t.filter(c=>!fo.includes(c.key)&&Q(r,c.key).trim()!=="");return{head:Oe(Bn,{children:[Oe("div",{className:"local-evidencehub-rview-card-who",children:[Y("span",{className:"local-evidencehub-rview-card-name",dangerouslySetInnerHTML:{__html:Q(r,"worker")}}),Y(ct,{row:r,identity:n})]}),Y(st,{row:r,label:e.inspect,onInspect:l})]}),lines:Oe(Bn,{children:[Oe("div",{className:"local-evidencehub-rview-card-line",children:[Y("span",{className:"local-evidencehub-rview-inline",dangerouslySetInnerHTML:{__html:Q(r,"competency")}}),s("status")?Y(Mt,{row:r}):null]}),a?Y(Vn,{row:r,column:a}):null,v?Y(Vn,{row:r,column:v}):null]}),fields:m.map(c=>({key:c.key,title:c.title,content:Y(lt,{parts:[Q(r,c.key)]})}))}},Wn=({labels:e,columns:t,identity:n,rows:r,single:l,selection:s,onInspect:a})=>Y(dn,{labels:e,rows:r,single:l,selection:s,renderCard:v=>go(e,t,n,v,a)});import{jsx as Kn,jsxs as Pt}from"react/jsx-runtime";var zn=({labels:e,count:t,workers:n,posting:r,onExport:l})=>Pt("div",{className:"local-evidencehub-rview-dock",role:"region","aria-label":e.dock,"data-region":"local-evidencehub-dock",children:[Pt("span",{className:"local-evidencehub-rview-dockcount","aria-live":"polite",children:[F(e.selected,R(t)),Pt("span",{className:"local-evidencehub-rview-dockworkers",children:[" \xB7 ",Je(e,"selectedworkers",n,R(n))]})]}),Kn("div",{className:"local-evidencehub-rview-dockactions",children:Kn("button",{type:"button",className:"btn btn-primary",disabled:r,onClick:l,children:e.exportdossiers})})]});var Ve=(e,t,n)=>{let r=document.createElement("input");r.type="hidden",r.name=t,r.value=n,e.appendChild(r)},Gn=e=>{let t=document.createElement("form");t.method="post",t.action=e.action,t.hidden=!0,Ve(t,"contextid",String(e.contextid)),Ve(t,"action","exportdossiers"),Ve(t,"sesskey",e.sesskey),Ve(t,"templateid",String(e.templateid)),e.pairs.forEach(n=>Ve(t,"pairs[]",`${n.userid}:${n.competencyid}`)),document.body.appendChild(t),t.submit(),t.remove()};import{jsx as Be,jsxs as $n}from"react/jsx-runtime";var Un=({labels:e,columns:t,identity:n,rows:r,widths:l,sort:s,direction:a,selection:v,onInspect:m,onSort:c,onWidth:i,onWidthCommit:p})=>Be(cn,{labels:e,columns:t,lead:"worker",rows:r,widths:l,sizing:it,sort:s,direction:a,selection:v,renderLead:E=>$n("div",{className:"local-evidencehub-rview-who",children:[$n("div",{className:"local-evidencehub-rview-who-text",children:[Be("span",{className:"local-evidencehub-rview-c",dangerouslySetInnerHTML:{__html:Q(E,"worker")}}),Be(ct,{row:E,identity:n})]}),Be(st,{row:E,label:e.inspect,onInspect:m})]}),renderCell:(E,_)=>Be(On,{row:E,column:_.key}),onSort:c,onWidth:i,onWidthCommit:p});import{fetchOne as We}from"@moodle/lms/core/ajax";var qn=(e,t,n)=>We({methodname:"local_evidencehub_report_rows",args:{...e,...t,facets:n}}),Qn=(e,t,n)=>We({methodname:"local_evidencehub_report_summary",args:{...e,scope:t,search:n}}),Yn=(e,t,n)=>We({methodname:"local_evidencehub_set_report_preference",args:{...e,usedefault:t.usedefault,columns:t.columns,widths:t.widths,suspended:n===null?-1:Number(n)}}),Xn=(e,t)=>We({methodname:"core_reportbuilder_set_filters",args:{reportid:e,parameters:"{}",values:JSON.stringify(t)}}),Lt=e=>We({methodname:"core_reportbuilder_filters_reset",args:{reportid:e,parameters:"{}"}});import{jsx as ve,jsxs as To}from"react/jsx-runtime";var yo=300,ko=500,Ro=3e3,jn="local_evidencehub_hub_view",No=["worker","competency","status","expiry","count","type","issuer"],Jn="local_evidencehub/hub:filters",Zn="local_evidencehub/hub:preference",Ke={rows:!1,facets:!1,band:!1},er={rows:!0,facets:!0,band:!0},Eo=e=>Object.entries(e).map(([t,n])=>({key:t,width:n})),Co=(e,t,n)=>{let r=Eo(n);return e&&r.length===0?{usedefault:!0,columns:[],widths:[]}:{usedefault:!1,columns:t,widths:r}},So=(e,t)=>{if(e===null)return null;let{columns:n,suspended:r}=t,l={...e.preference,suspended:r??e.preference.suspended};if(n===void 0)return{...e,preference:l};let s=new Set(n.keys);return{...e,columns:e.columns.map(a=>a.fixed?a:{...a,active:s.has(a.key)}),presets:e.presets.map(a=>{let v=a.columns.filter(m=>e.columns.some(c=>c.key===m));return{...a,active:v.length===s.size&&v.every(m=>s.has(m))}}),preference:{...l,usedefault:n.usedefault,columns:n.usedefault?[]:n.keys}}},xo=(e,t,n)=>(e??t?.filters??[]).map(r=>n[r.name]?{...r,options:n[r.name].options}:r),Mo=e=>e===null?{allcolumns:[],usedefault:!0,suspended:!1,candecide:!1}:{allcolumns:e.columns,usedefault:e.preference.usedefault,suspended:e.preference.suspended,candecide:e.candecide},Po=(e,t)=>{let n=t.find(r=>r.name===Et&&r.applied);return{sort:e?.sort??"",direction:e?.direction??"",downloadable:e!==null&&e.total>0,chosenstatus:n?_e(n):""}},Lo=e=>{let{labels:t,reportid:n}=e,r=Tt(()=>({contextid:e.contextid,templateid:e.templateid}),[e.contextid,e.templateid]),l=x(null),s=rn(l),[a,v]=H(()=>on(jn)),m={scope:"attention",search:"",page:0,perpage:e.perpage,sort:"",direction:"asc"},c=x(m),[i,p]=H(m),[E,_]=H(""),[M,f]=H(null),[T,y]=H(!0),[ae,re]=H(!1),[Z,be]=H(null),[le,z]=H(!0),[he,d]=H(!1),[w,A]=H(!1),[B,O]=H(!1),u=x(0),S=x(Ke),W=x(Promise.resolve()),X=x(0),ze=x({}),ie=x({}),pe=x(null),[nr,It]=H(null),se=x({}),[Ft,At]=H({}),I=Tt(()=>So(M,Ft),[M,Ft]),[dt,rr]=H({}),mt=x({}),[or,ar]=H({}),[Dt,we]=H(()=>new Set),[_t,Ht]=H(!1),vt=x(new Map),Ge=x(0),$e=x(0),Ot=x(!1),fe=x(null),ge=x(null),ce=x(null),G=x(null),Vt=x(!1),ye=x(null),Ue=x(null),bt=x(!1),qe=x(()=>{}),Qe=x(null),Ye=me((o,b)=>{let k=`${o}:${b}`,C=vt.current.get(k);return C===void 0&&(C=vt.current.size+1,vt.current.set(k,C)),C},[]),Ce=me(o=>{mt.current=o,rr(o)},[]),ke=me((o,b)=>{let k=++Ge.current;Ot.current=b,fe.current||(fe.current=J("local_evidencehub/hub:rows")),y(!0),qn(r,o,b).then(C=>{k===Ge.current&&(C.counted&&ar(Object.fromEntries(C.filters.map($=>[$.name,$]))),Vt.current||(Vt.current=!0,Ce(Object.fromEntries(C.preference.widths.map($=>[$.key,$.width])))),C.page!==c.current.page&&(c.current={...c.current,page:C.page},p(c.current)),ie.current[Jn]||(pe.current=null,It(null)),ie.current[Zn]||(se.current={},At({})),f(C),we($=>{let Pe=new Set(C.rows.filter(Ne=>Ne.selectable).map(Ne=>Ye(Ne.userid,Ne.competencyid))),nn=Array.from($).filter(Ne=>C.candecide&&Pe.has(Ne));return nn.length===$.size?$:new Set(nn)}),re(Object.keys(ie.current).length>0),y(!1))}).catch(()=>{k===Ge.current&&(re(!0),y(!1))})},[r,Ye,Ce]),Re=me(o=>{let b=++$e.current;ge.current||(ge.current=J("local_evidencehub/hub:band")),z(!0),Qn(r,o.scope,o.search).then(k=>{b===$e.current&&(be(k),d(!1),z(!1))}).catch(()=>{b===$e.current&&(d(!0),z(!1))})},[r]),ee=me(o=>{S.current={rows:S.current.rows||o.rows,facets:S.current.facets||o.facets,band:S.current.band||o.band}},[]),ht=me(o=>{let b=Object.values(ie.current);return b.length===0?!1:(ee(o),b.forEach(k=>k()),!0)},[ee]),ue=me((o,b)=>{c.current={...c.current,...o},p(c.current),we(new Set);let k={rows:!0,facets:b,band:b};if(u.current>0){ee(k);return}ht(k)||(ke(c.current,b),b&&Re(c.current))},[ke,Re,ee,ht]);ut(()=>{!T&&fe.current&&(fe.current(),fe.current=null)},[T,M,ae]),ut(()=>{!le&&ge.current&&(ge.current(),ge.current=null)},[le,Z,he]),ut(()=>{ke(c.current,!0),Re(c.current)},[ke,Re]),ut(()=>()=>{ce.current!==null&&window.clearTimeout(ce.current),Qe.current!==null&&window.clearTimeout(Qe.current),G.current?.(),qe.current()},[]);let lr=o=>{v(o),an(jn,o)},Bt=o=>{_(o),ce.current!==null&&(window.clearTimeout(ce.current),ce.current=null)},ir=o=>{Bt(o);let b=o.trim(),k=b.length>=e.searchmin?b:"";if(k===c.current.search){G.current?.(),G.current=null;return}if(o===""){G.current?.(),G.current=null,ue({search:"",page:0},!0);return}G.current||(G.current=J("local_evidencehub/hub:search")),ce.current=window.setTimeout(()=>{ce.current=null,ue({search:k,page:0},!0),G.current?.(),G.current=null},yo)},Wt=o=>{let b=X.current===0?o():W.current.then(o);return X.current+=1,W.current=b.catch(()=>{}).then(()=>{X.current-=1}),b},pt=(o,b,k)=>{let C=()=>pt(o,b,k),$=J(o);u.current+=1,A(!0),ze.current[o]=C,delete ie.current[o],fe.current!==null&&ee({rows:!0,facets:Ot.current,band:!1}),Ge.current+=1,k&&(O(!0),we(new Set),ee({...Ke,band:ge.current!==null}),$e.current+=1),Wt(b).then(()=>{k&&(c.current={...c.current,page:0},we(new Set)),ee(k?er:{...Ke,rows:!0})}).catch(()=>{ze.current[o]===C&&(ie.current[o]=C)}).finally(()=>{if(u.current-=1,u.current===0){A(!1),O(!1),Object.keys(ie.current).length>0&&re(!0);let Pe=S.current;S.current=Ke,p(c.current),Pe.rows&&ke(c.current,Pe.facets),Pe.band&&Re(c.current)}$()})},Kt=o=>{if(!ht(o)){if(u.current>0){ee(o);return}o.rows&&ke(c.current,o.facets),o.band&&Re(c.current)}},wt=(o,b)=>{pe.current=o,It(o),pt(Jn,b,!0)},ft=o=>wt(o,()=>Xn(n,Fn(o))),j=xo(nr,I,or),zt=(o,b)=>{let k=j.find(C=>C.name===o);k&&ft(St(pe.current??j,k,b))},{allcolumns:Se,usedefault:Gt,suspended:sr,candecide:cr}=Mo(I),$t=Se.filter(o=>!o.fixed&&o.active).map(o=>o.key),Ut=()=>{let{columns:o,suspended:b}=se.current,{usedefault:k,keys:C}=o??{usedefault:Gt,keys:$t};return Yn(r,Co(k,C,mt.current),b??null)},Xe=o=>{se.current={...se.current,...o},At(se.current),pt(Zn,Ut,se.current.suspended!==void 0)},qt=()=>{let o=J("local_evidencehub/hub:widths");Wt(Ut).catch(()=>{}).finally(o)},ur=(o,b)=>{let k=se.current.columns?.keys??$t;Xe({columns:{usedefault:!1,keys:b?[...k,o]:k.filter(C=>C!==o)}})},Qt=()=>{ye.current!==null&&(window.clearTimeout(ye.current),ye.current=null),bt.current&&(bt.current=!1,qt()),Ue.current?.(),Ue.current=null};qe.current=Qt;let dr=(o,b,k=!1)=>{let C={...mt.current};if(b===null?delete C[o]:C[o]=b,Ce(C),bt.current=!0,!k){Qt();return}ye.current!==null&&window.clearTimeout(ye.current),Ue.current||(Ue.current=J("local_evidencehub/hub:width")),ye.current=window.setTimeout(()=>qe.current(),ko)},mr=o=>Xe({columns:{usedefault:!1,keys:o.columns}}),vr=o=>{let k=(I?.sort??"")===o&&I?.direction==="asc"?"desc":"asc";ue({sort:o,direction:k,page:0},!1)},Yt=o=>{let b=J("local_evidencehub/hub:inspect");wn(o,e.contextid,e.templateid).finally(b)},xe=Tt(()=>(I?.rows??[]).map(o=>({...o,id:Ye(o.userid,o.competencyid)})),[I,Ye]),Xt=cr&&e.exportform!==null,gt=new Set(xe.filter(o=>!o.selectable).map(o=>o.id)),Me=xe.filter(o=>Dt.has(o.id)),br=(o,b)=>we(k=>{let C=new Set(k);return b&&!gt.has(o)?C.add(o):C.delete(o),C}),hr=o=>we(()=>o?new Set(xe.filter(b=>!gt.has(b.id)).map(b=>b.id)):new Set),jt=Xt?{selected:Dt,locked:gt,label:o=>F(t.selectrow,o.drawertitle),pagelabel:t.selectpage,onSelect:br,onSelectPage:hr}:void 0,pr=()=>{e.exportform===null||Me.length===0||_t||(Ht(!0),Qe.current=window.setTimeout(()=>{Qe.current=null,Ht(!1)},Ro),Gn({...e.exportform,contextid:e.contextid,templateid:e.templateid,pairs:Me.map(o=>({userid:o.userid,competencyid:o.competencyid}))}))},wr=j.some(o=>o.applied)||i.search!==""||i.scope!=="all",Jt=Se.filter(o=>o.key.startsWith("identity:")),Zt=Se.filter(o=>o.key==="worker"||o.key==="competency"||!o.fixed&&o.active),en=a==="cards"||a==="auto"&&s,tn=null;I!==null&&(tn=en?ve(Wn,{labels:t,columns:Zt,identity:Jt,rows:xe,single:s,selection:jt,onInspect:Yt}):ve(Un,{labels:t,columns:Zt,identity:Jt,rows:xe,widths:dt,sort:I.sort,direction:I.direction,selection:jt,onInspect:Yt,onSort:vr,onWidth:dr,onWidthCommit:()=>qe.current()}));let fr=No.map(o=>({key:o,title:o==="worker"?t.worker:"",sortable:!1,default:!0,active:!0,fixed:o==="worker"})),gr=new Set(Me.map(o=>o.userid)).size,je=Po(I,j);return To("div",{className:"local-evidencehub-rview-root",ref:l,"data-region":"local-evidencehub-hubview",children:[ve(gn,{labels:t,summary:Z,loading:le||B,error:he,canfilter:I!==null,chosenstatus:je.chosenstatus,onStatus:o=>zt(Et,String(o)),onCompetency:o=>zt(ot,String(o)),onRetry:()=>Kt({...Ke,band:!0})}),ve(Dn,{labels:t,narrow:s,scope:i.scope,summary:Z,total:I===null?null:I.total,filters:j,columns:Se.filter(o=>!o.key.startsWith("identity:")),presets:I?.presets??[],usedefault:Gt,haswidths:Object.keys(dt).length>0,suspended:sr,view:a,search:E,searchmin:e.searchmin,searching:T,matrixurl:e.matrixurl,tableurl:e.tableurl,downloadurl:e.downloadurl,formats:e.formats,appliedsearch:i.search,sort:je.sort,direction:je.direction,downloadable:je.downloadable,onScope:o=>ue({scope:o,page:0},!0),onSearch:ir,onFilter:(o,b)=>ft(St(pe.current??j,o,b)),onRemoveFilter:o=>ft(at(pe.current??j,o)),onClearFilters:()=>wt(at(j),()=>Lt(n)),onClearAll:()=>{Bt(""),G.current?.(),G.current=null;let o=c.current.search!=="";c.current={...c.current,search:""},pe.current!==null||j.some(b=>b.applied)?(wt(at(j),()=>Lt(n)),o&&ee(er)):ue({page:0},!0)},onAccounts:o=>Xe({suspended:o}),onColumn:ur,onPreset:mr,onDefaultColumns:()=>{Ce({}),Xe({columns:{usedefault:!0,keys:Se.filter(o=>!o.fixed&&o.default).map(o=>o.key)}})},onResetWidths:()=>{Ce({}),qt()},onView:lr}),ve(vn,{labels:t,loading:T||w,loaded:I!==null,error:ae,total:I?.total??0,filtered:wr,cards:en,narrow:s,skeleton:{columns:fr,lead:"worker",widths:dt,sizing:it},dock:I!==null&&Xt&&Me.length>0?ve(zn,{labels:t,count:Me.length,workers:gr,posting:_t,onExport:pr}):null,onRetry:()=>Kt({rows:!0,facets:!0,band:!1}),children:tn}),I!==null&&I.total>0?ve(ln,{labels:t,page:i.page,perpage:i.perpage,perpages:e.perpages,total:I.total,shown:I.rows.length,narrow:s,onPage:o=>ue({page:o},!1),onPerpage:o=>ue({perpage:o,page:0},!1)}):null]})},tr=Lo;import{jsx as Fo}from"react/jsx-runtime";var Io=e=>e.mount==="hub"?Fo(tr,{...e}):null,xl=Io;export{xl as default};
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
 * Strings read from the view's labels: caption, loading, loaderror, retry, empty, nomatch, nomatchhelp,
 * scrollhint.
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
 * included, sends it again first. What else was asked meanwhile is read whether it lands or not.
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
