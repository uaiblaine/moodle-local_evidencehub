import{useCallback as he,useEffect as ze,useMemo as on,useRef as P,useState as M}from"react";import{useEffect as Fr,useState as Or}from"react";var Ar=576,Vn=e=>{let[t,n]=Or(!1);return Fr(()=>{let o=e.current;if(!o||typeof ResizeObserver>"u")return;let r=new ResizeObserver(s=>{let a=s[0]?.contentRect.width??o.clientWidth;n(a>0&&a<Ar)});return r.observe(o),()=>r.disconnect()},[e]),t},$n=e=>{try{let t=window.localStorage.getItem(e);return t==="table"||t==="cards"?t:"auto"}catch{return"auto"}},Wn=(e,t)=>{try{window.localStorage.setItem(e,t)}catch{}};import{useId as Ir}from"react";var K=(e,t)=>(e||"").split("{$a}").join(t),Tt=(e,t)=>Object.entries(t).reduce((n,[o,r])=>n.split(`{$a->${o}}`).join(r),e||""),Gn=(e,t,n,o)=>K(n===1&&e[`${t}_one`]?e[`${t}_one`]:e[t],o),L=e=>{let t=document.documentElement.lang||void 0;try{return new Intl.NumberFormat(t).format(e)}catch{return String(e)}};var De=e=>{let t=document.createElement("template");return t.innerHTML=e,(t.content.textContent||"").replace(/\s+/g," ").trim()};import{jsx as ae,jsxs as Ft}from"react/jsx-runtime";var Br=(e,t)=>[...new Set([1,e-1,e,e+1,t])].filter(n=>n>=1&&n<=t).sort((n,o)=>n-o),Kn=({labels:e,page:t,perpage:n,perpages:o,total:r,shown:s,narrow:a,onPage:u,onPerpage:c})=>{let l=Ir(),m=Math.max(1,Math.ceil(r/n)),d=t+1,v=r>0?t*n+1:0,p=r>0?v+s-1:0,g=(f,R,E)=>ae("button",{type:"button","aria-disabled":R||void 0,onClick:R?void 0:()=>u(E),children:f}),h=[];if(a)h=[ae("span",{className:"local-evidencehub-rview-pager-gap",children:Tt(e.pageof,{page:L(d),pages:L(m)})},"of")];else{let f=Br(d,m);f.forEach((R,E)=>{E>0&&R-f[E-1]>1&&h.push(ae("span",{className:"local-evidencehub-rview-pager-gap","aria-hidden":"true",children:"\u2026"},`gap${R}`)),h.push(ae("button",{type:"button","aria-current":R===d?"page":void 0,onClick:()=>u(R-1),children:L(R)},R))})}return Ft("div",{className:"local-evidencehub-rview-foot",children:[ae("span",{className:"local-evidencehub-rview-num","data-region":"local-evidencehub-range",children:Tt(e.range,{from:L(v),to:L(p),total:L(r)})}),m>1?Ft("nav",{className:"local-evidencehub-rview-pager","aria-label":e.pages,children:[g(e.previous,d===1,t-1),h,g(e.next,d===m,t+1)]}):null,Ft("span",{className:"local-evidencehub-rview-perpage",children:[ae("label",{htmlFor:l,children:e.perpage}),ae("select",{id:l,className:"form-select form-select-sm",value:n,onChange:f=>c(Number(f.target.value)),children:o.map(f=>ae("option",{value:f,children:L(f)},f))})]})]})};var ce=e=>{let t=window.M?.util;t?.js_pending(e);let n=!0;return()=>{n&&(n=!1,t?.js_complete(e))}};import{useRef as Gr}from"react";import{useState as $r}from"react";import{useEffect as Hr,useRef as it}from"react";var Un=(e,t,n,o,r)=>({defaultWidth:s=>e[s]??t,minimumWidth:s=>n[s]??o,maximum:r}),Y=(e,t,n)=>Math.min(e.maximum,Math.max(e.minimumWidth(n),t[n]??e.defaultWidth(n)));import{jsx as x,jsxs as ue}from"react/jsx-runtime";var st=16,Dr={ascending:"\u25B2",descending:"\u25BC",none:""},_r=(e,t)=>e?t==="asc"?"ascending":"descending":"none",Vr=({selection:e,rows:t})=>{let n=it(null),o=t.filter(a=>!e.locked.has(a.id)),r=o.filter(a=>e.selected.has(a.id)).length,s=o.length>0&&r===o.length;return Hr(()=>{n.current&&(n.current.indeterminate=r>0&&!s)},[r,s]),ue("label",{className:"local-evidencehub-rview-pickwrap",children:[x("input",{ref:n,type:"checkbox",className:"local-evidencehub-rview-pick",checked:s,disabled:o.length===0,onChange:a=>e.onSelectPage(a.target.checked)}),x("span",{className:"visually-hidden",children:e.pagelabel})]})},Ot=({selection:e,row:t})=>e.locked.has(t.id)?x("span",{className:"local-evidencehub-rview-pickwrap local-evidencehub-rview-pick--none"}):ue("label",{className:"local-evidencehub-rview-pickwrap",children:[x("input",{type:"checkbox",className:"local-evidencehub-rview-pick",checked:e.selected.has(t.id),onChange:n=>e.onSelect(t.id,n.target.checked)}),x("span",{className:"visually-hidden",children:e.label(t)})]}),jn=({labels:e,columns:t,lead:n,rows:o,widths:r,sizing:s,sort:a,direction:u,selection:c,renderLead:l,renderCell:m,onSort:d,onWidth:v,onWidthCommit:p})=>{let g=it(null),h=it(null),f=it(null),R=t.reduce((b,k)=>b+Y(s,r,k.key),0),E=b=>{b.currentTarget.classList.toggle("is-scrolled",b.currentTarget.scrollLeft>0)},y=(b,k)=>{let T=h.current?.querySelector(`col[data-col="${CSS.escape(b)}"]`);!T||!h.current||(T.style.width=`${k}px`,h.current.style.width=`${R-Y(s,r,b)+k}px`)},q=(b,k)=>Math.round(Math.min(s.maximum,Math.max(s.minimumWidth(b),k))),$=(b,k)=>{if(b.button!==0)return;b.preventDefault(),b.currentTarget.setPointerCapture(b.pointerId),b.currentTarget.classList.add("is-active");let T=Y(s,r,k);f.current={key:k,x:b.clientX,width:T,now:T}},W=b=>{let k=f.current;if(!k)return;let T=document.documentElement.dir==="rtl",D=(b.clientX-k.x)*(T?-1:1),A=q(k.key,k.width+D);A!==k.now&&(y(k.key,A),k.now=A)},F=b=>{let k=f.current;f.current=null,b.currentTarget.classList.remove("is-active"),k&&k.now!==k.width&&v(k.key,k.now)},ie=(b,k)=>{let T=document.documentElement.dir==="rtl",D=0;if(b.key==="ArrowRight")D=T?-st:st;else if(b.key==="ArrowLeft")D=T?st:-st;else if(b.key==="Home"){b.preventDefault(),v(k,null,!0);return}if(D===0)return;b.preventDefault();let A=q(k,Y(s,r,k)+D);A!==Y(s,r,k)&&v(k,A,!0)};return x("div",{className:"local-evidencehub-rview-gridframe",ref:g,tabIndex:0,role:"region","aria-label":e.grid,onScroll:E,children:ue("table",{className:"local-evidencehub-rview-grid",ref:h,style:{width:`${R}px`},children:[x("caption",{className:"visually-hidden",children:e.caption}),x("colgroup",{children:t.map(b=>x("col",{"data-col":b.key,style:{width:`${Y(s,r,b.key)}px`}},b.key))}),x("thead",{children:x("tr",{children:t.map(b=>{let k=_r(a===b.key,u),T=x("span",{className:"local-evidencehub-rview-th-title",children:b.title}),D=b.sortable?ue("button",{type:"button",className:"local-evidencehub-rview-sortbtn",onClick:()=>d(b.key),children:[T,x("span",{className:"local-evidencehub-rview-arrow","aria-hidden":"true",children:Dr[k]})]}):x("span",{className:"local-evidencehub-rview-plain",children:T});return ue("th",{scope:"col",className:b.key===n?"local-evidencehub-rview-fixed":void 0,"aria-sort":b.sortable?k:void 0,title:b.title,"data-column":b.key,children:[c&&b.key===n?ue("div",{className:"local-evidencehub-rview-lead",children:[x(Vr,{selection:c,rows:o}),D]}):D,x("span",{className:"local-evidencehub-rview-resize",role:"separator","aria-orientation":"vertical","aria-label":K(e.resize,b.title),"aria-valuemin":s.minimumWidth(b.key),"aria-valuemax":s.maximum,"aria-valuenow":Y(s,r,b.key),tabIndex:0,onPointerDown:A=>$(A,b.key),onPointerMove:W,onPointerUp:F,onPointerCancel:F,onDoubleClick:()=>{Y(s,r,b.key)!==s.defaultWidth(b.key)&&v(b.key,null)},onKeyDown:A=>ie(A,b.key),onBlur:p})]},b.key)})})}),x("tbody",{children:o.map(b=>x("tr",{"data-record":b.id,className:c?.selected.has(b.id)?"local-evidencehub-rview-row--selected":void 0,children:t.map(k=>k.key===n?x("th",{scope:"row",className:"local-evidencehub-rview-fixed",children:c?ue("div",{className:"local-evidencehub-rview-lead",children:[x(Ot,{selection:c,row:b}),l(b,k)]}):l(b,k)},k.key):x("td",{children:m(b,k)},k.key))},b.id))})]})})},qn=({columns:e,lead:t,widths:n,sizing:o})=>{let r=e.reduce((a,u)=>a+Y(o,n,u.key),0),s=["local-evidencehub-rview-skb--w80","local-evidencehub-rview-skb--w60","local-evidencehub-rview-skb--w40"];return x("div",{className:"local-evidencehub-rview-gridframe","aria-hidden":"true",children:ue("table",{className:"local-evidencehub-rview-grid",style:{width:`${r}px`},children:[x("colgroup",{children:e.map(a=>x("col",{style:{width:`${Y(o,n,a.key)}px`}},a.key))}),x("thead",{children:x("tr",{children:e.map(a=>x("th",{className:a.key===t?"local-evidencehub-rview-fixed":void 0,children:x("span",{className:"local-evidencehub-rview-plain",children:x("span",{className:"local-evidencehub-rview-th-title",children:a.title})})},a.key))})}),x("tbody",{children:Array.from({length:8},(a,u)=>x("tr",{className:"local-evidencehub-rview-sk",children:e.map((c,l)=>x("td",{className:c.key===t?"local-evidencehub-rview-fixed":void 0,children:x("span",{className:"local-evidencehub-rview-skb "+s[(u+l)%3]})},c.key))},u))})]})})};import{jsx as U,jsxs as _e}from"react/jsx-runtime";var Wr=({labels:e,row:t,single:n,selection:o,renderCard:r})=>{let[s,a]=$r(!1),u=r(t),c=!n||s,l=o?.selected.has(t.id)??!1;return _e("article",{className:"local-evidencehub-rview-card"+(l?" local-evidencehub-rview-card--selected":""),role:"listitem","data-record":t.id,children:[_e("div",{className:"local-evidencehub-rview-card-l1",children:[o?U(Ot,{selection:o,row:t}):null,u.head]}),u.lines,u.fields.length>0?_e("div",{className:"local-evidencehub-rview-card-more",children:[n?U("button",{type:"button",className:"btn btn-link btn-sm local-evidencehub-rview-linkbtn","aria-expanded":s,onClick:()=>a(!s),children:s?e.less:e.more}):null,c?U("dl",{className:"local-evidencehub-rview-card-list",children:u.fields.map(m=>_e("div",{className:"local-evidencehub-rview-card-item",children:[U("dt",{children:m.title}),U("dd",{children:m.content})]},m.key))}):null]}):null]})},Qn=({labels:e,rows:t,single:n,selection:o,renderCard:r})=>U("div",{className:"local-evidencehub-rview-cards"+(n?" local-evidencehub-rview-cards--single":""),role:"list",children:t.map(s=>U(Wr,{labels:e,row:s,single:n,selection:o,renderCard:r},s.id))}),zn=({single:e})=>U("div",{className:"local-evidencehub-rview-cards"+(e?" local-evidencehub-rview-cards--single":""),"aria-hidden":"true",children:Array.from({length:e?4:6},(t,n)=>_e("div",{className:"local-evidencehub-rview-card local-evidencehub-rview-sk",children:[U("span",{className:"local-evidencehub-rview-skb local-evidencehub-rview-skb--w60"}),U("span",{className:"local-evidencehub-rview-skb local-evidencehub-rview-skb--w80"}),U("span",{className:"local-evidencehub-rview-skb local-evidencehub-rview-skb--w60"}),U("span",{className:"local-evidencehub-rview-skb local-evidencehub-rview-skb--w40"})]},n))});import{Fragment as Jn,jsx as se,jsxs as Ne}from"react/jsx-runtime";var Kr=({labels:e,loaded:t,error:n,problem:o,total:r,filtered:s,cards:a,narrow:u,skeleton:c,children:l,onRetry:m})=>{let d=Ne("p",{className:"local-evidencehub-rview-error",role:"alert",children:[o??e.loaderror," ",se("button",{type:"button",className:"btn btn-sm btn-outline-secondary",onClick:m,children:e.retry})]});return n&&(!t||r===0)?d:t?r===0?Ne("div",{className:"local-evidencehub-rview-empty",children:[se("p",{className:"local-evidencehub-rview-empty-title",children:s?e.nomatch:e.empty}),s?se("p",{className:"local-evidencehub-rview-empty-text",children:e.nomatchhelp}):null]}):Ne("div",{className:"local-evidencehub-rview-dim",children:[n?d:null,l,a?null:se("p",{className:"local-evidencehub-rview-hint",children:e.scrollhint})]}):Ne(Jn,{children:[a?se(zn,{single:u}):se(qn,{...c}),se("span",{className:"visually-hidden",role:"status",children:e.loading})]})},Yn=e=>{let t=Gr(null);return Ne(Jn,{children:[Ne("section",{ref:t,className:"local-evidencehub-rview-region","aria-label":e.labels.caption,"aria-busy":e.loading,"data-region":"local-evidencehub-rows",tabIndex:-1,children:[e.loading&&e.loaded?se("div",{className:"local-evidencehub-rview-progress"}):null,se(Kr,{...e,onRetry:()=>{t.current?.focus(),e.onRetry()}})]}),e.dock??null]})};import{requireAsync as Xn}from"@moodle/lms/core/amd";var Zn=async e=>(await Xn("core/first"),Xn(e)),eo=async(e,t,n,o)=>{try{await(await Zn("local_evidencehub/drawer")).open(e,t,n,o)}catch(r){try{(await Zn("core/notification")).exception(r)}catch{window.console.error(r)}}};import{useRef as Ur}from"react";import{Fragment as Qr,jsx as C,jsxs as _}from"react/jsx-runtime";var jr="\u2013",lt=({label:e,value:t,sub:n})=>_("div",{className:"local-evidencehub-rview-tile",children:[C("div",{className:"local-evidencehub-rview-tile-label",children:e}),C("div",{className:"local-evidencehub-rview-tile-value",children:t}),C("div",{className:"local-evidencehub-rview-tile-sub",children:n})]}),to=({label:e,share:t,figure:n,title:o,disabled:r,onPress:s})=>C("li",{className:"local-evidencehub-rview-hitem",children:_("button",{type:"button",className:"local-evidencehub-rview-hrow",title:o,disabled:r,onClick:s,children:[C("span",{className:"local-evidencehub-rview-hrow-label",children:e}),C("span",{className:"local-evidencehub-rview-track","aria-hidden":"true",children:C("span",{className:"local-evidencehub-rview-fill",style:{width:`${Math.round(Math.min(1,Math.max(0,t))*100)}%`}})}),C("span",{className:"local-evidencehub-rview-hrow-n",children:n})]})}),qr=()=>_("div",{"aria-hidden":"true",children:[C("div",{className:"local-evidencehub-rview-band",children:Array.from({length:4},(e,t)=>_("div",{className:"local-evidencehub-rview-tile local-evidencehub-rview-sk",children:[C("span",{className:"local-evidencehub-rview-skb local-evidencehub-rview-skb--w60"}),C("span",{className:"local-evidencehub-rview-skb local-evidencehub-rview-skb--big"}),C("span",{className:"local-evidencehub-rview-skb local-evidencehub-rview-skb--w80"})]},t))}),C("div",{className:"local-evidencehub-rview-dist",children:[0,1].map(e=>_("div",{className:"local-evidencehub-rview-panel local-evidencehub-rview-sk",children:[C("span",{className:"local-evidencehub-rview-skb local-evidencehub-rview-skb--w40"}),C("span",{className:"local-evidencehub-rview-skb"}),C("span",{className:"local-evidencehub-rview-skb"}),C("span",{className:"local-evidencehub-rview-skb"})]},e))})]}),no=e=>{let{labels:t,summary:n,loading:o,error:r,canfilter:s,chosenstatus:a,onStatus:u,onCompetency:c}=e,l=Ur(null),m=()=>{l.current?.focus(),e.onRetry()},d;if(n===null&&r)d=_("p",{className:"local-evidencehub-rview-error",role:"alert",children:[t.loaderror," ",C("button",{type:"button",className:"btn btn-sm btn-outline-secondary",onClick:m,children:t.retry})]});else if(n===null)d=_(Qr,{children:[C(qr,{}),C("span",{className:"visually-hidden",role:"status",children:t.loadband})]});else{let v=n.rate??null,p=n.distribution.filter(f=>f.count>0||String(f.status)===a),g=Math.max(1,...p.map(f=>f.count)),h=Math.max(1,...n.worst.map(f=>f.count));d=_("div",{className:"local-evidencehub-rview-dim",children:[r?_("p",{className:"local-evidencehub-rview-error",role:"alert",children:[t.loaderror," ",C("button",{type:"button",className:"btn btn-sm btn-outline-secondary",onClick:m,children:t.retry})]}):null,_("div",{className:"local-evidencehub-rview-band",children:[C(lt,{label:t.workers,value:L(n.workers),sub:n.hidden>0?K(t.hiddenworkers,L(n.hidden)):t.workerssub}),C(lt,{label:t.ready,value:v===null?jr:L(n.ready),sub:v===null?t.readynone:K(t.readysub,L(Math.round(v*100)))}),C(lt,{label:t.attentiontile,value:L(n.attention),sub:K(t.attentionsub,L(n.pairs))}),C(lt,{label:t.expiring,value:L(n.expiring),sub:t.expiringsub})]}),_("div",{className:"local-evidencehub-rview-dist",children:[_("div",{className:"local-evidencehub-rview-panel",children:[C("div",{className:"local-evidencehub-rview-panel-title",children:C("span",{children:t.bystatus})}),C("ul",{className:"local-evidencehub-rview-hlist",children:p.map(f=>C(to,{label:f.label,share:f.count/g,figure:L(f.count),title:K(t.showpairsof,f.label),disabled:!s,onPress:()=>u(f.status)},f.status))})]}),_("div",{className:"local-evidencehub-rview-panel",children:[C("div",{className:"local-evidencehub-rview-panel-title",children:C("span",{children:t.worst})}),n.worst.length>0?C("ul",{className:"local-evidencehub-rview-hlist",children:n.worst.map(f=>C(to,{label:f.name,share:f.count/h,figure:L(f.count),title:K(t.showpairsof,f.name),disabled:!s,onPress:()=>c(f.competencyid)},f.competencyid))}):C("p",{className:"local-evidencehub-rview-note",children:t.noworst})]})]})]})}return _("section",{ref:l,className:"local-evidencehub-rview-region local-evidencehub-rview-bandregion","aria-label":t.bandlabel,"aria-busy":o,"data-region":"local-evidencehub-band",tabIndex:-1,children:[o&&n!==null?C("div",{className:"local-evidencehub-rview-progress"}):null,d]})};var oo=e=>Object.fromEntries(e.filter(([,t])=>t!=="").map(([t,n])=>[t,[n]])),ro=(e,t)=>[...new Set([...Object.keys(e),...Object.keys(t)])].map(n=>[n,t[n]?.[0]??""]).filter(([n,o])=>o!==(e[n]?.[0]??"")),so=(e,t)=>({catalogue:e.columns.map(n=>({key:n.key,label:n.title,fixed:n.fixed})),shown:e.columns.filter(n=>n.fixed||n.active).map(n=>n.key),sets:e.presets.map(n=>({name:n.name,label:t(n.name),active:n.active})),isDefault:e.usedefault,hasWidths:e.haswidths,onChange:n=>e.columns.filter(o=>!o.fixed&&o.active!==n.includes(o.key)).forEach(o=>e.onColumn(o.key,!o.active)),onSet:n=>e.presets.filter(o=>o.name===n).forEach(o=>e.onPreset(o)),onDefault:e.onDefaultColumns,onResetWidths:e.onResetWidths}),io=(e,t,n)=>({value:e,automatic:!0,choices:[{value:"table"},{value:"cards"}],links:t,onChange:n});import{useEffect as Jr,useId as Xr,useRef as Zr,useState as es}from"react";import{useMemo as zr}from"react";import{jsx as Yr}from"react/jsx-runtime";var V=({assets:e,name:t,className:n=""})=>{let o=Object.hasOwn(e.icons,t)?e.icons[t]:null,r=zr(()=>({__html:o??""}),[o]);return o===null?null:Yr("span",{className:`local-evidencehub-kit-icon ${n}`.trim(),"aria-hidden":"true",dangerouslySetInnerHTML:r})};import{Fragment as lo,jsx as H,jsxs as At}from"react/jsx-runtime";var ts=e=>{let t=Array.from(e.currentTarget.querySelectorAll('[role^="menuitem"]')),n=t.indexOf(document.activeElement),o={ArrowDown:(n+1)%t.length,ArrowUp:(Math.max(n,0)-1+t.length)%t.length,Home:0,End:t.length-1};e.key===" "&&t[n]instanceof HTMLAnchorElement?(e.preventDefault(),t[n].click()):e.key in o&&t.length>0&&(e.preventDefault(),t[o[e.key]].focus())},ns=({assets:e,item:t,kind:n,stop:o,reason:r,onFocus:s,onSelect:a})=>{let u=At(lo,{children:[n==="menuitemcheckbox"?H("span",{className:"local-evidencehub-kit-box","aria-hidden":"true",children:H(V,{assets:e,name:"tick"})}):H(V,{assets:e,name:t.icon??""}),H("span",{className:"local-evidencehub-kit-menu-label",children:t.label}),t.hint?At(lo,{children:[" ",H("span",{className:"local-evidencehub-kit-menu-hint"+(t.marked?" local-evidencehub-kit-menu-hint--new":""),children:t.hint})]}):null,n==="menuitemradio"?H(V,{assets:e,name:"tick",className:"local-evidencehub-kit-tick"}):null]}),c={className:"local-evidencehub-kit-menu-item"+(t.destructive?" local-evidencehub-kit-menu-item--danger":""),role:n,tabIndex:o?0:-1,onFocus:s,onClick:a};return t.href===void 0?H("button",{type:"button","aria-checked":n==="menuitem"?void 0:!!t.checked,"aria-disabled":t.disabled?!0:void 0,"aria-describedby":r,...c,children:u}):H("a",{href:t.href,...c,className:`${c.className} dropdown-item`,children:u})},ao=({assets:e,id:t,label:n,open:o,sections:r,onSelect:s})=>{let a=Xr(),u=Zr(null),[c,l]=es(null),m=r.flatMap(p=>p.items),d=m.filter(p=>!p.disabled),v=(m.find(p=>p.key===c)??d.find(p=>p.checked)??d[0]??m[0])?.key;return Jr(()=>{o?u.current?.querySelector('[tabindex="0"]')?.focus():l(null)},[o]),H("div",{className:"local-evidencehub-kit-menu",id:t,role:"menu","aria-label":n,hidden:!o,ref:u,onKeyDown:ts,children:r.map((p,g)=>{let h=`${a}-${g}`,f=`${h}-note`;return At("div",{className:"local-evidencehub-kit-menu-section",role:p.label?"group":"presentation","aria-labelledby":p.label?h:void 0,children:[g>0?H("div",{className:"local-evidencehub-kit-menu-sep",role:"separator"}):null,p.label?H("div",{className:"local-evidencehub-kit-menu-head",id:h,role:"presentation",children:p.label}):null,p.items.map(R=>H(ns,{assets:e,item:R,kind:p.kind,stop:R.key===v,reason:p.note&&R.disabled&&!R.checked?f:void 0,onFocus:()=>l(R.key),onSelect:()=>{R.disabled||s(R)}},R.key)),p.note?H("div",{className:"local-evidencehub-kit-menu-note",id:f,role:"presentation",children:p.note}):null]},h)})})},Ve=({sections:e,onClose:t,...n})=>H(ao,{...n,sections:e.filter(o=>o.items.length>0).map(({label:o,choices:r,items:s})=>({label:o,kind:r?"menuitemradio":"menuitem",items:s})),onSelect:o=>{o.onSelect?.(),t()}}),It=({groups:e,actions:t=[],...n})=>H(ao,{...n,sections:[...e.map(o=>({...o,kind:"menuitemcheckbox"})),{kind:"menuitem",items:t}].filter(o=>o.items.length>0),onSelect:o=>o.onSelect?.()});import{useRef as is}from"react";import{useCallback as os,useEffect as co,useRef as rs}from"react";var ss=(e,t,n)=>{let o=window.getComputedStyle(e.currentTarget).direction==="rtl";switch(e.key){case"Home":return 0;case"End":return n-1;case"ArrowDown":case(o?"ArrowLeft":"ArrowRight"):return(t+1)%n;case"ArrowUp":case(o?"ArrowRight":"ArrowLeft"):return(Math.max(t,0)-1+n)%n;default:return-1}},at=(e,t)=>{let n=Array.from(e.currentTarget.querySelectorAll('[role="radio"]')),o=n.length===0?-1:ss(e,n.indexOf(document.activeElement),n.length);o<0||(e.preventDefault(),t(o),n[o].focus())},ct=()=>{let e=rs(null);return co(()=>{let t=document.activeElement;if(e.current&&(t===null||t===document.body)){let n=e.current();e.current=null,n?.focus()}}),co(()=>{let t=()=>{e.current=null};return document.addEventListener("pointerdown",t,!0),document.addEventListener("keydown",t,!0),()=>{document.removeEventListener("pointerdown",t,!0),document.removeEventListener("keydown",t,!0)}},[]),os(t=>{e.current=t},[])};var j=(e,t)=>(e??"").split("{$a}").join(t),ut=(e,t)=>(e??"").replace(/\{\$a->(\w+)\}/g,(n,o)=>Object.hasOwn(t,o)?t[o]:n);function B(e){try{return new Intl.NumberFormat(document.documentElement.lang||void 0).format(e)}catch{return String(e)}}var J=e=>e.normalize("NFD").replace(/\p{M}/gu,"").toLocaleLowerCase().trim();import{jsx as Bt,jsxs as uo}from"react/jsx-runtime";var Ht=({assets:e,chips:t,onClearAll:n,aside:o,fallback:r})=>{let s=is(null),a=ct(),u=c=>{let l=s.current?.querySelectorAll(".local-evidencehub-kit-chip")??[];return l[Math.min(c,l.length-1)]??r?.()??null};return uo("div",{className:"local-evidencehub-kit-chips","data-region":"local-evidencehub-kit-chips",hidden:t.length===0&&!o,ref:s,children:[t.map((c,l)=>uo("button",{type:"button",className:"local-evidencehub-kit-chip","aria-label":j(e.strings.removefilter,c.text),onClick:()=>{a(()=>u(l)),c.onRemove()},children:[Bt("span",{className:"local-evidencehub-kit-chip-text",children:c.text}),Bt(V,{assets:e,name:"remove"})]},c.key)),t.length>1?Bt("button",{type:"button",className:"local-evidencehub-kit-clearall",onClick:()=>{a(()=>u(0)),n()},children:e.strings.clearall}):null,o]})};import{jsx as mo}from"react/jsx-runtime";var de=({value:e,loud:t=!1})=>e===void 0?null:t?mo("span",{className:"local-evidencehub-kit-badge","aria-hidden":"true",hidden:e===0,children:B(e)}):mo("small",{className:"local-evidencehub-kit-counter",children:B(e)});import{useCallback as _s,useLayoutEffect as Vs,useRef as _o,useState as $s}from"react";import{createPortal as Ws}from"react-dom";var Dt=(e,t)=>e.map((n,o)=>({key:`link-${o}`,label:n.label,icon:n.icon??t,href:n.href})),po=({strings:e},t)=>{let n=(o,r)=>({label:o,choices:!0,items:(r?.choices??[]).map(s=>({key:`${o}-${s.value}`,label:s.label,icon:s.icon,checked:s.value===r?.value,onSelect:()=>r?.onChange(s.value)}))});return[n(e.groupby,t.group),n(e.sortby,t.sort)]},_t=({strings:e},t)=>{let n={auto:e.viewauto,table:e.table,cards:e.cards,list:e.list};return[...t.automatic?[{value:"auto",hint:e.viewautohint}]:[],...t.choices].map(r=>({...r,label:r.label??n[r.value]??r.value,icon:r.icon??r.value}))},fo=(e,t)=>{let n=[],o=[];return _t(e,t).forEach(r=>(r.separated?o:n).push({key:`view-${r.value}`,label:r.label,icon:r.icon,hint:r.hint,checked:r.value===t.value,onSelect:()=>t.onChange(r.value)})),[{choices:!0,items:n},{choices:!0,items:o},{items:Dt(t.links??[],"table")}]},bo=({strings:e},t)=>{let{limit:n}=t,o=new Set(t.shown),r=t.catalogue.filter(c=>!c.fixed&&o.has(c.key)).length,s=n!==void 0&&r>=n.most,a=r<=(n?.least??0),u=c=>t.onChange(t.catalogue.filter(l=>l.fixed||(l.key===c?!o.has(c):o.has(l.key))).map(l=>l.key));return[{label:e.columnsets,items:(t.sets??[]).map(c=>({key:`set-${c.name}`,label:c.label,checked:c.active,onSelect:()=>{c.active||t.onSet?.(c.name)}}))},{note:s?n.note:void 0,items:t.catalogue.map(c=>({key:`column-${c.key}`,label:c.label,hint:c.hint??(c.fixed&&e.alwaysshown||c.isnew&&e.new||void 0),marked:c.isnew&&!c.hint&&!c.fixed,checked:c.fixed||o.has(c.key),disabled:c.fixed||(o.has(c.key)?a:s),onSelect:()=>u(c.key)}))}]},vo=({strings:e},t)=>[{key:"default",label:e.defaultcolumns,icon:"columns",disabled:t.isDefault,onSelect:t.onDefault},...t.onResetWidths?[{key:"widths",label:e.resetwidths,icon:"reset",disabled:!t.hasWidths,onSelect:t.onResetWidths}]:[]];import{jsx as Vt,jsxs as ls}from"react/jsx-runtime";var Pe=({assets:e,icon:t,label:n,tip:o,chevron:r=!1,badge:s,pressed:a,popup:u,expanded:c,controls:l,held:m=!1,onClick:d,onKeyDown:v,ref:p})=>ls("button",{type:"button",className:"local-evidencehub-kit-iconbtn","aria-label":n,"data-local-evidencehub-kit-tip":o??n,"aria-pressed":a,"aria-haspopup":u,"aria-expanded":c,"aria-controls":l,"aria-disabled":m||void 0,ref:p,onClick:m?void 0:d,onKeyDown:m?void 0:v,children:[Vt(V,{assets:e,name:t}),r?Vt(V,{assets:e,name:"chevron",className:"local-evidencehub-kit-chevron"}):null,Vt(de,{value:s,loud:!0})]});import{jsx as Le,jsxs as ho}from"react/jsx-runtime";var go=({id:e,assets:t,favourites:n,organise:o,columns:r,view:s,downloads:a,downloadsHeld:u,inforce:c,filters:l,layer:m,setLayer:d,closeLayer:v})=>{let{strings:p}=t,g=a.length>0||u;if(c===null&&!g&&![n,o,r,s].some(Boolean))return null;let h=(E,y,q)=>{let $=q!==void 0;return ho("span",{className:"local-evidencehub-kit-anchor",children:[Le(Pe,{assets:t,...y,chevron:$,popup:$?"menu":"dialog",expanded:m===E&&!y.held,controls:`${e}-${E}`,onClick:()=>d(m===E?null:E),onKeyDown:W=>{$&&(W.key==="ArrowDown"||W.key==="ArrowUp")&&(W.preventDefault(),d(E))},ref:E==="filters"?l:void 0}),q]})},f=(E,y)=>({assets:t,id:`${e}-${E}`,label:y,open:m===E}),R=s?_t(t,s):[];return ho("div",{className:"local-evidencehub-kit-capsule",children:[n?Le(Pe,{assets:t,icon:n.pressed?"staron":"star",label:n.count===void 0?p.favourites:j(p.favouritescount,B(n.count)),tip:p.favourites,pressed:n.pressed,onClick:n.onToggle}):null,c===null?null:h("filters",{icon:"filter",label:c>0?j(p.filtersinforce,B(c)):p.filters,badge:c}),o?h("organise",{icon:"organise",label:p.organise},Le(Ve,{...f("organise",p.organise),sections:po(t,o),onClose:v})):null,r?h("columns",{icon:"columns",label:p.columns},Le(It,{...f("columns",p.columns),groups:bo(t,r),actions:vo(t,r)})):null,s?h("view",{icon:(R.find(E=>E.value===s.value)??R[0])?.icon??"list",label:p.view},Le(Ve,{...f("view",p.view),sections:fo(t,s),onClose:v})):null,g?h("download",{icon:"download",label:p.download,held:u},Le(Ve,{...f("download",p.download),open:m==="download"&&!u,sections:[{items:Dt(a,"download")}],onClose:v})):null]})};import{useEffect as as,useId as cs,useRef as yo,useState as wo}from"react";import{Fragment as fs,jsx as O,jsxs as ne}from"react/jsx-runtime";var us=8,$t=50,Wt=(e,t,n)=>{let o={...e,[t]:n};return n.length===0&&delete o[t],o},ko=(e,t,n)=>t.includes(n)?t.filter(o=>o!==n):e.kind==="single"?[n]:[...t,n],ds=({assets:e,facet:t,shown:n,chosen:o,headid:r,onChoose:s})=>{let{strings:a}=e,[u,c]=wo(""),[l,m]=wo(""),d=yo(null),v=ct(),p=(t.groupings??[]).length>1?t.groupings??[]:[],g=p.find(y=>y.id===l)?.options??null,h=J(u),f=n.filter(y=>o.includes(y.value)),R=n.filter(y=>!o.includes(y.value)&&J(y.label).includes(h)&&(g===null||g.includes(y.value))),E=j(t.find?.label??a.searchoptions,B(t.total??t.options.length));return ne(fs,{children:[ne("div",{className:"local-evidencehub-kit-fpanel-find",children:[O("input",{ref:d,type:"search",className:"form-control form-control-sm",placeholder:E,"aria-label":E,autoComplete:"off",value:u,onChange:y=>c(y.target.value)}),p.length>0?ne("select",{className:"form-select form-select-sm","aria-label":a.grouping,value:l,onChange:y=>m(y.target.value),children:[O("option",{value:"",children:a.allgroupings}),p.map(y=>O("option",{value:y.id,children:y.name},y.id))]}):null]}),ne("div",{className:"local-evidencehub-kit-fpanel-list",role:"group","aria-labelledby":r,children:[[...f,...R.slice(0,$t)].map(y=>ne("button",{type:"button",className:"local-evidencehub-kit-fpanel-row","aria-pressed":o.includes(y.value),onClick:()=>{v(()=>d.current),s(ko(t,o,y.value))},children:[O("span",{className:"local-evidencehub-kit-box","aria-hidden":"true",children:O(V,{assets:e,name:"tick"})}),O("span",{className:"local-evidencehub-kit-fpanel-label",children:y.label})," ",O(de,{value:y.count})]},y.value)),R.length>$t?O("p",{className:"local-evidencehub-kit-note",children:j(p.length>0?a.moregrouping:a.more,B(R.length-$t))}):null,f.length+R.length===0?O("p",{className:"local-evidencehub-kit-note",children:t.find?.nomatch??a.nomatch}):null]})]})},ms=({assets:e,facet:t,shown:n,chosen:o,headid:r,onChoose:s})=>{let a=t.kind==="single",u=a?[{value:"",label:e.strings.any},...n]:n,c=o[0]??"",l=n.some(d=>d.value===c)?c:"",m=d=>{s(a?d===""?[]:[d]:ko(t,o,d))};return O("div",{className:"local-evidencehub-kit-fpanel-opts",role:a?"radiogroup":"group","aria-labelledby":r,onKeyDown:a?d=>at(d,v=>m(u[v].value)):void 0,children:u.map(d=>ne("button",{type:"button",className:"local-evidencehub-kit-fpanel-opt",onClick:()=>m(d.value),...a?{role:"radio","aria-checked":d.value===c,tabIndex:d.value===l?0:-1}:{"aria-pressed":o.includes(d.value)},children:[O("span",{className:"local-evidencehub-kit-fpanel-label",children:d.label})," ",O(de,{value:d.count})]},d.value))})},ps=({assets:e,facet:t,chosen:n,onChoose:o})=>{let r=cs(),s=t.options.filter(u=>u.count!==0||n.includes(u.value)),a=t.options.length>us?ds:ms;return ne("div",{className:"local-evidencehub-kit-fpanel-group",children:[O("div",{className:"local-evidencehub-kit-fpanel-head",id:r,children:t.label}),O(a,{assets:e,facet:t,shown:s,chosen:n,headid:r,onChoose:o}),t.note?O("p",{className:"local-evidencehub-kit-note",children:t.note}):null]})},Gt=({assets:e,id:t,open:n,sheet:o=!1,facets:r,values:s,total:a,note:u,onChange:c,onClear:l,onShow:m})=>{let{strings:d}=e,v=yo(null),p=r.some(g=>g.options.some(h=>h.count!==void 0));return as(()=>{n&&v.current?.focus()},[n,o]),ne("div",{className:"local-evidencehub-kit-fpanel"+(o?" local-evidencehub-kit-fpanel--sheet":""),id:t,role:"dialog","aria-label":d.filters,tabIndex:-1,hidden:!n,ref:v,children:[ne("div",{className:"local-evidencehub-kit-fpanel-body",children:[r.map(g=>O(ps,{assets:e,facet:g,chosen:s[g.key]??[],onChoose:h=>c(Wt(s,g.key,h))},g.key)),u?O("div",{className:"local-evidencehub-kit-note",children:u}):null]}),ne("div",{className:"local-evidencehub-kit-fpanel-foot",children:[O("button",{type:"button",className:"btn btn-sm btn-outline-secondary",onClick:l,children:d.clearfilters}),O("button",{type:"button",className:"btn btn-sm btn-primary",onClick:m,children:a!==null&&p?j(d.showcount,B(a)):d.show})]})]})};import{useEffect as Es,useRef as Cs}from"react";import{useEffect as ws,useRef as ys}from"react";var bs=5,vs=8,hs=5,Ro=(e,t)=>{let n=e.indexOf(t);if(n<0)return-1;for(;n>=0;){if(n===0||!/[\p{L}\p{N}]/u.test(e.charAt(n-1)))return 0;n=e.indexOf(t,n+1)}return 1},gs=({label:e,group:t=""},n)=>{let o=[Ro(J(e),n),Ro(J(t),n)];return[o[0]===0,o[1]===0,o[0]===1,o[1]===1].indexOf(!0)},Eo=(e,t,n)=>e.map(o=>({suggestion:o,rank:gs(o,t)})).filter(({rank:o})=>o>=0).sort((o,r)=>o.rank-r.rank||(r.suggestion.count??-1)-(o.suggestion.count??-1)).slice(0,n).map(({suggestion:o})=>o),Co=({filters:e,items:t=[]},n,o)=>{let r=J(n),s=e.filter(({count:a})=>a!==0);return r.length<Math.max(o,1)?{filters:s.sort((a,u)=>(u.count??-1)-(a.count??-1)).slice(0,bs),items:[]}:{filters:Eo(s,r,vs),items:Eo(t,r,hs)}},So=(e,t)=>{let n=J(t),o=Array.from(e).flatMap((c,l)=>(J(c)||(c.trim()===""?" ":"")).split("").map(m=>({folded:m,place:l}))),r=n===""?-1:o.map(({folded:c})=>c).join("").indexOf(n);if(r<0)return[e,"",""];let s=Array.from(e),a=o[r].place,u=o[r+n.length-1].place+1;return[s.slice(0,a).join(""),s.slice(a,u).join(""),s.slice(u).join("")]};import{Fragment as xo,jsx as Me,jsxs as $e}from"react/jsx-runtime";var ks=({id:e,suggestion:t,typed:n,active:o,onChoose:r})=>{let{label:s,group:a,count:u}=t,[c,l,m]=So(s,n),d=ys(null);return ws(()=>{o&&d.current?.scrollIntoView?.({block:"nearest"})},[o]),$e("div",{className:"local-evidencehub-kit-suggest-option",id:e,role:"option","aria-selected":o,ref:d,onClick:r,children:[$e("span",{className:"local-evidencehub-kit-suggest-label",title:s,children:[c,l===""?null:Me("mark",{className:"local-evidencehub-kit-suggest-mark",children:l}),m]}),a?$e(xo,{children:[" ",Me("span",{className:"local-evidencehub-kit-suggest-group",children:a})]}):null,u===void 0?null:$e(xo,{children:[" ",Me("span",{className:"local-evidencehub-kit-suggest-count",children:B(u)})]})]})},No=({assets:e,id:t,label:n,offer:o,itemsLabel:r,typed:s,active:a,onChoose:u})=>{let c=[{name:"filters",head:s===""?e.strings.startfilter:e.strings.filters,from:0,list:o.filters},{name:"items",head:r,from:o.filters.length,list:o.items}].filter(({list:l})=>l.length>0);return Me("div",{className:"local-evidencehub-kit-suggest",id:t,role:"listbox","aria-label":n,onMouseDown:l=>l.preventDefault(),children:c.map(({name:l,head:m,from:d,list:v})=>$e("div",{role:"group","aria-labelledby":`${t}-${l}`,children:[Me("div",{className:"local-evidencehub-kit-menu-head",id:`${t}-${l}`,role:"presentation",children:m}),v.map((p,g)=>Me(ks,{id:`${t}-${d+g}`,suggestion:p,typed:s,active:d+g===a,onChoose:()=>u(d+g)},p.key))]},l))})};import{useEffect as Po,useState as Lo}from"react";var Rs={filters:[],items:[]},Mo=({value:e,min:t,suggestions:n,onChange:o},r,s)=>{let[a,u]=Lo(!0),[c,l]=Lo(-1),m=n&&r?Co(n,e,t):Rs,d=m.filters.length+m.items.length,v=a&&d>0,p=v&&c<d?c:-1;Po(()=>{u(!0),l(-1)},[r]),Po(()=>l(-1),[e]);let g=h=>{let f=m.filters[h],R=m.items[h-m.filters.length];l(-1),f?(e!==""&&o(""),n?.onFilter(f.key)):R&&(s(),n?.onItem?.(R.key))};return{offer:m,listed:v,active:p,typed:J(e).length<Math.max(t,1)?"":e,show:()=>u(!0),hide:()=>{u(!1),l(-1)},choose:g,keys:h=>{d!==0&&(h.key==="ArrowDown"?(h.preventDefault(),u(!0),l(v?(p+1)%d:0)):h.key==="ArrowUp"&&v?(h.preventDefault(),l(Math.max(p-1,-1))):(h.key==="Enter"||h.key===" ")&&p>=0&&(h.preventDefault(),g(p)))}}};import{Fragment as Ss,jsx as be,jsxs as To}from"react/jsx-runtime";var Kt=({assets:e,id:t,search:n,open:o,narrow:r=!1,onOpen:s,onEscape:a,onClose:u,onLeave:c,onReturn:l,button:m,input:d})=>{let v=Cs(o),{offer:p,listed:g,active:h,typed:f,show:R,hide:E,choose:y,keys:q}=Mo(n,o,u);if(Es(()=>{o&&!v.current&&d.current?.focus(),v.current=o},[o,d]),!o)return be(Pe,{assets:e,icon:"search",label:n.placeholder,onClick:s,ref:m});let $=n.suggestions?{role:"combobox ","aria-autocomplete":"list","aria-expanded":g,"aria-controls":t,"aria-activedescendant":h>=0?`${t}-${h}`:void 0}:{},W=To("span",{className:"local-evidencehub-kit-search-field",onFocus:l,onBlur:F=>{F.currentTarget.contains(F.relatedTarget)||(E(),c(F.relatedTarget))},children:[n.busy&&n.value.trim().length>=n.min?be("span",{className:"local-evidencehub-kit-spin","aria-hidden":"true"}):be(V,{assets:e,name:"search"}),be("input",{ref:d,type:"search",className:"local-evidencehub-kit-search-input","aria-label":n.placeholder,placeholder:r&&n.short?n.short:n.placeholder,autoComplete:"off",...$,value:n.value,onClick:R,onChange:F=>{R(),n.onChange(F.target.value)},onKeyDown:F=>{q(F),F.key==="Escape"&&(F.preventDefault(),a())}}),n.value!==""?be("button",{type:"button",className:"local-evidencehub-kit-eraser","aria-label":e.strings.cleartext,"data-local-evidencehub-kit-tip":e.strings.cleartext,onMouseDown:F=>F.preventDefault(),onClick:()=>{n.onChange(""),R(),d.current?.focus()},children:be(V,{assets:e,name:"eraser"})}):null]});return To(Ss,{children:[W,g?be(No,{assets:e,id:t,label:n.placeholder,offer:p,itemsLabel:n.suggestions?.itemsLabel,typed:f,active:h,onChoose:y}):null]})};import{useCallback as xs,useEffect as Ns,useLayoutEffect as Ps,useRef as Ls,useState as Ms}from"react";import{jsx as Ut,jsxs as Fo}from"react/jsx-runtime";var Ts=e=>{let t=e?.querySelector('[aria-checked="true"]');if(!e||!t||t.offsetWidth===0)return null;let n=window.getComputedStyle(e).direction==="rtl"?t.offsetLeft+t.offsetWidth-e.clientWidth:t.offsetLeft;return{width:t.offsetWidth,height:t.offsetHeight,transform:`translate(${n}px, ${t.offsetTop}px)`}},We=({label:e,value:t,cells:n,onChange:o})=>{let r=Ls(null),[s,a]=Ms(null),u=n.filter(m=>m.count!==0||m.value===t),c=u.some(m=>m.value===t)?t:u[0]?.value,l=xs(()=>{let m=Ts(r.current);a(d=>JSON.stringify(d)===JSON.stringify(m)?d:m)},[]);return Ps(l),Ns(()=>{if(!r.current||typeof ResizeObserver>"u")return;let m=new ResizeObserver(l);return m.observe(r.current),()=>m.disconnect()},[l]),Fo("div",{className:"local-evidencehub-kit-root local-evidencehub-kit-seg"+(s?" local-evidencehub-kit-seg--thumb":""),role:"radiogroup","aria-label":e,ref:r,onKeyDown:m=>at(m,d=>o(u[d].value)),children:[s?Ut("span",{className:"local-evidencehub-kit-seg-thumb","aria-hidden":"true",style:s}):null,u.map(m=>Fo("button",{type:"button",className:"local-evidencehub-kit-seg-cell",role:"radio","aria-checked":m.value===t,tabIndex:m.value===c?0:-1,onClick:()=>o(m.value),children:[Ut("span",{children:m.label})," ",Ut(de,{value:m.count})]},m.value))]})};import{useCallback as Oo,useEffect as Fs,useState as Os}from"react";var Ao=(e,t)=>{let[n,o]=Os(null),r=n===null?null:`${e}-${n}`,s=Oo(()=>r===null?null:t.current?.querySelector(`[aria-controls="${CSS.escape(r)}"]`)??null,[r,t]),a=Oo(()=>{s()?.focus(),o(null)},[s]);return Fs(()=>{if(r===null)return;let u=l=>{let m=l.target;!document.getElementById(r)?.contains(m)&&!s()?.contains(m)&&o(null)},c=l=>{l.key==="Escape"&&!l.defaultPrevented&&(l.preventDefault(),a())};return document.addEventListener("pointerdown",u,!0),document.addEventListener("focusin",u,!0),document.addEventListener("keydown",c),()=>{document.removeEventListener("pointerdown",u,!0),document.removeEventListener("focusin",u,!0),document.removeEventListener("keydown",c)}},[r,s,a]),{layer:n,setLayer:o,closeLayer:a}};import{useCallback as Ho,useEffect as Qt,useRef as zt,useState as Bs}from"react";import{useCallback as Bo,useEffect as As,useRef as jt}from"react";var Io=e=>{let t=window.M?.util;t?.js_pending(e);let n=!0;return()=>{n&&(n=!1,t?.js_complete(e))}};var Is=400,qt=e=>{let t=jt(!1),n=jt(null),o=jt(null),r=Bo(()=>{n.current=null,o.current?.(),o.current=null},[]),s=Bo(a=>{if(!t.current){a();return}n.current=a,o.current??=Io(e)},[e]);return As(()=>{let a=0,u=()=>{window.clearTimeout(a),t.current=!1,n.current?.(),r()},c=()=>{window.clearTimeout(a),t.current=!0},l=()=>{window.clearTimeout(a),a=window.setTimeout(u,Is)},m=d=>{d.key==="Tab"&&u()};return document.addEventListener("pointerdown",c,!0),document.addEventListener("pointerup",l,!0),document.addEventListener("click",u,!0),document.addEventListener("contextmenu",u,!0),document.addEventListener("pointercancel",u,!0),document.addEventListener("keydown",m,!0),()=>{document.removeEventListener("pointerdown",c,!0),document.removeEventListener("pointerup",l,!0),document.removeEventListener("click",u,!0),document.removeEventListener("contextmenu",u,!0),document.removeEventListener("pointercancel",u,!0),document.removeEventListener("keydown",m,!0),window.clearTimeout(a),t.current=!1,r()}},[r]),{afterPress:s,forget:r}};var Hs=e=>{let t=e?.getBoundingClientRect();return t!==void 0&&t.width>0&&t.bottom>0&&t.top<window.innerHeight},Ds=()=>{let e=document.activeElement;return e instanceof HTMLElement&&(e.isContentEditable||e.matches("input, textarea, select"))},Do=(e,t,n)=>{let o=zt(null),r=zt(null),s=zt(!1),[a,u]=Bs(!1),{afterPress:c,forget:l}=qt("local-evidencehub-kit-fold"),m=t!==void 0,d=m&&a,v=Ho(()=>c(()=>u(!1)),[c]),p=Ho(()=>{l(),n(),u(!0),r.current?.focus()},[l,n]),g=()=>{l(),s.current=!0,u(!1)},h=()=>{l(),u(!1)};return Qt(()=>{s.current&&(s.current=!1,o.current?.focus())},[a]),Qt(()=>{if(!m)return;let E=y=>{y.key!=="/"||y.ctrlKey||y.metaKey||y.altKey||y.defaultPrevented||Ds()||!Hs(e.current)||(y.preventDefault(),p())};return document.addEventListener("keydown",E),()=>document.removeEventListener("keydown",E)},[m,p,e]),Qt(()=>{if(!d)return;let E=y=>{e.current?.contains(y.target)||v()};return document.addEventListener("pointerdown",E,!0),()=>document.removeEventListener("pointerdown",E,!0)},[d,v,e]),{searching:d,openSearch:p,closeSearch:g,dropSearch:h,leaveSearch:E=>{(t===""||E!==null&&!e.current?.contains(E))&&v()},keepSearch:l,escape:E=>{E.key==="Escape"&&!E.defaultPrevented&&d&&(E.preventDefault(),g())},button:o,input:r}};import{Fragment as zs,jsx as X,jsxs as dt}from"react/jsx-runtime";var Gs=576,Ks=(e,t)=>{let[n,o]=$s(!1);return Vs(()=>{let r=e.current;if(t!==void 0||!r)return;let s=()=>{let u=r.getBoundingClientRect().width;u>0&&o(u<Gs)};if(s(),typeof ResizeObserver>"u")return;let a=new ResizeObserver(s);return a.observe(r),()=>a.disconnect()},[e,t]),t??n},Us=({assets:e,count:t,words:n,narrow:o})=>{let{total:r,text:s,spoken:a}=t,u=r===1&&n.thingsOne?n.thingsOne:n.things,c=s??(r===null?"":ut(e.strings.count,{count:B(r),things:u})),l=o&&s===void 0&&r!==null?B(r):c,m=a??c;return X("span",{className:"local-evidencehub-kit-bar-count","data-region":"local-evidencehub-kit-total","aria-live":"polite",children:l===m?l:dt(zs,{children:[X("span",{"aria-hidden":"true",children:l}),X("span",{className:"visually-hidden",children:m})]})})},js=({assets:e,facets:t=[],values:n,onFacets:o,extraChips:r=[]})=>[...t.flatMap(s=>(n[s.key]??[]).map(a=>({key:JSON.stringify([s.key,a]),text:ut(e.strings.facetchip,{facet:s.label,value:s.options.find(u=>u.value===a)?.label??a}),onRemove:()=>o(Wt(n,s.key,n[s.key].filter(u=>u!==a)))}))),...r.map(s=>({...s,key:`extra-${s.key}`}))],qs=({assets:e,favourites:t})=>t?.pressed?[{key:"favourites",text:e.strings.favourites,onRemove:t.onToggle}]:[],Qs=({assets:e,search:t})=>{let n=t?.value.trim()??"";return t&&n!==""&&n.length>=t.min?[{key:"search",text:j(e.strings.searchchip,n),onRemove:()=>t.onChange("")}]:[]},mt=e=>{let{id:t,assets:n,count:o,onFacets:r,scope:s,favourites:a,facets:u=[],search:c}=e,l=_o(null),m=_o(null),d=Ks(l,e.narrow),v=Ao(t,l),{layer:p,setLayer:g,closeLayer:h}=v,{searching:f,openSearch:R,closeSearch:E,dropSearch:y,leaveSearch:q,keepSearch:$,escape:W,button:F,input:ie}=Do(l,c?.value,_s(()=>g(null),[g])),b=js(e),k=[...qs(e),...b,...f?[]:Qs(e)],T=u.length>0||!!e.panelNote,D=d&&p==="filters",A=T?X(Gt,{assets:n,id:`${t}-filters`,open:p==="filters",sheet:D,facets:u,values:e.values,total:o.total,note:e.panelNote,onChange:r,onClear:()=>e.onClearFilters?e.onClearFilters():r({}),onShow:h}):null;return dt("div",{className:"local-evidencehub-kit-bar"+(d?" local-evidencehub-kit-bar--narrow":"")+(f?" local-evidencehub-kit-bar--searching":""),id:t,"data-region":"local-evidencehub-kit-bar",role:"group","aria-label":e.label,ref:l,onKeyDown:p===null?W:void 0,children:[s?X(We,{...s}):null,X("span",{className:"local-evidencehub-kit-bar-spacer"}),dt("div",{className:"local-evidencehub-kit-bar-controls",children:[dt("div",{className:"local-evidencehub-kit-bar-cluster",children:[X(Us,{assets:n,count:o,words:e.words,narrow:d}),X(go,{id:t,assets:n,favourites:a,organise:e.organise,columns:e.columns,view:e.view,downloads:e.downloads??[],downloadsHeld:e.downloadsHeld??!1,inforce:T?b.length:null,filters:m,...v})]}),c?X("div",{className:"local-evidencehub-kit-capsule local-evidencehub-kit-search",children:X(Kt,{assets:n,id:`${t}-suggestions`,search:c,open:f,narrow:d,onOpen:R,onEscape:E,onClose:y,onLeave:q,onReturn:$,button:F,input:ie})}):null,D?Ws(A,l.current?.closest(".modal, dialog")??document.body):A]}),X(Ht,{assets:n,chips:k,onClearAll:e.onClearAll,aside:e.aside,fallback:()=>F.current??ie.current??m.current})]})};import{createRoot as Ga}from"react-dom/client";import{jsx as ja}from"react/jsx-runtime";var Yt="validity:status",pt="competency:competency",Vo="user:cohort",$o=e=>e.facet!==""&&e.options.length>0,Wo=e=>{try{let t=JSON.parse(e.values||"{}");return t!==null&&typeof t=="object"?t:{}}catch{return{}}},Go=e=>e.reduce((t,n)=>({...t,...Wo(n)}),{}),Ge=e=>{if(!e.applied||e.facet==="")return"";let t=Wo(e),n=t[`${e.name}_value`];return n==null||Number(t[`${e.name}_operator`]??0)!==1?"":String(n)},ft=(e,t)=>e.map(n=>t===void 0||n.name===t.name?{...n,applied:!1,values:"{}"}:n),Jt=(e,t,n)=>e.map(o=>o.name===t.name?{...o,applied:n!=="",values:JSON.stringify({[`${o.name}_operator`]:n===""?0:1,[`${o.name}_value`]:n})}:o),Ko=e=>{let t=Ge(e);return t===""?"":e.options.find(n=>n.value===t)?.label??""};import{Fragment as Uo,jsx as Ke,jsxs as Xt}from"react/jsx-runtime";var Ys=(e,t)=>{switch(t){case"validity":return e.presetvalidity;case"evidence":return e.presetevidence;default:return t}},Js=(e,t)=>{switch(t){case Vo:return{label:e.searchcohorts,nomatch:e.nocohortmatch};case pt:return{label:e.searchcompetencies,nomatch:e.nocompetencymatch};default:return}},Xs=(e,t)=>({key:t.name,label:t.title,kind:"single",options:t.options.map(n=>n.count<0?{value:n.value,label:n.label}:n),find:Js(e,t.name)}),Zs=(e,t)=>t==="all"?`${e}&scope=all`:e,ei=(e,t,n,o)=>{let r=new URLSearchParams({scope:e});return t!==""&&r.set("search",t),n!==""&&(r.set("sort",n),r.set("dir",o==="desc"?"desc":"asc")),r.toString()},ti=({labels:e,suspended:t,onAccounts:n})=>Xt("div",{className:"local-evidencehub-accounts","data-region":"local-evidencehub-accounts",children:[Ke("div",{className:"local-evidencehub-accounts-head",children:e.accounts}),Ke(We,{label:e.accounts,value:t?"all":"active",cells:[{value:"active",label:e.activeonly},{value:"all",label:e.includesuspended}],onChange:o=>{o==="all"!==t&&n(o==="all")}})]}),jo=e=>{let{labels:t,assets:n,filters:o,summary:r}=e,s=o.filter($o),a=oo(s.map(d=>[d.name,Ko(d)===""?"":Ge(d)])),u=o.filter(d=>d.applied&&!a[d.name]).map(d=>({key:d.name,text:d.title,onRemove:()=>e.onRemoveFilter(d)})),c=ei(e.scope,e.appliedsearch,e.sort,e.direction),l=e.downloadable&&e.downloadurl!==""?e.formats.map(d=>({label:d.label,href:`${e.downloadurl}&${c}&download=${encodeURIComponent(d.value)}`})):[],m=[{label:t.coretable,href:e.tableurl}];return e.matrixurl!==""&&m.unshift({label:t.matrix,href:Zs(e.matrixurl,e.scope),icon:"matrix"}),Ke(mt,{id:"local-evidencehub-hubbar",label:t.bar,assets:n,words:{things:t.things,thingsOne:t.thing},narrow:e.narrow,count:{total:e.total},scope:{label:t.scope,value:e.scope,cells:[{value:"attention",label:t.attention,count:r?.attention},{value:"all",label:t.all,count:r?.pairs}],onChange:e.onScope},facets:s.map(d=>Xs(t,d)),values:a,onFacets:d=>ro(a,d).forEach(([v,p])=>{let g=o.find(h=>h.name===v);g&&p===""?e.onRemoveFilter(g):g&&e.onFilter(g,p)}),panelNote:Xt(Uo,{children:[Ke(ti,{labels:t,suspended:e.suspended,onAccounts:e.onAccounts}),s.length<o.length?Xt(Uo,{children:[t.morefiltershelp," ",Ke("a",{href:e.tableurl,children:t.morefilters})]}):null]}),extraChips:u,columns:so(e,d=>Ys(t,d)),view:io(e.view,m,e.onView),downloads:e.downloadheld?[]:l,downloadsHeld:e.downloadheld&&l.length>0,search:{value:e.search,min:e.searchmin,placeholder:t.search,busy:e.searching,onChange:e.onSearch},onClearFilters:e.onClearFilters,onClearAll:e.onClearAll})};import{memo as ni}from"react";import{Fragment as ri,jsx as Zt}from"react/jsx-runtime";var oi=({html:e,name:t,title:n,decorative:o=!1,block:r=!1})=>Zt(r?"div":"span",{className:t,title:n,"aria-hidden":o||void 0,dangerouslySetInnerHTML:{__html:e}}),oe=ni(oi),bt=({parts:e})=>Zt(ri,{children:e.map((t,n)=>Zt(oe,{name:n===0?"local-evidencehub-rview-c":"local-evidencehub-rview-sub",title:De(t),html:t},n))});import{jsx as qo}from"react/jsx-runtime";var si={lock:"M4.5 7.5h7v6h-7zM6 7.5V5.5a2 2 0 0 1 4 0v2"},Qo=({name:e,className:t})=>qo("svg",{className:"local-evidencehub-rview-icon"+(t?" "+t:""),viewBox:"0 0 16 16",width:"16",height:"16",fill:"none",stroke:"currentColor",strokeWidth:"1.5",strokeLinecap:"round",strokeLinejoin:"round","aria-hidden":"true",focusable:"false",children:qo("path",{d:si[e]??""})});import{Fragment as wi,jsx as ve,jsxs as gi}from"react/jsx-runtime";var ii={worker:260,competency:240,status:180,expiry:132,count:104,type:200,issuer:200,competencyidnumber:150,framework:200,issuedate:132,expirydate:132,verification:160,changed:160},li=180,ai={worker:200,expiry:104,issuedate:104,expirydate:104,changed:104},ci=80,ui=800,vt=Un(ii,li,ai,ci,ui),zo=-1,di=0,mi=1,pi=2,fi=3,bi=4,vi=5,hi=e=>{switch(e){case pi:return"success";case fi:return"info";case bi:return"warning";case vi:return"danger";case mi:case di:case zo:default:return"neutral"}},Z=(e,t)=>e.cells.find(n=>n.key===t)?.html??"",en=({row:e})=>{let t=Z(e,"status");return t===""?null:gi("span",{className:`local-evidencehub-rview-status local-evidencehub-rview-status--${hi(e.status)}`,title:De(t),children:[e.status===zo?ve(Qo,{name:"lock"}):null,ve(oe,{html:t})]})},Yo=({row:e,column:t})=>t==="status"?ve(en,{row:e}):ve(bt,{parts:[Z(e,t)]}),ht=({row:e,label:t,onInspect:n})=>e.inspect?ve("button",{type:"button",className:"btn btn-sm btn-outline-secondary local-evidencehub-rview-inspect","aria-label":e.inspectlabel,"data-userid":e.userid,"data-competencyid":e.competencyid,"data-title":e.drawertitle,onClick:o=>n(o.currentTarget),children:t}):null,gt=({row:e,identity:t})=>ve(wi,{children:t.map(n=>{let o=Z(e,n.key);return o===""?null:ve(oe,{name:"local-evidencehub-rview-sub",title:De(o),html:o},n.key)})});import{Fragment as Xo,jsx as ee,jsxs as Ue}from"react/jsx-runtime";var yi=["worker","competency","status","expiry","type"],Jo=({row:e,column:t})=>Ue("div",{className:"local-evidencehub-rview-card-line",children:[ee("span",{className:"local-evidencehub-rview-card-key",children:t.title}),ee(oe,{name:"local-evidencehub-rview-inline",html:Z(e,t.key)})]}),ki=(e,t,n,o,r)=>{let s=l=>t.find(m=>m.key===l),a=s("expiry"),u=s("type"),c=t.filter(l=>!yi.includes(l.key)&&Z(o,l.key).trim()!=="");return{head:Ue(Xo,{children:[Ue("div",{className:"local-evidencehub-rview-card-who",children:[ee(oe,{name:"local-evidencehub-rview-card-name",html:Z(o,"worker")}),ee(gt,{row:o,identity:n})]}),ee(ht,{row:o,label:e.inspect,onInspect:r})]}),lines:Ue(Xo,{children:[Ue("div",{className:"local-evidencehub-rview-card-line",children:[ee(oe,{name:"local-evidencehub-rview-inline",html:Z(o,"competency")}),s("status")?ee(en,{row:o}):null]}),a?ee(Jo,{row:o,column:a}):null,u?ee(Jo,{row:o,column:u}):null]}),fields:c.map(l=>({key:l.key,title:l.title,content:ee(bt,{parts:[Z(o,l.key)]})}))}},Zo=({labels:e,columns:t,identity:n,rows:o,single:r,selection:s,onInspect:a})=>ee(Qn,{labels:e,rows:o,single:r,selection:s,renderCard:u=>ki(e,t,n,u,a)});import{jsx as er,jsxs as tn}from"react/jsx-runtime";var tr=({labels:e,count:t,workers:n,posting:o,onExport:r})=>tn("div",{className:"local-evidencehub-rview-dock",role:"region","aria-label":e.dock,"data-region":"local-evidencehub-dock",children:[tn("span",{className:"local-evidencehub-rview-dockcount","aria-live":"polite",children:[K(e.selected,L(t)),tn("span",{className:"local-evidencehub-rview-dockworkers",children:[" \xB7 ",Gn(e,"selectedworkers",n,L(n))]})]}),er("div",{className:"local-evidencehub-rview-dockactions",children:er("button",{type:"button",className:`btn btn-primary${o?" disabled":""}`,"aria-disabled":o||void 0,onClick:o?void 0:r,children:e.exportdossiers})})]});var je=(e,t,n)=>{let o=document.createElement("input");o.type="hidden",o.name=t,o.value=n,e.appendChild(o)},nr=e=>{let t=document.createElement("form");t.method="post",t.action=e.action,t.hidden=!0,je(t,"contextid",String(e.contextid)),je(t,"action","exportdossiers"),je(t,"sesskey",e.sesskey),je(t,"templateid",String(e.templateid)),e.pairs.forEach(n=>je(t,"pairs[]",`${n.userid}:${n.competencyid}`)),document.body.appendChild(t),t.submit(),t.remove()};import{jsx as qe,jsxs as or}from"react/jsx-runtime";var rr=({labels:e,columns:t,identity:n,rows:o,widths:r,sort:s,direction:a,selection:u,onInspect:c,onSort:l,onWidth:m,onWidthCommit:d})=>qe(jn,{labels:e,columns:t,lead:"worker",rows:o,widths:r,sizing:vt,sort:s,direction:a,selection:u,renderLead:v=>or("div",{className:"local-evidencehub-rview-who",children:[or("div",{className:"local-evidencehub-rview-who-text",children:[qe(oe,{name:"local-evidencehub-rview-c",html:Z(v,"worker")}),qe(gt,{row:v,identity:n})]}),qe(ht,{row:v,label:e.inspect,onInspect:c})]}),renderCell:(v,p)=>qe(Yo,{row:v,column:p.key}),onSort:l,onWidth:m,onWidthCommit:d});import{fetchOne as Qe}from"@moodle/lms/core/ajax";var sr=(e,t,n)=>Qe({methodname:"local_evidencehub_report_rows",args:{...e,...t,facets:n}}),ir=(e,t,n)=>Qe({methodname:"local_evidencehub_report_summary",args:{...e,scope:t,search:n}}),lr=(e,t,n)=>Qe({methodname:"local_evidencehub_set_report_preference",args:{...e,usedefault:t.usedefault,columns:t.columns,widths:t.widths,suspended:n===null?-1:Number(n)}}),ar=(e,t)=>Qe({methodname:"core_reportbuilder_set_filters",args:{reportid:e,parameters:"{}",values:JSON.stringify(t)}}),nn=e=>Qe({methodname:"core_reportbuilder_filters_reset",args:{reportid:e,parameters:"{}"}});import{jsx as ge,jsxs as Ii}from"react/jsx-runtime";var Ri=300,Ei=500,Ci=3e3,cr="local_evidencehub_hub_view",Si=["worker","competency","status","expiry","count","type","issuer"],rn="local_evidencehub/hub:filters",sn="local_evidencehub/hub:preference",Te={rows:!1,facets:!1,band:!1},ln={rows:!0,facets:!0,band:!0},xi=e=>Object.entries(e).map(([t,n])=>({key:t,width:n})),Ni=(e,t,n)=>{let o=xi(n);return e&&o.length===0?{usedefault:!0,columns:[],widths:[]}:{usedefault:!1,columns:t,widths:o}},Pi=(e,t)=>{if(e===null)return null;let{columns:n,suspended:o}=t,r={...e.preference,suspended:o??e.preference.suspended};if(n===void 0)return{...e,preference:r};let s=new Set(n.keys);return{...e,columns:e.columns.map(a=>a.fixed?a:{...a,active:s.has(a.key)}),presets:e.presets.map(a=>{let u=a.columns.filter(c=>e.columns.some(l=>l.key===c));return{...a,active:u.length===s.size&&u.every(c=>s.has(c))}}),preference:{...r,usedefault:n.usedefault,columns:n.usedefault?[]:n.keys}}},Li=(e,t,n)=>(e??t?.filters??[]).map(o=>n[o.name]?{...o,options:n[o.name].options}:o),Mi=e=>e===null?{allcolumns:[],usedefault:!0,suspended:!1,candecide:!1}:{allcolumns:e.columns,usedefault:e.preference.usedefault,suspended:e.preference.suspended,candecide:e.candecide},Ti=(e,t)=>{let n=t.find(o=>o.name===Yt&&o.applied);return{downloadable:e!==null&&e.total>0,chosenstatus:n?Ge(n):""}},Fi=(e,t,n,o)=>({loaded:t!==null&&!(n&&t.total===0),total:t?.total??0,problem:o?e.saveerror:e.loaderror}),Oi=(e,t)=>e.some(n=>n.applied)||t.search!==""||t.scope!=="all",Ai=e=>{let{labels:t,reportid:n}=e,o=on(()=>({contextid:e.contextid,templateid:e.templateid}),[e.contextid,e.templateid]),r=P(null),s=Vn(r),[a,u]=M(()=>$n(cr)),c={scope:"attention",search:"",page:0,perpage:e.perpage,sort:"",direction:"asc"},l=P(c),[m,d]=M(c),[v,p]=M(""),[g,h]=M(null),[f,R]=M(!0),[E,y]=M(!1),[q,$]=M(!1),[W,F]=M(null),[ie,b]=M(!0),[k,T]=M(!1),[D,A]=M(!1),[wt,an]=M(!1),Fe=P(0),we=P(Te),cn=P(Promise.resolve()),yt=P(0),un=P({}),G=P({}),[dr,mr]=M(!1),[dn,pr]=M(!1),[mn,pn]=M(!1),ye=P(null),[fr,fn]=M(null),le=P({}),[bn,vn]=M({}),I=on(()=>Pi(g,bn),[g,bn]),[kt,br]=M({}),Rt=P({}),[vr,hr]=M({}),[hn,me]=M(()=>new Set),[gn,wn]=M(!1),Et=P(new Map),Ye=P(0),Je=P(0),Xe=P(!1),ke=P(null),Re=P(null),pe=P(null),Q=P(null),yn=P(!1),Ee=P(null),Ze=P(null),Ct=P(!1),et=P(()=>{}),tt=P(null),St=P(null),kn=P(()=>{}),nt=he((i,w)=>{let S=`${i}:${w}`,N=Et.current.get(S);return N===void 0&&(N=Et.current.size+1,Et.current.set(S,N)),N},[]),Oe=he(i=>{Rt.current=i,br(i)},[]),Ce=he((i,w)=>{let S=++Ye.current;Xe.current=Xe.current||w,ke.current||(ke.current=ce("local_evidencehub/hub:rows")),R(!0),Object.keys(G.current).length===0&&y(!1),sr(o,i,Xe.current).then(N=>{S===Ye.current&&(N.counted&&(Xe.current=!1,hr(Object.fromEntries(N.filters.map(z=>[z.name,z])))),yn.current||(yn.current=!0,Oe(Object.fromEntries(N.preference.widths.map(z=>[z.key,z.width])))),N.page!==l.current.page&&(l.current={...l.current,page:N.page},d(l.current)),G.current[rn]||(ye.current=null,fn(null)),G.current[sn]||(le.current={},vn({})),h(N),pn(!1),me(z=>{let He=new Set(N.rows.filter(xe=>xe.selectable).map(xe=>nt(xe.userid,xe.competencyid))),_n=Array.from(z).filter(xe=>N.candecide&&He.has(xe));return _n.length===z.size?z:new Set(_n)}),y(Object.keys(G.current).length>0),$(Object.keys(G.current).length>0),R(!1))}).catch(()=>{S===Ye.current&&(y(!0),$(!0),R(!1))})},[o,nt,Oe]),Se=he(i=>{let w=++Je.current;Re.current||(Re.current=ce("local_evidencehub/hub:band")),b(!0),T(!1),ir(o,i.scope,i.search).then(S=>{w===Je.current&&(F(S),T(!1),b(!1))}).catch(()=>{w===Je.current&&(T(!0),b(!1))})},[o]),re=he(i=>{we.current={rows:we.current.rows||i.rows,facets:we.current.facets||i.facets,band:we.current.band||i.band}},[]),xt=he(i=>{let w=Object.values(G.current);return w.length===0?!1:(re(i),w.forEach(S=>S()),!0)},[re]),fe=he((i,w)=>{l.current={...l.current,...i},d(l.current),me(new Set);let S={rows:!0,facets:w,band:w};if(Fe.current>0){re(S);return}xt(S)||(Ce(l.current,w),w&&Se(l.current))},[Ce,Se,re,xt]);ze(()=>{!f&&ke.current&&(ke.current(),ke.current=null)},[f,g,E]),ze(()=>{!ie&&Re.current&&(Re.current(),Re.current=null)},[ie,W,k]),ze(()=>{let i=St.current;f||i===null||(St.current=null,!i.isConnected&&(document.activeElement===null||document.activeElement===document.body)&&r.current?.querySelector('[data-region="local-evidencehub-rows"]')?.focus())},[f,g]),ze(()=>{Ce(l.current,!0),Se(l.current)},[Ce,Se]),ze(()=>()=>{pe.current!==null&&window.clearTimeout(pe.current),tt.current!==null&&window.clearTimeout(tt.current),Q.current?.(),et.current()},[]);let gr=i=>{u(i),Wn(cr,i)},Rn=i=>{p(i),pe.current!==null&&(window.clearTimeout(pe.current),pe.current=null)},wr=i=>{Rn(i);let w=i.trim(),S=w.length>=e.searchmin?w:"";if(S===l.current.search){Q.current?.(),Q.current=null;return}if(i===""){Q.current?.(),Q.current=null,fe({search:"",page:0},!0);return}Q.current||(Q.current=ce("local_evidencehub/hub:search")),pe.current=window.setTimeout(()=>{pe.current=null,fe({search:S,page:0},!0),Q.current?.(),Q.current=null},Ri)},En=i=>{let w=yt.current===0?i():cn.current.then(i);return yt.current+=1,cn.current=w.catch(()=>{}).then(()=>{yt.current-=1}),w},Cn=()=>{mr(Object.keys(G.current).length>0),pr(G.current[rn]!==void 0||G.current[sn]!==void 0&&le.current.suspended!==void 0)},Nt=(i,w,S)=>{let N=()=>Nt(i,w,S),z=ce(i);Fe.current+=1,A(!0),un.current[i]=N,delete G.current[i],Object.keys(G.current).length===0&&y(!1),Cn(),ke.current!==null&&re({...Te,rows:!0}),Ye.current+=1,S&&(an(!0),me(new Set),re({...Te,band:Re.current!==null}),Je.current+=1),En(w).then(()=>{S&&(l.current={...l.current,page:0},me(new Set),pn(!0)),re(S?ln:{...Te,rows:!0})}).catch(()=>{un.current[i]===N&&(G.current[i]=N,S&&me(new Set))}).finally(()=>{if(Fe.current-=1,Fe.current===0){A(!1),an(!1),Object.keys(G.current).length>0&&(y(!0),$(!0)),Cn();let He=we.current;we.current=Te,d(l.current),He.rows&&Ce(l.current,He.facets),He.band&&Se(l.current)}z()})},Pt=i=>{if(!xt(i)){if(Fe.current>0){re(i);return}i.rows&&Ce(l.current,i.facets),i.band&&Se(l.current)}};kn.current=Pt;let Lt=(i,w)=>{ye.current=i,fn(i),Nt(rn,w,!0)},Mt=i=>Lt(i,()=>ar(n,Go(i))),te=Li(fr,I,vr),Sn=(i,w)=>{let S=te.find(N=>N.name===i);S&&Mt(Jt(ye.current??te,S,w))},{allcolumns:Ae,usedefault:xn,suspended:yr,candecide:kr}=Mi(I),Nn=Ae.filter(i=>!i.fixed&&i.active).map(i=>i.key),Pn=()=>{let{columns:i,suspended:w}=le.current,{usedefault:S,keys:N}=i??{usedefault:xn,keys:Nn};return lr(o,Ni(S,N,Rt.current),w??null)},ot=i=>{le.current={...le.current,...i},vn(le.current),Nt(sn,Pn,le.current.suspended!==void 0)},Ln=()=>{let i=ce("local_evidencehub/hub:widths");En(Pn).catch(()=>{}).finally(i)},Rr=(i,w)=>{let S=le.current.columns?.keys??Nn;ot({columns:{usedefault:!1,keys:w?[...S,i]:S.filter(N=>N!==i)}})},Mn=()=>{Ee.current!==null&&(window.clearTimeout(Ee.current),Ee.current=null),Ct.current&&(Ct.current=!1,Ln()),Ze.current?.(),Ze.current=null};et.current=Mn;let Er=(i,w,S=!1)=>{let N={...Rt.current};if(w===null?delete N[i]:N[i]=w,Oe(N),Ct.current=!0,!S){Mn();return}Ee.current!==null&&window.clearTimeout(Ee.current),Ze.current||(Ze.current=ce("local_evidencehub/hub:width")),Ee.current=window.setTimeout(()=>et.current(),Ei)},Cr=i=>ot({columns:{usedefault:!1,keys:i.columns}}),Sr=i=>{let w=l.current.sort===i&&l.current.direction==="asc"?"desc":"asc";fe({sort:i,direction:w,page:0},!1)},Tn=i=>{let w=ce("local_evidencehub/hub:inspect");eo(i,e.contextid,e.templateid,()=>{St.current=i,kn.current(ln)}).finally(w)},Ie=on(()=>(I?.rows??[]).map(i=>({...i,id:nt(i.userid,i.competencyid)})),[I,nt]),Fn=kr&&e.exportform!==null,xr=dn||mn&&E,rt=new Set(Ie.filter(i=>xr||!i.selectable).map(i=>i.id)),Be=Ie.filter(i=>!wt&&!mn&&hn.has(i.id)&&!rt.has(i.id)),Nr=(i,w)=>me(S=>{let N=new Set(S);return w&&!rt.has(i)?N.add(i):N.delete(i),N}),Pr=i=>me(()=>i?new Set(Ie.filter(w=>!rt.has(w.id)).map(w=>w.id)):new Set),On=Fn?{selected:hn,locked:rt,label:i=>K(t.selectrow,i.drawertitle),pagelabel:t.selectpage,onSelect:Nr,onSelectPage:Pr}:void 0,Lr=()=>{e.exportform===null||Be.length===0||gn||(wn(!0),tt.current=window.setTimeout(()=>{tt.current=null,wn(!1)},Ci),nr({...e.exportform,contextid:e.contextid,templateid:e.templateid,pairs:Be.map(i=>({userid:i.userid,competencyid:i.competencyid}))}))},An=Ae.filter(i=>i.key.startsWith("identity:")),In=Ae.filter(i=>i.key==="worker"||i.key==="competency"||!i.fixed&&i.active),Bn=a==="cards"||a==="auto"&&s,Hn=null;I!==null&&(Hn=Bn?ge(Zo,{labels:t,columns:In,identity:An,rows:Ie,single:s,selection:On,onInspect:Tn}):ge(rr,{labels:t,columns:In,identity:An,rows:Ie,widths:kt,sort:m.sort,direction:m.direction,selection:On,onInspect:Tn,onSort:Sr,onWidth:Er,onWidthCommit:()=>et.current()}));let Mr=Si.map(i=>({key:i,title:i==="worker"?t.worker:"",sortable:!1,default:!0,active:!0,fixed:i==="worker"})),Tr=new Set(Be.map(i=>i.userid)).size,Dn=Ti(I,te);return Ii("div",{className:"local-evidencehub-rview-root",ref:r,"data-region":"local-evidencehub-hubview",children:[ge(no,{labels:t,summary:W,loading:ie||wt,error:k,canfilter:I!==null,chosenstatus:Dn.chosenstatus,onStatus:i=>Sn(Yt,String(i)),onCompetency:i=>Sn(pt,String(i)),onRetry:()=>Pt({...Te,band:!0})}),ge(jo,{labels:t,assets:e.assets,narrow:s,scope:m.scope,summary:W,total:I===null?null:I.total,filters:te,columns:Ae.filter(i=>!i.key.startsWith("identity:")),presets:I?.presets??[],usedefault:xn,haswidths:Object.keys(kt).length>0,suspended:yr,view:a,search:v,searchmin:e.searchmin,searching:f,matrixurl:e.matrixurl,tableurl:e.tableurl,downloadurl:e.downloadurl,formats:e.formats,appliedsearch:m.search,sort:m.sort,direction:m.direction,downloadable:Dn.downloadable,downloadheld:wt||dn,onScope:i=>fe({scope:i,page:0},!0),onSearch:wr,onFilter:(i,w)=>Mt(Jt(ye.current??te,i,w)),onRemoveFilter:i=>Mt(ft(ye.current??te,i)),onClearFilters:()=>Lt(ft(te),()=>nn(n)),onClearAll:()=>{Rn(""),Q.current?.(),Q.current=null;let i=l.current.search!=="";l.current={...l.current,search:""},ye.current!==null||te.some(w=>w.applied)?(Lt(ft(te),()=>nn(n)),i&&re(ln)):fe({page:0},!0)},onAccounts:i=>ot({suspended:i}),onColumn:Rr,onPreset:Cr,onDefaultColumns:()=>{Oe({}),ot({columns:{usedefault:!0,keys:Ae.filter(i=>!i.fixed&&i.default).map(i=>i.key)}})},onResetWidths:()=>{Oe({}),Ln()},onView:gr}),ge(Yn,{labels:t,loading:f||D,...Fi(t,I,q,dr),error:E,filtered:Oi(te,m),cards:Bn,narrow:s,skeleton:{columns:Mr,lead:"worker",widths:kt,sizing:vt},dock:I!==null&&Fn&&Be.length>0?ge(tr,{labels:t,count:Be.length,workers:Tr,posting:gn,onExport:Lr}):null,onRetry:()=>Pt({rows:!0,facets:!0,band:!1}),children:Hn}),I!==null&&I.total>0?ge(Kn,{labels:t,page:m.page,perpage:m.perpage,perpages:e.perpages,total:I.total,shown:I.rows.length,narrow:s,onPage:i=>fe({page:i},!1),onPerpage:i=>fe({perpage:i,page:0},!1)}):null]})},ur=Ai;import{jsx as Hi}from"react/jsx-runtime";var Bi=e=>e.mount==="hub"?Hi(ur,{...e}):null,cu=Bi;export{cu as default};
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
 * is left out unless it is chosen.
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
 * The filter bar: the scope, the count, a capsule of icon buttons, the search in place, and the chips in force.
 *
 * One layer is open at a time. A layer closes on Escape, which gives the focus back to its button, and on a press or
 * a focus anywhere but in it and on its button. Several bars may share a page, drawn by this module or by another
 * copy of it, so they agree through the document alone: `/` belongs to the first bar on screen that takes it.
 *
 * At the narrow step (a container under 576 px) the scope goes to a line of its own, the menus hang from the
 * controls' end, the panel is a sheet and the open search takes the line.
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
