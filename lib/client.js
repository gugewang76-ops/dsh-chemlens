window.__ModuleLoader__.load({id:"dsh-chemlens",factory:require=>{var module={exports:{}};var exports=module.exports;const __LOAD_CL__=()=>require.async("./client.data.js");var wo=Object.create;var wa=Object.defineProperty;var ko=Object.getOwnPropertyDescriptor;var bo=Object.getOwnPropertyNames;var yo=Object.getPrototypeOf,Po=Object.prototype.hasOwnProperty;var vo=(e,a)=>{for(var l in a)wa(e,l,{get:a[l],enumerable:!0})},Ja=(e,a,l,u)=>{if(a&&typeof a=="object"||typeof a=="function")for(let d of bo(a))!Po.call(e,d)&&d!==l&&wa(e,d,{get:()=>a[d],enumerable:!(u=ko(a,d))||u.enumerable});return e};var oa=(e,a,l)=>(l=e!=null?wo(yo(e)):{},Ja(a||!e||!e.__esModule?wa(l,"default",{value:e,enumerable:!0}):l,e)),Ao=e=>Ja(wa({},"__esModule",{value:!0}),e);var Ko={};vo(Ko,{apply:()=>Ro,inject:()=>Xo});module.exports=Ao(Ko);var Ye=oa(require("react"),1);var o=oa(require("react"),1);var ka=require("react");var Qa=e=>/^[a-z0-9]+(?:-[a-z0-9]+)*$/.test(e)?e:(e.match(/\d+[xX]\d+|[A-Z]?[a-z]+|[A-Z]|\d+/g)??[]).join("-").toLowerCase();function Ya(e,a,l=[]){if(a==null)throw new Error("[lucide]: iconNode is required when icon name is used");return{name:Qa(e),size:24,node:a,...l.length>0?{aliases:l}:{}}}var $a=e=>{let a="",l=!1;for(let u of e){if(u==="-"||u==="_"||u<=" "){l=a.length>0;continue}a.length===0?a+=u.toLowerCase():a+=l?u.toUpperCase():u,l=!1}return a};var et=e=>{let a=$a(e);return a.charAt(0).toUpperCase()+a.slice(1)};var da=require("react");var la=(...e)=>{let a=new Set;for(let l of e)if(typeof l=="string")for(let u of l.split(/\s+/))u&&a.add(u);return[...a].join(" ")};var Pe={xmlns:"http://www.w3.org/2000/svg",width:24,height:24,viewBox:"0 0 24 24",fill:"none",stroke:"currentColor","stroke-width":2,"stroke-linecap":"round","stroke-linejoin":"round"};function Ha(e){return e!=null}function at(e,a={}){let l=a.attributeNames??{},u=i=>l[i]??i,d=e.size??e.width??Pe.width,s=e.size??e.height??Pe.height,f=e.aliases?.filter(i=>typeof i=="string"&&i.trim()!=="").map(i=>`lucide-${i}`)??[],p=[...e.name?[`lucide-${e.name}`]:[],...f],L=a.className?.split(" ").filter(Boolean)??[],h=a.includeDefaultClasses===!1?la(...L):la("lucide",...p,...L),C=a.strokeWidth??Pe["stroke-width"];if(a.absoluteStrokeWidth){let i=Number(C)*Number(e.size??e.width??Pe.width)/Number(a.size??a.width??Pe.width);Number.isFinite(i)&&(C=i)}return["svg",{...Object.entries(Pe).reduce((i,[S,y])=>(i[u(S)]=y,i),{}),..."color"in a&&a.color&&{[u("stroke")]:a.color},..."size"in a&&Ha(a.size)&&{[u("width")]:a.size,[u("height")]:a.size},..."width"in a&&Ha(a.width)&&{[u("width")]:a.width},..."height"in a&&Ha(a.height)&&{[u("height")]:a.height},[u("stroke-width")]:C,...h&&{[u("class")]:h},[u("viewBox")]:`0 0 ${d} ${s}`,...a.hasA11yProp===!1?{[u("aria-hidden")]:"true"}:{},..."attributes"in a&&a.attributes},e.node.map(i=>{let[S,y,z]=i,T=a.nonScalingStroke?{[u("vector-effect")]:"non-scaling-stroke",...y}:y;return z?[S,T,z]:[S,T]})]}function tt(e,a={}){return at(e,{...a,attributeNames:{...a.attributeNames,class:"className","stroke-width":"strokeWidth","stroke-linecap":"strokeLinecap","stroke-linejoin":"strokeLinejoin","vector-effect":"vectorEffect"}})}var ot=e=>{if(e==null||typeof e!="object")return!1;for(let a in e)if(Object.prototype.hasOwnProperty.call(e,a)&&(a.startsWith("aria-")||a==="role"||a==="title")&&e[a]!=null)return!0;return!1};var Ne=require("react"),Mo=(0,Ne.createContext)({});var lt=()=>(0,Ne.useContext)(Mo);/**
 * @license lucide-react v1.96.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */var dt=(0,da.forwardRef)(({color:e,size:a,width:l,height:u,strokeWidth:d,absoluteStrokeWidth:s,nonScalingStroke:f,className:p="",children:L,iconNode:h=[],icon:C={node:h,aliases:[],size:24},...m},i)=>{let{size:S=24,strokeWidth:y=2,absoluteStrokeWidth:z=!1,nonScalingStroke:T=!1,color:N="currentColor",className:V=""}=lt()??{},j=ot(m),[b,Z,v=[]]=tt(C,{color:e??N,width:l??a??S,height:u??a??S,strokeWidth:d??y,absoluteStrokeWidth:s??z,nonScalingStroke:f??T,className:la(V,p),hasA11yProp:j,attributes:m});return(0,da.createElement)(b,{ref:i,...Z},[...v.map(([g,B])=>(0,da.createElement)(g,B)),...Array.isArray(L)?L:[L]])});function x(e,a=[],l=[]){let u=typeof e=="string"?Ya(e,a,l):e,d=(0,ka.forwardRef)(({className:s,...f},p)=>(0,ka.createElement)(dt,{ref:p,icon:u,className:s,...f}));return u.name&&(d.displayName=et(u.name)),d}var rt={name:"arrow-left",size:24,node:[["path",{d:"m12 19-7-7 7-7",key:"1l729n"}],["path",{d:"M19 12H5",key:"x3x0zl"}]]};rt.node;var ze=x(rt);var ut={name:"arrow-right",size:24,node:[["path",{d:"M5 12h14",key:"1ays0h"}],["path",{d:"m12 5 7 7-7 7",key:"xquz4c"}]]};ut.node;var Ge=x(ut);var st={name:"arrow-up-right",size:24,node:[["path",{d:"M7 7h10v10",key:"1tivn9"}],["path",{d:"M7 17 17 7",key:"1vkiza"}]]};st.node;var ve=x(st);var ft={name:"book-open",size:24,node:[["path",{d:"M12 5v16",key:"1f6ucr"}],["path",{d:"M20.001 19A2 2 0 0 0 22 17V5a2 2 0 0 0-1.999-2L16 3.002A5 5 0 0 0 12 5a5 5 0 0 0-4-2H4a2 2 0 0 0-2 2v12a2 2 0 0 0 1.999 2H8a5 5 0 0 1 4 2 5 5 0 0 1 4-2z",key:"1hjely"}]]};ft.node;var Ve=x(ft);var it={name:"chart-pie",size:24,node:[["path",{d:"M21 12c.552 0 1.005-.449.95-.998a10 10 0 0 0-8.953-8.951c-.55-.055-.998.398-.998.95v8a1 1 0 0 0 1 1z",key:"pzmjnu"}],["path",{d:"M21.21 15.89A10 10 0 1 1 8 2.83",key:"k2fpak"}]],aliases:["pie-chart"]};it.node;var he=x(it);var nt={name:"check",size:24,node:[["path",{d:"M20 6 9 17l-5-5",key:"1gmf2c"}]]};nt.node;var We=x(nt);var ct={name:"chevron-down",size:24,node:[["path",{d:"m6 9 6 6 6-6",key:"qrunsl"}]]};ct.node;var ra=x(ct);var pt={name:"chevron-left",size:24,node:[["path",{d:"m15 18-6-6 6-6",key:"1wnfg3"}]]};pt.node;var Ae=x(pt);var mt={name:"chevron-right",size:24,node:[["path",{d:"m9 18 6-6-6-6",key:"mthhwq"}]]};mt.node;var G=x(mt);var Lt={name:"circle-question-mark",size:24,node:[["circle",{cx:"12",cy:"12",r:"10",key:"1mglay"}],["path",{d:"M9 9.5a3 2.5 0 0 1 6 0c0 2-2 2-3 3.5",key:"1k8m61"}],["path",{d:"M12 17h.01",key:"p32p05"}]],aliases:["help-circle","circle-help"]};Lt.node;var oe=x(Lt);var xt={name:"cloud-download",size:24,node:[["path",{d:"M12 21v-8",key:"1ytod3"}],["path",{d:"M5 16.748A7 7 0 1 1 15.71 9h1.79a4.5 4.5 0 0 1 1.5 8.742",key:"1ilems"}],["path",{d:"m9 18 3 3 3-3",key:"1ne217"}]],aliases:["download-cloud"]};xt.node;var ge=x(xt);var ht={name:"copy",size:24,node:[["rect",{width:"14",height:"14",x:"8",y:"8",rx:"2",ry:"2",key:"17jyea"}],["path",{d:"M4 16c-1.1 0-2-.9-2-2V4c0-1.1.9-2 2-2h10c1.1 0 2 .9 2 2",key:"zix9uf"}]]};ht.node;var ua=x(ht);var gt={name:"database",size:24,node:[["ellipse",{cx:"12",cy:"5",rx:"9",ry:"3",key:"msslwz"}],["path",{d:"M3 5v14a9 3 0 0 0 18 0V5",key:"aqi0yr"}],["path",{d:"M3 12a9 3 0 0 0 18 0",key:"115u2b"}]]};gt.node;var Xe=x(gt);var It={name:"download",size:24,node:[["path",{d:"M12 15V3",key:"m9g1x1"}],["path",{d:"M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4",key:"ih7n3h"}],["path",{d:"m7 10 5 5 5-5",key:"brsn70"}]]};It.node;var ie=x(It);var Ct={name:"earth",size:24,node:[["path",{d:"M21.54 15H17a2 2 0 0 0-2 2v4.54",key:"1djwo0"}],["path",{d:"M7 3.34V5a3 3 0 0 0 3 3 2 2 0 0 1 2 2c0 1.1.9 2 2 2a2 2 0 0 0 2-2c0-1.1.9-2 2-2h3.17",key:"15o9aq"}],["path",{d:"M11 21.95V18a2 2 0 0 0-2-2 2 2 0 0 1-2-2v-1a2 2 0 0 0-2-2H2.05",key:"f02343"}],["circle",{cx:"12",cy:"12",r:"10",key:"1mglay"}]],aliases:["globe-2"]};Ct.node;var ne=x(Ct);var St={name:"external-link",size:24,node:[["path",{d:"M15 3h6v6",key:"1q9fwt"}],["path",{d:"M10 14 21 3",key:"gplh6r"}],["path",{d:"M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6",key:"a6xqqp"}]]};St.node;var sa=x(St);var wt={name:"file-down",size:24,node:[["path",{d:"M6 22a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h8a2.4 2.4 0 0 1 1.704.706l3.588 3.588A2.4 2.4 0 0 1 20 8v12a2 2 0 0 1-2 2z",key:"1oefj6"}],["path",{d:"M14 2v5a1 1 0 0 0 1 1h5",key:"wfsgrz"}],["path",{d:"M12 18v-6",key:"17g6i2"}],["path",{d:"m9 15 3 3 3-3",key:"1npd3o"}]]};wt.node;var fa=x(wt);var kt={name:"file-spreadsheet",size:24,node:[["path",{d:"M6 22a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h8a2.4 2.4 0 0 1 1.704.706l3.588 3.588A2.4 2.4 0 0 1 20 8v12a2 2 0 0 1-2 2z",key:"1oefj6"}],["path",{d:"M14 2v5a1 1 0 0 0 1 1h5",key:"wfsgrz"}],["path",{d:"M8 13h2",key:"yr2amv"}],["path",{d:"M14 13h2",key:"un5t4a"}],["path",{d:"M8 17h2",key:"2yhykz"}],["path",{d:"M14 17h2",key:"10kma7"}]]};kt.node;var Me=x(kt);var bt={name:"flask-conical",size:24,node:[["path",{d:"M14 2v6a2 2 0 0 0 .245.96l5.51 10.08A2 2 0 0 1 18 22H6a2 2 0 0 1-1.755-2.96l5.51-10.08A2 2 0 0 0 10 8V2",key:"18mbvz"}],["path",{d:"M6.453 15h11.094",key:"3shlmq"}],["path",{d:"M8.5 2h7",key:"csnxdl"}]]};bt.node;var Be=x(bt);var yt={name:"info",size:24,node:[["circle",{cx:"12",cy:"12",r:"10",key:"1mglay"}],["path",{d:"M12 16v-4",key:"1dtifu"}],["path",{d:"M12 8h.01",key:"e9boi3"}]]};yt.node;var ia=x(yt);var Pt={name:"layers",size:24,node:[["path",{d:"M12.83 2.18a2 2 0 0 0-1.66 0L2.6 6.08a1 1 0 0 0 0 1.83l8.58 3.91a2 2 0 0 0 1.66 0l8.58-3.9a1 1 0 0 0 0-1.83z",key:"zw3jo"}],["path",{d:"M2 12a1 1 0 0 0 .58.91l8.6 3.91a2 2 0 0 0 1.65 0l8.58-3.9A1 1 0 0 0 22 12",key:"1wduqc"}],["path",{d:"M2 17a1 1 0 0 0 .58.91l8.6 3.91a2 2 0 0 0 1.65 0l8.58-3.9A1 1 0 0 0 22 17",key:"kqbvx6"}]],aliases:["layers-3"]};Pt.node;var Ie=x(Pt);var vt={name:"loader-circle",size:24,node:[["path",{d:"M21 12a9 9 0 1 1-6.219-8.56",key:"13zald"}]],aliases:["loader-2"]};vt.node;var Y=x(vt);var At={name:"maximize-2",size:24,node:[["path",{d:"M15 3h6v6",key:"1q9fwt"}],["path",{d:"m21 3-7 7",key:"1l2asr"}],["path",{d:"m3 21 7-7",key:"tjx5ai"}],["path",{d:"M9 21H3v-6",key:"wtvkvv"}]]};At.node;var De=x(At);var Mt={name:"message-circle",size:24,node:[["path",{d:"M2.992 16.342a2 2 0 0 1 .094 1.167l-1.065 3.29a1 1 0 0 0 1.236 1.168l3.413-.998a2 2 0 0 1 1.099.092 10 10 0 1 0-4.777-4.719",key:"1sd12s"}]]};Mt.node;var na=x(Mt);var Bt={name:"network",size:24,node:[["rect",{x:"16",y:"16",width:"6",height:"6",rx:"1",key:"4q2zg0"}],["rect",{x:"2",y:"16",width:"6",height:"6",rx:"1",key:"8cvhb9"}],["rect",{x:"9",y:"2",width:"6",height:"6",rx:"1",key:"1egb70"}],["path",{d:"M5 16v-3a1 1 0 0 1 1-1h12a1 1 0 0 1 1 1v3",key:"1jsf9p"}],["path",{d:"M12 12V8",key:"2874zd"}]]};Bt.node;var Fe=x(Bt);var Dt={name:"panel-right-open",size:24,node:[["rect",{width:"18",height:"18",x:"3",y:"3",rx:"2",key:"afitv7"}],["path",{d:"M15 3v18",key:"14nvp0"}],["path",{d:"m10 15-3-3 3-3",key:"1pgupc"}]]};Dt.node;var ca=x(Dt);var Ft={name:"rotate-ccw-clock",size:24,node:[["path",{d:"M3 12a9 9 0 1 0 9-9 9.75 9.75 0 0 0-6.74 2.74L3 8",key:"1357e3"}],["path",{d:"M3 3v5h5",key:"1xhq8a"}],["path",{d:"M12 7v5l4 2",key:"1fdv2h"}]],aliases:["history"]};Ft.node;var Ce=x(Ft);var qt={name:"rotate-ccw",size:24,node:[["path",{d:"M3 12a9 9 0 1 0 9-9 9.75 9.75 0 0 0-6.74 2.74L3 8",key:"1357e3"}],["path",{d:"M3 3v5h5",key:"1xhq8a"}]]};qt.node;var Se=x(qt);var Tt={name:"search",size:24,node:[["path",{d:"m21 21-4.34-4.34",key:"14j7rj"}],["circle",{cx:"11",cy:"11",r:"8",key:"4ej97u"}]]};Tt.node;var le=x(Tt);var Ut={name:"shield-check",size:24,node:[["path",{d:"M20 13c0 5-3.5 7.5-7.66 8.95a1 1 0 0 1-.67-.01C7.5 20.5 4 18 4 13V6a1 1 0 0 1 1-1c2 0 4.5-1.2 6.24-2.72a1.17 1.17 0 0 1 1.52 0C14.51 3.81 17 5 19 5a1 1 0 0 1 1 1z",key:"oel41y"}],["path",{d:"m9 12 2 2 4-4",key:"dzmm74"}]]};Ut.node;var qe=x(Ut);var Ht={name:"table-2",size:24,node:[["path",{d:"M3 9h18",key:"1pudct"}],["path",{d:"M9 3v18",key:"fh3hqa"}],["rect",{x:"3",y:"3",width:"18",height:"18",rx:"2",key:"h1oib"}]]};Ht.node;var pa=x(Ht);var Ot={name:"text-align-start",size:24,node:[["path",{d:"M21 5H3",key:"1fi0y6"}],["path",{d:"M15 12H3",key:"6jk70r"}],["path",{d:"M17 19H3",key:"z6ezky"}]],aliases:["text","align-left"]};Ot.node;var de=x(Ot);var Et={name:"triangle-exclamation-point",size:24,node:[["path",{d:"m21.73 18-8-14a2 2 0 0 0-3.48 0l-8 14A2 2 0 0 0 4 21h16a2 2 0 0 0 1.73-3",key:"wmoenq"}],["path",{d:"M12 9v4",key:"juzpu7"}],["path",{d:"M12 17h.01",key:"p32p05"}]],aliases:["alert-triangle","triangle-alert"]};Et.node;var re=x(Et);var Nt={name:"upload",size:24,node:[["path",{d:"M12 3v12",key:"1x0j5s"}],["path",{d:"m17 8-5-5-5 5",key:"7q97r8"}],["path",{d:"M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4",key:"ih7n3h"}]]};Nt.node;var ma=x(Nt);var zt={name:"x",size:24,node:[["path",{d:"M18 6 6 18",key:"1bl5f8"}],["path",{d:"m6 6 12 12",key:"d8bk6v"}]]};zt.node;var ce=x(zt);var ba={confirmed:"已确认",related:"关联形式",ambiguous:"待确认",conflict:"信息冲突",unmatched:"未匹配",invalid:"需检查"},Gt={auto:"自动识别",name:"中文名 / 英文名",cas:"CAS 号",cid:"PubChem CID",chembl:"ChEMBL ID",chebi:"ChEBI ID",key:"InChIKey",smiles:"SMILES",inchi:"InChI",mol:"MolBlock"},Oa=["confirmed","related","ambiguous","conflict","unmatched","invalid"];var O=e=>e?.zh||e?.name||e?.chembl||(e?.cid?"CID "+e.cid:"本地结构"),J=e=>[...new Set(e.filter(a=>a!=null&&a!==""))],$=e=>e?.key||e?.chembl||(e?.cid?"CID"+e.cid:"");function ya(e,a,l,u,d){let s=[...new Map(u.map(p=>[$(p),p])).values()],f=s.length===1?s[0]:null;return{row:e,input:a,kind:l,match:f,candidates:s,status:f?f.parent&&f.parent!==f.key?"related":"confirmed":"ambiguous",reason:f?d:d+"，有多个候选，请核实具体形态。"}}function Vt(e){let a=new Set,l=Object.fromEntries(Oa.map(d=>[d,0])),u=0;for(let d of e)if(l[d.status]++,d.match){let s=$(d.match);a.has(s)&&u++,a.add(s)}return{...l,unique:a.size,duplicates:u,total:e.length}}var Wt="/api/chemlens/v1/query";function Xt(e,a){let l=a.match;if(e?.match&&l&&(e.match.key!==l.key||l.chembl&&e.match.chembl&&e.match.chembl!==l.chembl||l.cid&&e.match.cid&&String(l.cid)!==String(e.match.cid)))return{...a,status:"conflict",row:e.row,input:e.input,match:null,candidates:[e.match,l],reason:"本地与联网标识不一致，请核对后再查询活性。"};if(!e)return a;let u={...a,input:e.input,row:e.row,kind:e.kind};if(!e.match||!l)return u;let d={...e.match,...Object.fromEntries(Object.entries(l).filter(([s,f])=>f!=null&&f!==""&&s!=="aliases")),aliases:J([...e.match.aliases||[],...l.aliases||[]]),source:l.source+" + 本地索引"};return l.disputed&&delete d.chembl,ya(e.row,e.input,e.kind,[d],a.reason)}function Rt(e){let a=URL.createObjectURL(new Blob(['(()=>{var ta=Object.create;var yi=Object.defineProperty;var ra=Object.getOwnPropertyDescriptor;var na=Object.getOwnPropertyNames;var ia=Object.getPrototypeOf,sa=Object.prototype.hasOwnProperty;var xi=(r=>typeof require<"u"?require:typeof Proxy<"u"?new Proxy(r,{get:(n,o)=>(typeof require<"u"?require:n)[o]}):r)(function(r){if(typeof require<"u")return require.apply(this,arguments);throw Error(\'Dynamic require of "\'+r+\'" is not supported\')});var _t=(r,n)=>()=>{try{return n||r((n={exports:{}}).exports,n),n.exports}catch(o){throw n=0,o}};var oa=(r,n,o,a)=>{if(n&&typeof n=="object"||typeof n=="function")for(let f of na(n))!sa.call(r,f)&&f!==o&&yi(r,f,{get:()=>n[f],enumerable:!(a=ra(n,f))||a.enumerable});return r};var Ei=(r,n,o)=>(o=r!=null?ta(ia(r)):{},oa(n||!r||!r.__esModule?yi(o,"default",{value:r,enumerable:!0}):o,r));var ji=_t(re=>{"use strict";/**\n * Character classes and associated utilities for the 5th edition of XML 1.0.\n *\n * @author Louis-Dominique Dubeau\n * @license MIT\n * @copyright Louis-Dominique Dubeau\n */Object.defineProperty(re,"__esModule",{value:!0});re.CHAR=`	\n\\r -퟿-�𐀀-􏿿`;re.S=` 	\\r\n`;re.NAME_START_CHAR=":A-Z_a-zÀ-ÖØ-öø-˿Ͱ-ͽͿ-῿‌‍⁰-↏Ⰰ-⿯、-퟿豈-﷏ﷰ-�𐀀-󯿿";re.NAME_CHAR="-"+re.NAME_START_CHAR+".0-9·̀-ͯ‿-⁀";re.CHAR_RE=new RegExp("^["+re.CHAR+"]$","u");re.S_RE=new RegExp("^["+re.S+"]+$","u");re.NAME_START_CHAR_RE=new RegExp("^["+re.NAME_START_CHAR+"]$","u");re.NAME_CHAR_RE=new RegExp("^["+re.NAME_CHAR+"]$","u");re.NAME_RE=new RegExp("^["+re.NAME_START_CHAR+"]["+re.NAME_CHAR+"]*$","u");re.NMTOKEN_RE=new RegExp("^["+re.NAME_CHAR+"]+$","u");var en=9,tn=10,rn=13,nn=32;re.S_LIST=[nn,tn,rn,en];function Oa(r){return r>=nn&&r<=55295||r===tn||r===rn||r===en||r>=57344&&r<=65533||r>=65536&&r<=1114111}re.isChar=Oa;function za(r){return r===nn||r===tn||r===rn||r===en}re.isS=za;function Xi(r){return r>=65&&r<=90||r>=97&&r<=122||r===58||r===95||r===8204||r===8205||r>=192&&r<=214||r>=216&&r<=246||r>=248&&r<=767||r>=880&&r<=893||r>=895&&r<=8191||r>=8304&&r<=8591||r>=11264&&r<=12271||r>=12289&&r<=55295||r>=63744&&r<=64975||r>=65008&&r<=65533||r>=65536&&r<=983039}re.isNameStartChar=Xi;function Ua(r){return Xi(r)||r>=48&&r<=57||r===45||r===46||r===183||r>=768&&r<=879||r>=8255&&r<=8256}re.isNameChar=Ua});var Yi=_t(Y=>{"use strict";/**\n * Character classes and associated utilities for the 2nd edition of XML 1.1.\n *\n * @author Louis-Dominique Dubeau\n * @license MIT\n * @copyright Louis-Dominique Dubeau\n */Object.defineProperty(Y,"__esModule",{value:!0});Y.CHAR="-퟿-�𐀀-􏿿";Y.RESTRICTED_CHAR="-\\b\\v\\f---";Y.S=` 	\\r\n`;Y.NAME_START_CHAR=":A-Z_a-zÀ-ÖØ-öø-˿Ͱ-ͽͿ-῿‌‍⁰-↏Ⰰ-⿯、-퟿豈-﷏ﷰ-�𐀀-󯿿";Y.NAME_CHAR="-"+Y.NAME_START_CHAR+".0-9·̀-ͯ‿-⁀";Y.CHAR_RE=new RegExp("^["+Y.CHAR+"]$","u");Y.RESTRICTED_CHAR_RE=new RegExp("^["+Y.RESTRICTED_CHAR+"]$","u");Y.S_RE=new RegExp("^["+Y.S+"]+$","u");Y.NAME_START_CHAR_RE=new RegExp("^["+Y.NAME_START_CHAR+"]$","u");Y.NAME_CHAR_RE=new RegExp("^["+Y.NAME_CHAR+"]$","u");Y.NAME_RE=new RegExp("^["+Y.NAME_START_CHAR+"]["+Y.NAME_CHAR+"]*$","u");Y.NMTOKEN_RE=new RegExp("^["+Y.NAME_CHAR+"]+$","u");var qi=9,Gi=10,Ki=13,Zi=32;Y.S_LIST=[Zi,Gi,Ki,qi];function Ha(r){return r>=1&&r<=55295||r>=57344&&r<=65533||r>=65536&&r<=1114111}Y.isChar=Ha;function Wa(r){return r>=1&&r<=8||r===11||r===12||r>=14&&r<=31||r>=127&&r<=132||r>=134&&r<=159}Y.isRestrictedChar=Wa;function Va(r){return r===9||r===10||r===13||r>31&&r<127||r===133||r>159&&r<=55295||r>=57344&&r<=65533||r>=65536&&r<=1114111}Y.isCharAndNotRestricted=Va;function Xa(r){return r===Zi||r===Gi||r===Ki||r===qi}Y.isS=Xa;function Qi(r){return r>=65&&r<=90||r>=97&&r<=122||r===58||r===95||r===8204||r===8205||r>=192&&r<=214||r>=216&&r<=246||r>=248&&r<=767||r>=880&&r<=893||r>=895&&r<=8191||r>=8304&&r<=8591||r>=11264&&r<=12271||r>=12289&&r<=55295||r>=63744&&r<=64975||r>=65008&&r<=65533||r>=65536&&r<=983039}Y.isNameStartChar=Qi;function ja(r){return Qi(r)||r>=48&&r<=57||r===45||r===46||r===183||r>=768&&r<=879||r>=8255&&r<=8256}Y.isNameChar=ja});var es=_t(ke=>{"use strict";/**\n * Character class utilities for XML NS 1.0 edition 3.\n *\n * @author Louis-Dominique Dubeau\n * @license MIT\n * @copyright Louis-Dominique Dubeau\n */Object.defineProperty(ke,"__esModule",{value:!0});ke.NC_NAME_START_CHAR="A-Z_a-zÀ-ÖØ-öø-˿Ͱ-ͽͿ-῿‌-‍⁰-↏Ⰰ-⿯、-퟿豈-﷏ﷰ-�𐀀-󯿿";ke.NC_NAME_CHAR="-"+ke.NC_NAME_START_CHAR+".0-9·̀-ͯ‿-⁀";ke.NC_NAME_START_CHAR_RE=new RegExp("^["+ke.NC_NAME_START_CHAR+"]$","u");ke.NC_NAME_CHAR_RE=new RegExp("^["+ke.NC_NAME_CHAR+"]$","u");ke.NC_NAME_RE=new RegExp("^["+ke.NC_NAME_START_CHAR+"]["+ke.NC_NAME_CHAR+"]*$","u");function Ji(r){return r>=65&&r<=90||r===95||r>=97&&r<=122||r>=192&&r<=214||r>=216&&r<=246||r>=248&&r<=767||r>=880&&r<=893||r>=895&&r<=8191||r>=8204&&r<=8205||r>=8304&&r<=8591||r>=11264&&r<=12271||r>=12289&&r<=55295||r>=63744&&r<=64975||r>=65008&&r<=65533||r>=65536&&r<=983039}ke.isNCNameStartChar=Ji;function qa(r){return Ji(r)||r===45||r===46||r>=48&&r<=57||r===183||r>=768&&r<=879||r>=8255&&r<=8256}ke.isNCNameChar=qa});var xs=_t(yt=>{"use strict";Object.defineProperty(yt,"__esModule",{value:!0});yt.SaxesParser=yt.EVENTS=void 0;var xt=ji(),Ga=Yi(),wn=es(),Te=xt.isS,Ka=xt.isChar,Bt=xt.isNameStartChar,ts=xt.isNameChar,ms=xt.S_LIST,Za=xt.NAME_RE,Qa=Ga.isChar,Ya=wn.isNCNameStartChar,Ja=wn.isNCNameChar,el=wn.NC_NAME_RE,yr="http://www.w3.org/XML/1998/namespace",wt="http://www.w3.org/2000/xmlns/",tl={__proto__:null,xml:yr,xmlns:wt},rl={__proto__:null,amp:"&",gt:">",lt:"<",quot:\'"\',apos:"\'"},oe=-1,Xe=-2,rs=0,nl=1,sn=2,il=3,mt=4,sl=5,ol=6,al=7,on=8,ll=9,ul=10,cl=11,fl=12,Fe=13,vr=14,an=15,hl=16,ln=17,dl=18,vl=19,un=20,ml=21,pl=22,gl=23,ns=24,cn=25,mr=26,is=27,wl=28,yl=29,ss=30,xl=31,El=32,lt=33,Cl=34,fn=35,Lt=36,hn=37,bl=38,os=39,as=40,Sl=41,ls=42,Fl=43,Dl=44,dn=9,Ue=10,vn=13,us=32,cs=33,ps=34,Ot=38,gs=39,pr=45,gr=47,kl=59,Je=60,pt=61,ve=62,ge=63,ws=91,gt=93,fs=133,hs=8232,wr=r=>r===ps||r===gs,ys=[ps,gs],Tl=[...ys,ws,ve],Al=[...ys,Je,gt],_l=[pt,ge,...ms],Nl=[...ms,ve,Ot,Je];function pn(r,n,o){switch(n){case"xml":o!==yr&&r.fail(`xml prefix must be bound to ${yr}.`);break;case"xmlns":o!==wt&&r.fail(`xmlns prefix must be bound to ${wt}.`);break;default:}switch(o){case wt:r.fail(n===""?`the default namespace may not be set to ${o}.`:`may not assign a prefix (even "xmlns") to the URI ${wt}.`);break;case yr:switch(n){case"xml":break;case"":r.fail(`the default namespace may not be set to ${o}.`);break;default:r.fail("may not assign the xml namespace to another prefix.")}break;default:}}function Ml(r,n){for(let o of Object.keys(n))pn(r,o,n[o])}var Pl=r=>el.test(r),$l=r=>Za.test(r),ut=0,ds=1,mn=2;yt.EVENTS=["xmldecl","text","processinginstruction","doctype","comment","opentagstart","attribute","opentag","closetag","cdata","error","end","ready"];var vs={xmldecl:"xmldeclHandler",text:"textHandler",processinginstruction:"piHandler",doctype:"doctypeHandler",comment:"commentHandler",opentagstart:"openTagStartHandler",attribute:"attributeHandler",opentag:"openTagHandler",closetag:"closeTagHandler",cdata:"cdataHandler",error:"errorHandler",end:"endHandler",ready:"readyHandler"},gn=class{constructor(n){this.opt=n??{},this.fragmentOpt=!!this.opt.fragment;let o=this.xmlnsOpt=!!this.opt.xmlns;if(this.trackPosition=this.opt.position!==!1,this.fileName=this.opt.fileName,o){this.nameStartCheck=Ya,this.nameCheck=Ja,this.isName=Pl,this.processAttribs=this.processAttribsNS,this.pushAttrib=this.pushAttribNS,this.ns=Object.assign({__proto__:null},tl);let a=this.opt.additionalNamespaces;a!=null&&(Ml(this,a),Object.assign(this.ns,a))}else this.nameStartCheck=Bt,this.nameCheck=ts,this.isName=$l,this.processAttribs=this.processAttribsPlain,this.pushAttrib=this.pushAttribPlain;this.stateTable=[this.sBegin,this.sBeginWhitespace,this.sDoctype,this.sDoctypeQuote,this.sDTD,this.sDTDQuoted,this.sDTDOpenWaka,this.sDTDOpenWakaBang,this.sDTDComment,this.sDTDCommentEnding,this.sDTDCommentEnded,this.sDTDPI,this.sDTDPIEnding,this.sText,this.sEntity,this.sOpenWaka,this.sOpenWakaBang,this.sComment,this.sCommentEnding,this.sCommentEnded,this.sCData,this.sCDataEnding,this.sCDataEnding2,this.sPIFirstChar,this.sPIRest,this.sPIBody,this.sPIEnding,this.sXMLDeclNameStart,this.sXMLDeclName,this.sXMLDeclEq,this.sXMLDeclValueStart,this.sXMLDeclValue,this.sXMLDeclSeparator,this.sXMLDeclEnding,this.sOpenTag,this.sOpenTagSlash,this.sAttrib,this.sAttribName,this.sAttribNameSawWhite,this.sAttribValue,this.sAttribValueQuoted,this.sAttribValueClosed,this.sAttribValueUnquoted,this.sCloseTag,this.sCloseTagSawWhite],this._init()}get closed(){return this._closed}_init(){var n;this.openWakaBang="",this.text="",this.name="",this.piTarget="",this.entity="",this.q=null,this.tags=[],this.tag=null,this.topNS=null,this.chunk="",this.chunkPosition=0,this.i=0,this.prevI=0,this.carriedFromPrevious=void 0,this.forbiddenState=ut,this.attribList=[];let{fragmentOpt:o}=this;this.state=o?Fe:rs,this.reportedTextBeforeRoot=this.reportedTextAfterRoot=this.closedRoot=this.sawRoot=o,this.xmlDeclPossible=!o,this.xmlDeclExpects=["version"],this.entityReturnState=void 0;let{defaultXMLVersion:a}=this.opt;if(a===void 0){if(this.opt.forceXMLVersion===!0)throw new Error("forceXMLVersion set but defaultXMLVersion is not set");a="1.0"}this.setXMLVersion(a),this.positionAtNewLine=0,this.doctype=!1,this._closed=!1,this.xmlDecl={version:void 0,encoding:void 0,standalone:void 0},this.line=1,this.column=0,this.ENTITIES=Object.create(rl),(n=this.readyHandler)===null||n===void 0||n.call(this)}get position(){return this.chunkPosition+this.i}get columnIndex(){return this.position-this.positionAtNewLine}on(n,o){this[vs[n]]=o}off(n){this[vs[n]]=void 0}makeError(n){var o;let a=(o=this.fileName)!==null&&o!==void 0?o:"";return this.trackPosition&&(a.length>0&&(a+=":"),a+=`${this.line}:${this.column}`),a.length>0&&(a+=": "),new Error(a+n)}fail(n){let o=this.makeError(n),a=this.errorHandler;if(a===void 0)throw o;return a(o),this}write(n){if(this.closed)return this.fail("cannot write after close; assign an onready handler.");let o=!1;n===null?(o=!0,n=""):typeof n=="object"&&(n=n.toString()),this.carriedFromPrevious!==void 0&&(n=`${this.carriedFromPrevious}${n}`,this.carriedFromPrevious=void 0);let a=n.length,f=n.charCodeAt(a-1);!o&&(f===vn||f>=55296&&f<=56319)&&(this.carriedFromPrevious=n[a-1],a--,n=n.slice(0,a));let{stateTable:h}=this;for(this.chunk=n,this.i=0;this.i<a;)h[this.state].call(this);return this.chunkPosition+=a,o?this.end():this}close(){return this.write(null)}getCode10(){let{chunk:n,i:o}=this;if(this.prevI=o,this.i=o+1,o>=n.length)return oe;let a=n.charCodeAt(o);if(this.column++,a<55296){if(a>=us||a===dn)return a;switch(a){case Ue:return this.line++,this.column=0,this.positionAtNewLine=this.position,Ue;case vn:return n.charCodeAt(o+1)===Ue&&(this.i=o+2),this.line++,this.column=0,this.positionAtNewLine=this.position,Xe;default:return this.fail("disallowed character."),a}}if(a>56319)return a>=57344&&a<=65533||this.fail("disallowed character."),a;let f=65536+(a-55296)*1024+(n.charCodeAt(o+1)-56320);return this.i=o+2,f>1114111&&this.fail("disallowed character."),f}getCode11(){let{chunk:n,i:o}=this;if(this.prevI=o,this.i=o+1,o>=n.length)return oe;let a=n.charCodeAt(o);if(this.column++,a<55296){if(a>31&&a<127||a>159&&a!==hs||a===dn)return a;switch(a){case Ue:return this.line++,this.column=0,this.positionAtNewLine=this.position,Ue;case vn:{let h=n.charCodeAt(o+1);(h===Ue||h===fs)&&(this.i=o+2)}case fs:case hs:return this.line++,this.column=0,this.positionAtNewLine=this.position,Xe;default:return this.fail("disallowed character."),a}}if(a>56319)return a>=57344&&a<=65533||this.fail("disallowed character."),a;let f=65536+(a-55296)*1024+(n.charCodeAt(o+1)-56320);return this.i=o+2,f>1114111&&this.fail("disallowed character."),f}getCodeNorm(){let n=this.getCode();return n===Xe?Ue:n}unget(){this.i=this.prevI,this.column--}captureTo(n){let{i:o}=this,{chunk:a}=this;for(;;){let f=this.getCode(),h=f===Xe,g=h?Ue:f;if(g===oe||n.includes(g))return this.text+=a.slice(o,this.prevI),g;h&&(this.text+=`${a.slice(o,this.prevI)}\n`,o=this.i)}}captureToChar(n){let{i:o}=this,{chunk:a}=this;for(;;){let f=this.getCode();switch(f){case Xe:this.text+=`${a.slice(o,this.prevI)}\n`,o=this.i,f=Ue;break;case oe:return this.text+=a.slice(o),!1;default:}if(f===n)return this.text+=a.slice(o,this.prevI),!0}}captureNameChars(){let{chunk:n,i:o}=this;for(;;){let a=this.getCode();if(a===oe)return this.name+=n.slice(o),oe;if(!ts(a))return this.name+=n.slice(o,this.prevI),a===Xe?Ue:a}}skipSpaces(){for(;;){let n=this.getCodeNorm();if(n===oe||!Te(n))return n}}setXMLVersion(n){this.currentXMLVersion=n,n==="1.0"?(this.isChar=Ka,this.getCode=this.getCode10):(this.isChar=Qa,this.getCode=this.getCode11)}sBegin(){this.chunk.charCodeAt(0)===65279&&(this.i++,this.column++),this.state=nl}sBeginWhitespace(){let n=this.i,o=this.skipSpaces();switch(this.prevI!==n&&(this.xmlDeclPossible=!1),o){case Je:if(this.state=an,this.text.length!==0)throw new Error("no-empty text at start");break;case oe:break;default:this.unget(),this.state=Fe,this.xmlDeclPossible=!1}}sDoctype(){var n;let o=this.captureTo(Tl);switch(o){case ve:{(n=this.doctypeHandler)===null||n===void 0||n.call(this,this.text),this.text="",this.state=Fe,this.doctype=!0;break}case oe:break;default:this.text+=String.fromCodePoint(o),o===ws?this.state=mt:wr(o)&&(this.state=il,this.q=o)}}sDoctypeQuote(){let n=this.q;this.captureToChar(n)&&(this.text+=String.fromCodePoint(n),this.q=null,this.state=sn)}sDTD(){let n=this.captureTo(Al);n!==oe&&(this.text+=String.fromCodePoint(n),n===gt?this.state=sn:n===Je?this.state=ol:wr(n)&&(this.state=sl,this.q=n))}sDTDQuoted(){let n=this.q;this.captureToChar(n)&&(this.text+=String.fromCodePoint(n),this.state=mt,this.q=null)}sDTDOpenWaka(){let n=this.getCodeNorm();switch(this.text+=String.fromCodePoint(n),n){case cs:this.state=al,this.openWakaBang="";break;case ge:this.state=cl;break;default:this.state=mt}}sDTDOpenWakaBang(){let n=String.fromCodePoint(this.getCodeNorm()),o=this.openWakaBang+=n;this.text+=n,o!=="-"&&(this.state=o==="--"?on:mt,this.openWakaBang="")}sDTDComment(){this.captureToChar(pr)&&(this.text+="-",this.state=ll)}sDTDCommentEnding(){let n=this.getCodeNorm();this.text+=String.fromCodePoint(n),this.state=n===pr?ul:on}sDTDCommentEnded(){let n=this.getCodeNorm();this.text+=String.fromCodePoint(n),n===ve?this.state=mt:(this.fail("malformed comment."),this.state=on)}sDTDPI(){this.captureToChar(ge)&&(this.text+="?",this.state=fl)}sDTDPIEnding(){let n=this.getCodeNorm();this.text+=String.fromCodePoint(n),n===ve&&(this.state=mt)}sText(){this.tags.length!==0?this.handleTextInRoot():this.handleTextOutsideRoot()}sEntity(){let{i:n}=this,{chunk:o}=this;e:for(;;)switch(this.getCode()){case Xe:this.entity+=`${o.slice(n,this.prevI)}\n`,n=this.i;break;case kl:{let{entityReturnState:a}=this,f=this.entity+o.slice(n,this.prevI);this.state=a;let h;f===""?(this.fail("empty entity name."),h="&;"):(h=this.parseEntity(f),this.entity=""),(a!==Fe||this.textHandler!==void 0)&&(this.text+=h);break e}case oe:this.entity+=o.slice(n);break e;default:}}sOpenWaka(){let n=this.getCode();if(Bt(n))this.state=Cl,this.unget(),this.xmlDeclPossible=!1;else switch(n){case gr:this.state=Fl,this.xmlDeclPossible=!1;break;case cs:this.state=hl,this.openWakaBang="",this.xmlDeclPossible=!1;break;case ge:this.state=gl;break;default:this.fail("disallowed character in tag name"),this.state=Fe,this.xmlDeclPossible=!1}}sOpenWakaBang(){switch(this.openWakaBang+=String.fromCodePoint(this.getCodeNorm()),this.openWakaBang){case"[CDATA[":!this.sawRoot&&!this.reportedTextBeforeRoot&&(this.fail("text data outside of root node."),this.reportedTextBeforeRoot=!0),this.closedRoot&&!this.reportedTextAfterRoot&&(this.fail("text data outside of root node."),this.reportedTextAfterRoot=!0),this.state=un,this.openWakaBang="";break;case"--":this.state=ln,this.openWakaBang="";break;case"DOCTYPE":this.state=sn,(this.doctype||this.sawRoot)&&this.fail("inappropriately located doctype declaration."),this.openWakaBang="";break;default:this.openWakaBang.length>=7&&this.fail("incorrect syntax.")}}sComment(){this.captureToChar(pr)&&(this.state=dl)}sCommentEnding(){var n;let o=this.getCodeNorm();o===pr?(this.state=vl,(n=this.commentHandler)===null||n===void 0||n.call(this,this.text),this.text=""):(this.text+=`-${String.fromCodePoint(o)}`,this.state=ln)}sCommentEnded(){let n=this.getCodeNorm();n!==ve?(this.fail("malformed comment."),this.text+=`--${String.fromCodePoint(n)}`,this.state=ln):this.state=Fe}sCData(){this.captureToChar(gt)&&(this.state=ml)}sCDataEnding(){let n=this.getCodeNorm();n===gt?this.state=pl:(this.text+=`]${String.fromCodePoint(n)}`,this.state=un)}sCDataEnding2(){var n;let o=this.getCodeNorm();switch(o){case ve:{(n=this.cdataHandler)===null||n===void 0||n.call(this,this.text),this.text="",this.state=Fe;break}case gt:this.text+="]";break;default:this.text+=`]]${String.fromCodePoint(o)}`,this.state=un}}sPIFirstChar(){let n=this.getCodeNorm();this.nameStartCheck(n)?(this.piTarget+=String.fromCodePoint(n),this.state=ns):n===ge||Te(n)?(this.fail("processing instruction without a target."),this.state=n===ge?mr:cn):(this.fail("disallowed character in processing instruction name."),this.piTarget+=String.fromCodePoint(n),this.state=ns)}sPIRest(){let{chunk:n,i:o}=this;for(;;){let a=this.getCodeNorm();if(a===oe){this.piTarget+=n.slice(o);return}if(!this.nameCheck(a)){this.piTarget+=n.slice(o,this.prevI);let f=a===ge;f||Te(a)?this.piTarget==="xml"?(this.xmlDeclPossible||this.fail("an XML declaration must be at the start of the document."),this.state=f?lt:is):this.state=f?mr:cn:(this.fail("disallowed character in processing instruction name."),this.piTarget+=String.fromCodePoint(a));break}}}sPIBody(){if(this.text.length===0){let n=this.getCodeNorm();n===ge?this.state=mr:Te(n)||(this.text=String.fromCodePoint(n))}else this.captureToChar(ge)&&(this.state=mr)}sPIEnding(){var n;let o=this.getCodeNorm();if(o===ve){let{piTarget:a}=this;a.toLowerCase()==="xml"&&this.fail("the XML declaration must appear at the start of the document."),(n=this.piHandler)===null||n===void 0||n.call(this,{target:a,body:this.text}),this.piTarget=this.text="",this.state=Fe}else o===ge?this.text+="?":(this.text+=`?${String.fromCodePoint(o)}`,this.state=cn);this.xmlDeclPossible=!1}sXMLDeclNameStart(){let n=this.skipSpaces();if(n===ge){this.state=lt;return}n!==oe&&(this.state=wl,this.name=String.fromCodePoint(n))}sXMLDeclName(){let n=this.captureTo(_l);if(n===ge){this.state=lt,this.name+=this.text,this.text="",this.fail("XML declaration is incomplete.");return}if(Te(n)||n===pt){if(this.name+=this.text,this.text="",!this.xmlDeclExpects.includes(this.name))switch(this.name.length){case 0:this.fail("did not expect any more name/value pairs.");break;case 1:this.fail(`expected the name ${this.xmlDeclExpects[0]}.`);break;default:this.fail(`expected one of ${this.xmlDeclExpects.join(", ")}`)}this.state=n===pt?ss:yl}}sXMLDeclEq(){let n=this.getCodeNorm();if(n===ge){this.state=lt,this.fail("XML declaration is incomplete.");return}Te(n)||(n!==pt&&this.fail("value required."),this.state=ss)}sXMLDeclValueStart(){let n=this.getCodeNorm();if(n===ge){this.state=lt,this.fail("XML declaration is incomplete.");return}Te(n)||(wr(n)?this.q=n:(this.fail("value must be quoted."),this.q=us),this.state=xl)}sXMLDeclValue(){let n=this.captureTo([this.q,ge]);if(n===ge){this.state=lt,this.text="",this.fail("XML declaration is incomplete.");return}if(n===oe)return;let o=this.text;switch(this.text="",this.name){case"version":{this.xmlDeclExpects=["encoding","standalone"];let a=o;this.xmlDecl.version=a,/^1\\.[0-9]+$/.test(a)?this.opt.forceXMLVersion||this.setXMLVersion(a):this.fail("version number must match /^1\\\\.[0-9]+$/.");break}case"encoding":/^[A-Za-z][A-Za-z0-9._-]*$/.test(o)||this.fail("encoding value must match /^[A-Za-z0-9][A-Za-z0-9._-]*$/."),this.xmlDeclExpects=["standalone"],this.xmlDecl.encoding=o;break;case"standalone":o!=="yes"&&o!=="no"&&this.fail(\'standalone value must match "yes" or "no".\'),this.xmlDeclExpects=[],this.xmlDecl.standalone=o;break;default:}this.name="",this.state=El}sXMLDeclSeparator(){let n=this.getCodeNorm();if(n===ge){this.state=lt;return}Te(n)||(this.fail("whitespace required."),this.unget()),this.state=is}sXMLDeclEnding(){var n;this.getCodeNorm()===ve?(this.piTarget!=="xml"?this.fail("processing instructions are not allowed before root."):this.name!=="version"&&this.xmlDeclExpects.includes("version")&&this.fail("XML declaration must contain a version."),(n=this.xmldeclHandler)===null||n===void 0||n.call(this,this.xmlDecl),this.name="",this.piTarget=this.text="",this.state=Fe):this.fail("The character ? is disallowed anywhere in XML declarations."),this.xmlDeclPossible=!1}sOpenTag(){var n;let o=this.captureNameChars();if(o===oe)return;let a=this.tag={name:this.name,attributes:Object.create(null)};switch(this.name="",this.xmlnsOpt&&(this.topNS=a.ns=Object.create(null)),(n=this.openTagStartHandler)===null||n===void 0||n.call(this,a),this.sawRoot=!0,!this.fragmentOpt&&this.closedRoot&&this.fail("documents may contain only one root."),o){case ve:this.openTag();break;case gr:this.state=fn;break;default:Te(o)||this.fail("disallowed character in tag name."),this.state=Lt}}sOpenTagSlash(){this.getCode()===ve?this.openSelfClosingTag():(this.fail("forward-slash in opening tag not followed by >."),this.state=Lt)}sAttrib(){let n=this.skipSpaces();n!==oe&&(Bt(n)?(this.unget(),this.state=hn):n===ve?this.openTag():n===gr?this.state=fn:this.fail("disallowed character in attribute name."))}sAttribName(){let n=this.captureNameChars();n===pt?this.state=os:Te(n)?this.state=bl:n===ve?(this.fail("attribute without value."),this.pushAttrib(this.name,this.name),this.name=this.text="",this.openTag()):n!==oe&&this.fail("disallowed character in attribute name.")}sAttribNameSawWhite(){let n=this.skipSpaces();switch(n){case oe:return;case pt:this.state=os;break;default:this.fail("attribute without value."),this.text="",this.name="",n===ve?this.openTag():Bt(n)?(this.unget(),this.state=hn):(this.fail("disallowed character in attribute name."),this.state=Lt)}}sAttribValue(){let n=this.getCodeNorm();wr(n)?(this.q=n,this.state=as):Te(n)||(this.fail("unquoted attribute value."),this.state=ls,this.unget())}sAttribValueQuoted(){let{q:n,chunk:o}=this,{i:a}=this;for(;;)switch(this.getCode()){case n:this.pushAttrib(this.name,this.text+o.slice(a,this.prevI)),this.name=this.text="",this.q=null,this.state=Sl;return;case Ot:this.text+=o.slice(a,this.prevI),this.state=vr,this.entityReturnState=as;return;case Ue:case Xe:case dn:this.text+=`${o.slice(a,this.prevI)} `,a=this.i;break;case Je:this.text+=o.slice(a,this.prevI),this.fail("disallowed character.");return;case oe:this.text+=o.slice(a);return;default:}}sAttribValueClosed(){let n=this.getCodeNorm();Te(n)?this.state=Lt:n===ve?this.openTag():n===gr?this.state=fn:Bt(n)?(this.fail("no whitespace between attributes."),this.unget(),this.state=hn):this.fail("disallowed character in attribute name.")}sAttribValueUnquoted(){let n=this.captureTo(Nl);switch(n){case Ot:this.state=vr,this.entityReturnState=ls;break;case Je:this.fail("disallowed character.");break;case oe:break;default:this.text.includes("]]>")&&this.fail(\'the string "]]>" is disallowed in char data.\'),this.pushAttrib(this.name,this.text),this.name=this.text="",n===ve?this.openTag():this.state=Lt}}sCloseTag(){let n=this.captureNameChars();n===ve?this.closeTag():Te(n)?this.state=Dl:n!==oe&&this.fail("disallowed character in closing tag.")}sCloseTagSawWhite(){switch(this.skipSpaces()){case ve:this.closeTag();break;case oe:break;default:this.fail("disallowed character in closing tag.")}}handleTextInRoot(){let{i:n,forbiddenState:o}=this,{chunk:a,textHandler:f}=this;e:for(;;)switch(this.getCode()){case Je:{if(this.state=an,f!==void 0){let{text:h}=this,g=a.slice(n,this.prevI);h.length!==0?(f(h+g),this.text=""):g.length!==0&&f(g)}o=ut;break e}case Ot:this.state=vr,this.entityReturnState=Fe,f!==void 0&&(this.text+=a.slice(n,this.prevI)),o=ut;break e;case gt:switch(o){case ut:o=ds;break;case ds:o=mn;break;case mn:break;default:throw new Error("impossible state")}break;case ve:o===mn&&this.fail(\'the string "]]>" is disallowed in char data.\'),o=ut;break;case Xe:f!==void 0&&(this.text+=`${a.slice(n,this.prevI)}\n`),n=this.i,o=ut;break;case oe:f!==void 0&&(this.text+=a.slice(n));break e;default:o=ut}this.forbiddenState=o}handleTextOutsideRoot(){let{i:n}=this,{chunk:o,textHandler:a}=this,f=!1;e:for(;;){let h=this.getCode();switch(h){case Je:{if(this.state=an,a!==void 0){let{text:g}=this,y=o.slice(n,this.prevI);g.length!==0?(a(g+y),this.text=""):y.length!==0&&a(y)}break e}case Ot:this.state=vr,this.entityReturnState=Fe,a!==void 0&&(this.text+=o.slice(n,this.prevI)),f=!0;break e;case Xe:a!==void 0&&(this.text+=`${o.slice(n,this.prevI)}\n`),n=this.i;break;case oe:a!==void 0&&(this.text+=o.slice(n));break e;default:Te(h)||(f=!0)}}f&&(!this.sawRoot&&!this.reportedTextBeforeRoot&&(this.fail("text data outside of root node."),this.reportedTextBeforeRoot=!0),this.closedRoot&&!this.reportedTextAfterRoot&&(this.fail("text data outside of root node."),this.reportedTextAfterRoot=!0))}pushAttribNS(n,o){var a;let{prefix:f,local:h}=this.qname(n),g={name:n,prefix:f,local:h,value:o};if(this.attribList.push(g),(a=this.attributeHandler)===null||a===void 0||a.call(this,g),f==="xmlns"){let y=o.trim();this.currentXMLVersion==="1.0"&&y===""&&this.fail("invalid attempt to undefine prefix in XML 1.0"),this.topNS[h]=y,pn(this,h,y)}else if(n==="xmlns"){let y=o.trim();this.topNS[""]=y,pn(this,"",y)}}pushAttribPlain(n,o){var a;let f={name:n,value:o};this.attribList.push(f),(a=this.attributeHandler)===null||a===void 0||a.call(this,f)}end(){var n,o;this.sawRoot||this.fail("document must contain a root element.");let{tags:a}=this;for(;a.length>0;){let h=a.pop();this.fail(`unclosed tag: ${h.name}`)}this.state!==rs&&this.state!==Fe&&this.fail("unexpected end.");let{text:f}=this;return f.length!==0&&((n=this.textHandler)===null||n===void 0||n.call(this,f),this.text=""),this._closed=!0,(o=this.endHandler)===null||o===void 0||o.call(this),this._init(),this}resolve(n){var o,a;let f=this.topNS[n];if(f!==void 0)return f;let{tags:h}=this;for(let g=h.length-1;g>=0;g--)if(f=h[g].ns[n],f!==void 0)return f;return f=this.ns[n],f!==void 0?f:(a=(o=this.opt).resolvePrefix)===null||a===void 0?void 0:a.call(o,n)}qname(n){let o=n.indexOf(":");if(o===-1)return{prefix:"",local:n};let a=n.slice(o+1),f=n.slice(0,o);return(f===""||a===""||a.includes(":"))&&this.fail(`malformed name: ${n}.`),{prefix:f,local:a}}processAttribsNS(){var n;let{attribList:o}=this,a=this.tag;{let{prefix:g,local:y}=this.qname(a.name);a.prefix=g,a.local=y;let C=a.uri=(n=this.resolve(g))!==null&&n!==void 0?n:"";g!==""&&(g==="xmlns"&&this.fail(\'tags may not have "xmlns" as prefix.\'),C===""&&(this.fail(`unbound namespace prefix: ${JSON.stringify(g)}.`),a.uri=g))}if(o.length===0)return;let{attributes:f}=a,h=new Set;for(let g of o){let{name:y,prefix:C,local:S}=g,m,p;C===""?(m=y==="xmlns"?wt:"",p=y):(m=this.resolve(C),m===void 0&&(this.fail(`unbound namespace prefix: ${JSON.stringify(C)}.`),m=C),p=`{${m}}${S}`),h.has(p)&&this.fail(`duplicate attribute: ${p}.`),h.add(p),g.uri=m,f[y]=g}this.attribList=[]}processAttribsPlain(){let{attribList:n}=this,o=this.tag.attributes;for(let{name:a,value:f}of n)o[a]!==void 0&&this.fail(`duplicate attribute: ${a}.`),o[a]=f;this.attribList=[]}openTag(){var n;this.processAttribs();let{tags:o}=this,a=this.tag;a.isSelfClosing=!1,(n=this.openTagHandler)===null||n===void 0||n.call(this,a),o.push(a),this.state=Fe,this.name=""}openSelfClosingTag(){var n,o,a;this.processAttribs();let{tags:f}=this,h=this.tag;h.isSelfClosing=!0,(n=this.openTagHandler)===null||n===void 0||n.call(this,h),(o=this.closeTagHandler)===null||o===void 0||o.call(this,h),(this.tag=(a=f[f.length-1])!==null&&a!==void 0?a:null)===null&&(this.closedRoot=!0),this.state=Fe,this.name=""}closeTag(){let{tags:n,name:o}=this;if(this.state=Fe,this.name="",o===""){this.fail("weird empty close tag."),this.text+="</>";return}let a=this.closeTagHandler,f=n.length;for(;f-- >0;){let h=this.tag=n.pop();if(this.topNS=h.ns,a?.(h),h.name===o)break;this.fail("unexpected close tag.")}f===0?this.closedRoot=!0:f<0&&(this.fail(`unmatched closing tag: ${o}.`),this.text+=`</${o}>`)}parseEntity(n){if(n[0]!=="#"){let a=this.ENTITIES[n];return a!==void 0?a:(this.fail(this.isName(n)?"undefined entity.":"disallowed character in entity name."),`&${n};`)}let o=NaN;return n[1]==="x"&&/^#x[0-9a-f]+$/i.test(n)?o=parseInt(n.slice(2),16):/^#[0-9]+$/.test(n)&&(o=parseInt(n.slice(1),10)),this.isChar(o)?String.fromCodePoint(o):(this.fail("malformed character entity."),`&${n};`)}};yt.SaxesParser=gn});var Gs=_t((qs,Er)=>{var Pn=(()=>{var r=globalThis.document?.currentScript?.src;return async function(n={}){var o=n,a=!!globalThis.window,f=!!globalThis.WorkerGlobalScope,h=void 0,g="./this.program";typeof __filename<"u"?r=__filename:f&&(r=self.location.href);var y="";function C(e){return o.locateFile?o.locateFile(e,y):y+e}var S,m;if(h){var p=xi("node:fs");y=__dirname+"/",m=e=>{e=k(e)?new URL(e):e;var t=p.readFileSync(e);return t},S=async(e,t=!0)=>{e=k(e)?new URL(e):e;var i=p.readFileSync(e,t?void 0:"utf8");return i},process.argv.length>1&&(g=process.argv[1].replace(/\\\\/g,"/")),process.argv.slice(2)}else if(a||f){try{y=new URL(".",r).href}catch{}f&&(m=e=>{var t=new XMLHttpRequest;return t.open("GET",e,!1),t.responseType="arraybuffer",t.send(null),new Uint8Array(t.response)}),S=async e=>{if(k(e))return new Promise((i,s)=>{var l=new XMLHttpRequest;l.open("GET",e,!0),l.responseType="arraybuffer",l.onload=()=>{if(l.status==200||l.status==0&&l.response){i(l.response);return}s(l.status)},l.onerror=s,l.send(null)});var t=await fetch(e,{credentials:"same-origin"});if(t.ok)return t.arrayBuffer();throw new Error(t.status+" : "+t.url)}}var w=console.log.bind(console),E=console.error.bind(console),F=!1,k=e=>e.startsWith("file://");function _(){let e=Or();e==0&&(e+=4),$[e>>>2>>>0]=34821223,$[e+4>>>2>>>0]=2310721022,$[0]=1668509029}function D(e){return"0x"+(e>>>0).toString(16).padStart(8,"0")}function T(){if(F)return;let e=Or();e==0&&(e+=4);let t=$[e>>>2>>>0],i=$[e+4>>>2>>>0];(t!=34821223||i!=2310721022)&&G(`Stack overflow! Stack cookie has been overwritten at ${Ce(e)}, expected hex dwords ${D(2310721022)} and ${D(34821223)}, but received ${D(i)} ${D(t)}`),$[0]!=1668509029&&G("Runtime error: The application has corrupted its heap memory area (address zero)!")}var N=!1;function I(){return sr.buffer}function B(){if(!te?.buffer?.resizable){var e=I();te=new Int8Array(e),nt=new Int16Array(e),Ie=new Uint8Array(e),St=new Uint16Array(e),O=new Int32Array(e),$=new Uint32Array(e),li=new Float32Array(e),ui=new Float64Array(e),De=new BigInt64Array(e),Vn=new BigUint64Array(e)}}function L(){var e=o.preRun;e&&(typeof e=="function"&&(e=[e]),$e.push(...e)),Ge($e)}function z(){N=!0,T(),!o.noFSInit&&!u.initialized&&u.init(),Ke.init(),at.Y(),u.ignorePermissions=!1,T()}function W(){T();var e=o.postRun;e&&(typeof e=="function"&&(e=[e]),Ee.push(...e)),Ge(Ee)}function G(e){throw o.onAbort?.(e),e=`Aborted(${e})`,E(e),F=!0,e+=". Build with -sASSERTIONS for more info.",N&&vi(),new WebAssembly.RuntimeError(e)}var V;function ne(){return C("RDKit_minimal.wasm")}function me(e){if(m)return m(e);throw"both async and sync fetching of the wasm failed"}async function He(e){try{return await S(e)}catch{}return me(e)}async function xe(e,t){try{var i=await He(e),s=await WebAssembly.instantiate(i,t);return s}catch(l){E(`failed to asynchronously prepare wasm: ${l}`),G(l)}}async function we(e,t,i){if(!e&&!k(t)&&!h)try{var s=fetch(t,{credentials:"same-origin"}),l=await WebAssembly.instantiateStreaming(s,i);return l}catch(c){E(`wasm streaming compile failed: ${c}`),E("falling back to ArrayBuffer instantiation")}return xe(t,i)}function he(){var e={a:Yo};return e}var O,te,$,Ge=e=>{for(;e.length>0;)e.shift()(o)},Ee=[],$e=[];function Ce(e){return e>>>=0,"0x"+e.toString(16).padStart(8,"0")}var be=(...e)=>u.createDataFile(...e),ie=[],Re=async(e,t)=>{typeof Browser<"u"&&Browser.init();for(var i of ie)if(i.canHandle(t))return i.handle(e,t);return e},j={isAbs:e=>e.charAt(0)==="/",splitPath:e=>/^(\\/?|)([\\s\\S]*?)((?:\\.{1,2}|[^\\/]+?|)(\\.[^.\\/]*|))(?:[\\/]*)$/.exec(e).slice(1),normalizeArray:(e,t)=>{for(var i=0,s=e.length-1;s>=0;s--){var l=e[s];l==="."?e.splice(s,1):l===".."?(e.splice(s,1),i++):i&&(e.splice(s,1),i--)}if(t)for(;i;i--)e.unshift("..");return e},normalize:e=>{var t=j.isAbs(e),i=e.slice(-1)==="/";return e=j.normalizeArray(e.split("/").filter(s=>!!s),!t).join("/"),!e&&!t&&(e="."),e&&i&&(e+="/"),(t?"/":"")+e},dirname:e=>{var t=j.splitPath(e),i=t[0],s=t[1];return!i&&!s?".":(s&&(s=s.slice(0,-1)),i+s)},basename:e=>e&&e.match(/([^\\/]+|\\/)\\/*$/)[1],join:(...e)=>j.normalize(e.join("/")),join2:(e,t)=>j.normalize(e+"/"+t)},_e={resolve:(...e)=>{for(var t="",i=!1,s=e.length-1;s>=-1&&!i;s--){var l=s>=0?e[s]:u.cwd();if(typeof l!="string")throw new TypeError("Arguments to path.resolve must be strings");if(!l)return"";t=l+"/"+t,i=j.isAbs(l)}return t=j.normalizeArray(t.split("/").filter(c=>!!c),!i).join("/"),(i?"/":"")+t||"."},relative:(e,t)=>{e=_e.resolve(e).slice(1),t=_e.resolve(t).slice(1);function i(b){for(var A=0;A<b.length&&b[A]==="";A++);for(var R=b.length-1;R>=0&&b[R]==="";R--);return A>R?[]:b.slice(A,R-A+1)}for(var s=i(e.split("/")),l=i(t.split("/")),c=Math.min(s.length,l.length),d=c,v=0;v<c;v++)if(s[v]!==l[v]){d=v;break}var x=[];for(v=d;v<s.length;v++)x.push("..");return x=x.concat(l.slice(d)),x.join("/")}},et=null,tt=null,rt=async()=>et,Ne=0,ct=()=>{Ne--,o.monitorRunDependencies?.(Ne),Ne||tt()},Ct=()=>{Ne||(et=new Promise(e=>tt=e)),Ne++,o.monitorRunDependencies?.(Ne)},bt=async e=>{var t=await S(e);return new Uint8Array(t)},Js=e=>e,$n=async(e,t,i,s,l,c,d,v)=>{var x=t?_e.resolve(j.join2(e,t)):e;Js(`cp ${x}`),Ct();try{var b=i;typeof i=="string"&&(b=await bt(i)),b=await Re(b,x),v?.(),c||be(e,t,b,s,l,d)}finally{ct()}},Cr=e=>{for(var t=0,i=0;i<e.length;++i){var s=e.codePointAt(i);s<=127?t++:s<=2047?t+=2:s<=65535?t+=3:(t+=4,i++)}return t},Rn=(e,t,i,s)=>{if(i>>>=0,!(s>0))return 0;for(var l=i,c=i+s-1,d=0;d<e.length;++d){var v=e.codePointAt(d);if(v<=127){if(i>=c)break;t[i++>>>0]=v}else if(v<=2047){if(i+1>=c)break;t[i++>>>0]=192|v>>6,t[i++>>>0]=128|v&63}else if(v<=65535){if(i+2>=c)break;t[i++>>>0]=224|v>>12,t[i++>>>0]=128|v>>6&63,t[i++>>>0]=128|v&63}else{if(i+3>=c)break;t[i++>>>0]=240|v>>18,t[i++>>>0]=128|v>>12&63,t[i++>>>0]=128|v>>6&63,t[i++>>>0]=128|v&63,d++}}return t[i>>>0]=0,i-l},br=(e,t,i)=>{var s=i>0?i:Cr(e)+1,l=new Array(s),c=Rn(e,l,0,l.length);return t&&(l.length=c),l},In=e=>(typeof e=="string"&&(e=br(e,!0)),e.subarray||(e=new Uint8Array(e)),e),Sr=(e,t)=>{var i=0;return e&&(i|=365),t&&(i|=146),i},eo=e=>{if(typeof e!="string")return e;var t={r:0,"r+":2,w:577,"w+":578,a:1089,"a+":1090},i=t[e];if(typeof i>"u")throw new Error(`Unknown file open mode: ${e}`);return i},Bn=(e,t)=>Math.ceil(e/t)*t,Ie,to=(e,t)=>Ie.fill(0,e,e+t),Ln=e=>{e=Bn(e,65536);var t=di(65536,e);return t&&to(t,e),t},X={ops_table:null,mount(e){return X.createNode(null,"/",16895,0)},createNode(e,t,i,s){if(u.isBlkdev(i)||u.isFIFO(i))throw new u.ErrnoError(63);X.ops_table||={dir:{node:{getattr:X.node_ops.getattr,setattr:X.node_ops.setattr,lookup:X.node_ops.lookup,mknod:X.node_ops.mknod,rename:X.node_ops.rename,unlink:X.node_ops.unlink,rmdir:X.node_ops.rmdir,readdir:X.node_ops.readdir,symlink:X.node_ops.symlink},stream:{llseek:X.stream_ops.llseek}},file:{node:{getattr:X.node_ops.getattr,setattr:X.node_ops.setattr},stream:{llseek:X.stream_ops.llseek,read:X.stream_ops.read,write:X.stream_ops.write,mmap:X.stream_ops.mmap,msync:X.stream_ops.msync}},link:{node:{getattr:X.node_ops.getattr,setattr:X.node_ops.setattr,readlink:X.node_ops.readlink},stream:{}},chrdev:{node:{getattr:X.node_ops.getattr,setattr:X.node_ops.setattr},stream:u.chrdev_stream_ops}};var l=u.createNode(e,t,i,s);return u.isDir(l.mode)?(l.node_ops=X.ops_table.dir.node,l.stream_ops=X.ops_table.dir.stream,l.contents={}):u.isFile(l.mode)?(l.node_ops=X.ops_table.file.node,l.stream_ops=X.ops_table.file.stream,l.usedBytes=0,l.contents=X.emptyFileContents??=new Uint8Array(0)):u.isLink(l.mode)?(l.node_ops=X.ops_table.link.node,l.stream_ops=X.ops_table.link.stream):u.isChrdev(l.mode)&&(l.node_ops=X.ops_table.chrdev.node,l.stream_ops=X.ops_table.chrdev.stream),l.atime=l.mtime=l.ctime=Date.now(),e&&(e.contents[t]=l,e.atime=e.mtime=e.ctime=l.atime),l},getFileDataAsTypedArray(e){return e.contents.subarray(0,e.usedBytes)},expandFileStorage(e,t){var i=e.contents.length;if(!(i>=t)){t=Math.max(t,i*(i<1048576?2:1.125)>>>0),i&&(t=Math.max(t,256));var s=X.getFileDataAsTypedArray(e);e.contents=new Uint8Array(t),e.contents.set(s)}},resizeFileStorage(e,t){if(e.usedBytes!=t){var i=e.contents;e.contents=new Uint8Array(t),e.contents.set(i.subarray(0,Math.min(t,e.usedBytes))),e.usedBytes=t}},node_ops:{getattr(e){var t={};return t.dev=u.isChrdev(e.mode)?e.id:1,t.ino=e.id,t.mode=e.mode,t.nlink=1,t.uid=0,t.gid=0,t.rdev=e.rdev,u.isDir(e.mode)?t.size=4096:u.isFile(e.mode)?t.size=e.usedBytes:u.isLink(e.mode)?t.size=e.link.length:t.size=0,t.atime=new Date(e.atime),t.mtime=new Date(e.mtime),t.ctime=new Date(e.ctime),t.blksize=4096,t.blocks=Math.ceil(t.size/t.blksize),t},setattr(e,t){for(let i of["mode","atime","mtime","ctime"])t[i]!=null&&(e[i]=t[i]);t.size!==void 0&&X.resizeFileStorage(e,t.size)},lookup(e,t){throw X.doesNotExistError||(X.doesNotExistError=new u.ErrnoError(44),X.doesNotExistError.stack="<generic error, no stack>"),X.doesNotExistError},mknod(e,t,i,s){return X.createNode(e,t,i,s)},rename(e,t,i){var s;try{s=u.lookupNode(t,i)}catch{}if(s&&u.isDir(e.mode))for(var l in s.contents)throw new u.ErrnoError(55);delete e.parent.contents[e.name],t.contents[i]=e,e.name=i,t.ctime=t.mtime=e.parent.ctime=e.parent.mtime=Date.now()},unlink(e,t){delete e.contents[t],e.ctime=e.mtime=Date.now()},rmdir(e,t){var i=u.lookupNode(e,t);for(var s in i.contents)throw new u.ErrnoError(55);delete e.contents[t],e.ctime=e.mtime=Date.now()},readdir(e){return[".","..",...Object.keys(e.contents)]},symlink(e,t,i){var s=X.createNode(e,t,41471,0);return s.link=i,s},readlink(e){if(!u.isLink(e.mode))throw new u.ErrnoError(28);return e.link}},stream_ops:{read(e,t,i,s,l){var c=e.node.contents;if(l>=e.node.usedBytes)return 0;var d=Math.min(e.node.usedBytes-l,s);return t.set(c.subarray(l,l+d),i),d},write(e,t,i,s,l,c){if(t.buffer===te.buffer&&(c=!1),!s)return 0;var d=e.node;return d.mtime=d.ctime=Date.now(),c?(d.contents=t.subarray(i,i+s),d.usedBytes=s):!d.usedBytes&&!l?(d.contents=t.slice(i,i+s),d.usedBytes=s):(X.expandFileStorage(d,l+s),d.contents.set(t.subarray(i,i+s),l),d.usedBytes=Math.max(d.usedBytes,l+s)),s},llseek(e,t,i){var s=t;if(i===1?s+=e.position:i===2&&u.isFile(e.node.mode)&&(s+=e.node.usedBytes),s<0)throw new u.ErrnoError(28);return s},mmap(e,t,i,s,l){if(!u.isFile(e.node.mode))throw new u.ErrnoError(43);var c,d,v=e.node.contents;if(!(l&2)&&v.buffer===te.buffer)d=!1,c=v.byteOffset;else{if(d=!0,c=Ln(t),!c)throw new u.ErrnoError(48);v&&((i>0||i+t<v.length)&&(v.subarray?v=v.subarray(i,i+t):v=v.slice(i,i+t)),te.set(v,c>>>0))}return{ptr:c,allocated:d}},msync(e,t,i,s,l){return X.stream_ops.write(e,t,0,s,i,!1),0}}},Fr=[],ro=()=>{if(!Fr.length){var e=null;if(h){var t=Buffer.alloc(256),i=0;try{i=p.readSync(process.stdin.fd,t,0,256)}catch(s){if(s.toString().includes("EOF"))i=0;else throw s}i>0&&(e=t.toString("utf-8",0,i))}else globalThis.window?.prompt&&(e=window.prompt("Input: "),e!==null&&(e+=`\n`));if(!e)return null;Fr=br(e,!0)}return Fr.shift()},On=globalThis.TextDecoder&&new TextDecoder,zn=(e,t,i,s)=>{var l=t+i;if(s)return l;for(;e[t]&&!(t>=l);)++t;return t},ft=(e,t=0,i,s)=>{t>>>=0;var l=zn(e,t,i,s);if(l-t>16&&e.buffer&&On)return On.decode(e.subarray(t,l));for(var c="";t<l;){var d=e[t++];if(!(d&128)){c+=String.fromCharCode(d);continue}var v=e[t++]&63;if((d&224)==192){c+=String.fromCharCode((d&31)<<6|v);continue}var x=e[t++]&63;if((d&240)==224?d=(d&15)<<12|v<<6|x:d=(d&7)<<18|v<<12|x<<6|e[t++]&63,d<65536)c+=String.fromCharCode(d);else{var b=d-65536;c+=String.fromCharCode(55296|b>>10,56320|b&1023)}}return c},Ke={ttys:[],init(){},shutdown(){},register(e,t){Ke.ttys[e]={input:[],output:[],ops:t},u.registerDevice(e,Ke.stream_ops)},stream_ops:{open(e){var t=Ke.ttys[e.node.rdev];if(!t)throw new u.ErrnoError(43);e.tty=t,e.seekable=!1},close(e){e.tty.ops.fsync(e.tty)},fsync(e){e.tty.ops.fsync(e.tty)},read(e,t,i,s,l){if(!e.tty||!e.tty.ops.get_char)throw new u.ErrnoError(60);for(var c=0,d=0;d<s;d++){var v;try{v=e.tty.ops.get_char(e.tty)}catch{throw new u.ErrnoError(29)}if(v===void 0&&!c)throw new u.ErrnoError(6);if(v==null||(c++,t[i+d]=v,v===10))break}return c&&(e.node.atime=Date.now()),c},write(e,t,i,s,l){if(!e.tty||!e.tty.ops.put_char)throw new u.ErrnoError(60);try{for(var c=0;c<s;c++)e.tty.ops.put_char(e.tty,t[i+c])}catch{throw new u.ErrnoError(29)}return s&&(e.node.mtime=e.node.ctime=Date.now()),c}},default_tty_ops:{get_char(e){return ro()},put_char(e,t){t===null||t===10?(w(ft(e.output)),e.output=[]):t!=0&&e.output.push(t)},fsync(e){e.output?.length>0&&(w(ft(e.output)),e.output=[])},ioctl_tcgets(e){return{c_iflag:25856,c_oflag:5,c_cflag:191,c_lflag:35387,c_cc:[3,28,127,21,4,0,1,0,17,19,26,0,18,15,23,22,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0]}},ioctl_tcsets(e,t,i){return 0},ioctl_tiocgwinsz(e){return[24,80]}},default_tty1_ops:{put_char(e,t){t===null||t===10?(E(ft(e.output)),e.output=[]):t!=0&&e.output.push(t)},fsync(e){e.output?.length>0&&(E(ft(e.output)),e.output=[])}}},no=()=>{if(h){var e=xi("node:crypto");return t=>(e.randomFillSync(t),0)}return t=>(crypto.getRandomValues(t),0)},Dr=e=>(Dr=no())(e),u={root:null,mounts:[],devices:{},streams:[],nextInode:1,nameTable:[],currentPath:"/",initialized:!1,ignorePermissions:!0,syncFSRequests:0,ErrnoError:class{name="ErrnoError";constructor(e){this.errno=e}},FSStream:class{shared={};get object(){return this.node}set object(e){this.node=e}get isRead(){return(this.flags&2097155)!==1}get isWrite(){return(this.flags&2097155)!==0}get isAppend(){return this.flags&1024}get flags(){return this.shared.flags}set flags(e){this.shared.flags=e}get position(){return this.shared.position}set position(e){this.shared.position=e}},FSNode:class{node_ops={};stream_ops={};readMode=365;writeMode=146;mounted=null;constructor(e,t,i,s){e||(e=this),this.parent=e,this.mount=e.mount,this.id=u.nextInode++,this.name=t,this.mode=i,this.rdev=s,this.atime=this.mtime=this.ctime=Date.now()}get read(){return(this.mode&this.readMode)===this.readMode}set read(e){e?this.mode|=this.readMode:this.mode&=~this.readMode}get write(){return(this.mode&this.writeMode)===this.writeMode}set write(e){e?this.mode|=this.writeMode:this.mode&=~this.writeMode}get isFolder(){return u.isDir(this.mode)}get isDevice(){return u.isChrdev(this.mode)}addListener(e,t=!1){var i={cb:e,exclusive:t},s=this.listeners??=new Set;return s.add(i),{listeners:s,entry:i}}notifyListeners(e){if(this.listeners){var t;for(var i of this.listeners)i.exclusive?(t||=[]).push(i):i.cb(e);if(t){var s=(this.exclTurn||0)%t.length;this.exclTurn=s+1,t[s].cb(e)}}}},lookupPath(e,t={}){if(!e)throw new u.ErrnoError(44);t.follow_mount??=!0,j.isAbs(e)||(e=u.cwd()+"/"+e);e:for(var i=0;i<40;i++){for(var s=e.split("/").filter(b=>!!b),l=u.root,c="/",d=0;d<s.length;d++){var v=d===s.length-1;if(v&&t.parent)break;if(s[d]!=="."){if(s[d]===".."){if(c=j.dirname(c),u.isRoot(l)){e=c+"/"+s.slice(d+1).join("/"),i--;continue e}else l=l.parent;continue}c=j.join2(c,s[d]);try{l=u.lookupNode(l,s[d])}catch(b){if(b?.errno===44&&v&&t.noent_okay)return{path:c};throw b}if(u.isMountpoint(l)&&(!v||t.follow_mount)&&(l=l.mounted.root),u.isLink(l.mode)&&(!v||t.follow)){if(!l.node_ops.readlink)throw new u.ErrnoError(52);var x=l.node_ops.readlink(l);j.isAbs(x)||(x=j.dirname(c)+"/"+x),e=x+"/"+s.slice(d+1).join("/");continue e}}}return{path:c,node:l}}throw new u.ErrnoError(32)},getPath(e){for(var t;;){if(u.isRoot(e)){var i=e.mount.mountpoint;return t?i[i.length-1]!=="/"?`${i}/${t}`:i+t:i}t=t?`${e.name}/${t}`:e.name,e=e.parent}},hashName(e,t){for(var i=0,s=0;s<t.length;s++)i=(i<<5)-i+t.charCodeAt(s)|0;return(e+i>>>0)%u.nameTable.length},hashAddNode(e){var t=u.hashName(e.parent.id,e.name);e.name_next=u.nameTable[t],u.nameTable[t]=e},hashRemoveNode(e){var t=u.hashName(e.parent.id,e.name);if(u.nameTable[t]===e)u.nameTable[t]=e.name_next;else for(var i=u.nameTable[t];i;){if(i.name_next===e){i.name_next=e.name_next;break}i=i.name_next}},lookupNode(e,t){var i=u.mayLookup(e);if(i)throw new u.ErrnoError(i);for(var s=u.hashName(e.id,t),l=u.nameTable[s];l;l=l.name_next){var c=l.name;if(l.parent.id===e.id&&c===t)return l}return u.lookup(e,t)},createNode(e,t,i,s){var l=new u.FSNode(e,t,i,s);return u.hashAddNode(l),l},destroyNode(e){u.hashRemoveNode(e)},isRoot(e){return e===e.parent},isMountpoint(e){return!!e.mounted},isFile(e){return(e&61440)===32768},isDir(e){return(e&61440)===16384},isLink(e){return(e&61440)===40960},isChrdev(e){return(e&61440)===8192},isBlkdev(e){return(e&61440)===24576},isFIFO(e){return(e&61440)===4096},isSocket(e){return(e&49152)===49152},flagsToPermissionString(e){var t=["r","w","rw"][e&3];return e&512&&(t+="w"),t},nodePermissions(e,t){return u.ignorePermissions?0:t.includes("r")&&!(e.mode&292)||t.includes("w")&&!(e.mode&146)||t.includes("x")&&!(e.mode&73)?2:0},mayLookup(e){if(!u.isDir(e.mode))return 54;var t=u.nodePermissions(e,"x");return t||(e.node_ops.lookup?0:2)},mayCreate(e,t){if(!u.isDir(e.mode))return 54;try{return u.lookupNode(e,t),20}catch{}return u.nodePermissions(e,"wx")},mayDelete(e,t,i){var s;try{s=u.lookupNode(e,t)}catch(c){return c.errno}var l=u.nodePermissions(e,"wx");if(l)return l;if(i){if(!u.isDir(s.mode))return 54;if(u.isRoot(s)||u.getPath(s)===u.cwd())return 10}else if(u.isDir(s.mode))return 31;return 0},mayOpen(e,t){if(!e)return 44;if(u.isLink(e.mode))return 32;var i=u.flagsToPermissionString(t);return u.isDir(e.mode)&&(i!=="r"||t&576)?31:u.nodePermissions(e,i)},checkOpExists(e,t){if(!e)throw new u.ErrnoError(t);return e},nextfd(){for(var e=0;e<=4096;e++)if(!u.streams[e])return e;throw new u.ErrnoError(33)},getStreamChecked(e){var t=u.getStream(e);if(!t)throw new u.ErrnoError(8);return t},getStream:e=>u.streams[e],createStream(e,t=-1){return e=Object.assign(new u.FSStream,e),t==-1&&(t=u.nextfd()),e.fd=t,u.streams[t]=e,e},closeStream(e){u.streams[e]=null},dupStream(e,t=-1){var i=u.createStream(e,t);return i.stream_ops?.dup?.(i),i},doSetAttr(e,t,i){var s=e?.stream_ops.setattr,l=s?e:t;s??=t.node_ops.setattr,u.checkOpExists(s,63);try{s(l,i)}catch(c){throw c instanceof RangeError?new u.ErrnoError(22):c}},chrdev_stream_ops:{open(e){var t=u.getDevice(e.node.rdev);e.stream_ops=t.stream_ops,e.stream_ops.open?.(e)},llseek(){throw new u.ErrnoError(70)}},major:e=>e>>8,minor:e=>e&255,makedev:(e,t)=>e<<8|t,registerDevice(e,t){u.devices[e]={stream_ops:t}},getDevice:e=>u.devices[e],getMounts(e){for(var t=[],i=[e];i.length;){var s=i.pop();t.push(s),i.push(...s.mounts)}return t},syncfs(e,t){typeof e=="function"&&(t=e,e=!1),u.syncFSRequests++,u.syncFSRequests>1&&E(`warning: ${u.syncFSRequests} FS.syncfs operations in flight at once, probably just doing extra work`);var i=u.getMounts(u.root.mount),s=0;function l(v){return u.syncFSRequests--,t(v)}function c(v){if(v)return c.errored?void 0:(c.errored=!0,l(v));++s>=i.length&&l(null)}for(var d of i)d.type.syncfs?d.type.syncfs(d,e,c):c(null)},mount(e,t,i){var s=i==="/",l=!i,c;if(s&&u.root)throw new u.ErrnoError(10);if(!s&&!l){var d=u.lookupPath(i,{follow_mount:!1});if(i=d.path,c=d.node,u.isMountpoint(c))throw new u.ErrnoError(10);if(!u.isDir(c.mode))throw new u.ErrnoError(54)}var v={type:e,opts:t,mountpoint:i,mounts:[]},x=e.mount(v);return x.mount=v,v.root=x,s?u.root=x:c&&(c.mounted=v,c.mount&&c.mount.mounts.push(v)),x},unmount(e){var t=u.lookupPath(e,{follow_mount:!1});if(!u.isMountpoint(t.node))throw new u.ErrnoError(28);var i=t.node,s=i.mounted,l=u.getMounts(s);for(var[c,d]of Object.entries(u.nameTable))for(;d;){var v=d.name_next;l.includes(d.mount)&&u.destroyNode(d),d=v}i.mounted=null;var x=i.mount.mounts.indexOf(s);i.mount.mounts.splice(x,1)},lookup(e,t){return e.node_ops.lookup(e,t)},mknod(e,t,i){var s=u.lookupPath(e,{parent:!0}),l=s.node,c=j.basename(e);if(!c)throw new u.ErrnoError(28);if(c==="."||c==="..")throw new u.ErrnoError(20);var d=u.mayCreate(l,c);if(d)throw new u.ErrnoError(d);if(!l.node_ops.mknod)throw new u.ErrnoError(63);return l.node_ops.mknod(l,c,t,i)},statfs(e){return u.statfsNode(u.lookupPath(e,{follow:!0}).node)},statfsStream(e){return u.statfsNode(e.node)},statfsNode(e){var t={bsize:4096,frsize:4096,blocks:1e6,bfree:5e5,bavail:5e5,files:u.nextInode,ffree:u.nextInode-1,fsid:42,flags:2,namelen:255};return e.node_ops.statfs&&Object.assign(t,e.node_ops.statfs(e.mount.opts.root)),t},create(e,t=438){return t&=4095,t|=32768,u.mknod(e,t,0)},mkdir(e,t=511){return t&=1023,t|=16384,u.mknod(e,t,0)},mkdirTree(e,t=511){var i=e.split("/"),s="";for(var l of i)if(l){(s||j.isAbs(e))&&(s+="/"),s+=l;try{u.mkdir(s,t)}catch(c){if(c.errno!=20)throw c}}},mkdev(e,t,i){return typeof i>"u"&&(i=t,t=438),t|=8192,u.mknod(e,t,i)},symlink(e,t){if(!_e.resolve(e))throw new u.ErrnoError(44);var i=u.lookupPath(t,{parent:!0}),s=i.node;if(!s)throw new u.ErrnoError(44);var l=j.basename(t),c=u.mayCreate(s,l);if(c)throw new u.ErrnoError(c);if(!s.node_ops.symlink)throw new u.ErrnoError(63);return s.node_ops.symlink(s,l,e)},link(e,t,i){var s=u.lookupPath(t,{parent:!0}),l=s.node;if(!l)throw new u.ErrnoError(44);var c=j.basename(t),d=u.mayCreate(l,c);if(d)throw new u.ErrnoError(d);if(!l.node_ops.link)throw new u.ErrnoError(34);return l.node_ops.link(l,c,e,i)},rename(e,t){var i=j.dirname(e),s=j.dirname(t),l=j.basename(e),c=j.basename(t),d,v,x;if(d=u.lookupPath(e,{parent:!0}),v=d.node,d=u.lookupPath(t,{parent:!0}),x=d.node,!v||!x)throw new u.ErrnoError(44);if(v.mount!==x.mount)throw new u.ErrnoError(75);var b=u.lookupNode(v,l),A=_e.relative(e,s);if(A.charAt(0)!==".")throw new u.ErrnoError(28);if(A=_e.relative(t,i),A.charAt(0)!==".")throw new u.ErrnoError(55);var R;try{R=u.lookupNode(x,c)}catch{}if(b!==R){var M=u.isDir(b.mode),P=u.mayDelete(v,l,M);if(P)throw new u.ErrnoError(P);if(P=R?u.mayDelete(x,c,M):u.mayCreate(x,c),P)throw new u.ErrnoError(P);if(!v.node_ops.rename)throw new u.ErrnoError(63);if(u.isMountpoint(b)||R&&u.isMountpoint(R))throw new u.ErrnoError(10);if(x!==v&&(P=u.nodePermissions(v,"w"),P))throw new u.ErrnoError(P);u.hashRemoveNode(b);try{v.node_ops.rename(b,x,c),R&&u.hashRemoveNode(R),b.parent=x}catch(U){throw U}finally{u.hashAddNode(b)}}},rmdir(e){var t=u.lookupPath(e,{parent:!0}),i=t.node,s=j.basename(e),l=u.lookupNode(i,s),c=u.mayDelete(i,s,!0);if(c)throw new u.ErrnoError(c);if(!i.node_ops.rmdir)throw new u.ErrnoError(63);if(u.isMountpoint(l))throw new u.ErrnoError(10);i.node_ops.rmdir(i,s),u.destroyNode(l)},readdir(e){var t=u.lookupPath(e,{follow:!0}),i=t.node,s=u.checkOpExists(i.node_ops.readdir,54);return s(i)},unlink(e){var t=u.lookupPath(e,{parent:!0}),i=t.node;if(!i)throw new u.ErrnoError(44);var s=j.basename(e),l=u.lookupNode(i,s),c=u.mayDelete(i,s,!1);if(c)throw new u.ErrnoError(c);if(!i.node_ops.unlink)throw new u.ErrnoError(63);if(u.isMountpoint(l))throw new u.ErrnoError(10);i.node_ops.unlink(i,s),u.destroyNode(l)},readlink(e){var t=u.lookupPath(e),i=t.node;if(!i)throw new u.ErrnoError(44);if(!i.node_ops.readlink)throw new u.ErrnoError(28);return i.node_ops.readlink(i)},stat(e,t=!1){var i=u.lookupPath(e,{follow:!t}),s=i.node,l=u.checkOpExists(s.node_ops.getattr,63);return l(s)},fstat(e){var t=u.getStreamChecked(e),i=t.node,s=t.stream_ops.getattr,l=s?t:i;return s??=i.node_ops.getattr,u.checkOpExists(s,63),s(l)},lstat(e){return u.stat(e,!0)},doChmod(e,t,i,s=!1){u.doSetAttr(e,t,{mode:i&4095|t.mode&-4096,ctime:Date.now(),dontFollow:s})},chmod(e,t,i=!1){var s;if(typeof e=="string"){var l=u.lookupPath(e,{follow:!i});s=l.node}else s=e;u.doChmod(null,s,t,i)},lchmod(e,t){u.chmod(e,t,!0)},fchmod(e,t){var i=u.getStreamChecked(e);u.doChmod(i,i.node,t,!1)},doChown(e,t,i=!1){u.doSetAttr(e,t,{timestamp:Date.now(),dontFollow:i})},chown(e,t,i,s=!1){var l;if(typeof e=="string"){var c=u.lookupPath(e,{follow:!s});l=c.node}else l=e;u.doChown(null,l,s)},lchown(e,t,i){u.chown(e,t,i,!0)},fchown(e,t,i){var s=u.getStreamChecked(e);u.doChown(s,s.node,!1)},doTruncate(e,t,i){if(u.isDir(t.mode))throw new u.ErrnoError(31);if(!u.isFile(t.mode))throw new u.ErrnoError(28);var s=u.nodePermissions(t,"w");if(s)throw new u.ErrnoError(s);u.doSetAttr(e,t,{size:i,timestamp:Date.now()})},truncate(e,t){if(t<0)throw new u.ErrnoError(28);var i;if(typeof e=="string"){var s=u.lookupPath(e,{follow:!0});i=s.node}else i=e;u.doTruncate(null,i,t)},ftruncate(e,t){var i=u.getStreamChecked(e);if(t<0||(i.flags&2097155)===0)throw new u.ErrnoError(28);u.doTruncate(i,i.node,t)},utime(e,t,i,s=!1){var l=u.lookupPath(e,{follow:!s});u.doSetAttr(null,l.node,{atime:t,mtime:i,dontFollow:s})},open(e,t,i=438){if(e==="")throw new u.ErrnoError(44);t=eo(t),t&64?i=i&4095|32768:i=0;var s,l;if(typeof e=="object")s=e;else{l=e.endsWith("/");var c=u.lookupPath(e,{follow:!(t&131072),noent_okay:!0});s=c.node,e=c.path}var d=!1;if(t&64)if(s){if(t&128)throw new u.ErrnoError(20)}else{if(l)throw new u.ErrnoError(31);s=u.mknod(e,i|511,0),d=!0}if(!s)throw new u.ErrnoError(44);if(u.isChrdev(s.mode)&&(t&=-513),t&65536&&!u.isDir(s.mode))throw new u.ErrnoError(54);if(!d){var v=u.mayOpen(s,t);if(v)throw new u.ErrnoError(v)}t&512&&!d&&u.truncate(s,0),t&=-131713;var x=u.createStream({node:s,path:u.getPath(s),flags:t,seekable:!0,position:0,stream_ops:s.stream_ops,ungotten:[],error:!1});return x.stream_ops.open&&x.stream_ops.open(x),d&&u.chmod(s,i&511),x},close(e){if(u.isClosed(e))throw new u.ErrnoError(8);e.getdents&&(e.getdents=null),e.node?.notifyListeners(32);try{e.stream_ops.close&&e.stream_ops.close(e)}catch(t){throw t}finally{u.closeStream(e.fd)}e.fd=null},isClosed(e){return e.fd===null},llseek(e,t,i){if(u.isClosed(e))throw new u.ErrnoError(8);if(!e.seekable||!e.stream_ops.llseek)throw new u.ErrnoError(70);if(i!=0&&i!=1&&i!=2)throw new u.ErrnoError(28);return e.position=e.stream_ops.llseek(e,t,i),e.ungotten=[],e.position},read(e,t,i,s,l){if(s<0||l<0)throw new u.ErrnoError(28);if(u.isClosed(e))throw new u.ErrnoError(8);if((e.flags&2097155)===1)throw new u.ErrnoError(8);if(u.isDir(e.node.mode))throw new u.ErrnoError(31);if(!e.stream_ops.read)throw new u.ErrnoError(28);var c=typeof l<"u";if(!c)l=e.position;else if(!e.seekable)throw new u.ErrnoError(70);var d=e.stream_ops.read(e,t,i,s,l);return c||(e.position+=d),d},write(e,t,i,s,l,c){if(s<0||l<0)throw new u.ErrnoError(28);if(u.isClosed(e))throw new u.ErrnoError(8);if((e.flags&2097155)===0)throw new u.ErrnoError(8);if(u.isDir(e.node.mode))throw new u.ErrnoError(31);if(!e.stream_ops.write)throw new u.ErrnoError(28);e.seekable&&e.flags&1024&&u.llseek(e,0,2);var d=typeof l<"u";if(!d)l=e.position;else if(!e.seekable)throw new u.ErrnoError(70);var v=e.stream_ops.write(e,t,i,s,l,c);return d||(e.position+=v),v},mmap(e,t,i,s,l){if(s&2&&!(l&2)&&(e.flags&2097155)!==2)throw new u.ErrnoError(2);if((e.flags&2097155)===1)throw new u.ErrnoError(2);if(!e.stream_ops.mmap)throw new u.ErrnoError(43);if(!t)throw new u.ErrnoError(28);return e.stream_ops.mmap(e,t,i,s,l)},msync(e,t,i,s,l){return e.stream_ops.msync?e.stream_ops.msync(e,t,i,s,l):0},ioctl(e,t,i){if(!e.stream_ops.ioctl)throw new u.ErrnoError(59);return e.stream_ops.ioctl(e,t,i)},readFile(e,t={}){t.flags??=0,t.encoding??="binary",t.encoding!=="utf8"&&t.encoding!=="binary"&&G(`Invalid encoding type "${t.encoding}"`);var i=u.open(e,t.flags),s=u.stat(e),l=s.size,c=new Uint8Array(l);return u.read(i,c,0,l,0),t.encoding==="utf8"&&(c=ft(c)),u.close(i),c},writeFile(e,t,i={}){i.flags??=577;var s=u.open(e,i.flags,i.mode);t=In(t),u.write(s,t,0,t.byteLength,void 0,i.canOwn),u.close(s)},cwd:()=>u.currentPath,chdir(e){var t=u.lookupPath(e,{follow:!0});if(t.node===null)throw new u.ErrnoError(44);if(!u.isDir(t.node.mode))throw new u.ErrnoError(54);var i=u.nodePermissions(t.node,"x");if(i)throw new u.ErrnoError(i);u.currentPath=t.path},createDefaultDirectories(){u.mkdir("/tmp"),u.mkdir("/home"),u.mkdir("/home/web_user")},createDefaultDevices(){u.mkdir("/dev"),u.registerDevice(u.makedev(1,3),{read:()=>0,write:(s,l,c,d)=>d,llseek:()=>0}),u.mkdev("/dev/null",u.makedev(1,3)),Ke.register(u.makedev(5,0),Ke.default_tty_ops),Ke.register(u.makedev(6,0),Ke.default_tty1_ops),u.mkdev("/dev/tty",u.makedev(5,0)),u.mkdev("/dev/tty1",u.makedev(6,0));var e=new Uint8Array(1024),t=0,i=()=>(t||(Dr(e),t=e.byteLength),e[--t]);u.createDevice("/dev","random",i),u.createDevice("/dev","urandom",i),u.mkdir("/dev/shm"),u.mkdir("/dev/shm/tmp")},createSpecialDirectories(){u.mkdir("/proc");var e=u.mkdir("/proc/self");u.mkdir("/proc/self/fd"),u.mount({mount(){var t=u.createNode(e,"fd",16895,73);return t.stream_ops={llseek:X.stream_ops.llseek},t.node_ops={lookup(i,s){var l=+s,c=u.getStreamChecked(l),d={parent:null,mount:{mountpoint:"fake"},node_ops:{readlink:()=>c.path},id:l+1};return d.parent=d,d},readdir(){return Array.from(u.streams.entries()).filter(([i,s])=>s).map(([i,s])=>i.toString())}},t}},{},"/proc/self/fd")},createStandardStreams(e,t,i){e?u.createDevice("/dev","stdin",e):u.symlink("/dev/tty","/dev/stdin"),t?u.createDevice("/dev","stdout",null,t):u.symlink("/dev/tty","/dev/stdout"),i?u.createDevice("/dev","stderr",null,i):u.symlink("/dev/tty1","/dev/stderr"),u.open("/dev/stdin",0),u.open("/dev/stdout",1),u.open("/dev/stderr",1)},staticInit(){u.nameTable.length=4096,u.mount(X,{},"/"),u.createDefaultDirectories(),u.createDefaultDevices(),u.createSpecialDirectories()},init(e,t,i){u.initialized=!0,e??=o.stdin,t??=o.stdout,i??=o.stderr,u.createStandardStreams(e,t,i)},quit(){u.initialized=!1;for(var e of u.streams)e&&u.close(e)},analyzePath(e,t=!1){try{var i=u.lookupPath(e,{follow:!t});e=i.path}catch{}var s={isRoot:!1,exists:!1,error:0,name:null,path:null,object:null,parentExists:!1,parentPath:null,parentObject:null};try{i=u.lookupPath(e,{parent:!0}),s.parentExists=!0,s.parentPath=i.path,s.parentObject=i.node,s.name=j.basename(e),i=u.lookupPath(e,{follow:!t}),s.exists=!0,s.path=i.path,s.object=i.node,s.name=i.node.name,s.isRoot=i.path==="/"}catch(l){s.error=l.errno}return s},createPath(e,t,i,s){e=typeof e=="string"?e:u.getPath(e);for(var l=t.split("/").reverse();l.length;){var c=l.pop();if(c){var d=j.join2(e,c);try{u.mkdir(d)}catch(v){if(v.errno!=20)throw v}e=d}}return d},createFile(e,t,i,s,l){var c=j.join2(typeof e=="string"?e:u.getPath(e),t),d=Sr(s,l);return u.create(c,d)},createDataFile(e,t,i,s,l,c){var d=t;e&&(e=typeof e=="string"?e:u.getPath(e),d=t?j.join2(e,t):e);var v=Sr(s,l),x=u.create(d,v);if(i){i=In(i),u.chmod(x,v|146);var b=u.open(x,577);u.write(b,i,0,i.length,0,c),u.close(b),u.chmod(x,v)}},createDevice(e,t,i,s){var l=j.join2(typeof e=="string"?e:u.getPath(e),t),c=Sr(!!i,!!s);u.createDevice.major??=64;var d=u.makedev(u.createDevice.major++,0);return u.registerDevice(d,{open(v){v.seekable=!1},close(v){s?.buffer?.length&&s(10)},read(v,x,b,A,R){for(var M=0,P=0;P<A;P++){var U;try{U=i()}catch{throw new u.ErrnoError(29)}if(U===void 0&&!M)throw new u.ErrnoError(6);if(U==null)break;M++,x[b+P]=U}return M&&(v.node.atime=Date.now()),M},write(v,x,b,A,R){for(var M=0;M<A;M++)try{s(x[b+M])}catch{throw new u.ErrnoError(29)}return A&&(v.node.mtime=v.node.ctime=Date.now()),M}}),u.mkdev(l,c,d)},forceLoadFile(e){if(e.isDevice||e.isFolder||e.link||e.contents)return!0;if(globalThis.XMLHttpRequest)G("Lazy loading should have been performed (contents set) in createLazyFile, but it was not. Lazy loading only works in web workers. Use --embed-file or --preload-file in emcc on the main thread.");else try{e.contents=m(e.url)}catch{throw new u.ErrnoError(29)}},createLazyFile(e,t,i,s,l){class c{lengthKnown=!1;chunks=[];get(M){if(!(M>this.length-1||M<0)){var P=M%this.chunkSize,U=M/this.chunkSize|0;return this.getter(U)[P]}}setDataGetter(M){this.getter=M}cacheLength(){var M=new XMLHttpRequest;M.open("HEAD",i,!1),M.send(null),M.status>=200&&M.status<300||M.status===304||G(`Couldn\'t load ${i}. Status: ${M.status}`);var P=Number(M.getResponseHeader("Content-length")),U,q=(U=M.getResponseHeader("Accept-Ranges"))&&U==="bytes",J=(U=M.getResponseHeader("Content-Encoding"))&&U==="gzip",ee=1048576;q||(ee=P);var ae=(pe,Se)=>{pe>Se&&G(`invalid range (${pe}, ${Se}) or no bytes requested!`),Se>P-1&&G(`only ${P} bytes available! programmer error!`);var ce=new XMLHttpRequest;return ce.open("GET",i,!1),P!==ee&&ce.setRequestHeader("Range",`bytes=${pe}-${Se}`),ce.responseType="arraybuffer",ce.overrideMimeType&&ce.overrideMimeType("text/plain; charset=x-user-defined"),ce.send(null),ce.status>=200&&ce.status<300||ce.status===304||G(`Couldn\'t load ${i}. Status: ${ce.status}`),ce.response!==void 0?new Uint8Array(ce.response||[]):br(ce.responseText??"",!0)},ue=this;ue.setDataGetter(pe=>{var Se=pe*ee,ce=(pe+1)*ee-1;return ce=Math.min(ce,P-1),typeof ue.chunks[pe]>"u"&&(ue.chunks[pe]=ae(Se,ce)),typeof ue.chunks[pe]>"u"&&G("doXHR failed!"),ue.chunks[pe]}),(J||!P)&&(ee=P=1,P=this.getter(0).length,ee=P,w("LazyFiles on gzip forces download of the whole file when length is accessed")),this._length=P,this._chunkSize=ee,this.lengthKnown=!0}get length(){return this.lengthKnown||this.cacheLength(),this._length}get chunkSize(){return this.lengthKnown||this.cacheLength(),this._chunkSize}}if(globalThis.XMLHttpRequest){f||G("Cannot do synchronous binary XHRs outside webworkers in modern browsers. Use --embed-file or --preload-file in emcc");var d=new c,v={isDevice:!1,contents:d}}else v={isDevice:!1,url:i};var x=u.createFile(e,t,v,s,l);v.contents?x.contents=v.contents:v.url&&(x.contents=null,x.url=v.url),Object.defineProperties(x,{usedBytes:{get:function(){return this.contents.length}}});var b={};for(let[R,M]of Object.entries(x.stream_ops))b[R]=(...P)=>(u.forceLoadFile(x),M(...P));function A(R,M,P,U,q){var J=R.node.contents;if(q>=J.length)return 0;var ee=Math.min(J.length-q,U);if(J.slice)for(var ae=0;ae<ee;ae++)M[P+ae]=J[q+ae];else for(ae=0;ae<ee;ae++)M[P+ae]=J.get(q+ae);return ee}return b.read=(R,M,P,U,q)=>(u.forceLoadFile(x),A(R,M,P,U,q)),b.mmap=(R,M,P)=>{u.forceLoadFile(x);var U=Ln(M);if(!U)throw new u.ErrnoError(48);return A(R,te,U,M,P),{ptr:U,allocated:!0}},x.stream_ops=b,x}},nt,De,Un={},Hn=(e,t,i)=>{e>>>=0;var s=t==null&&e>=1024&&e<1242560;if(s){var l=Un[e];if(l!=null)return l}return l=e?ft(Ie,e,t,i):"",s&&(Un[e]=l),l},le={currentUmask:18,calculateAt(e,t,i=!1){if(j.isAbs(t))return t;var s;if(e===-100)s=u.cwd();else{var l=le.getStreamFromFD(e);s=l.path}if(t.length==0){if(!i)throw new u.ErrnoError(44);return s}return s+"/"+t},writeStat(e,t){$[e>>>2>>>0]=t.dev,$[e+4>>>2>>>0]=t.mode,$[e+8>>>2>>>0]=t.nlink,$[e+12>>>2>>>0]=t.uid,$[e+16>>>2>>>0]=t.gid,$[e+20>>>2>>>0]=t.rdev,De[e+24>>>3>>>0]=BigInt(t.size),O[e+32>>>2>>>0]=4096,O[e+36>>>2>>>0]=t.blocks;var i=t.atime.getTime(),s=t.mtime.getTime(),l=t.ctime.getTime();return De[e+40>>>3>>>0]=BigInt(Math.floor(i/1e3)),$[e+48>>>2>>>0]=i%1e3*1e3*1e3,De[e+56>>>3>>>0]=BigInt(Math.floor(s/1e3)),$[e+64>>>2>>>0]=s%1e3*1e3*1e3,De[e+72>>>3>>>0]=BigInt(Math.floor(l/1e3)),$[e+80>>>2>>>0]=l%1e3*1e3*1e3,De[e+88>>>3>>>0]=BigInt(t.ino),0},writeStatFs(e,t){$[e+4>>>2>>>0]=t.bsize,$[e+60>>>2>>>0]=t.bsize,De[e+8>>>3>>>0]=BigInt(t.blocks),De[e+16>>>3>>>0]=BigInt(t.bfree),De[e+24>>>3>>>0]=BigInt(t.bavail),De[e+32>>>3>>>0]=BigInt(t.files),De[e+40>>>3>>>0]=BigInt(t.ffree),$[e+48>>>2>>>0]=t.fsid,$[e+64>>>2>>>0]=t.flags,$[e+56>>>2>>>0]=t.namelen},doMsync(e,t,i,s,l){if(!u.isFile(t.node.mode))throw new u.ErrnoError(43);if(s&2)return 0;var c=Ie.subarray(e>>>0,e+i>>>0);u.msync(t,c,l,i,s)},getStreamFromFD(e){var t=u.getStreamChecked(e);return t},varargs:void 0,getStr(e){var t=Hn(e);return t}},Gt=()=>{var e=O[+le.varargs>>>2>>>0];return le.varargs+=4,e},Wn={},ye=e=>{e>>>=0;var t=e,i=e>=1024&&e<1242560;if(i){var s=Wn[t];if(s!=null)return s}for(var l="";;){var c=Ie[e++>>>0];if(!c)break;l+=String.fromCharCode(c)}return i&&(Wn[t]=l),l},St,Vn,Xn=(e,t,i)=>{switch(t){case 1:return i?s=>te[s>>>0]:s=>Ie[s>>>0];case 2:return i?s=>nt[s>>>1>>>0]:s=>St[s>>>1>>>0];case 4:return i?s=>O[s>>>2>>>0]:s=>$[s>>>2>>>0];case 8:return i?s=>De[s>>>3>>>0]:s=>Vn[s>>>3>>>0];default:throw new TypeError(`invalid integer width (${t}): ${e}`)}},Kt={},it={};class Ft extends Error{constructor(t){super(t),this.name="BindingError"}}var K=e=>{throw new Ft(e)},Zt={};function io(e,t,i={}){var s=t.name;if(e||K(`type "${s}" must have a positive integer typeid pointer`),it[e]){if(i.ignoreDuplicateRegistrations)return;K(`Cannot register type \'${s}\' twice`)}if(it[e]=t,delete Zt[e],Kt[e]){var l=Kt[e];delete Kt[e],l.forEach(c=>c())}}function Le(e,t,i={}){return io(e,t,i)}var kr=!1,jn=()=>{},so=e=>{e.smartPtr?e.smartPtrType.rawDestructor(e.smartPtr):e.ptrType.registeredClass.rawDestructor(e.ptr)},qn=e=>{e.count.value-=1;var t=e.count.value===0;t&&so(e)},Dt=e=>globalThis.FinalizationRegistry?(kr=new FinalizationRegistry(t=>{qn(t.$$)}),Dt=t=>{var i=t.$$,s=!!i.smartPtr;if(s){var l={$$:i};kr.register(t,l,t)}return t},jn=t=>kr.unregister(t),Dt(e)):(Dt=t=>t,e),Qt=[],ou=()=>{for(;Qt.length;){var e=Qt.pop();e.$$.deleteScheduled=!1,e.delete()}},oo=e=>({count:e.count,deleteScheduled:e.deleteScheduled,preservePointerOnDelete:e.preservePointerOnDelete,ptr:e.ptr,ptrType:e.ptrType,smartPtr:e.smartPtr,smartPtrType:e.smartPtrType}),Tr=e=>{K((function(t){return t.$$.ptrType.registeredClass.name})(e)+" instance already deleted")};function Yt(){}function ao(e,t,i,s,l,c,d,v){this.name=e,this.constructor=t,this.instancePrototype=i,this.rawDestructor=s,this.baseClass=l,this.getActualType=c,this.upcast=d,this.downcast=v,this.pureVirtualFunctions=[]}var Ar=e=>{if(e===null)return"null";var t=typeof e;return t==="object"||t==="array"||t==="function"?e.toString():""+e},_r=(e,t,i)=>{for(;t!==i;)t.upcast||K(`Expected null or instance of ${i.name}, got an instance of ${t.name}`),e=t.upcast(e),t=t.baseClass;return e};function lo(e,t){if(t===null)return this.isReference&&K(`null is not a valid ${this.name}`),0;t.$$||K(`Cannot pass "${Ar(t)}" as a ${this.name}`),t.$$.ptr||K(`Cannot pass deleted object as a pointer of type ${this.name}`);var i=t.$$.ptrType.registeredClass,s=_r(t.$$.ptr,i,this.registeredClass);return s}var Gn=[],Ze=[0,1,,1,null,1,!0,1,!1,1],Q={toValue:e=>(e||K(`Cannot use deleted val. handle = ${e}`),Ze[e]),toHandle:e=>{switch(e){case void 0:return 2;case null:return 4;case!0:return 6;case!1:return 8;default:{let t=Gn.pop()||Ze.length;return Ze[t]=e,Ze[t+1]=1,t}}}};function uo(e,t){var i;if(t===null)return this.isReference&&K(`null is not a valid ${this.name}`),this.isSmartPointer?(i=this.rawConstructor(),e!==null&&e.push(this.rawDestructor,i),i):0;(!t||!t.$$)&&K(`Cannot pass "${Ar(t)}" as a ${this.name}`),t.$$.ptr||K(`Cannot pass deleted object as a pointer of type ${this.name}`),!this.isConst&&t.$$.ptrType.isConst&&K(`Cannot convert argument of type ${t.$$.smartPtrType?t.$$.smartPtrType.name:t.$$.ptrType.name} to parameter type ${this.name}`);var s=t.$$.ptrType.registeredClass;if(i=_r(t.$$.ptr,s,this.registeredClass),this.isSmartPointer)switch(t.$$.smartPtr===void 0&&K("Passing raw pointer to smart pointer is illegal"),this.sharingPolicy){case 0:t.$$.smartPtrType===this?i=t.$$.smartPtr:K(`Cannot convert argument of type ${t.$$.smartPtrType?t.$$.smartPtrType.name:t.$$.ptrType.name} to parameter type ${this.name}`);break;case 1:i=t.$$.smartPtr;break;case 2:if(t.$$.smartPtrType===this)i=t.$$.smartPtr;else{var l=t.clone();i=this.rawShare(i,Q.toHandle(()=>l.delete())),e!==null&&e.push(this.rawDestructor,i)}break;default:K("Unsupported sharing policy")}return i}var Kn=(e,t,i)=>{if(t===i)return e;if(i.baseClass===void 0)return null;var s=Kn(e,t,i.baseClass);return s===null?null:i.downcast(s)},co=(e,t)=>{for(t===void 0&&K("ptr should not be undefined");e.baseClass;)t=e.upcast(t),e=e.baseClass;return t},fo=new Map,ho=(e,t)=>(t=co(e,t),fo.get(t));class vo extends Error{constructor(t){super(t),this.name="InternalError"}}var Jt=e=>{throw new vo(e)},er=(e,t)=>{(!t.ptrType||!t.ptr)&&Jt("makeClassHandle requires ptr and ptrType");var i=!!t.smartPtrType,s=!!t.smartPtr;return i!==s&&Jt("Both smartPtrType and smartPtr must be specified"),t.count={value:1},Dt(Object.create(e,{$$:{value:t,writable:!0}}))},Zn={};function mo(e){var t=this.getPointee(e);if(!t)return this.destructor(e),null;var i=ho(this.registeredClass,t);if(i!==void 0){if(i.$$.count.value===0)return i.$$.ptr=t,i.$$.smartPtr=e,i.clone();var s=i.clone();return this.destructor(e),s}function l(){return this.isSmartPointer?er(this.registeredClass.instancePrototype,{ptrType:this.pointeeType,ptr:t,smartPtrType:this,smartPtr:e}):er(this.registeredClass.instancePrototype,{ptrType:this,ptr:e})}var c=this.registeredClass.getActualType(t),d=Zn[c];if(!d)return l.call(this);var v;this.isConst?v=d.constPointerType:v=d.pointerType;var x=Kn(t,this.registeredClass,v.registeredClass);return x===null?l.call(this):this.isSmartPointer?er(v.registeredClass.instancePrototype,{ptrType:v,ptr:x,smartPtrType:this,smartPtr:e}):er(v.registeredClass.instancePrototype,{ptrType:v,ptr:x})}function tr(e){return this.fromWireType($[e>>>2>>>0])}function po(e,t){if(t===null)return this.isReference&&K(`null is not a valid ${this.name}`),0;t.$$||K(`Cannot pass "${Ar(t)}" as a ${this.name}`),t.$$.ptr||K(`Cannot pass deleted object as a pointer of type ${this.name}`),t.$$.ptrType.isConst&&K(`Cannot convert argument of type ${t.$$.ptrType.name} to parameter type ${this.name}`);var i=t.$$.ptrType.registeredClass,s=_r(t.$$.ptr,i,this.registeredClass);return s}function rr(e,t,i,s,l,c,d,v,x,b,A){this.name=e,this.registeredClass=t,this.isReference=i,this.isConst=s,this.isSmartPointer=l,this.pointeeType=c,this.sharingPolicy=d,this.rawGetPointee=v,this.rawConstructor=x,this.rawShare=b,this.rawDestructor=A,!l&&t.baseClass===void 0?s?this.toWireType=lo:this.toWireType=po:(this.toWireType=uo,l&&(this.usesDestructor=!0))}var Nr=(e,t)=>Object.defineProperty(t,"name",{value:e}),Qn=[],Yn=e=>{var t=Qn[e];return t||(Qn[e]=t=wi.get(e)),t},go=(e,t,i=[])=>{var s=Yn(t),l=s(...i);return(function(c){return e[0]=="p"?c>>>0:c})(l)},wo=(e,t)=>(...i)=>go(e,t,i),st=(e,t)=>{e=ye(e);var i=(function(){if(e.includes("p"))return wo(e,t);var s=Yn(t);return s})();return typeof i!="function"&&K(`unknown function pointer with signature ${e}: ${t}`),i},Jn=(e,t,i)=>{if(e[t].overloadTable===void 0){var s=e[t];e[t]=function(...l){return e[t].overloadTable[l.length]||K(`Function \'${i}\' called with an invalid number of arguments (${l.length}) - expects one of (${e[t].overloadTable})!`),e[t].overloadTable[l.length].apply(this,l)},e[t].overloadTable=[],e[t].overloadTable[s.argCount]=s}},ei=Object.hasOwn,ti=(e,t,i)=>{ei(o,e)?((i===void 0||o[e].overloadTable!==void 0&&o[e].overloadTable[i]!==void 0)&&K(`Cannot register public name \'${e}\' twice`),Jn(o,e,e),o[e].overloadTable[i]&&K(`Cannot register multiple overloads of a function with the same number of arguments (${i})!`),o[e].overloadTable[i]=t):(o[e]=t,o[e].argCount=i)},yo=e=>{e=e.replace(/[^a-zA-Z0-9_]/g,"$");var t=e.charCodeAt(0);return t>=48&&t<=57?`_${e}`:e},ri=(e,t,i)=>{ei(o,e)||Jt("Replacing nonexistent public symbol"),o[e].overloadTable!==void 0&&i!==void 0?o[e].overloadTable[i]=t:(o[e]=t,o[e].argCount=i)};class xo extends Error{}var ni=e=>{var t=hi(e),i=ye(t);return ir(t),i},nr=(e,t)=>{var i=[],s={};throw t.forEach(function l(c){if(!s[c]&&!it[c]){if(Zt[c]){Zt[c].forEach(l);return}i.push(c),s[c]=!0}}),new xo(`${e}: `+i.map(ni).join([", "]))},ot=(e,t,i)=>{e.forEach(v=>Zt[v]=t);function s(v){var x=i(v);x.length!==e.length&&Jt("Mismatched type converter count");for(var b=0;b<e.length;++b)Le(e[b],x[b])}var l=new Array(t.length),c=[],d=0;for(let[v,x]of t.entries())it[x]?l[v]=it[x]:(c.push(x),(Kt[x]??=[]).push(()=>{l[v]=it[x],++d,d===c.length&&s(l)}));c.length===0&&s(l)};function Eo(e){for(var t=1;t<e.length;++t)if(e[t]!==null&&e[t].argStackAlloc)return!0;return!1}var ii=e=>{for(;e.length;){var t=e.pop(),i=e.pop();i(t)}},Co={fffn0:function(e,t,i,s){return function(){i(s)}},fffn1:function(e,t,i,s,l,c,d,v){return function(x){var b=v(null,x);i(s,b)}},ftfn0:function(e,t,i,s,l,c){return function(){var d=i(s),v=c(d);return v}},ftfn1:function(e,t,i,s,l,c,d,v){return function(x){var b=v(null,x),A=i(s,b),R=c(A);return R}},ftfn2:function(e,t,i,s,l,c,d,v,x){return function(b,A){var R=v(null,b),M=x(null,A),P=i(s,R,M),U=c(P);return U}},ftfn3:function(e,t,i,s,l,c,d,v,x,b){return function(A,R,M){var P=v(null,A),U=x(null,R),q=b(null,M),J=i(s,P,U,q),ee=c(J);return ee}},tffn0:function(e,t,i,s,l,c,d){return function(){var v=d(null,this);i(s,v)}},tffn1:function(e,t,i,s,l,c,d,v){return function(x){var b=d(null,this),A=v(null,x);i(s,b,A)}},tffn2:function(e,t,i,s,l,c,d,v,x){return function(b,A){var R=d(null,this),M=v(null,b),P=x(null,A);i(s,R,M,P)}},ttfn0:function(e,t,i,s,l,c,d){return function(){var v=d(null,this),x=i(s,v),b=c(x);return b}},ttfn1:function(e,t,i,s,l,c,d,v){return function(x){var b=d(null,this),A=v(null,x),R=i(s,b,A),M=c(R);return M}},ttfn2:function(e,t,i,s,l,c,d,v,x){return function(b,A){var R=d(null,this),M=v(null,b),P=x(null,A),U=i(s,R,M,P),q=c(U);return q}},ttfn3:function(e,t,i,s,l,c,d,v,x,b){return function(A,R,M){var P=d(null,this),U=v(null,A),q=x(null,R),J=b(null,M),ee=i(s,P,U,q,J),ae=c(ee);return ae}},ttfn4:function(e,t,i,s,l,c,d,v,x,b,A){return function(R,M,P,U){var q=d(null,this),J=v(null,R),ee=x(null,M),ae=b(null,P),ue=A(null,U),pe=i(s,q,J,ee,ae,ue),Se=c(pe);return Se}},ttfn5:function(e,t,i,s,l,c,d,v,x,b,A,R){return function(M,P,U,q,J){var ee=d(null,this),ae=v(null,M),ue=x(null,P),pe=b(null,U),Se=A(null,q),ce=R(null,J),At=i(s,ee,ae,ue,pe,Se,ce),or=c(At);return or}}},bo=e=>pi(e),So=()=>gi();function Fo(e){for(var t=1;t<e.length;++t)if(e[t]?.usesDestructor)return!0;return!1}function Mr(e,t,i,s,l,c){var d=t.length;d<2&&K("argTypes array size mismatch! Must at least get return value and receiver (this) types!");var v=t[1]!==null&&i!==null,x=Fo(t),b=Eo(t),A=b&&!c&&!x;b&&!A&&(x=!0);var R=!t[0].isVoid,M=d-2,P=t[0],U=t[1],q=[e,K,s,l,ii,P.fromWireType.bind(P),U?.toWireType.bind(U)];A&&q.push(So,bo);for(var J=2;J<d;++J){var ee=t[J];q.push(ee.toWireType.bind(ee))}var ae=A?"s":x?"d":"n",ue=`${v?"t":"f"}${R?"t":"f"}${c?"t":"f"}${ae}${M}`,pe=Co[ue],Se=pe(...q);return Nr(e,Se)}var Pr=(e,t)=>{for(var i=[],s=0;s<e;s++)i.push($[t+s*4>>>2>>>0]);return i},si=e=>{e=e.trim();let t=e.indexOf("(");return t===-1?e:e.slice(0,t)},oi=[];function $r(e){if(e>>>=0,e>9&&--Ze[e+1]===0){var t=Ze[e];Ze[e]=void 0;var i=oi[e];i&&(oi[e]=void 0,i(t)),Gn.push(e)}}var ai={name:"emscripten::val",fromWireType:e=>{var t=Q.toValue(e);return $r(e),t},toWireType:(e,t)=>Q.toHandle(t),readValueFromPointer:tr},li,ui,Do=(e,t)=>{switch(t){case 4:return function(i){return this.fromWireType(li[i>>>2>>>0])};case 8:return function(i){return this.fromWireType(ui[i>>>3>>>0])};default:throw new TypeError(`invalid float width (${t}): ${e}`)}},ko=(e,t,i)=>{let s=(l,c)=>{let d=0;return{next(){if(d>=l)return{done:!0};let v=d;return d++,{value:c(v),done:!1}},[Symbol.iterator](){return this}}};e[Symbol.iterator]||(e[Symbol.iterator]=function(){let l=this[t]();return s(l,c=>this[i](c))})},To=Object.assign({optional:!0},ai),ht=(e,t,i)=>Rn(e,Ie,t,i),ci=globalThis.TextDecoder?new TextDecoder("utf-16le"):void 0,Ao=(e,t,i)=>{var s=e>>>1,l=zn(St,s,t/2,i);if(l-s>16&&ci)return ci.decode(St.subarray(s>>>0,l>>>0));for(var c="",d=s;d<l;++d){var v=St[d>>>0];c+=String.fromCharCode(v)}return c},_o=(e,t,i)=>{for(var s="",l=e>>>2,c=0;!(c>=t/4);c++){var d=$[l+c>>>0];if(!d&&!i)break;s+=String.fromCodePoint(d)}return s},No=e=>e.length*2,Mo=e=>{for(var t=0,i=0;i<e.length;++i){var s=e.codePointAt(i);s>65535&&i++,t+=4}return t},Po=(e,t,i=2147483647)=>{if(i<2)return 0;i-=2;for(var s=t,l=i<e.length*2?i/2:e.length,c=0;c<l;++c){var d=e.charCodeAt(c);nt[t>>>1>>>0]=d,t+=2}return nt[t>>>1>>>0]=0,t-s},$o=(e,t,i=2147483647)=>{if(t>>>=0,i<4)return 0;for(var s=t,l=s+i-4,c=0;c<e.length;++c){var d=e.codePointAt(c);if(d>65535&&c++,O[t>>>2>>>0]=d,t+=4,t+4>l)break}return O[t>>>2>>>0]=0,t-s},Rr=[],Ro=e=>{var t=Rr.length;return Rr.push(e),t},Ir=(e,t,i)=>{var s=[],l=e(s,i);return s.length&&($[t>>>2>>>0]=Q.toHandle(s)),l},Io={},Oe=e=>{var t=Io[e];return t===void 0?ye(e):t},Bo={"1f0":()=>(e,t)=>{Q.toValue(e)[Oe(t)]()},"1f1":e=>(t,i,s,l)=>{Q.toValue(t)[Oe(i)](e(l))},"1f2":(e,t)=>(i,s,l,c)=>{Q.toValue(i)[Oe(s)](e(c),t(c+8))},"1f3":(e,t,i)=>(s,l,c,d)=>{Q.toValue(s)[Oe(l)](e(d),t(d+8),i(d+16))},"1f4":(e,t,i,s)=>(l,c,d,v)=>{Q.toValue(l)[Oe(c)](e(v),t(v+8),i(v+16),s(v+24))},"1f6":(e,t,i,s,l,c)=>(d,v,x,b)=>{Q.toValue(d)[Oe(v)](e(b),t(b+8),i(b+16),s(b+24),l(b+32),c(b+40))},"1f7":(e,t,i,s,l,c,d)=>(v,x,b,A)=>{Q.toValue(v)[Oe(x)](e(A),t(A+8),i(A+16),s(A+24),l(A+32),c(A+40),d(A+48))},"1t1":(e,t)=>(i,s,l,c)=>Ir(e,l,Q.toValue(i)[Oe(s)](t(c))),"2t1":(e,t)=>(i,s,l,c)=>Ir(e,l,new(Q.toValue(i))(t(c))),"3t1":(e,t)=>(i,s,l,c)=>Ir(e,l,t(c))},Lo=(e,t)=>{var i=it[e];return i===void 0&&K(`${t} has unknown type ${ni(e)}`),i},Oo=(e,t)=>{for(var i=new Array(e),s=0;s<e;++s)i[s]=Lo($[t+s*4>>>2>>>0],`parameter ${s}`);return i},kt=e=>e<-9007199254740992||e>9007199254740992?NaN:Number(e),zo=[0,31,60,91,121,152,182,213,244,274,305,335],Uo=[0,31,59,90,120,151,181,212,243,273,304,334],Ho=e=>e%4===0&&(e%100!==0||e%400===0),Wo=e=>{var t=Ho(e.getFullYear()),i=t?zo:Uo,s=i[e.getMonth()]+e.getDate()-1;return s},Vo=e=>e>=0&&e<=3,fi=()=>Date.now(),Xo=()=>performance.now(),jo=()=>4294901760,qo=e=>{var t=sr.buffer.byteLength,i=(e-t+65535)/65536|0;try{return sr.grow(i),B(),1}catch{}},Br={},Go=()=>g,Tt=()=>{if(!Tt.strings){var e=(globalThis.navigator?.language??"C").replace("-","_")+".UTF-8",t={USER:"web_user",LOGNAME:"web_user",PATH:"/",PWD:"/",HOME:"/home/web_user",LANG:e,_:Go()};for(var i in Br)Br[i]===void 0?delete t[i]:t[i]=Br[i];var s=[];for(var i in t)s.push(`${i}=${t[i]}`);Tt.strings=s}return Tt.strings},Ko=(e,t,i,s)=>{for(var l=0,c=0;c<i;c++){var d=$[t>>>2>>>0],v=$[t+4>>>2>>>0];t+=8;try{var x=u.read(e,te,d,v,s)}catch(b){if(l>0&&b instanceof u.ErrnoError&&(b.errno==6||b.errno==6))break;throw b}if(x<0)return-1;if(l+=x,x<v)break;typeof s<"u"&&(s+=x)}return l},Zo=(e,t,i,s)=>{if(i==1)return u.write(e,te,$[t>>>2>>>0],$[t+4>>>2>>>0],s);for(var l=0,c=0,d=t;c<i;c++,d+=8)l+=$[d+4>>>2>>>0];var v=new Uint8Array(l),x=0;for(c=0;c<i;c++,t+=8){var b=$[t>>>2>>>0],A=$[t+4>>>2>>>0];v.set(Ie.subarray(b>>>0,b+A>>>0),x),x+=A}return u.write(e,v,0,l,s)},dt=Gt;u.createPreloadedFile=(e,t,i,s,l,c,d,v,x,b)=>{$n(e,t,i,s,l,v,x,b).then(c).catch(d)},u.preloadFile=$n,u.staticInit(),(()=>{let e=Yt.prototype;Object.assign(e,{isAliasOf(i){if(!(this instanceof Yt)||!(i instanceof Yt))return!1;var s=this.$$.ptrType.registeredClass,l=this.$$.ptr;i.$$=i.$$;for(var c=i.$$.ptrType.registeredClass,d=i.$$.ptr;s.baseClass;)l=s.upcast(l),s=s.baseClass;for(;c.baseClass;)d=c.upcast(d),c=c.baseClass;return s===c&&l===d},clone(){if(this.$$.ptr||Tr(this),this.$$.preservePointerOnDelete)return this.$$.count.value+=1,this;var i=Dt(Object.create(Object.getPrototypeOf(this),{$$:{value:oo(this.$$)}}));return i.$$.count.value+=1,i.$$.deleteScheduled=!1,i},delete(){this.$$.ptr||Tr(this),this.$$.deleteScheduled&&!this.$$.preservePointerOnDelete&&K("Object already scheduled for deletion"),jn(this),qn(this.$$),this.$$.preservePointerOnDelete||(this.$$.smartPtr=void 0,this.$$.ptr=void 0)},isDeleted(){return!this.$$.ptr},deleteLater(){return this.$$.ptr||Tr(this),this.$$.deleteScheduled&&!this.$$.preservePointerOnDelete&&K("Object already scheduled for deletion"),Qt.push(this),Qt.length,this.$$.deleteScheduled=!0,this}});let t=Symbol.dispose;t&&(e[t]=e.delete)})(),Object.assign(rr.prototype,{getPointee(e){return this.rawGetPointee&&(e=this.rawGetPointee(e)),e},destructor(e){this.rawDestructor?.(e)},readValueFromPointer:tr,fromWireType:mo}),o.noExitRuntime&&o.noExitRuntime,o.print&&(w=o.print),o.printErr&&(E=o.printErr),o.arguments&&o.arguments,o.thisProgram&&(g=o.thisProgram);var vt=o.preInit;if(vt)for(typeof vt=="function"&&(o.preInit=vt=[vt]);vt.length>0;)vt.shift()();var hi,Lr,ir,di,Or,vi,mi,pi,gi,sr,wi;function Qo(e){hi=e.Z,Lr=e.$,ir=e.aa,di=e.ba,Or=e.ca,vi=e.da,mi=e.ea,pi=e.fa,gi=e.ga,sr=e.X,wi=e._}var Yo={q:function(e,t,i){i>>>=0,le.varargs=i;try{var s=le.getStreamFromFD(e);switch(t){case 0:var l=Gt();if(l<0)return-28;for(;u.streams[l];)l++;var c;return c=u.dupStream(s,l),c.fd;case 1:case 2:return 0;case 3:return s.flags;case 4:return l=Gt(),s.flags=s.flags&-289793|l&289792,0;case 12:return l=dt(),nt[l+0>>>1>>>0]=2,0;case 13:case 14:return 0}return-28}catch(d){if(typeof u>"u"||d.name!=="ErrnoError")throw d;return-d.errno}},Q:function(e,t){t>>>=0;try{return le.writeStat(t,u.fstat(e))}catch(i){if(typeof u>"u"||i.name!=="ErrnoError")throw i;return-i.errno}},R:function(e,t,i){i>>>=0,le.varargs=i;try{var s=le.getStreamFromFD(e);switch(t){case 21509:return s.tty?0:-59;case 21505:if(!s.tty)return-59;if(s.tty.ops.ioctl_tcgets){var l=s.tty.ops.ioctl_tcgets(s),c=dt();O[c>>>2>>>0]=l.c_iflag||0,O[c+4>>>2>>>0]=l.c_oflag||0,O[c+8>>>2>>>0]=l.c_cflag||0,O[c+12>>>2>>>0]=l.c_lflag||0;for(var d=0;d<32;d++)te[c+d+17>>>0]=l.c_cc[d]||0;return 0}return 0;case 21510:case 21511:case 21512:return s.tty?0:-59;case 21506:case 21507:case 21508:if(!s.tty)return-59;if(s.tty.ops.ioctl_tcsets){c=dt();var v=O[c>>>2>>>0],x=O[c+4>>>2>>>0],b=O[c+8>>>2>>>0],A=O[c+12>>>2>>>0],R=[];for(d=0;d<32;d++)R.push(te[c+d+17>>>0]);return s.tty.ops.ioctl_tcsets(s.tty,t,{c_iflag:v,c_oflag:x,c_cflag:b,c_lflag:A,c_cc:R})}return 0;case 21519:return s.tty?(c=dt(),O[c>>>2>>>0]=0,0):-59;case 21520:return s.tty?-28:-59;case 21537:case 21531:return c=dt(),u.ioctl(s,t,c);case 21523:if(!s.tty)return-59;if(s.tty.ops.ioctl_tiocgwinsz){var M=s.tty.ops.ioctl_tiocgwinsz(s.tty);c=dt(),nt[c>>>1>>>0]=M[0],nt[c+2>>>1>>>0]=M[1]}return 0;case 21524:return s.tty?0:-59;case 21515:return s.tty?0:-59;default:return-28}}catch(P){if(typeof u>"u"||P.name!=="ErrnoError")throw P;return-P.errno}},P:function(e,t,i,s){t>>>=0,i>>>=0;try{t=le.getStr(t);var l=s&256,c=s&4096;return s&=-6401,t=le.calculateAt(e,t,c),le.writeStat(i,l?u.lstat(t):u.stat(t))}catch(d){if(typeof u>"u"||d.name!=="ErrnoError")throw d;return-d.errno}},B:function(e,t,i,s){t>>>=0,s>>>=0,le.varargs=s;try{t=le.getStr(t),t=le.calculateAt(e,t);var l=s?Gt():0;return i&64&&(l&=~le.currentUmask),u.open(t,i,l).fd}catch(c){if(typeof u>"u"||c.name!=="ErrnoError")throw c;return-c.errno}},H:()=>G(""),E:function(e,t,i,s,l){e>>>=0,t>>>=0,i>>>=0,t=ye(t);let c=s===0n,d=v=>v;if(c){let v=i*8;d=x=>BigInt.asUintN(v,x),l=d(l)}Le(e,{name:t,fromWireType:d,toWireType:(v,x)=>(typeof x=="number"&&(x=BigInt(x)),x),readValueFromPointer:Xn(t,i,!c)})},V:function(e,t,i,s){e>>>=0,t>>>=0,t=ye(t),Le(e,{name:t,fromWireType:function(l){return!!l},toWireType:function(l,c){return c?i:s},readValueFromPointer:function(l){return this.fromWireType(Ie[l>>>0])}})},l:function(e,t,i,s,l,c,d,v,x,b,A,R,M){e>>>=0,t>>>=0,i>>>=0,s>>>=0,l>>>=0,c>>>=0,d>>>=0,v>>>=0,x>>>=0,b>>>=0,A>>>=0,R>>>=0,M>>>=0,A=ye(A),c=st(l,c),v&&=st(d,v),b&&=st(x,b),M=st(R,M);var P=yo(A);ti(P,function(){nr(`Cannot construct ${A} due to unbound types`,[s])}),ot([e,t,i],s?[s]:[],U=>{U=U[0];var q,J;s?(q=U.registeredClass,J=q.instancePrototype):J=Yt.prototype;var ee=Nr(A,function(...At){if(Object.getPrototypeOf(this)!==ae)throw new Ft(`Use \'new\' to construct ${A}`);if(ue.constructor_body===void 0)throw new Ft(`${A} has no accessible constructor`);var or=ue.constructor_body[At.length];if(or===void 0)throw new Ft(`Tried to invoke ctor of ${A} with invalid number of parameters (${At.length}) - expected (${Object.keys(ue.constructor_body).toString()}) parameters instead!`);return or.apply(this,At)}),ae=Object.create(J,{constructor:{value:ee}});ee.prototype=ae;var ue=new ao(A,ee,ae,M,q,c,v,b);ue.baseClass&&(ue.baseClass.__derivedClasses??=[],ue.baseClass.__derivedClasses.push(ue));var pe=new rr(A,ue,!0,!1,!1),Se=new rr(A+"*",ue,!1,!1,!1),ce=new rr(A+" const*",ue,!1,!0,!1);return Zn[e]={pointerType:Se,constPointerType:ce},ri(P,ee),[pe,Se,ce]})},o:function(e,t,i,s,l,c){e>>>=0,i>>>=0,s>>>=0,l>>>=0,c>>>=0;var d=Pr(t,i);l=st(s,l),ot([],[e],v=>{v=v[0];var x=`constructor ${v.name}`;if(v.registeredClass.constructor_body===void 0&&(v.registeredClass.constructor_body=[]),v.registeredClass.constructor_body[t-1]!==void 0)throw new Ft(`Cannot register multiple constructors with identical number of parameters (${t-1}) for class \'${v.name}\'! Overload resolution is currently only performed using the parameter count, not actual type info!`);return v.registeredClass.constructor_body[t-1]=()=>{nr(`Cannot construct ${v.name} due to unbound types`,d)},ot([],d,b=>(b.splice(1,0,null),v.registeredClass.constructor_body[t-1]=Mr(x,b,null,l,c),[])),[]})},a:function(e,t,i,s,l,c,d,v,x){e>>>=0,t>>>=0,s>>>=0,l>>>=0,c>>>=0,d>>>=0;var b=Pr(i,s);t=ye(t),t=si(t),c=st(l,c),ot([],[e],A=>{A=A[0];var R=`${A.name}.${t}`;t.startsWith("@@")&&(t=Symbol[t.substring(2)]),v&&A.registeredClass.pureVirtualFunctions.push(t);function M(){nr(`Cannot call ${R} due to unbound types`,b)}var P=A.registeredClass.instancePrototype,U=P[t];return U===void 0||U.overloadTable===void 0&&U.className!==A.name&&U.argCount===i-2?(M.argCount=i-2,M.className=A.name,P[t]=M):(Jn(P,t,R),P[t].overloadTable[i-2]=M),ot([],b,q=>{var J=Mr(R,q,A,c,d,x);return P[t].overloadTable===void 0?(J.argCount=i-2,P[t]=J):P[t].overloadTable[i-2]=J,[]}),[]})},T:function(e){return e>>>=0,Le(e,ai)},D:function(e,t,i){e>>>=0,t>>>=0,i>>>=0,t=ye(t),Le(e,{name:t,fromWireType:s=>s,toWireType:(s,l)=>l,readValueFromPointer:Do(t,i)})},f:function(e,t,i,s,l,c,d){e>>>=0,i>>>=0,s>>>=0,l>>>=0,c>>>=0;var v=Pr(t,i);e=ye(e),e=si(e),l=st(s,l),ti(e,function(){nr(`Cannot call ${e} due to unbound types`,v)},t-1),ot([],v,x=>{var b=[x[0],null].concat(x.slice(1));return ri(e,Mr(e,b,null,l,c,d),t-1),[]})},k:function(e,t,i,s,l){e>>>=0,t>>>=0,i>>>=0,t=ye(t);let c=s===0,d=x=>x;if(c){var v=32-8*i;d=x=>x<<v>>>v,l=d(l)}Le(e,{name:t,fromWireType:d,toWireType:(x,b)=>b,readValueFromPointer:Xn(t,i,s!==0)})},x:function(e,t,i,s){e>>>=0,t>>>=0,i>>>=0,s>>>=0,i=ye(i),s=ye(s),ot([],[e,t],l=>{let c=l[0];return ko(c.registeredClass.instancePrototype,i,s),[]})},g:function(e,t,i){e>>>=0,i>>>=0;var s=[Int8Array,Uint8Array,Int16Array,Uint16Array,Int32Array,Uint32Array,Float32Array,Float64Array,Uint8ClampedArray,BigInt64Array,BigUint64Array],l=s[t];function c(d){var v=$[d>>>2>>>0],x=$[d+4>>>2>>>0];return new l(te.buffer,x,v)}i=ye(i),Le(e,{name:i,fromWireType:c,readValueFromPointer:c},{ignoreDuplicateRegistrations:!0})},y:function(e,t){e>>>=0,t>>>=0,Le(e,To)},U:function(e,t){e>>>=0,t>>>=0,t=ye(t),Le(e,{name:t,fromWireType(i){var s=$[i>>>2>>>0],l=i+4,c;if(1)c=Hn(l,s,!0);else for(var d;d<s;++d);return ir(i),c},toWireType(i,s){s instanceof ArrayBuffer&&(s=new Uint8Array(s));var l,c=typeof s=="string";c||ArrayBuffer.isView(s)&&s.BYTES_PER_ELEMENT==1||K("Cannot pass non-string to std::string"),c?l=Cr(s):l=s.length;var d=Lr(4+l+1),v=d+4;if($[d>>>2>>>0]=l,c)if(1)ht(s,v,l+1);else for(var x;x<l;++x)var b;else Ie.set(s,v>>>0);return d},readValueFromPointer:tr})},s:function(e,t,i){e>>>=0,t>>>=0,i>>>=0,i=ye(i);var s,l,c;t===2?(s=Ao,l=Po,c=No):(s=_o,l=$o,c=Mo),Le(e,{name:i,fromWireType:d=>{var v=$[d>>>2>>>0],x=s(d+4,v*t,!0);return ir(d),x},toWireType:(d,v)=>{typeof v!="string"&&K(`Cannot pass non-string to C++ string type ${i}`);var x=c(v),b=Lr(4+x+t);return $[b>>>2>>>0]=x/t,l(v,b+4,x+t),b},readValueFromPointer:tr})},W:function(e,t){e>>>=0,t>>>=0,t=ye(t),Le(e,{isVoid:!0,name:t,fromWireType:()=>{},toWireType:()=>{}})},e:function(e,t,i){t>>>=0;var[s,...l]=Oo(e,t),c=l.map(R=>R.readValueFromPointer.bind(R));e--;var d=`${i}${s.isVoid?"f":"t"}${e}`,v=Bo[d],x=s.isVoid?c:[s.toWireType.bind(s),...c],b=v(...x),A=`methodCaller<(${l.map(R=>R.name)}) => ${s.name}>`;return Ro(Nr(A,b))},b:$r,u:function(e){return e>>>=0,e?(e=Oe(e),Q.toHandle(globalThis[e])):Q.toHandle(globalThis)},t:function(e){return e>>>=0,e=Oe(e),Q.toHandle(o[e])},j:function(e,t){return e>>>=0,t>>>=0,e=Q.toValue(e),t=Q.toValue(t),Q.toHandle(e[t])},i:function(e){e>>>=0,e>9&&(Ze[e+1]+=1)},n:function(e,t){return e>>>=0,t>>>=0,e=Q.toValue(e),t=Q.toValue(t),e instanceof t},d:function(e,t,i,s,l){return e>>>=0,t>>>=0,i>>>=0,s>>>=0,l>>>=0,Rr[e](t,i,s,l)},v:function(){return Q.toHandle([])},h:function(e){return e>>>=0,Q.toHandle(Oe(e))},p:function(){return Q.toHandle({})},c:function(e){e>>>=0;var t=Q.toValue(e);ii(t),$r(e)},m:function(e,t,i){e>>>=0,t>>>=0,i>>>=0,e=Q.toValue(e),t=Q.toValue(t),i=Q.toValue(i),e[t]=i},w:function(e){return e>>>=0,e=Q.toValue(e),Q.toHandle(typeof e)},K:function(e,t){e=kt(e),t>>>=0;var i=new Date(e*1e3);if(isNaN(i.getTime()))return 1;O[t>>>2>>>0]=i.getSeconds(),O[t+4>>>2>>>0]=i.getMinutes(),O[t+8>>>2>>>0]=i.getHours(),O[t+12>>>2>>>0]=i.getDate(),O[t+16>>>2>>>0]=i.getMonth(),O[t+20>>>2>>>0]=i.getFullYear()-1900,O[t+24>>>2>>>0]=i.getDay();var s=Wo(i)|0;O[t+28>>>2>>>0]=s,O[t+36>>>2>>>0]=-i.getTimezoneOffset()*60;var l=new Date(i.getFullYear(),0,1),c=new Date(i.getFullYear(),6,1).getTimezoneOffset(),d=l.getTimezoneOffset(),v=(c!=d&&i.getTimezoneOffset()==Math.min(d,c))|0;return O[t+32>>>2>>>0]=v,0},I:function(e,t,i,s,l,c,d){e>>>=0,l=kt(l),c>>>=0,d>>>=0;try{var v=le.getStreamFromFD(s),x=u.mmap(v,e,l,t,i),b=x.ptr;return O[c>>>2>>>0]=x.allocated,$[d>>>2>>>0]=b,0}catch(A){if(typeof u>"u"||A.name!=="ErrnoError")throw A;return-A.errno}},J:function(e,t,i,s,l,c){e>>>=0,t>>>=0,c=kt(c);try{var d=le.getStreamFromFD(l);i&2&&le.doMsync(e,d,t,s,c)}catch(v){if(typeof u>"u"||v.name!=="ErrnoError")throw v;return-v.errno}},L:function(e,t,i,s){e>>>=0,t>>>=0,i>>>=0,s>>>=0;var l=new Date().getFullYear(),c=new Date(l,0,1),d=new Date(l,6,1),v=c.getTimezoneOffset(),x=d.getTimezoneOffset(),b=Math.max(v,x);$[e>>>2>>>0]=b*60,O[t>>>2>>>0]=+(v!=x);var A=P=>{var U=P>=0?"-":"+",q=Math.abs(P),J=String(Math.floor(q/60)).padStart(2,"0"),ee=String(q%60).padStart(2,"0");return`UTC${U}${J}${ee}`},R=A(v),M=A(x);x<v?(ht(R,i,17),ht(M,s,17)):(ht(R,s,17),ht(M,i,17))},S:function(e,t,i){if(t=kt(t),i>>>=0,!Vo(e))return 28;var s;e===0?s=fi():s=Xo();var l=Math.round(s*1e6);return De[i>>>3>>>0]=BigInt(l),0},C:fi,G:function(e){e>>>=0;var t=Ie.length,i=jo();if(e>i)return!1;for(var s=1;s<=4;s*=2){var l=t*(1+.2/s);l=Math.min(l,e+100663296);var c=Math.min(i,Bn(Math.max(e,l),65536)),d=qo(c);if(d)return!0}return!1},N:function(e,t){e>>>=0,t>>>=0;var i=0,s=0;for(var l of Tt()){var c=t+i;$[e+s>>>2>>>0]=c,i+=ht(l,c,1/0)+1,s+=4}return 0},O:function(e,t){e>>>=0,t>>>=0;var i=Tt();$[e>>>2>>>0]=i.length;var s=0;for(var l of i)s+=Cr(l)+1;return $[t>>>2>>>0]=s,0},r:function(e){try{var t=le.getStreamFromFD(e);return u.close(t),0}catch(i){if(typeof u>"u"||i.name!=="ErrnoError")throw i;return i.errno}},z:function(e,t,i,s){t>>>=0,i>>>=0,s>>>=0;try{var l=le.getStreamFromFD(e),c=Ko(l,t,i);return $[s>>>2>>>0]=c,0}catch(d){if(typeof u>"u"||d.name!=="ErrnoError")throw d;return d.errno}},M:function(e,t,i,s){t=kt(t),s>>>=0;try{if(isNaN(t))return 22;var l=le.getStreamFromFD(e);return u.llseek(l,t,i),De[s>>>3>>>0]=BigInt(l.position),l.getdents&&!t&&i===0&&(l.getdents=null),0}catch(c){if(typeof u>"u"||c.name!=="ErrnoError")throw c;return c.errno}},A:function(e,t,i,s){t>>>=0,i>>>=0,s>>>=0;try{var l=le.getStreamFromFD(e),c=Zo(l,t,i);return $[s>>>2>>>0]=c,0}catch(d){if(typeof u>"u"||d.name!=="ErrnoError")throw d;return d.errno}},F:function(e,t){return e>>>=0,t>>>=0,Dr(Ie.subarray(e>>>0,e+t>>>0))}};function Jo(e){var t=l=>c=>l(c)>>>0,i=l=>()=>l()>>>0,s=e;return e={},e.Z=t(s.Z),e.$=t(s.$),e.ba=(l=>(c,d)=>l(c,d)>>>0)(s.ba),e.ca=i(s.ca),e.emscripten_stack_get_base=i(s.emscripten_stack_get_base),e.emscripten_stack_get_free=i(s.emscripten_stack_get_free),e._emscripten_stack_alloc=t(s._emscripten_stack_alloc),e.ga=i(s.ga),Object.setPrototypeOf(e,s),e}function ea(){mi(),_()}var at;return at=await(async function(){function e(c){return at=c.exports,at=Jo(at),Qo(at),B(),at}var t=he(),i=o.instantiateWasm;if(i)return new Promise(c=>{i(t,d=>c(e(d)))});V??=ne();var s=await we(void 0,V,t),l=(function(c){return e(c.instance)})(s);return l})(),await(async function(){ea(),L(),Ne&&await rt();var e=o.setStatus;e&&(e("Running..."),await new Promise(t=>setTimeout(t,1)),setTimeout(e,1,"")),!F&&(z(),o.onRuntimeInitialized?.(),W())})(),o}})();typeof qs=="object"&&typeof Er=="object"?(Er.exports=Pn,Er.exports.default=Pn):typeof define=="function"&&define.amd&&define([],()=>Pn)});var se=Uint8Array,Me=Uint16Array,Kr=Int32Array,ur=new se([0,0,0,0,0,0,0,0,1,1,1,1,2,2,2,2,3,3,3,3,4,4,4,4,5,5,5,5,0,0,0,0]),cr=new se([0,0,0,0,1,1,2,2,3,3,4,4,5,5,6,6,7,7,8,8,9,9,10,10,11,11,12,12,13,13,0,0]),Wr=new se([16,17,18,0,8,7,9,6,10,5,11,4,12,3,13,2,14,1,15]),ki=function(r,n){for(var o=new Me(31),a=0;a<31;++a)o[a]=n+=1<<r[a-1];for(var f=new Kr(o[30]),a=1;a<30;++a)for(var h=o[a];h<o[a+1];++h)f[h]=h-o[a]<<5|a;return{b:o,r:f}},Ti=ki(ur,2),Ai=Ti.b,Vr=Ti.r;Ai[28]=258,Vr[258]=28;var _i=ki(cr,0),aa=_i.b,Ci=_i.r,Xr=new Me(32768);for(Z=0;Z<32768;++Z)je=(Z&43690)>>1|(Z&21845)<<1,je=(je&52428)>>2|(je&13107)<<2,je=(je&61680)>>4|(je&3855)<<4,Xr[Z]=((je&65280)>>8|(je&255)<<8)>>1;var je,Z,Ve=(function(r,n,o){for(var a=r.length,f=0,h=new Me(n);f<a;++f)r[f]&&++h[r[f]-1];var g=new Me(n);for(f=1;f<n;++f)g[f]=g[f-1]+h[f-1]<<1;var y;if(o){y=new Me(1<<n);var C=15-n;for(f=0;f<a;++f)if(r[f])for(var S=f<<4|r[f],m=n-r[f],p=g[r[f]-1]++<<m,w=p|(1<<m)-1;p<=w;++p)y[Xr[p]>>C]=S}else for(y=new Me(a),f=0;f<a;++f)r[f]&&(y[f]=Xr[g[r[f]-1]++]>>15-r[f]);return y}),Ye=new se(288);for(Z=0;Z<144;++Z)Ye[Z]=8;var Z;for(Z=144;Z<256;++Z)Ye[Z]=9;var Z;for(Z=256;Z<280;++Z)Ye[Z]=7;var Z;for(Z=280;Z<288;++Z)Ye[Z]=8;var Z,$t=new se(32);for(Z=0;Z<32;++Z)$t[Z]=5;var Z,la=Ve(Ye,9,0),ua=Ve(Ye,9,1),ca=Ve($t,5,0),fa=Ve($t,5,1),zr=function(r){for(var n=r[0],o=1;o<r.length;++o)r[o]>n&&(n=r[o]);return n},ze=function(r,n,o){var a=n/8|0;return(r[a]|r[a+1]<<8)>>(n&7)&o},Ur=function(r,n){var o=n/8|0;return(r[o]|r[o+1]<<8|r[o+2]<<16)>>(n&7)},Zr=function(r){return(r+7)/8|0},Rt=function(r,n,o){return(n==null||n<0)&&(n=0),(o==null||o>r.length)&&(o=r.length),new se(r.subarray(n,o))};var ha=["unexpected EOF","invalid block type","invalid length/literal","invalid distance","stream finished","no stream handler",,"no callback","invalid UTF-8 data","invalid extra field","date not in range 1980-2099","filename too long","stream finishing","invalid zip data","comment too long"],fe=function(r,n,o){var a=new Error(n||ha[r]);if(a.code=r,Error.captureStackTrace&&Error.captureStackTrace(a,fe),!o)throw a;return a},Ni=function(r,n,o,a){var f=r.length,h=a?a.length:0,g=f*8,y=!o,C=n.i,S=y||C!=2,m=n.f||0,p=n.p||0,w=n.b||0,E=n.l,F=n.d,k=n.m,_=n.n;if(!f||m&&!E)return y?new se(0):o.subarray(0,n.b||0);y&&(o=new se(f*3));var D=function(rt){var Ne=o.length;if(rt>Ne){var ct=new se(Math.max(Ne*2,rt));ct.set(o),o=ct}};do{if(!E){m=ze(r,p,1);var T=ze(r,p+1,3);if(p+=3,T)if(T==1)E=ua,F=fa,k=9,_=5;else if(T==2){var L=ze(r,p,31)+257,z=ze(r,p+10,15)+4,W=L+ze(r,p+5,31)+1;p+=14;for(var G=new se(W),V=new se(19),ne=0;ne<z;++ne)V[Wr[ne]]=ze(r,p+ne*3,7);p+=z*3;for(var me=zr(V),He=(1<<me)-1,xe=Ve(V,me,1),ne=0;ne<W;){var we=xe[ze(r,p,He)];p+=we&15;var N=we>>4;if(N<16)G[ne++]=N;else{var he=0,O=0;for(N==16?(O=3+ze(r,p,3),p+=2,he=G[ne-1]):N==17?(O=3+ze(r,p,7),p+=3):N==18&&(O=11+ze(r,p,127),p+=7);O--;)G[ne++]=he}}var te=G.subarray(0,L),$=G.subarray(L);k=zr(te),_=zr($),E=Ve(te,k,1),F=Ve($,_,1)}else fe(1);else{var N=Zr(p)+4,I=r[N-4]|r[N-3]<<8,B=N+I;if(B>f){C&&fe(0);break}S&&D(w+I),o.set(r.subarray(N,Math.min(B,N+o.length-w)),w),n.b=w+=I,n.p=p=B*8,n.f=m;continue}if(p>g){C&&fe(0);break}}S&&D(w+131072);for(var Ge=(1<<k)-1,Ee=(1<<_)-1,$e=p;;$e=p){var he=E[Ur(r,p)&Ge],Ce=he>>4;if(p+=he&15,p>g){C&&fe(0);break}if(he||fe(2),Ce<256)o[w++]=Ce;else if(Ce==256){$e=p,E=null;break}else{var be=Ce-254;if(Ce>264){var ne=Ce-257,ie=ur[ne];be=ze(r,p,(1<<ie)-1)+Ai[ne],p+=ie}var Re=F[Ur(r,p)&Ee],j=Re>>4;Re||fe(3),p+=Re&15;var $=aa[j];if(j>3){var ie=cr[j];$+=Ur(r,p)&(1<<ie)-1,p+=ie}if(p>g){C&&fe(0);break}S&&D(w+131072);var _e=w+be;if(w<$){var et=h-$,tt=Math.min($,_e);for(et+w<0&&fe(3);w<tt;++w)o[w]=a[et+w]}for(;w<_e;++w)o[w]=o[w-$]}}n.l=E,n.p=$e,n.b=w,n.f=m,E&&(m=1,n.m=k,n.d=F,n.n=_)}while(!m&&(S||w<o.length));return w!=o.length&&y?Rt(o,0,w):o.subarray(0,w)},qe=function(r,n,o){o<<=n&7;var a=n/8|0;r[a]|=o,r[a+1]|=o>>8},Nt=function(r,n,o){o<<=n&7;var a=n/8|0;r[a]|=o,r[a+1]|=o>>8,r[a+2]|=o>>16},Hr=function(r,n){for(var o=[],a=0;a<r.length;++a)r[a]&&o.push({s:a,f:r[a]});var f=o.length,h=o.slice();if(f<=1){var g=f&&o[0].s,y=new se(g+1);return y[g]=1,{t:y,l:1}}o.sort(function(L,z){return L.f-z.f}),o.push({s:-1,f:25001});var C=o[0],S=o[1],m=0,p=1,w=2;for(o[0]={s:-1,f:C.f+S.f,l:C,r:S};p!=f-1;)C=o[o[m].f<o[w].f?m++:w++],S=o[m!=p&&o[m].f<o[w].f?m++:w++],o[p++]={s:-1,f:C.f+S.f,l:C,r:S};for(var E=h[0].s,a=1;a<f;++a)h[a].s>E&&(E=h[a].s);var F=new Me(E+1),k=jr(o[p-1],F,0);if(k>n){var a=0,_=0,D=k-n,T=1<<D;for(h.sort(function(z,W){return F[W.s]-F[z.s]||z.f-W.f});a<f;++a){var N=h[a].s;if(F[N]>n)_+=T-(1<<k-F[N]),F[N]=n;else break}for(_>>=D;_>0;){var I=h[a].s;F[I]<n?_-=1<<n-F[I]++-1:++a}for(;a>=0&&_;--a){var B=h[a].s;F[B]==n&&(--F[B],++_)}k=n}return{t:new se(F),l:k}},jr=function(r,n,o){return r.s==-1?Math.max(jr(r.l,n,o+1),jr(r.r,n,o+1)):n[r.s]=o},bi=function(r){for(var n=r.length;n&&!r[--n];);for(var o=new Me(++n),a=0,f=r[0],h=1,g=function(C){o[a++]=C},y=1;y<=n;++y)if(r[y]==f&&y!=n)++h;else{if(!f&&h>2){for(;h>138;h-=138)g(32754);h>2&&(g(h>10?h-11<<5|28690:h-3<<5|12305),h=0)}else if(h>3){for(g(f),--h;h>6;h-=6)g(8304);h>2&&(g(h-3<<5|8208),h=0)}for(;h--;)g(f);h=1,f=r[y]}return{c:o.subarray(0,a),n}},Mt=function(r,n){for(var o=0,a=0;a<n.length;++a)o+=r[a]*n[a];return o},Mi=function(r,n,o){var a=o.length,f=Zr(n+2);r[f]=a,r[f+1]=a>>8,r[f+2]=r[f]^255,r[f+3]=r[f+1]^255;for(var h=0;h<a;++h)r[f+h+4]=o[h];return(f+4+a)*8},Si=function(r,n,o,a,f,h,g,y,C,S,m){qe(n,m++,o),++f[256];for(var p=Hr(f,15),w=p.t,E=p.l,F=Hr(h,15),k=F.t,_=F.l,D=bi(w),T=D.c,N=D.n,I=bi(k),B=I.c,L=I.n,z=new Me(19),W=0;W<T.length;++W)++z[T[W]&31];for(var W=0;W<B.length;++W)++z[B[W]&31];for(var G=Hr(z,7),V=G.t,ne=G.l,me=19;me>4&&!V[Wr[me-1]];--me);var He=S+5<<3,xe=Mt(f,Ye)+Mt(h,$t)+g,we=Mt(f,w)+Mt(h,k)+g+14+3*me+Mt(z,V)+2*z[16]+3*z[17]+7*z[18];if(C>=0&&He<=xe&&He<=we)return Mi(n,m,r.subarray(C,C+S));var he,O,te,$;if(qe(n,m,1+(we<xe)),m+=2,we<xe){he=Ve(w,E,0),O=w,te=Ve(k,_,0),$=k;var Ge=Ve(V,ne,0);qe(n,m,N-257),qe(n,m+5,L-1),qe(n,m+10,me-4),m+=14;for(var W=0;W<me;++W)qe(n,m+3*W,V[Wr[W]]);m+=3*me;for(var Ee=[T,B],$e=0;$e<2;++$e)for(var Ce=Ee[$e],W=0;W<Ce.length;++W){var be=Ce[W]&31;qe(n,m,Ge[be]),m+=V[be],be>15&&(qe(n,m,Ce[W]>>5&127),m+=Ce[W]>>12)}}else he=la,O=Ye,te=ca,$=$t;for(var W=0;W<y;++W){var ie=a[W];if(ie>255){var be=ie>>18&31;Nt(n,m,he[be+257]),m+=O[be+257],be>7&&(qe(n,m,ie>>23&31),m+=ur[be]);var Re=ie&31;Nt(n,m,te[Re]),m+=$[Re],Re>3&&(Nt(n,m,ie>>5&8191),m+=cr[Re])}else Nt(n,m,he[ie]),m+=O[ie]}return Nt(n,m,he[256]),m+O[256]},da=new Kr([65540,131080,131088,131104,262176,1048704,1048832,2114560,2117632]),va=new se(0),ma=function(r,n,o,a,f,h){var g=h.z==null?r.length:h.z,y=new se(a+g+5*(1+Math.ceil(g/7e3))+f),C=y.subarray(a,y.length-f),S=h.l,m=(h.r||0)&7,p=h.w||0;if(n){m&&(C[0]=h.r>>3);for(var w=da[n-1],E=w>>13,F=w&8191,k=(1<<o)-1,_=h.p||new Me(32768),D=h.h||new Me(k+1),T=Math.ceil(o/3),N=2*T,I=function(bt){return(r[bt]^r[bt+1]<<T^r[bt+2]<<N)&k},B=new Kr(25e3),L=new Me(288),z=new Me(32),W=0,G=0,V=h.i||0,ne=0,me=p;V+2<g;++V){var He=I(V),xe=V&32767,we=D[He];if(_[xe]=we,D[He]=xe,p<=V){var he=g-V;if((W>7e3||ne>24576)&&(he>423||!S)){m=Si(r,C,0,B,L,z,G,ne,me,V-me,m),ne=W=G=0,me=V;for(var O=0;O<286;++O)L[O]=0;for(var O=0;O<30;++O)z[O]=0}var te=2,$=0,Ge=F,Ee=xe-we&32767;if(he>2&&He==I(V-Ee))for(var $e=Math.min(E,he)-1,Ce=Math.min(32767,V),be=Math.min(258,he);Ee<=Ce&&--Ge&&xe!=we;){if(r[V+te]==r[V+te-Ee]){for(var ie=0;ie<be&&r[V+ie]==r[V+ie-Ee];++ie);if(ie>te){if(te=ie,$=Ee,ie>$e)break;for(var Re=Math.min(Ee,ie-2),j=0,O=0;O<Re;++O){var _e=V-Ee+O&32767,et=_[_e],tt=_e-et&32767;tt>j&&(j=tt,we=_e)}}}xe=we,we=_[xe],Ee+=xe-we&32767}if($){B[ne++]=268435456|Vr[te]<<18|Ci[$];var rt=Vr[te]&31,Ne=Ci[$]&31;G+=ur[rt]+cr[Ne],++L[257+rt],++z[Ne],p=V+te,++W}else B[ne++]=r[V],++L[r[V]]}}for(V=Math.max(V,p);V<g;++V)B[ne++]=r[V],++L[r[V]];m=Si(r,C,S,B,L,z,G,ne,me,V-me,m),S||(h.r=m&7|C[m/8|0]<<3,m-=7,h.h=D,h.p=_,h.i=V)}else{for(var ct=Math.max(g,p+S),V=p;V<ct;V+=65535){var Ct=V+65535;Ct>=g&&(C[m/8|0]=S,Ct=g),m=Mi(C,m+1,r.subarray(V,Ct))}h.i=g}return Rt(y,0,a+Zr(m)+f)},pa=(function(){for(var r=new Int32Array(256),n=0;n<256;++n){for(var o=n,a=9;--a;)o=(o&1&&-306674912)^o>>>1;r[n]=o}return r})(),ga=function(){var r=-1;return{p:function(n){for(var o=r,a=0;a<n.length;++a)o=pa[o&255^n[a]]^o>>>8;r=o},d:function(){return~r}}};var wa=function(r,n,o,a,f){if(!f&&(f={l:1},n.dictionary)){var h=n.dictionary.subarray(-32768),g=new se(h.length+r.length);g.set(h),g.set(r,h.length),r=g,f.w=h.length}return ma(r,n.level==null?6:n.level,n.mem==null?f.l?Math.ceil(Math.max(8,Math.min(13,Math.log(r.length)))*1.5):20:12+n.mem,o,a,f)},Qr=function(r,n){var o={};for(var a in r)o[a]=r[a];for(var a in n)o[a]=n[a];return o};var We=function(r,n){return r[n]|r[n+1]<<8},Be=function(r,n){return(r[n]|r[n+1]<<8|r[n+2]<<16|r[n+3]<<24)>>>0},Pt=function(r,n){return Be(r,n)+Be(r,n+4)*4294967296},de=function(r,n,o){for(;o;++n)r[n]=o,o>>>=8},Qe=function(r,n,o){for(;o;++n)o-=r[n]=o%256,o/=256};var ya=function(r){(r[0]!=31||r[1]!=139||r[2]!=8)&&fe(6,"invalid gzip data");var n=r[3],o=10;n&4&&(o+=(r[10]|r[11]<<8)+2);for(var a=(n>>3&1)+(n>>4&1);a>0;a-=!r[o++]);return o+(n&2)},xa=function(r){var n=r.length;return(r[n-4]|r[n-3]<<8|r[n-2]<<16|r[n-1]<<24)>>>0};function Ea(r,n){return wa(r,n||{},0,0)}function Ca(r,n){return Ni(r,{i:2},n&&n.out,n&&n.dictionary)}function Pi(r,n){var o=ya(r),a=r.length-o-8,f=xa(r);return(a<0||f>a*1032)&&fe(6,"invalid gzip data"),Ni(r.subarray(o,-8),{i:2},n&&n.out||new se(f),n&&n.dictionary)}var $i=function(r,n,o,a){for(var f in r){var h=r[f],g=n+f,y=a;Array.isArray(h)&&(y=Qr(a,h[1]),h=h[0]),ArrayBuffer.isView(h)?o[g]=[h,y]:(o[g+="/"]=[new se(0),y],$i(h,g,o,a))}},Fi=typeof TextEncoder<"u"&&new TextEncoder,qr=typeof TextDecoder<"u"&&new TextDecoder,ba=0;try{qr.decode(va,{stream:!0}),ba=1}catch{}var Sa=function(r){for(var n="",o=0;;){var a=r[o++],f=(a>127)+(a>223)+(a>239);if(o+f>r.length)return{s:n,r:Rt(r,o-1)};f?f==3?(a=((a&15)<<18|(r[o++]&63)<<12|(r[o++]&63)<<6|r[o++]&63)-65536,n+=String.fromCharCode(55296|a>>10,56320|a&1023)):f&1?n+=String.fromCharCode((a&31)<<6|r[o++]&63):n+=String.fromCharCode((a&15)<<12|(r[o++]&63)<<6|r[o++]&63):n+=String.fromCharCode(a)}};function ar(r,n){if(n){for(var o=new se(r.length),a=0;a<r.length;++a)o[a]=r.charCodeAt(a);return o}if(Fi)return Fi.encode(r);for(var f=r.length,h=new se(r.length+(r.length>>1)),g=0,y=function(m){h[g++]=m},a=0;a<f;++a){if(g+5>h.length){var C=new se(g+8+(f-a<<1));C.set(h),h=C}var S=r.charCodeAt(a);S<128||n?y(S):S<2048?(y(192|S>>6),y(128|S&63)):S>55295&&S<57344?(S=65536+((S&1023)<<10)|r.charCodeAt(++a)&1023,y(240|S>>18),y(128|S>>12&63),y(128|S>>6&63),y(128|S&63)):(y(224|S>>12),y(128|S>>6&63),y(128|S&63))}return Rt(h,0,g)}function lr(r,n){if(n){for(var o="",a=0;a<r.length;a+=16384)o+=String.fromCharCode.apply(null,r.subarray(a,a+16384));return o}else{if(qr)return qr.decode(r);var f=Sa(r),h=f.s,o=f.r;return o.length&&fe(8),h}}var Fa=function(r,n){return n+30+We(r,n+26)+We(r,n+28)},Da=function(r,n,o){return n?lr(r):o?o(r):lr(r,!0)},ka=function(r){return new Date((r>>25)+1980,(r>>21&15)-1,r>>16&31,r>>11&31,r>>5&63,(r&31)<<1)},Ta=function(r,n,o){var a=We(r,n+28),f=We(r,n+30),h=Da(r.subarray(n+46,n+46+a),We(r,n+8)&2048,o),g=n+46+a,y=Aa(r,g,f,Be(r,n+20),Be(r,n+24),Be(r,n+42)),C=y[0],S=y[1],m=y[2];return[We(r,n+10),ka(Be(r,n+12)),C,S,h,g+f+We(r,n+32),Be(r,n+38),m]},Aa=function(r,n,o,a,f,h){var g=a==4294967295,y=f==4294967295,C=h==4294967295,S=n+o,m=g+y+C;if(m){for(;n+4<S;n+=4+We(r,n+2))if(We(r,n)==1)return[g?Pt(r,n+4+8*y):a,y?Pt(r,n+4):f,C?Pt(r,n+4+8*(y+g)):h,1]}return[a,f,h,0]},Ri=function(r){var n=0;if(r)for(var o in r){var a=r[o].length;n+=a+4}return n>65535&&fe(9),n},Gr=function(r,n,o){return Math.max(r,n,o)>4294967295?o<0?20:28:0},Di=function(r,n,o,a,f,h,g,y){var C=a.length,S=y&&y.length,m=o.extra,p=o.size;m&&m[1]&&fe(9),de(r,n,g>=0?33639248:67324752),n+=4,g>=0&&(r[n++]=20,r[n++]=o.os),r[n]=20,n+=2,r[n++]=o.flag<<1|(h<0&&8),r[n++]=f&&8,r[n++]=o.compression,r[n++]=o.compression>>8;var w=new Date(o.mtime==null?Date.now():o.mtime),E=w.getFullYear()-1980;if((E<0||E>119)&&fe(10),de(r,n,E<<25|w.getMonth()+1<<21|w.getDate()<<16|w.getHours()<<11|w.getMinutes()<<5|w.getSeconds()>>1),n+=4,h>=0){var F=Gr(p,h,g);if(F){var k=new se(F-4);m=Qr(m||{},{1:k}),Qe(k,0,p),Qe(k,8,h),g>=0&&(Qe(k,16,g),g=4294967295),p=h=4294967295}de(r,n,o.crc),de(r,n+4,h),de(r,n+8,p)}de(r,n+12,C),de(r,n+14,Ri(m)),n+=16,g>=0&&(de(r,n,S),de(r,n+6,o.attrs),de(r,n+10,g),n+=14),r.set(a,n),n+=C;for(var _ in m){var D=m[_],T=D.length;de(r,n,+_),de(r,n+2,T),r.set(D,n+4),n+=4+T}return S&&(r.set(y,n),n+=S),n},_a=function(r,n){return r>65535||n>4294967295?98:22},Na=function(r,n,o,a,f,h){(a>65535||h>4294967295)&&(de(r,n,101075792),r[n+4]=44,r[n+12]=r[n+14]=45,Qe(r,n+24,a),Qe(r,n+32,a),Qe(r,n+40,f),Qe(r,n+48,h),de(r,n+56,117853008),Qe(r,n+64,n+o),r[n+72]=1,a=65535,f=h=4294967295,n+=76),de(r,n,101010256),de(r,n+8,a),de(r,n+10,a),de(r,n+12,f),de(r,n+16,h)};function Ii(r,n){n||(n={});var o=Object.create(null),a=[];$i(r,"",o,n);var f=0,h=0;for(var g in o){var y=o[g],C=y[0],S=y[1],m=S.level==0?0:8,p=ar(g),w=p.length,E=S.comment,F=E&&ar(E),k=F?F.length:0,_=Ri(S.extra);w>65535&&fe(11),k>65535&&fe(15);var D=m?Ea(C,S):C,T=D.length,N=ga();N.p(C),a.push(Qr(S,{size:C.length,crc:N.d(),c:D,f:p,m:F,u:w!=g.length||F&&E.length!=k,o:f,compression:m}));var I=30+w+_+Gr(C.length,T,-1)+T;h+=I+46+w+_+Gr(C.length,T,f)+k,f+=I}for(var B=new se(h+_a(a.length,f)),L=f,z=h-f,W=0;W<a.length;++W){var p=a[W];B.set(p.c,Di(B,p.o,p,p.f,p.u,p.c.length,-1)),f=Di(B,f,p,p.f,p.u,p.c.length,p.o,p.m)}return Na(B,f,0,a.length,z,L),B}function Bi(r,n){for(var o=Object.create(null),a=r.length,f=a-22;Be(r,f)!=101010256;--f)(f<0||a-f>65558)&&fe(13);var h=We(r,f+8),g=Be(r,f+16);if(Be(r,f-20)==117853008){var y=Pt(r,f-12);Be(r,y)==101075792&&(h=Be(r,y+32),g=Pt(r,y+48))}if(!h)return o;for(var C=n&&n.filter,S=n&&n.filenameDecoder,m=0;m<h;++m){var p=Ta(r,g,S),w=p[0],E=p[1],F=p[2],k=p[3],_=p[4],D=p[5],T=p[6],N=p[7],I=Fa(r,N);g=D,(g>a||I+F>a||w==8&&k>F*1032)&&fe(13),(!C||C({name:_,compression:w,mtime:E,attrs:T,size:F,originalSize:k}))&&(w?w==8?o[_]=Ca(r.subarray(I,I+F),{out:new se(k)}):fe(14,"unknown compression type "+w):o[_]=Rt(r,I,I+F))}return o}function It(r,n,o=!1){if(!n||n.length>18e4)throw Error("结构为空或超长");let a;try{if(a=r.get_mol(n,JSON.stringify({sanitize:!0,removeHs:!0})),!a||!a.is_valid())throw Error("无法解析化学结构");if(a.get_num_atoms()>600)throw Error("结构超过 600 个原子");let f=a.get_inchi();if(!f||!f.startsWith("InChI=1S/"))throw Error("无法生成标准 InChI");let h=r.get_inchikey_for_inchi(f);if(!h)throw Error("无法生成完整结构标识符");let g=a.get_smiles(),y=JSON.parse(a.get_descriptors()),C=(m,p=3)=>Number.isFinite(m)?Number(m.toFixed(p)):void 0,S={key:h,inchi:f,smiles:g,formula:f.split("/")[1],mw:C(y.amw),mass:C(y.exactmw,6),logp:C(y.CrippenClogP),tpsa:C(y.tpsa),hbd:y.NumHBD,hba:y.NumHBA,rot:y.NumRotatableBonds,rings:y.NumRings,heavy:y.NumHeavyAtoms,unspecified:y.NumUnspecifiedAtomStereoCenters,source:"RDKit "+r.version()+" 本地结构计算"};if(o){let m=a.get_svg_with_highlights(JSON.stringify({width:460,height:265,clearBackground:!1,bondLineWidth:2.5,padding:.06,addStereoAnnotation:!1}));if(!m.includes("<svg")||/<script|foreignObject|on[a-z]+=|href\\s*=/i.test(m.replaceAll("version=","")))throw Error("结构图格式无效");S.svg=m.slice(m.indexOf("<svg")).replaceAll("#000000","#162F50")}return S}finally{a?.delete()}}var Yr={auto:"自动识别",name:"中文名 / 英文名",cas:"CAS 号",cid:"PubChem CID",chembl:"ChEMBL ID",chebi:"ChEBI ID",key:"InChIKey",smiles:"SMILES",inchi:"InChI",mol:"MolBlock"},Ma=["confirmed","related","ambiguous","conflict","unmatched","invalid"],Jr=/^[A-Z]{14}-[A-Z]{10}-[A-Z]$/,Pa=/^CHEMBL[1-9]\\d{0,10}$/,Oi=/^\\d{2,7}-\\d{2}-\\d$/,zi=r=>String(r??"").normalize("NFKC").replace(/[‐‑‒–−]/g,"-").trim(),fr=r=>zi(r).replace(/\\s+/g," ").toLowerCase();function $a(r){let n=r.replaceAll("-","");return Oi.test(r)&&n.slice(0,-1).split("").reverse().reduce((o,a,f)=>o+Number(a)*(f+1),0)%10===Number(n.at(-1))}function Ra(r,n="auto"){let o=zi(r);if(!o||o.length>4096||/[\\u0000-\\u001f]/.test(o))throw Error("请输入一个有效标识，长度不超过 4096。");if(!Object.hasOwn(Yr,n))throw Error("输入类型无效");n==="auto"&&(/^(pubchem\\s*)?cid[\\s:]*\\d+$/i.test(o)||/^\\d+$/.test(o)?n="cid":/^chembl[\\s:]*\\d+$/i.test(o)?n="chembl":/^chebi[\\s:]*\\d+$/i.test(o)?n="chebi":/^cas[\\s:]/i.test(o)||Oi.test(o)?n="cas":/^inchikey[\\s=:]/i.test(o)||Jr.test(o.toUpperCase())?n="key":/^InChI=/.test(o)?n="inchi":/^smiles[\\s:]/i.test(o)?n="smiles":n="name");let a=o;if(n==="cid"){if(a=o.replace(/^(pubchem\\s*)?cid[\\s:]*/i,""),!/^[1-9]\\d{0,10}$/.test(a))throw Error("请检查 PubChem CID 数字。")}else if(n==="chembl"||n==="chebi"){let f=o.replace(n==="chembl"?/^chembl[\\s:]*/i:/^chebi[\\s:]*/i,"");if(!/^[1-9]\\d{0,10}$/.test(f))throw Error("请检查数据库编号。");a=(n==="chembl"?"CHEMBL":"CHEBI:")+f}else if(n==="cas"){if(a=o.replace(/^cas(?:\\s*rn)?[\\s:]*/i,""),!$a(a))throw Error("CAS 格式或校验位有误，请核对原文。")}else if(n==="key"){if(a=o.replace(/^inchikey[\\s=:]*/i,"").toUpperCase(),!Jr.test(a))throw Error("需要完整的 InChIKey，不能仅凭前 14 位确认结构。")}else if(n==="smiles")a=o.replace(/^smiles[\\s:]*/i,"");else if(n==="inchi"&&!o.startsWith("InChI="))throw Error("InChI 应以 InChI= 开头。");return{kind:n,value:a}}var Ia=r=>!!r&&r.length<=4096&&!/\\s/.test(r)&&/^(?:Br|Cl|[BCNOFPSI]|[cnospb]|\\[)/.test(r)&&/^[A-Za-z@0-9+\\\\/%=#$.:*()[\\]\\-]+$/.test(r)&&(/[\\[\\]=#@()]|[cnos]\\d/i.test(r)||/^(?:Br|Cl|[BCNOFPSI]|[cnospb]|[0-9./\\\\-])+$/.test(r));var hr=r=>[...new Set(r.filter(n=>n!=null&&n!==""))],dr=r=>r?.key||r?.chembl||(r?.cid?"CID"+r.cid:""),Ba=r=>[r.zh,r.name,...r.aliases||[],r.iupac],La=["cid","key","chembl","cas","chebi","smiles","inchi"];function Ui(r,n){let o=new Map,a=new Map,f=[],h=(p,w,E)=>{let F=p.get(w);F?F.includes(E)||F.push(E):p.set(w,[E])};for(let p of r){for(let E of La)p[E]&&h(o,E+":"+p[E],p);p.altSmiles&&h(o,"smiles:"+p.altSmiles,p);for(let E of p.extraCas||[])h(o,"cas:"+E,p);p.parent&&p.parent!==p.key&&h(a,p.parent,p);let w=hr(Ba(p).map(fr));for(let E of w)h(o,"name:"+E,p);f.push([p,[...w.slice(0,8),...["cid","cas","chembl","chebi","key"].map(E=>fr(p[E]))].filter(Boolean)])}let g=(p,w)=>o.get(p+":"+(p==="name"?fr(w):w))||[];function y(p){let w=p.parent||p.key;return[...g("key",w),...a.get(w)||[]].filter(E=>E.key!==p.key)}function C(p){let w=fr(p);if(!w||w.length>90)return[];let E=[[],[],[],[]];for(let[F,k]of f){let _=k.findIndex(D=>D.startsWith(w));_>=0?E[k[_]===w?0:_<2?1:2].push(F):w.length>1&&E[3].length<8&&k.some(D=>D.includes(w))&&E[3].push(F)}return E.flat().slice(0,7)}async function S(p){let{input:w,row:E=1,kind:F="auto",issue:k,molblock:_}=p,D,T,N=I=>({row:E,input:w,kind:D?.kind||F,status:"invalid",issue:k,reason:I,match:null,candidates:[]});if(k&&!(k==="structure"&&_))return N({empty:"空白输入",formula:"公式单元格，请先粘贴为值",date:"疑似被表格转换为日期",error:"单元格含错误",structure:"缺少可解析的结构"}[k]||"请检查输入");if(F==="auto"&&typeof w=="string"&&/\\s+\\|\\s+/.test(w)){let I=w.split(/\\s+\\|\\s+/);if(I.length>5)return N("每行最多核对 5 个标识。");let B=await Promise.all(I.map(W=>S({row:E,input:W}))),L=hr(B.flatMap(W=>W.candidates)),z=L.filter(W=>B.every(G=>G.candidates.some(V=>dr(V)===dr(W))));return z.length===1?{...Li(E,w,"auto",z,"多项标识指向同一条目")}:B.some(W=>!W.candidates.length)?{row:E,input:w,kind:F,status:"unmatched",reason:"至少有一个标识未核实，请拆行检查。",match:null,candidates:L}:{row:E,input:w,kind:F,status:z.length?"ambiguous":"conflict",reason:z.length?"交集仍有多个候选":"同一行的标识指向不同结构，已暂停关联活性。",match:null,candidates:z.length?z:L}}try{if(_&&F!=="mol"){let L=It(await n(),_),z=await S({row:E,input:w,kind:F}),W=g("key",L.key);if(z.match?.key===L.key)return{...z,reason:"SDF 结构与标识符一致 · "+z.reason};if(!z.candidates.length&&z.computed?.key===L.key)return z;let G=!!(z.computed||z.candidates.length)&&!z.candidates.some(V=>V.key===L.key);return{row:E,input:w,kind:F,match:null,status:G?"conflict":"unmatched",reason:G?"SDF 结构与附带标识冲突，已暂停关联活性。":"SDF 结构和附带标识尚未同时核实。",candidates:hr([...W,...z.candidates])}}D=Ra(w,F);let I=g(D.kind,D.value);if(D.kind==="cas"&&I.some(L=>L.extraCas?.includes(D.value)))return{row:E,input:w,kind:D.kind,status:"ambiguous",match:null,candidates:I,reason:"仅在补充来源找到关联 CAS，需核实形态和结构。"};let B=Yr[D.kind]+"精确匹配";if(!I.length&&(["smiles","mol","inchi"].includes(D.kind)||F==="auto"&&D.kind==="name"&&Ia(D.value))){if(D.kind==="name"&&(D.kind="smiles"),D.kind==="smiles"&&/\\s/.test(D.value))return N("SMILES 不能含尾随名称或空格。");let L=await n(),z;if(D.kind==="inchi"){if(z=L.get_inchikey_for_inchi(D.value),!Jr.test(z))return N("InChI 无法转为完整 InChIKey。")}else T=It(L,_||D.value),z=T.key;I=g("key",z),B="由 "+Yr[D.kind]+" 生成的完整 InChIKey 一致"}return I.length?Li(E,w,D.kind,I,B):{row:E,input:w,kind:D.kind,match:null,candidates:[],status:"unmatched",computed:T,reason:T?"结构可解析，尚无对应数据库条目。":"本地索引未命中，可核对拼写或按需联网。"}}catch(I){return N(I.message||"无法核对")}}async function m(p){if(!Array.isArray(p)||!p.length||p.length>1e4)throw Error("一次可核对 1 至 10,000 行。");let w=new Map,E=[];for(let F of p){let k=JSON.stringify([F.input,F.kind,F.issue]);if(!F.molblock&&w.has(k))E.push({...w.get(k),row:F.row});else{let _=await S(F);E.push(_),F.molblock||w.set(k,_)}}return E}return{lookup:S,find:g,resolve:m,suggest:C,related:y}}function Li(r,n,o,a,f){let h=[...new Map(a.map(y=>[dr(y),y])).values()],g=h.length===1?h[0]:null;return{row:r,input:n,kind:o,match:g,candidates:h,status:g?g.parent&&g.parent!==g.key?"related":"confirmed":"ambiguous",reason:g?f:f+"，有多个候选，请核实具体形态。"}}function Hi(r,n){let o=new Set(r.map(a=>a.match?.chembl).filter(Boolean));return Object.fromEntries([...o].filter(a=>Pa.test(a)&&n[a]).map(a=>[a,n[a]]))}function Wi(r){let n=new Set,o=Object.fromEntries(Ma.map(f=>[f,0])),a=0;for(let f of r)if(o[f.status]++,f.match){let h=dr(f.match);n.has(h)&&a++,n.add(h)}return{...o,unique:n.size,duplicates:a,total:r.length}}var Vi=["PubChem · https://pubchem.ncbi.nlm.nih.gov/","ChEBI 258 · https://www.ebi.ac.uk/chebi/","UniChem · https://www.ebi.ac.uk/unichem/","ChEMBL 37 · https://www.ebi.ac.uk/chembl/ · CC BY-SA 3.0","RDKit.js 2026.09.3 · 本地结构与描述符"];var Ds=Ei(xs(),1);var Rl=[["key",["inchikey","standardinchikey","pubchemiupacinchikey","pubcheminchikey"]],["inchi",["inchi","standardinchi","pubchemiupacinchi","pubcheminchi"]],["smiles",["isomericsmiles","pubchemisomericsmiles","pubchemsmiles"]],["cid",["cid","pubchemcid","pubchemcompoundcid","pubchemid"]],["chembl",["chembl","chemblid","moleculechemblid"]],["chebi",["chebi","chebiid"]],["cas",["cas","casrn","casnumber","casregistrynumber","cas号"]]],Il=r=>r.trim().toLowerCase().replace(/[\\s_-]/g,"");var zt=r=>{throw new Error("ChemLens · "+r)},Ut="结构或标识符";function Es(r){let n=[],o=r.replace(/\\r\\n?/g,`\n`),a=0,f=o.split(/^\\${4}[ \\t]*(?:\\n|$)/gm,10002);f.length>10001&&zt("每次最多导入 10000 条 SDF 记录。");for(let h of f){if(!h.trim())continue;n.length>=1e4&&zt("每次最多导入 10000 条 SDF 记录。");let g=n.length+1;h.length>2*1024*1024&&zt("第 "+g+" 条 SDF 记录过大，请先去除大段附加说明。");let y=/^M  END[ \\t]*(?:\\n|$)/m.exec(h),C=y?h.slice(0,y.index+y[0].length):"";if(!C||C.length>18e4||!/V(?:2|3)000[ \\t]*$/m.test(C)){n.push({row:g,input:"SDF #"+g,kind:"mol",issue:"structure"});continue}let S=new Map,m=h.slice(C.length).split(/^>[ \\t]*(?:\\([^)\\n]*\\)[ \\t]*)?<([^>\\n]{1,160})>[^\\n]*\\n/gm);for(let F=1;F+1<m.length;F+=2){let k=Il(m[F]),_=m[F+1].trim();_&&(S.has(k)||S.set(k,new Set),S.get(k).add(_))}let p="",w="",E="";for(let[F,k]of Rl){let _=new Set;for(let D of k)for(let T of S.get(D)||[])_.add(T);if(_.size){p=[..._][0],w=F,(_.size>1||/[\\n\\r]/.test(p))&&(E="structure");break}}w||(w="mol",p=C.split(`\n`,1)[0].trim()||"SDF #"+g),a+=p.length,(p.length>32767||a>4*1024*1024)&&zt("SDF 标识符过长，请检查数据字段。"),n.push({row:g,input:p,kind:w,issue:E,...E?{}:{molblock:C}})}return n.length||zt("没有可读取的 SDF 记录。"),n}var xr=1024*1024,Et=32767,Fn=256,Bl=1e4,H=r=>{throw Error("ChemLens · "+r)},Dn=r=>String(r??"").normalize("NFKC").trim().toLowerCase().replace(/[\\s._-]/g,""),ks=new Map(Object.entries({auto:["id","input","query","identifier","compound","compounds","molecule","chemical","drug","compound identifier","compound id","chemical id","输入","原始输入","待查化合物","化合物","化合物或编号","化合物标识符","化合物编号","查询值","编号","标识符"],name:["name","compound name","molecule name","chemical name","alias","drug name","iupac name","中文名","中文名称","化合物名","化合物名称","英文名","英文名称","名称","标准名称","药物名称","别名","化学名","化学名称","分子名","分子名称"],cid:["cid","pubchem","pubchem id","pubchem cid","pubchem compound cid","pubchem编号"],cas:["cas","cas no.","cas rn","cas registry number","cas number","cas号","cas编号","cas登录号","cas#","cas登记号"],key:["inchi key","standard inchi key","pubchem iupac inchi key"],inchi:["inchi","standard inchi","pubchem iupac inchi"],smiles:["smiles","isomeric smiles","canonical smiles","pubchem smiles","pubchem isomeric smiles","异构smiles","结构smiles"],chembl:["chembl","chembl id","chembl编号","molecule chembl id","chembl molecule id"],chebi:["chebi","chebi id","chebi编号"]}).flatMap(([r,n])=>n.map(o=>[Dn(o),r]))),Cs=r=>ks.get(Dn(r))||"auto";function yn(r){let n=String(r??"").trim();return n?/^\\d{2,7}-\\d{2}-\\d$/.test(n)?"":/^[=+@]|^-(?:[=+@-]|\\d+\\s*[+*/]|[a-z_]+\\s*\\()/i.test(n)?"formula":/^#(?:N\\/A|REF!|DIV\\/0!|NAME\\?|VALUE!|NUM!|NULL!)$/i.test(n)||/[\\x00-\\x08\\x0b\\x0c\\x0e-\\x1f]/.test(n)?"error":/^(?:\\d{4}[-/.年]\\d{1,2}[-/.月]\\d{1,2}日?|\\d{1,2}[-/.]\\d{1,2}[-/.]\\d{2,4})(?:[ t]\\d{1,2}:\\d{2}.*)?$/i.test(n)?"date":"":"empty"}function Ll(r,n,o){let a=[],f="",h=!1,g=!1,y=1;function C(){(a.length===Fn||f.length>Et)&&H("列数超过 256 或单元格超过 32767 个字符。"),a.push({value:f}),f="",g=!1}function S(){C(),o(y++,a),a=[]}for(let m=0;m<r.length;m++){let p=r[m];h?p!==\'"\'?f+=p:r[m+1]===\'"\'?(f+=\'"\',m++):(h=!1,g=!0):p===n?C():p==="\\r"||p===`\n`?(p==="\\r"&&r[m+1]===`\n`&&m++,S()):g||p===\'"\'&&f.length?H("第 "+y+" 行的双引号位置有误。"):p===\'"\'?h=!0:f+=p,f.length>Et&&H("单元格超过 32767 个字符。")}h&&H("文本表格含未闭合的引号。"),(f||g||a.length)&&S()}function Sn(r){try{return new TextDecoder("utf-8",{fatal:!0}).decode(r)}catch{H("无法解码，请另存为 UTF-8 或标准 XLSX。")}}function Ht(r,n,o,a){r||H("XLSX 缺少必要的工作簿或工作表。");let f=new Ds.SaxesParser,h=0,g=y=>y.slice(y.indexOf(":")+1);f.on("doctype",()=>H("XLSX 不允许 XML 文档类型声明。")),f.on("error",()=>H("XLSX 内部 XML 格式错误。")),f.on("opentag",({name:y,attributes:C})=>{++h>64&&H("XLSX 内部 XML 嵌套过深。"),n(g(y),C)}),f.on("closetag",({name:y})=>{h--,o?.(g(y))}),a&&(f.on("text",a),f.on("cdata",a)),f.write(Sn(r)).close()}function Ol(r){let n=0,o=0,a=0,f=new Set;try{let h=Bi(r,{filter({name:g,size:y,originalSize:C,compression:S}){return++a>2048&&H("XLSX 压缩包条目过多。"),/^xl\\/(?:workbook\\.xml|_rels\\/workbook\\.xml\\.rels|styles\\.xml|sharedStrings\\.xml|worksheets\\/[\\w.-]+\\.xml)$/.test(g)?((!Number.isSafeInteger(C)||C<0||!Number.isSafeInteger(y)||y<0||![0,8].includes(S))&&H("XLSX 内部文件大小或压缩方式异常。"),n+=C,o+=y,(n>48*xr||o>r.length||!S&&y!==C||f.has(g))&&H("XLSX 内部文件超过 48 MiB、大小异常或有重名文件。"),f.add(g),!0):!1}});return Object.values(h).reduce((g,y)=>g+y.length,0)!==n&&H("XLSX 实际解压大小不一致。"),h}catch(h){if(h.message.startsWith("ChemLens"))throw h;H("无法打开 XLSX，请使用未加密的有效 .xlsx 文件。")}}var Ts=r=>r.replace(/_x([\\da-f]{4})_/gi,(n,o)=>String.fromCharCode(parseInt(o,16)));function zl(r){let n=[];if(!r)return n;let o="",a=!1,f=!1;return Ht(r,h=>{h==="si"&&(o=""),h==="rPh"&&(f=!0),h==="t"&&!f&&(a=!0)},h=>{h==="si"&&((n.length>=5e5||o.length>Et)&&H("XLSX 共享字符串超限。"),n.push(Ts(o))),h==="rPh"&&(f=!1),h==="t"&&(a=!1)},h=>{a&&(o+=h)}),n}function Ul(r){let n=new Map,o=[];if(!r)return o;let a=!1;return Ht(r,(f,h)=>{if(f==="numFmt"){h.formatCode?.length>1024&&H("XLSX 单元格格式过长。");let g=(h.formatCode||"").replace(/"[^"]*"|\\\\.|\\[[^\\]]*\\]/g,"");n.set(+h.numFmtId,/[ymdhs]/i.test(g)||/\\[[hms]+\\]/i.test(h.formatCode||""))}if(f==="cellXfs"&&(a=!0),a&&f==="xf"){let g=+h.numFmtId;o.push(n.get(g)??(g>=14&&g<=22||g>=27&&g<=36||g>=45&&g<=47||g>=50&&g<=58))}},f=>{f==="cellXfs"&&(a=!1)}),o}function Hl(r,n,o,a){let f=Ol(r),h=[],g=new Map;Ht(f["xl/workbook.xml"],(D,T)=>{D==="sheet"&&h.push({name:T.name,hidden:["hidden","veryHidden"].includes(T.state),rel:T["r:id"]??T[Object.keys(T).find(N=>N.endsWith(":id"))]})});let y=h.filter(D=>!D.hidden);(!y.length||y.some(D=>!D.name||D.name.length>31)||new Set(y.map(D=>D.name.toLowerCase())).size!==y.length)&&H("需要名称有效且唯一的可见工作表。");let C=n?y.find(D=>D.name===n):y[0];a?.(y.map(D=>D.name),h.length-y.length,C?.name),C||H("未找到所选工作表，请核对表名。"),Ht(f["xl/_rels/workbook.xml.rels"],(D,T)=>{D==="Relationship"&&T.TargetMode!=="External"&&T.Target&&T.Type?.endsWith("/worksheet")&&(g.has(T.Id)&&H("工作表引用重复。"),g.set(T.Id,T.Target.startsWith("/")?T.Target.slice(1):"xl/"+T.Target.replace(/^\\.\\//,"")))}),/^xl\\/worksheets\\/[\\w.-]+\\.xml$/.test(g.get(C.rel))||H("所选页面不是可读取的工作表。");let S=zl(f["xl/sharedStrings.xml"]),m=Ul(f["xl/styles.xml"]),p=0,w,E,F,k,_=!1;return Ht(f[g.get(C.rel)],(D,T)=>{if(D==="row"){let N=T.r===void 0?p+1:+T.r;(!Number.isInteger(N)||N<=p||w||N>1048576)&&H("工作表行号重复或无效。"),p=N,w=[]}else if(D==="c"&&w){if(E=w.length,T.r){let N=/^([A-Z]{1,3})(\\d+)$/.exec(T.r);(!N||+N[2]!==p)&&H("单元格地址无效。"),E=0;for(let I of N[1])E=E*26+I.charCodeAt(0)-64;E--}(F||E>=Fn||w[E])&&H("工作表列数超过 256 或存在重复单元格。"),F={type:T.t||"n",style:+T.s||0,value:""}}else F&&(D==="rPh"&&(_=!0),D==="f"&&(F.formula="",k="formula"),(D==="v"||D==="t"&&!_)&&(k="value"))},D=>{if(D==="row"&&w&&(o(p,w),w=null),D==="rPh"&&(_=!1),["t","v","f"].includes(D)&&(k=void 0),D!=="c"||!F)return;let{value:T,type:N,style:I,formula:B}=F,L="";B!==void 0?(L="formula",T="="+B):N==="s"?((!/^\\d+$/.test(T)||S[+T]===void 0)&&H("共享字符串索引无效。"),T=S[+T]):N==="inlineStr"||N==="str"?T=Ts(T):["n","d"].includes(N)?T&&(N==="d"||m[I])?L="date":T&&I!==0&&m[I]===void 0&&(L="error"):L="error",T.length>Et&&H("单元格超过 32767 个字符。"),w[E]={value:T,issue:L},F=void 0},D=>{k&&F&&(F[k]+=D,F[k].length>Et&&H("单元格超过 32767 个字符。"))}),C.name}function As(r,{format:n,sheet:o,idColumn:a,headerless:f=!1}={},h=!1){let g=r instanceof ArrayBuffer?new Uint8Array(r):r;(!(g instanceof Uint8Array)||!g.length||g.length>12*xr)&&H("请选择 12 MiB 以内的非空文件。"),n=String(n||"").toLowerCase().replace(/^\\./,""),["xlsx","csv","tsv","sdf"].includes(n)||H("请选择 CSV、TSV、XLSX 或 SDF 文件。");for(let k of[o,a])k!=null&&typeof k!="string"&&H("工作表与列名须使用文本。");if(o&&n!=="xlsx"&&H("仅 XLSX 可指定工作表。"),f&&!["csv","tsv"].includes(n)&&H("无表头模式仅限 CSV 和 TSV。"),n==="sdf"){a&&a!==Ut&&H("SDF 由结构或标识符自动识别。");let k={format:n,headers:[Ut],sheet:"",visibleSheets:[],hiddenSheets:0,idColumns:[{header:Ut,kind:"auto"}],canAutoSelect:!0,columnCount:1},_=Sn(g);if(h)return k;let D=Es(_);for(let T of D)T.kind!=="mol"&&(T.issue||=yn(T.input));return{...k,idColumn:Ut,columnKind:"auto",rows:D}}let y=f?1:2,C=[],S=Symbol("headers"),m={format:n,sheet:"",visibleSheets:[],hiddenSheets:0},p,w,E=0;function F(k,_){if(!m.headers){(k!==1||_.every(L=>!L?.value?.trim()))&&H("第一行需要表头或有效输入。"),!f&&_.some(L=>L?.issue||yn(L?.value)==="formula"||L?.value?.length>160)&&H("请使用 160 字符以内的纯文本表头。");let N=Array.from(_,(L,z)=>f?"第 "+(z+1)+" 列":L?.value?.trim()||""),I=N.filter(L=>ks.has(Dn(L))).map(L=>({header:L,kind:Cs(L)}));if(f&&N.length===1&&I.push({header:N[0],kind:"auto"}),Object.assign(m,{headers:N,idColumns:I,canAutoSelect:I.length===1,columnCount:N.length}),h)throw S;let B=a?.trim()||(m.canAutoSelect?I[0].header:"");if(!B&&I.length>1&&H("识别到多个化合物列，请选择一列。"),(!B||!N.includes(B))&&H("未找到化合物列，请指定有效表头或使用“化合物”列。"),N.indexOf(B)!==N.lastIndexOf(B)&&H("所选列名重复，请修改表头后重试。"),p=N.indexOf(B),w=Cs(B),!f)return}if(!_.some(N=>N?.value||N?.issue))return;k-y>=Bl&&H("每次最多处理 10000 行数据，请拆分表格。"),_.length>m.headers.length&&_.slice(m.headers.length).some(N=>N?.value||N?.issue)&&H("第 "+k+" 行多出非空列，请检查表头、分隔符及含逗号的名称是否已加双引号。");let D=_[p],T=D?.value||"";for(E+=T.length,E>4*xr&&H("输入列的文本过长，请拆分表格。");C.length<k-y;)C.push({row:C.length+y,input:"",issue:"empty",kind:w});C.push({row:k,input:T,issue:D?.issue||yn(T),kind:w})}try{n==="xlsx"?Hl(g,o,F,(k,_,D)=>Object.assign(m,{sheet:D,visibleSheets:k,hiddenSheets:_})):Ll(Sn(g),n==="csv"?",":"	",F)}catch(k){if(k!==S)throw k}return(!m.headers||!h&&!C.length)&&H("表格缺少表头或有效数据行。"),h?m:{...m,idColumn:m.headers[p],columnKind:w,rows:C}}var _s=(r,n)=>As(r,n),Ns=(r,n)=>As(r,n,!0),kn="http://schemas.openxmlformats.org/spreadsheetml/2006/main",Tn="http://schemas.openxmlformats.org/officeDocument/2006/relationships",xn="application/vnd.openxmlformats-officedocument.spreadsheetml.",Wt=r=>ar(\'<?xml version="1.0" encoding="UTF-8" standalone="yes"?>\'+r),An=r=>r.replaceAll("&","&amp;").replaceAll("<","&lt;").replaceAll(">","&gt;").replaceAll(\'"\',"&quot;"),En=r=>Wt(\'<Relationships xmlns="http://schemas.openxmlformats.org/package/2006/relationships">\'+r.map(([n,o],a)=>\'<Relationship Id="rId\'+(a+1)+\'" Type="\'+Tn+"/"+n+\'" Target="\'+An(o)+\'"\'+(n==="hyperlink"?\' TargetMode="External"\':"")+"/>").join("")+"</Relationships>");function Cn(r){let n="";for(let o=r+1;o>0;o=Math.floor((o-1)/26))n=String.fromCharCode(65+(o-1)%26)+n;return n}var bs=[["213F56"],["FFFFFF","<b/>"],["096956","<b/>"],["905400","<b/>"],["A33443","<b/>"],["1152AA","<u/>"],["124864","<b/>"],["175D91","<b/>"]],Ss=["0F5075","F1F8FC","D8F4E9","FFF0C9","FFE4E7","DBF1F5","E3F0FF"],Fs=[[0,0],[1,2],[0,3],[2,4,0,"center"],[3,5,0,"center"],[4,6,0,"center"],[0,0,49],[5,0],[5,3],[6,7],[7,8,0,"center"],[6,0,10,"right"]],Wl=\'<styleSheet xmlns="\'+kn+\'"><fonts count="\'+bs.length+\'">\'+bs.map(([r,n=""])=>"<font>"+n+\'<sz val="11"/><color rgb="FF\'+r+\'"/><name val="Microsoft YaHei"/></font>\').join("")+\'</fonts><fills count="\'+(Ss.length+2)+\'"><fill><patternFill patternType="none"/></fill><fill><patternFill patternType="gray125"/></fill>\'+Ss.map(r=>\'<fill><patternFill patternType="solid"><fgColor rgb="FF\'+r+\'"/><bgColor indexed="64"/></patternFill></fill>\').join("")+\'</fills><borders count="1"><border><left/><right/><top/><bottom/><diagonal/></border></borders><cellStyleXfs count="1"><xf numFmtId="0" fontId="0" fillId="0" borderId="0"/></cellStyleXfs><cellXfs count="\'+Fs.length+\'">\'+Fs.map(([r,n,o=0,a="general"])=>\'<xf numFmtId="\'+o+\'" fontId="\'+r+\'" fillId="\'+n+\'" borderId="0" xfId="0" applyFill="1" applyNumberFormat="1" applyFont="1" applyAlignment="1"><alignment horizontal="\'+a+\'" vertical="center" wrapText="1"/></xf>\').join("")+\'</cellXfs><cellStyles count="1"><cellStyle name="Normal" xfId="0" builtinId="0"/></cellStyles></styleSheet>\',Vl=new Map([["已确认",3],["关联形式",10],["待确认",4],["未匹配",4],["需检查",5],["信息冲突",5],["部分返回",4],["未查询",4],["未映射",4],["映射冲突",5],["查询失败",5]]);function Xl(r){return An(r.replace(/_x([\\da-f]{4})_/gi,"_x005F_x$1_").replace(/[\\x00-\\x08\\x0b\\x0c\\x0e-\\x1f\\ufffe\\uffff]/g,n=>"_x"+n.charCodeAt(0).toString(16).padStart(4,"0")+"_")).replaceAll("\\r","&#13;")}var bn=r=>r.replace(/[^\\x00-\\x7f]/g,"xx").length,jl=/^https:\\/\\/(?:www\\.ebi\\.ac\\.uk|pubchem\\.ncbi\\.nlm\\.nih\\.gov|pubmed\\.ncbi\\.nlm\\.nih\\.gov|www\\.uniprot\\.org|doi\\.org|creativecommons\\.org)\\/[^\\\\\\s\\x00-\\x1f]*$/i;function ql(r=[]){return r.map(([n,o,a],f)=>((!/^[A-Z]+\\d+(?::[A-Z]+\\d+)?$/.test(n)||!Number.isFinite(o)||o<=0||!/^[0-9A-F]{6}$/.test(a))&&H("数据条配置无效。"),\'<conditionalFormatting sqref="\'+n+\'"><cfRule type="dataBar" priority="\'+(f+1)+\'"><dataBar minLength="0" maxLength="100" showValue="1"><cfvo type="num" val="0"/><cfvo type="num" val="\'+o+\'"/><color rgb="FF\'+a+\'"/></dataBar></cfRule></conditionalFormatting>\')).join("")}function Gl(r,n,o,a){let f=r[0]?.length;(!f||f>Fn||r.length>1048576)&&H("工作表行列数无效。"),(a.cells+=r.length*f)>62e4&&H("导出明细过多，请分批处理。");let h="A1:"+Cn(f-1)+r.length,g=r[0].map((w,E)=>Math.min(90,Math.max(n.widths?.[E]||13,bn(w)+5)));if(!n.widths)for(let w of r.slice(1,150))w.forEach((E,F)=>g[F]=Math.max(g[F],Math.min(54,bn(String(E??""))+4)));let y=r[0].map((w,E)=>Cn(E)),C=r[0].map(w=>["状态","需复核项","证据范围"].includes(w)),S=[],m=[];for(let[w,E]of r.entries()){E.length>f&&H("数据超过表头列数。");let F="",k=w?23:32;for(let _=0;_<f;_++){let D=E[_]??"",T=String(D),N=y[_]+(w+1);T.length>Et&&H("第 "+(w+1)+" 行的单元格超过 32767 个字符。");let I=w?w%2?0:2:1;w&&C[_]&&T&&(I=Vl.get(T)??I),w&&_===0&&n.labelColumn&&(I=9),w&&n.percentCells?.includes(N)&&(I=11);let B=w&&T&&n.link?.(E,_,w);B&&typeof B=="string"&&(jl.test(B)&&B.length<1900?(o.push(["hyperlink",B]),m.push(\'<hyperlink ref="\'+N+\'" r:id="rId\'+o.length+\'"/>\'),I=w%2?7:8):/^#\\d\\d [\\u4e00-\\u9fff]+$/.test(B)&&(m.push(\'<hyperlink ref="\'+N+\'" location="&apos;\'+B.slice(1)+\'&apos;!A1"/>\'),I=w%2?7:8)),w&&(k=Math.max(k,Math.min(78,Math.ceil(bn(T)/Math.max(6,g[_]-2))*17+5))),F+=\'<c r="\'+N+\'" s="\'+I+\'"\',Number.isFinite(D)?F+="><v>"+D+"</v></c>":T?F+=\' t="inlineStr"><is><t xml:space="preserve">\'+Xl(T)+"</t></is></c>":F+="/>"}((a.chars+=F.length)>44*xr||m.length>64e3)&&H("表格输出体积超限，请分批处理。"),S.push(\'<row r="\'+(w+1)+\'" ht="\'+k+\'" customHeight="1">\'+F+"</row>")}let p=Math.min(n.freeze||0,f-1);return Wt(\'<worksheet xmlns="\'+kn+\'" xmlns:r="\'+Tn+\'"><sheetPr><tabColor rgb="FF\'+(n.color||"0D90A0")+\'"/></sheetPr><dimension ref="\'+h+\'"/><sheetViews><sheetView showGridLines="0" workbookViewId="0"><pane \'+(p?\'xSplit="\'+p+\'" \':"")+\'ySplit="1" topLeftCell="\'+Cn(p)+\'2" activePane="\'+(p?"bottomRight":"bottomLeft")+\'" state="frozen"/></sheetView></sheetViews><sheetFormatPr defaultRowHeight="23"/><cols>\'+g.map((w,E)=>\'<col min="\'+(E+1)+\'" max="\'+(E+1)+\'" width="\'+w+\'" customWidth="1"\'+(n.textColumns?.includes(E)?\' style="6"\':"")+"/>").join("")+"</cols><sheetData>"+S.join("")+"</sheetData>"+(n.filter===!1?"":\'<autoFilter ref="\'+h+\'"/>\')+ql(n.bars)+(m.length?"<hyperlinks>"+m.join("")+"</hyperlinks>":"")+\'<pageMargins left="0.35" right="0.35" top="0.55" bottom="0.55" header="0.25" footer="0.25"/><pageSetup orientation="landscape"/></worksheet>\')}function _n(r){r.length||H("缺少输出工作表。");let n={"_rels/.rels":En([["officeDocument","xl/workbook.xml"]]),"xl/styles.xml":Wt(Wl)},o={cells:0,chars:0},a=new Set,f=[],h=[],g=[];for(let[C,{name:S,rows:m}]of r.entries()){(!S||S.length>31||/[:\\\\/?*[\\]\\x00-\\x1f]|^\'|\'$/.test(S)||a.has(S.toLowerCase()))&&H("工作表名称重复或无效。"),a.add(S.toLowerCase());let p=C+1,w="worksheets/sheet"+p+".xml";f.push(\'<sheet name="\'+An(S)+\'" sheetId="\'+p+\'" r:id="rId\'+p+\'"/>\'),h.push(["worksheet",w]),g.push(\'<Override PartName="/xl/\'+w+\'" ContentType="\'+xn+\'worksheet+xml"/>\');let E=[];n["xl/"+w]=Gl(m,r[C],E,o),E.length&&(n["xl/worksheets/_rels/sheet"+p+".xml.rels"]=En(E))}n["xl/workbook.xml"]=Wt(\'<workbook xmlns="\'+kn+\'" xmlns:r="\'+Tn+\'"><bookViews><workbookView/></bookViews><sheets>\'+f.join("")+"</sheets></workbook>"),n["xl/_rels/workbook.xml.rels"]=En([...h,["styles","styles.xml"]]),n["[Content_Types].xml"]=Wt(\'<Types xmlns="http://schemas.openxmlformats.org/package/2006/content-types"><Default Extension="rels" ContentType="application/vnd.openxmlformats-package.relationships+xml"/><Default Extension="xml" ContentType="application/xml"/><Override PartName="/xl/workbook.xml" ContentType="\'+xn+\'sheet.main+xml"/><Override PartName="/xl/styles.xml" ContentType="\'+xn+\'styles+xml"/>\'+g.join("")+"</Types>");let y=Ii(n,{level:4,mtime:new Date(2e3,0,1)});return typeof Buffer>"u"?y:Buffer.from(y.buffer,y.byteOffset,y.byteLength)}var Ps={confirmed:"已确认",related:"关联形式",ambiguous:"待确认",conflict:"信息冲突",unmatched:"未匹配",invalid:"需检查"},Ms={formula:"请复制原始值并粘贴为纯文本。公式及缓存值均未作为编号。",date:"请回到原始文件检查日期自动转换，重新导入文本格式的编号。",error:"请核对错误值、控制字符或非文本单元格。",structure:"请核对 SDF 结构、属性冲突或重复字段。",empty:"请补充这一行的输入。",ambiguous:"请用完整结构标识符、盐型或权威编号区分候选。",conflict:"请核对名称、编号、立体化学和水合状态。",unmatched:"请检查拼写和数据库覆盖范围。未命中不表示该化合物不存在。",invalid:"请核对格式，每行只放一个标识符。",related:"请确认形态。母体与关联形式的活性记录按各自编号分开。"},Kl={auto:"混合识别",name:"名称",key:"InChIKey",inchi:"InChI",smiles:"SMILES",mol:"SDF 结构",cas:"CAS",cid:"PubChem CID",chebi:"ChEBI",chembl:"ChEMBL"},Ae=["01 查询概览","02 身份核对","03 理化性质","04 靶点汇总","05 活性明细","06 待复核项","07 数据来源"],$s=["原行号","原始输入","状态","中文名","英文名","分子式","CAS 号","PubChem CID","ChEMBL ID","ChEBI ID","形态","匹配依据","重复输入首行","同一身份首行","证据范围","测量记录数","完整 InChIKey","SMILES","InChI","IUPAC 名称","母体 InChIKey","候选数","输入类型","身份来源"],Rs=["首次原行号","化合物","分子式","分子量 (g/mol)","精确质量 (Da)","LogP","TPSA (Å²)","氢键供体","氢键受体","可旋转键","形式电荷","形态","完整 InChIKey","PubChem CID","ChEMBL ID","性质来源"],Is=["ChEMBL ID","化合物","靶点","基因符号","靶点物种","靶点类型","靶点 ID","UniProt","突变","实验类型","细胞系","标准指标","实验物种","变体编号","测量记录数","实验数","文献记录数","疑似重复数","证据范围"],Bs=["ChEMBL ID","化合物","测量 ID","靶点","靶点物种","标准指标","关系符","标准值","标准上限","标准单位","标准文本","原始指标","原始关系符","原始值","原始上限","原始单位","原始文本","pChEMBL","活性注释","有效性注释","疑似重复","实验 ID","实验类型","实验描述","实验物种","细胞系","作用方式","突变","靶点 ID","靶点类型","UniProt","基因符号","靶点映射置信分","文献 ID","PMID","DOI","年份","数据库","来源编号","证据范围","数据版本","数据日期","变体编号","靶点组分编号"],Ls=["原行号","原始输入","需复核项","原因","复核建议","候选序号","候选中文名","候选英文名","形态","分子式","CAS 号","PubChem CID","ChEMBL ID","完整 InChIKey","候选来源"],Nn=r=>r!==""&&r!=null,Pe=r=>Array.isArray(r)?r.join(" | "):r??"",Mn=r=>r.zh||r.name||r.key||r.chembl||r.cid||"",Os=r=>/^CHEMBL[1-9]\\d*$/.test(r||""),zs=r=>[1,!0,"1","true","Y"].includes(r),Zl=r=>Nn(r)?zs(r)?"是":[0,!1,"0","false","N"].includes(r)?"否":Pe(r):"",qt=r=>Nn(r)?String(r):"",Vt=()=>new Set,Ql=r=>{if(r>1e4)throw Error("ChemLens · 单次最多导出 10000 行输入，请分批处理。")},jt=r=>{if(typeof r!="string"||!/^[-+]?(?:\\d+\\.?\\d*|\\.\\d+)(?:e[-+]?\\d+)?$/i.test(r)||r.replace(/\\D/g,"").length>15)return r;let n=Number(r);return Number.isFinite(n)&&(n!==0||!/[1-9]/.test(r.split(/[eE]/)[0]))?n:r},Us=(r,n)=>{if(!Nn(n))return"";let o=String(n);if(r==="PubChem CID"&&/^\\d+$/.test(o))return"https://pubchem.ncbi.nlm.nih.gov/compound/"+o;if(r==="ChEBI ID"&&/^CHEBI:\\d+$/i.test(o))return"https://www.ebi.ac.uk/chebi/"+o;if(r==="测量 ID"&&/^\\d+$/.test(o))return"https://www.ebi.ac.uk/chembl/api/data/activity.json?activity_id="+o;let a={"ChEMBL ID":"compound","靶点 ID":"target","文献 ID":"document","实验 ID":"assay"}[r];return a&&Os(o)?"https://www.ebi.ac.uk/chembl/explore/"+a+"/"+o:r==="PMID"&&/^[1-9]\\d*$/.test(o)?"https://pubmed.ncbi.nlm.nih.gov/"+o+"/":r==="DOI"&&/^10\\.\\d{4,9}\\/[^\\s\\\\]+$/.test(o)?"https://doi.org/"+o.replace(/[#?]/g,encodeURIComponent):r==="UniProt"&&/^[A-Z0-9]{6,10}(-\\d+)?$/.test(o)?"https://www.uniprot.org/uniprotkb/"+o+"/entry":""},Xt=r=>(n,o)=>Us(r[o],n[o]),Yl=(r,n)=>r.key?"key:"+r.key:r.inchi?"inchi:"+r.inchi:r.cid?"cid:"+r.cid:r.chembl?"chembl:"+r.chembl:r.chebi?"chebi:"+r.chebi:"row:"+n,Jl=r=>["confirmed","related"].includes(r.status)&&r.match&&!r.issue;function eu(r,n,o){if(!n)return{scope:"未映射",rows:[],note:"无确切 ChEMBL 分子编号。"};if(o)return{scope:"映射冲突",rows:[],note:"不同身份指向相同 ChEMBL 编号，请核对结构。未计入测量。"};if(!r||!Array.isArray(r.rows))return{scope:"未查询",rows:[],note:r?.note||"本次未提供该分子的活性数据。"};let a=r.rows.filter(C=>C?.chembl===n),f=r.rows.length-a.length,h=!!r.partial||f>0||Number(r.total)>a.length,g=r.error?"查询失败":h?"部分返回":a.length?"已返回":r.total===0?"未检出":"待核实",y=[r.note,r.metadataPartial&&!r.note&&"部分关联信息未取回。",f&&"剔除 "+f+" 条缺少精确分子编号或编号不一致的测量。"].filter(Boolean).join(" ");return{...r,rows:a,scope:g,note:y}}var Hs=r=>r.rows.length||(["未检出","已返回"].includes(r.scope)?0:"");function Ws({rows:r=[],activities:n={}}){Ql(r.length);let o=[$s],a=[],f=new Map,h=new Map,g=new Map,y=new Map,C={},S=0;for(let m of r){let p=Jl(m)?m.match:null,w=m.kind==="mol"?"":String(m.input??"").trim(),E=w&&h.get(w);w&&!E&&h.set(w,m.row),E&&S++;let F=p||["invalid","ambiguous","conflict","unmatched"].includes(m.status)?m.status:"invalid";C[F]=(C[F]||0)+1;let k=p&&Yl(p,m.row),_=p&&f.get(k)?.row;p&&!_&&f.set(k,{row:m.row,c:p});let D=p&&Os(p.chembl)?p.chembl:"";D&&(g.has(D)||g.set(D,new Set),g.get(D).add(k)),a.push({r:m,c:p,status:F,cid:D,same:_,inputFirst:E})}for(let{r:m,c:p,status:w,cid:E,same:F,inputFirst:k}of a){E&&!y.has(E)&&y.set(E,{c:p,...eu(n?.[E],E,g.get(E).size>1)});let _=y.get(E);o.push([m.row,m.input,Ps[w],p?.zh,p?.name,p?.formula,Pe(p?.cas),qt(p?.cid),p?.chembl,p?.chebi,p?.form,m.reason,k,F,_?.scope??(p?"未映射":""),_?Hs(_):"",p?.key,p?.smiles,p?.inchi,p?.iupac,p?.parent,m.candidates?.length??(p?1:0),Kl[m.kind]||m.kind,Pe(p?.source)])}return{checked:a,audit:o,entities:f,evidence:y,tally:C,repeats:S}}function tu(r){let n=[Bs],o=[Is],a=new Map,f=Vt(),h=Vt(),g=Vt(),y=0;for(let[C,S]of r){S.scope==="部分返回"&&y++;for(let m of S.rows){if(n.length>12e3)throw Error("ChemLens · 活性记录超过 12000 条，请按分子分批导出。");let p=Mn(S.c);n.push([C,p,qt(m.id),m.target,m.organism,m.standardType,m.relation,jt(m.value),jt(m.upperValue),m.unit,m.textValue,m.rawType,m.rawRelation,m.rawValue,m.rawUpperValue,m.rawUnit,m.rawTextValue,jt(m.pchembl),m.comment,m.validity,Zl(m.duplicate),m.assay,m.assayType,m.description,m.assayOrganism,m.cell,m.actionType,m.mutation,m.targetId,m.targetType,Pe(m.uniprot),Pe(m.gene),jt(m.confidence),m.doc,qt(m.pmid),m.doi,m.year,Pe(m.source),m.srcId,S.scope,S.version,S.date,m.variantAccession,Pe(m.componentAccessions)]),m.assay&&g.add(m.assay);let w=m.doc||m.pmid||m.doi;if(w&&h.add(w),!m.targetId&&!m.target)continue;let E=[C,p,m.target,Pe(m.gene),m.organism,m.targetType,m.targetId,Pe(m.uniprot),m.mutation,m.assayType,m.cell,m.standardType,m.assayOrganism,m.variantAccession],F=JSON.stringify(E);a.has(F)||a.set(F,{fields:E,n:0,d:0,assays:Vt(),docs:Vt(),scope:S.scope});let k=a.get(F);k.n++,zs(m.duplicate)&&k.d++,m.assay&&k.assays.add(m.assay),w&&k.docs.add(w),m.targetId&&f.add(m.targetId)}}for(let C of a.values())o.push([...C.fields,C.n,C.assays.size,C.docs.size,C.d,C.scope]);return{activities:n,targets:o,nPartial:y,knownTargets:f,knownDocs:h,assays:g}}function ru(r,n){let o=[Ls];for(let{r:a,c:f,status:h,same:g,cid:y}of r){let C=[a.row,a.input];if(g&&o.push([...C,"身份重复","首次出现于第 "+g+" 行","原始输入逐行保留，同一分子编号的测量只列一次。"]),n.get(y)?.scope==="映射冲突"&&o.push([...C,"映射冲突",y,"请核对被测化合物编号及完整 InChIKey。"]),h==="confirmed")continue;let S=[...C,Ps[h],a.reason,Ms[a.issue]||Ms[h]],m=a.candidates?.length?a.candidates:f?[f]:[];m.length||o.push(S);for(let[p,w]of m.entries()){if(o.length>2e4)throw Error("ChemLens · 待复核候选较多，请分批导出。");o.push([...S,p+1,w.zh,w.name,w.form,w.formula,Pe(w.cas),qt(w.cid),w.chembl,w.key,Pe(w.source)])}}return o}function nu(r,n){let o=[Rs],a=(f,h,g)=>o.push([f,g,h.formula,...[h.mw,h.mass,h.logp,h.tpsa,h.hbd,h.hba,h.rot,h.charge].map(jt),h.form,h.key,qt(h.cid),h.chembl,Pe(h.source)]);for(let{c:f,row:h}of r.values())a(h,f,Mn(f));for(let{r:f,c:h,status:g}of n)g==="unmatched"&&!h&&f.computed&&a(f.row,f.computed,"未匹配 · 本地结构计算");return o}function iu(r,n,o){let a=[["项目","内容","ChEMBL ID","证据范围","本次记录数","来源总数","版本","数据日期","备注"],["软件","ChemLens","","","","",r.version||"0.1.0",r.date,"数据日期、来源版本和收录范围可能因记录不同。"],["输入来源",n.file||"直接输入","","","","","","","输入数据不回写。表格行号包含表头，SDF 行号指记录序号。"],["工作表",n.sheet],["读取列",n.idColumn],["匹配规则","身份优先","","","","","","","仅为已确认或已明确形态的化合物关联精确分子编号的测量。多候选、信息冲突、未命中及输入异常请查待复核项。"],["实验记录","ChEMBL","","","","","","","实验与靶点的映射置信分不等于作用强度。保留限定符及异常、疑似重复记录。原始值与标准值分列。"],["实验类型","ChEMBL 分类","","","","","","","B 结合，F 功能，A 吸收分布代谢排泄，T 毒性，P 理化，U 未分类。"],["基因与蛋白","靶点注释","","","","","","","靶点组分编号仅表示组成信息，不能据此推断化合物直接作用于各个组分。"],["靶点汇总","仅作计数","","","","","","","靶点汇总按受试化合物、靶点和实验上下文分组。实验数和文献记录数按非空编号分别去重。无靶点信息的测量仍保留在活性明细中。"],["空白字段","无可用值","","","","","","","未查询、未检出、未完成或未提供不代表无活性。定性判定仅适用于相应实验。"],["属性说明","见性质来源","","","","","","","不同来源的理化属性可能采用不同计算方式。结构计算结果不能代替实验测量。"]];for(let f of Array.isArray(r.sources)?r.sources:[])a.push(["数据与方法",Pe(f)]);for(let[f,h]of o)a.push(["活性数据",Mn(h.c),f,h.scope,Hs(h),h.total,h.version,h.date,h.note]);return a}function Vs(r,n={},o={}){let{audit:a,checked:f,entities:h,evidence:g,tally:y,repeats:C}=Ws(r),{activities:S,targets:m,nPartial:p,knownTargets:w,assays:E,knownDocs:F}=tu(g),k=nu(h,f),_=ru(f,g),D=iu(n,o,g),T=f.length,N=(y.confirmed||0)+(y.related||0),I=[["ChemLens "+(n.version||"0.1.0"),"本次结果","如何阅读","快速跳转"],["输入总行数",T,"保留原始行号和中间空白行。蓝色下划线可跳转到对应工作表或原始记录。",Ae[1]],["身份核对通过率",T?N/T:"","已确认和关联形式行数占输入总行数的比例，保留重复输入。"],["已确认",y.confirmed||0,"此行对应一个明确的化合物。"],["关联形式",y.related||0,"已识别出具体形态。请核对与母体的差异。",Ae[5]],["不同化合物",h.size,"已确认与关联形式按完整结构标识或可用的数据库编号去重。",Ae[2]],["同一身份重复行",N-h.size,"包括不同名称或编号指向同一化合物的后续行。"],["重复输入行",C,"去掉首尾空白后相同的后续输入。纯结构记录的标题不参与计数。"],["身份未确认",T-N,"以下四种状态都不自动带入活性。",Ae[5]],["待确认",y.ambiguous||0,"有多个候选，需进一步区分。"],["信息冲突",y.conflict||0,"标识间冲突，请核对原始资料。"],["未匹配",y.unmatched||0,"本次未找到对应条目。"],["需检查",y.invalid||0,"含公式、空白、格式异常等输入。"],["靶点编号数",w.size,"非空的不同靶点编号，包含不同靶点类型。",Ae[3]],["测量记录数",S.length-1,"按确切受试分子编号各列一次，保留疑似重复的来源记录。",Ae[4]],["实验编号数",E.size,"按实验 ID 去重。测量条数不等于实验次数。"],["文献记录数",F.size,"按 ChEMBL 文献 ID 去重，缺失时取 PMID 或 DOI。来源可能含数据库提交记录。"],["部分返回的分子数",p,"以上统计限本次导出的记录。请留意缺失、未查询或截断的结果。",Ae[6]]];return _n([{name:Ae[0],rows:I,widths:[28,21,73,23],filter:!1,percentCells:["B3"],bars:T?[["B3",1,"53C6B4"],["B4:B5",T,"8CDCCB"],["B6",T,"83C5E8"],["B7:B8",T,"A2C8F2"],["B9:B10",T,"F8CE7C"],["B11",T,"FDA69B"],["B12",T,"F8CE7C"],["B13",T,"FDA69B"]]:[],labelColumn:!0,color:"115C86",link:(B,L)=>L===3?"#"+B[L]:""},{name:Ae[1],rows:a,freeze:2,widths:[12,30,15,22,30,17,18,18,19,18,18,42,19,19,15,16,36,49,49,56,36,12,17,30],link:Xt($s)},{name:Ae[2],rows:k,freeze:2,widths:[15,26,19,19,19,14,16,14,14,15,14,20,36,18,20,39],link:Xt(Rs)},{name:Ae[3],rows:m,bars:m.length>1?[["O2:O"+m.length,Math.max(...m.slice(1).map(B=>B[14])),"8CDCCB"]]:[],freeze:2,widths:[19,22,35,17,23,24,19,19,18,16,18,17,22,18,18,13,18,18,17],color:"137A96",link:Xt(Is)},{name:Ae[4],rows:S,freeze:2,widths:[19,22,17,36,23,16,13,16,16,15,26,16,16,16,16,15,26,16,30,30,14,19,16,65,22,18,20,18,19,25,20,17,23,20,16,39,12,29,16,15,20,25,18,36],color:"137A96",link:Xt(Bs)},{name:Ae[5],rows:_,freeze:2,widths:[12,29,16,38,44,16,21,30,16,18,18,18,19,36,30],color:"D18C35",link:Xt(Ls)},{name:Ae[6],rows:D,freeze:1,widths:[20,40,19,15,16,14,22,30,64],color:"526E86",labelColumn:!0,link:(B,L)=>L===1&&B[0]==="数据与方法"?String(B[1]).match(/https:\\/\\/\\S+/)?.[0]:Us(D[0][L],B[L])}])}var su=r=>{let n=String(r??"");return typeof r=="string"&&(/^[\\s\\x00-\\x1f]*[=+@-]/.test(n.normalize("NFKC"))||/^[\\t\\r\\n]/.test(n))&&(n="\'"+n),\'"\'+n.replaceAll(\'"\',\'""\')+\'"\'};function Xs(r,n={},o={}){let{audit:a}=Ws(r),f=0,h=a.map(g=>{let y=g.map(su).join(",");if((f+=y.length)>32*1024*1024)throw Error("ChemLens · CSV 数据较多，请拆分后导出。");return y});return new TextEncoder().encode("\\uFEFF"+h.join(`\\r\n`)+`\\r\n`)}function js(){return _n([{name:"输入",rows:[["化合物或编号","备注（不参与检索）"]],widths:[54,42],textColumns:[0,1],filter:!1},{name:"填写说明",labelColumn:!0,filter:!1,widths:[24,78],rows:[["ChemLens 0.1.0","填写说明"],["第一步","打开「输入」，从第 2 行开始填写。第一列输入化合物名称或标识符，每行一项。"],["编号","混合输入时建议保留 CID、CHEMBL 或 CHEBI 前缀。裸数字按 PubChem CID 识别。"],["结构","可填写完整 InChIKey、InChI 或 SMILES。输入 SMILES 时建议加上 SMILES: 前缀。"],["格式","输入列已设为文本，请粘贴为值。公式和日期单元格会被拦截。"],["第二步","将表格保存为 XLSX，在 ChemLens 中导入并核对工作表和列名。原始文件不会被改写。"],["第三步","查看身份核对和待复核项。需要活性记录时请检查对应分子的证据范围。"],["试用","切换到「示例」工作表可单独核对示例。"]]},{name:"示例",widths:[40,40],textColumns:[0,1],rows:[["化合物或编号","备注（不参与检索）"],["槲皮素","中文名"],["Quercetin","英文名"],["CID 5280343","PubChem CID"],["槲皮素二水合物","核对具体形态"],["未收录示例 X-001","演示待复核输入"]]}])}var Zs=Ei(Gs(),1),Ks=r=>Pi(Uint8Array.fromBase64?Uint8Array.fromBase64(r):Uint8Array.from(atob(r),n=>n.charCodeAt(0)));function Qs(r){let{molecules:n,activities:o,date:a}=JSON.parse(lr(Ks(r.data))),f;function h(){return f??=WebAssembly.compile(Ks(r.wasm)).then(p=>(0,Zs.default)({instantiateWasm(w,E){E(new WebAssembly.Instance(p,w))},printErr:()=>{}})).catch(()=>{throw Error("RDKit 模块加载失败，请在支持 WebAssembly 的新版浏览器打开。")})}let g=Ui(n,h),y={version:"0.1.0",date:a,sources:Vi,size:n.length,activitySize:Object.values(o).reduce((p,w)=>p+w.rows.length,0),activityMolecules:Object.keys(o).length,zhCount:n.filter(p=>p.zh).length},C=async p=>({rows:await g.resolve(p)}),S=(p,w={},E={},F="xlsx")=>{let k={rows:p,activities:Hi(p,{...o,...w})};return(F==="csv"?Xs:Vs)(k,y,E)};async function m(p,w={}){switch(p){case"meta":return y;case"suggest":return g.suggest(w.q);case"lookup":return C(w.rows);case"inspect":return Ns(w.bytes,w.options);case"batch":{let E=_s(w.bytes,w.options),{rows:F}=await C(E.rows);return{rows:F,info:{file:w.file,sheet:E.sheet,idColumn:E.idColumn}}}case"detail":{let E=w.m,F,k;if(E.smiles)try{if(F=It(await h(),E.smiles,!0),E.key&&E.key!==F.key)throw Error("渲染结构与数据库标识不一致，请核对来源。")}catch(T){k=T.message||"无法绘制该结构。",F=null}let _=g.related(E),D=o[E.chembl];return{structureData:F,problem:k,related:_,activity:D}}case"report":return S(w.rows,w.live,w.info,w.format);case"template":return js();default:throw Error("未知本地操作")}}return{index:g,meta:y,activities:o,task:m,makeReport:S,stats:Wi}}var Ys;self.onmessage=async({data:{op:r,id:n,x:o}})=>{try{r==="init"&&(Ys=Qs(o));let a=await Ys.task(r==="init"?"meta":r,o);self.postMessage({id:n,result:a},a instanceof Uint8Array?[a.buffer]:[])}catch(a){self.postMessage({id:n,error:a.message||"无法完成此项操作。"})}};})();\n'],{type:"text/javascript"})),l=new Worker(a);URL.revokeObjectURL(a);let u=0,d=new Map,s=()=>{for(let{reject:p}of d.values())p(Error("本地模块已停止，请重新打开 ChemLens。"));d.clear()};l.onerror=s,l.onmessage=({data:{id:p,result:L,error:h}})=>{let C=d.get(p);C&&(d.delete(p),h?C.reject(Error(h)):C.resolve(L))};let f=(p,L)=>new Promise((h,C)=>{let m=++u;d.set(m,{resolve:h,reject:C}),l.postMessage({id:m,op:p,x:L})});return{ask:f,init:async()=>f("init",await e()),close:()=>{l.terminate(),s()}}}async function Kt(e,a,l){let u=await fetch(Wt,{method:"POST",headers:{"Content-Type":"application/json"},credentials:"same-origin",body:JSON.stringify({op:e,...a}),signal:l});if(!u.headers.get("content-type")?.includes("application/json"))throw Error("请确认已在 DSH 中加载插件服务。");let d=await u.json();if(!d.ok)throw Error(d.error||"未收到有效响应。");return d.result}var Re={B:"结合",F:"功能",A:"ADME",T:"毒性",P:"理化",U:"未分类"},Te={B:"#2376ed",F:"#0aa699",A:"#8462dc",T:"#ec8354",P:"#00a7cf",U:"#94a6c3"},ee=(e,a)=>"https://www.ebi.ac.uk/chembl/explore/"+e+"/"+encodeURIComponent(a),Ke=e=>"https://pubchem.ncbi.nlm.nih.gov/compound/"+encodeURIComponent(e),La=e=>e.pmid?"https://pubmed.ncbi.nlm.nih.gov/"+encodeURIComponent(e.pmid)+"/":e.doi?"https://doi.org/"+encodeURIComponent(e.doi).replaceAll("%2F","/"):e.doc?ee("document",e.doc):null,E=e=>e!=null&&e!=="";function pe(e,a=!1){let[l,u,d,s,f,p]=a?[e.rawType,e.rawRelation,e.rawValue,e.rawUnit,e.rawUpperValue,e.rawTextValue]:[e.standardType,e.relation,e.value,e.unit,e.upperValue,e.textValue],L=E(d)?String(d)+(E(f)?" – "+f:""):p;return[l,E(L)?u:null,L,E(L)?s:null].filter(E).join(" ")||"—"}function _e(e,a){let l=new Map;for(let u of e){let d=a(u);d&&(l.has(d)||l.set(d,[]),l.get(d).push(u))}return[...l.entries()].sort((u,d)=>d[1].length-u[1].length)}var _t=e=>_e(e,a=>a.targetId).map(([a,l])=>{let u=d=>l.find(s=>E(s[d]))?.[d];return{id:a,name:u("target")||a,gene:u("gene"),type:u("targetType"),organism:u("organism"),uniprot:u("uniprot"),count:l.length,types:J(l.map(d=>d.standardType)),assays:J(l.map(d=>d.assay)).length,docs:J(l.map(d=>d.doc||d.pmid||d.doi)).length}});function jt(e){return{records:e.length,targets:J(e.map(a=>a.targetId)).length,assays:J(e.map(a=>a.assay)).length,docs:J(e.map(a=>a.doc||a.pmid||a.doi)).length}}var Ea=e=>{if(e.relation!=="="||!E(e.value)||E(e.upperValue)||e.duplicate||e.validity&&e.validity!=="Manually validated")return null;let a=new Map([["pM",.001],["nM",1],["uM",1e3],["μM",1e3],["µM",1e3],["mM",1e6],["M",1e9]]).get(e.unit),l=Number(e.value)*a;return Number.isFinite(l)&&l>0?l:null};function Zt(e,{targetId:a,organism:l,standardType:u,assayType:d,q:s,exact:f}={}){let p=String(s||"").trim().toLowerCase();return e.filter(L=>(!a||a===L.targetId)&&(!l||L.organism===l)&&(!u||u===L.standardType)&&(!d||d===L.assayType)&&(!f||Ea(L)!==null)&&(!p||[L.target,L.gene,L.targetId,L.assay,L.pmid,L.doi,L.doc,L.id,L.standardType,L.description,L.uniprot,L.cell,L.comment,L.mutation].join(" ").toLowerCase().includes(p)))}function Jt(e,a){if(!e||!a.offset)return a;if(e.total!==a.total||a.offset!==e.nextOffset||a.offset!==e.rows.length||a.rows.some(d=>d.chembl!==e.rows[0]?.chembl))throw Error("分页范围或分子发生变化，请还原快照后重新查询。");let l=[...new Map([...e.rows,...a.rows].map(d=>[d.id,d])).values()];if(l.length!==e.rows.length+a.rows.length)throw Error("数据源出现跨页重复，请重新查询。");let u=e.metadataPartial||a.metadataPartial;return{...a,offset:0,rows:l,metadataPartial:u,partial:a.nextOffset!=null||a.total==null||l.length<a.total,note:u?"部分关联信息未取回。":void 0}}var n=oa(require("react"),1);var M=(e,a=3)=>E(e)&&Number.isFinite(+e)?Number(e).toLocaleString("en-US",{maximumFractionDigits:a}):"—",Pa=e=>e?.replace(/\d/g,a=>"₀₁₂₃₄₅₆₇₈₉"[a])||"—",ue=e=>({"Homo sapiens":"人","Mus musculus":"小鼠","Rattus norvegicus":"大鼠","Bos taurus":"牛","Oryctolagus cuniculus":"家兔","Sus scrofa":"猪","Canis lupus familiaris":"犬"})[e]||e||"未标注",je=e=>({Unchecked:"未核实对象",Unassigned:"未分配对象",Unknown:"未知对象"})[e]||e||"未指定",Na=e=>({"SINGLE PROTEIN":"单一蛋白","PROTEIN COMPLEX":"蛋白复合物","PROTEIN FAMILY":"蛋白家族","CELL-LINE":"细胞系",ORGANISM:"生物体",TISSUE:"组织",UNCHECKED:"未核实",UNKNOWN:"未知"})[e]||e||"未标注";function Ze({value:e,reason:a}){let l=["confirmed","related"].includes(e);return n.default.createElement("span",{className:"state "+e,title:a},l?n.default.createElement(We,{size:14,strokeWidth:2.7}):n.default.createElement(re,{size:13}),ba[e])}function H({url:e,children:a}){return e?n.default.createElement("a",{href:e,target:"_blank",rel:"noopener noreferrer"},a,n.default.createElement(sa,{size:12})):n.default.createElement(n.default.Fragment,null,a)}function Ue({value:e,label:a,text:l}){let[u,d]=(0,n.useState)(0),s=(0,n.useRef)();if((0,n.useEffect)(()=>()=>clearTimeout(s.current),[]),!E(e))return null;async function f(L){L.stopPropagation();try{await navigator.clipboard.writeText(String(e)),d(1)}catch{let h=document.createElement("textarea");h.value=String(e),h.style.cssText="position:fixed;opacity:0;top:0",(L.target.closest("dialog")||document.body).append(h),h.select();let C=document.execCommand("copy");h.remove(),d(C?1:2)}clearTimeout(s.current),s.current=setTimeout(()=>d(0),1600)}let p=u===1?"已复制":u===2?"请手动复制":"复制"+(a||l||"");return n.default.createElement("button",{type:"button",onClick:f,className:"copy "+(u===1?"copied":"")+(l?" labeled":""),"aria-label":p,title:p},u===1?n.default.createElement(We,{size:14}):n.default.createElement(ua,{size:14}),u&&l||u===2?p:l||null)}function w({label:e,value:a,url:l,copy:u=!1}){return n.default.createElement("div",{className:"pair"},n.default.createElement("dt",null,e),n.default.createElement("dd",null,n.default.createElement(H,{url:l},E(a)?a:"—"),u&&n.default.createElement(Ue,{value:a,label:e})))}function Qt({title:e,close:a,children:l,wide:u}){let d=(0,n.useRef)(null);return(0,n.useEffect)(()=>{let s=d.current;return s.showModal(),()=>s.close()},[]),n.default.createElement("dialog",{className:"cl-modal"+(u?" wide":""),ref:d,"aria-label":e,onCancel:s=>{s.preventDefault(),a()},onClick:s=>{if(s.target===s.currentTarget){let f=s.currentTarget.getBoundingClientRect();(s.clientX<f.left||s.clientX>f.right||s.clientY<f.top||s.clientY>f.bottom)&&a()}}},n.default.createElement("header",null,n.default.createElement("h2",null,e),n.default.createElement("button",{className:"icon","aria-label":"关闭",onClick:a},n.default.createElement(ce,null))),n.default.createElement("div",{className:"dialog-body"},l))}function Je({page:e,total:a,size:l,set:u}){let d=Math.ceil(a/l);return d<2?null:n.default.createElement("div",{className:"pager"},n.default.createElement("span",null,"共 ",M(a)," 条"),n.default.createElement("button",{className:"icon",disabled:!e,onClick:()=>u(e-1),"aria-label":"上一页"},n.default.createElement(Ae,null)),n.default.createElement("label",null,n.default.createElement("select",{"aria-label":"跳至第几页",value:e,onChange:s=>u(+s.target.value)},Array.from({length:d},(s,f)=>n.default.createElement("option",{key:f,value:f},f+1)))," ","/ ",d),n.default.createElement("button",{className:"icon",disabled:e>=d-1,onClick:()=>u(e+1),"aria-label":"下一页"},n.default.createElement(G,null)))}function va({children:e}){return n.default.createElement("div",{className:"loading",role:"status"},n.default.createElement(Y,{className:"spin",size:23}),e)}function ha(e,a,l="application/octet-stream"){let u=URL.createObjectURL(new Blob([e],{type:l})),d=document.createElement("a");d.href=u,d.download=a,d.rel="noopener",document.body.append(d),d.click(),d.remove(),setTimeout(()=>URL.revokeObjectURL(u),45e3)}var Aa=e=>"data:image/svg+xml;charset=utf-8,"+encodeURIComponent(e),xa=e=>String(e??"—").replaceAll("&","&amp;").replaceAll("<","&lt;").replaceAll(">","&gt;").replaceAll('"',"&quot;");function Yt(e,a){let l=O(e),u=[["分子式",Pa(e.formula)],["分子量",M(e.mw)+" g/mol"],["CAS",e.cas],["PubChem CID",e.cid],["ChEMBL",e.chembl],["ChEBI",e.chebi]],d=a.replace("<svg ",'<svg x="32" y="135" ');return'<svg xmlns="http://www.w3.org/2000/svg" width="1020" height="555" viewBox="0 0 1020 555"><rect width="1020" height="555" fill="#f1f7ff"/><rect x="18" y="18" width="984" height="519" rx="24" fill="white"/><g font-family="Arial,Microsoft YaHei,Noto Sans CJK SC,sans-serif" fill="#17365a"><text x="55" y="84" font-size="35" font-weight="bold">'+xa(l.slice(0,26))+'</text><text x="824" y="80" font-size="25" fill="#1c6ce5" font-weight="bold">ChemLens</text><text x="55" y="120" font-size="19">'+xa((e.zh?e.name:e.iupac)?.slice(0,78)||"")+"</text>"+d+u.map(([s,f],p)=>'<text x="520" y="'+(169+p*43)+'" font-size="18" fill="#59718f">'+s+'</text><text x="705" y="'+(169+p*43)+'" font-size="20" font-weight="bold">'+xa(String(f||"—").slice(0,22))+"</text>").join("")+'<path d="M55 426H956" stroke="#d8e5f6"/><text x="55" y="467" font-size="21">InChIKey　'+xa(e.key)+'</text><text x="55" y="508" font-size="16" fill="#59718f">'+xa(String(e.source||"").slice(0,86))+"　·　"+new Date().toISOString().slice(0,10)+"</text></g></svg>"}async function Ma(e,a,l){if(l==="svg")return ha(e,a+".svg","image/svg+xml;charset=utf-8");let u=new Image;u.src=Aa(e),await u.decode();let d=document.createElement("canvas");d.width=u.width*2,d.height=u.height*2;let s=d.getContext("2d");s.fillStyle="white",s.fillRect(0,0,d.width,d.height),s.drawImage(u,0,0,d.width,d.height);let f=await new Promise(p=>d.toBlob(p,"image/png"));if(!f)throw Error("无法转换 PNG，请改用 SVG。");ha(f,a+".png","image/png")}function $t({m:e,row:a,diagram:l,saveImage:u}){return n.default.createElement(n.default.Fragment,null,n.default.createElement("div",{className:"headline"},n.default.createElement("h2",null,O(e)),n.default.createElement(Ze,{value:a.status,reason:a.reason})),n.default.createElement("p",{className:"hint"},a.reason),l&&n.default.createElement("div",{className:"fullstructure"},n.default.createElement("img",{src:Aa(l),alt:"二维结构"})),l&&n.default.createElement("div",{className:"tools middle"},["png","svg"].map(d=>n.default.createElement("button",{className:"btn",key:d,onClick:()=>u(d,!0)},n.default.createElement(ie,null),"身份卡 ",d.toUpperCase())),n.default.createElement("button",{className:"btn",onClick:()=>u("svg",!1)},"仅结构 SVG")),n.default.createElement("dl",{className:"details"},n.default.createElement(w,{label:"英文名",value:e.name,copy:!0}),n.default.createElement(w,{label:"分子式",value:e.formula,copy:!0}),n.default.createElement(w,{label:"形态",value:e.form||"数据库登记形式"}),n.default.createElement(w,{label:"CAS",value:e.cas,copy:!0,url:e.casSource?.startsWith("https://pubchem.ncbi.nlm.nih.gov/")?e.casSource:null}),e.extraCas?.length>0&&n.default.createElement(w,{label:"其他关联编号",value:e.extraCas.join("、")+"（需复核）",url:e.extraCasSource}),n.default.createElement(w,{label:"PubChem CID",value:e.cid,url:e.cid&&Ke(e.cid),copy:!0}),n.default.createElement(w,{label:"ChEMBL",value:e.chembl,url:e.chembl&&ee("compound",e.chembl),copy:!0}),n.default.createElement(w,{label:"ChEBI",value:e.chebi,url:e.chebi&&"https://www.ebi.ac.uk/chebi/"+e.chebi,copy:!0}),n.default.createElement(w,{label:"InChIKey",value:e.key,copy:!0}),n.default.createElement(w,{label:"SMILES",value:e.smiles,copy:!0}),n.default.createElement(w,{label:"InChI",value:e.inchi,copy:!0}),n.default.createElement(w,{label:"IUPAC",value:e.iupac,copy:!0}),n.default.createElement(w,{label:"别名",value:e.aliases?.join(" · ")}),n.default.createElement(w,{label:"数据来源",value:e.source})),n.default.createElement("p",{className:"hint"},"CAS 为来源数据库中的交叉引用或同义名，需结合结构核实。数据库条目不代表对手中试剂的实物鉴定。"))}function eo({r:e}){return n.default.createElement(n.default.Fragment,null,n.default.createElement("div",{className:"headline"},n.default.createElement("h2",null,pe(e)),n.default.createElement("span",{className:"tag"},Re[e.assayType]||"未分类","实验")),n.default.createElement("p",{className:"desc",lang:"en"},e.description||"暂无实验描述"),(e.validity||e.duplicate)&&n.default.createElement("p",{className:"notice"},e.validity," ",e.duplicate?"疑似重复记录":""),n.default.createElement("dl",{className:"details"},n.default.createElement(w,{label:"原始测量",value:pe(e,!0)}),n.default.createElement(w,{label:"标准化",value:pe(e)}),n.default.createElement(w,{label:"pChEMBL",value:e.pchembl}),n.default.createElement(w,{label:"受试分子",value:e.chembl,url:ee("compound",e.chembl)}),n.default.createElement(w,{label:"实验编号",value:e.assay,url:e.assay&&ee("assay",e.assay)}),n.default.createElement(w,{label:"测量编号",value:e.id,url:"https://www.ebi.ac.uk/chembl/api/data/activity.json?activity_id="+e.id}),n.default.createElement(w,{label:"实验对象",value:e.target,url:e.targetId&&ee("target",e.targetId)}),n.default.createElement(w,{label:"对象类型",value:Na(e.targetType)}),n.default.createElement(w,{label:"靶点物种",value:e.organism}),n.default.createElement(w,{label:"实验物种",value:e.assayOrganism}),n.default.createElement(w,{label:"基因符号",value:e.gene,copy:!0}),n.default.createElement(w,{label:"UniProt",value:e.uniprot,url:e.uniprot&&"https://www.uniprot.org/uniprotkb/"+encodeURIComponent(e.uniprot)+"/entry",copy:!0}),n.default.createElement(w,{label:"细胞系",value:e.cell}),n.default.createElement(w,{label:"突变",value:e.mutation}),n.default.createElement(w,{label:"作用注释",value:e.actionType}),n.default.createElement(w,{label:"靶点映射分",value:E(e.confidence)?e.confidence+" / 9，仅反映实验与靶点的映射可信度":"—"}),n.default.createElement(w,{label:"记录备注",value:e.comment}),n.default.createElement(w,{label:"文献",value:[e.doc,e.year].filter(Boolean).join(" · "),url:e.doc&&ee("document",e.doc)}),n.default.createElement(w,{label:"PMID",value:e.pmid,url:e.pmid&&La(e),copy:!0}),n.default.createElement(w,{label:"DOI",value:e.doi,url:e.doi&&La({doi:e.doi}),copy:!0}),n.default.createElement(w,{label:"来源",value:e.source})))}var t=oa(require("react"),1);function za({entries:e,count:a,center:l="测量记录",choose:u,unit:d="条"}){let[s,f]=(0,t.useState)(null),p=0,L=e.find(h=>h.key===s);return t.default.createElement("div",{className:"ringGroup"},t.default.createElement("div",{className:"ring"},t.default.createElement("svg",{viewBox:"0 0 120 120",role:"group","aria-label":l+"分布"},t.default.createElement("circle",{cx:"60",cy:"60",r:"49",stroke:"#ebf3ff",strokeWidth:"13",fill:"none"}),e.map(({key:h,label:C,n:m,color:i})=>{let S=m/a,y=p;p+=S;let z=Math.max(.09,S*100-(e.length===1?0:Math.min(.85,S*25)));return t.default.createElement("circle",{key:h,cx:"60",cy:"60",r:"49",fill:"none",pathLength:"100",stroke:i,strokeWidth:s===h?16:13,strokeDasharray:z+" "+(100-z),strokeDashoffset:-100*y,transform:"rotate(-90 60 60)",role:"button","aria-label":C+" "+m+d,onClick:()=>u(h),onMouseEnter:()=>f(h),onMouseLeave:()=>f(null)},t.default.createElement("title",null,C," · ",m," ",d))})),t.default.createElement("button",{title:"查看对应记录",onClick:()=>u(s||"")},t.default.createElement("b",null,M(L?.n??a)),t.default.createElement("span",null,L?.label||l))),t.default.createElement("div",{className:"ringLegend"},e.map(({key:h,n:C,label:m,color:i})=>t.default.createElement("button",{key:h,onClick:()=>u(h),onMouseEnter:()=>f(h),onMouseLeave:()=>f(null),onFocus:()=>f(h),onBlur:()=>f(null)},t.default.createElement("i",{style:{background:i}}),t.default.createElement("span",null,m),t.default.createElement("b",null,M(C)),t.default.createElement("small",null,(100*C/a).toFixed(1),"%")))))}function ao({rows:e,go:a,show:l,choose:u}){let[d,s]=(0,t.useState)("standardType"),f=jt(e),p=_e(e,h=>h[d]).slice(0,5),L=_e(e,h=>h.assayType||"U").map(([h,C])=>({key:h,label:Re[h]||h,n:C.length,color:Te[h]||Te.U}));return t.default.createElement(t.default.Fragment,null,t.default.createElement("div",{className:"overview-grid"},t.default.createElement("section",null,t.default.createElement("div",{className:"section-head"},t.default.createElement("h3",null,"实验类型"),t.default.createElement("span",null,"按测量条数")),t.default.createElement(za,{entries:L,count:e.length,choose:h=>a({assayType:h})})),t.default.createElement("section",null,t.default.createElement("div",{className:"section-head"},t.default.createElement("h3",null,d==="standardType"?"常见指标":"靶点物种"),t.default.createElement("div",{className:"segments tiny"},t.default.createElement("button",{className:d==="standardType"?"on":"",onClick:()=>s("standardType")},"指标"),t.default.createElement("button",{className:d==="organism"?"on":"",onClick:()=>s("organism")},"物种"))),t.default.createElement("div",{className:"bars"},p.map(([h,C],m)=>t.default.createElement("button",{key:h,onClick:()=>a({[d]:h}),title:h+" · "+C.length+" 条，点击筛选"},t.default.createElement("span",null,d==="organism"?ue(h):h),t.default.createElement("i",null,t.default.createElement("b",{style:{width:100*C.length/p[0][1].length+"%",opacity:1-m*.08}})),t.default.createElement("strong",null,M(C.length)))),!p.length&&t.default.createElement("p",{className:"muted"},"缺少物种注释")))),t.default.createElement("div",{className:"overview-links"},t.default.createElement("button",{onClick:()=>a({})},t.default.createElement(Be,null),t.default.createElement("span",null,"实验编号"),t.default.createElement("b",null,M(f.assays)),t.default.createElement(G,null)),t.default.createElement("button",{onClick:u},t.default.createElement(Fe,null),t.default.createElement("span",null,"靶点与模型"),t.default.createElement("b",null,M(f.targets)),t.default.createElement(G,null)),t.default.createElement("button",{onClick:()=>a({view:"refs"})},t.default.createElement(Ve,null),t.default.createElement("span",null,"文献记录"),t.default.createElement("b",null,M(f.docs)),t.default.createElement(G,null))),t.default.createElement("div",{className:"section-head soft-top"},t.default.createElement("h3",null,"实验记录"),t.default.createElement("button",{className:"link",onClick:()=>a({})},"查看全部 ",M(e.length)," 条 ",t.default.createElement(Ge,null))),t.default.createElement(to,{rows:e.slice(0,4),show:l}))}function to({rows:e,show:a}){return t.default.createElement("div",{className:"scroll-table"},t.default.createElement("table",{className:"measurements"},t.default.createElement("thead",null,t.default.createElement("tr",null,t.default.createElement("th",null,"靶点或模型"),t.default.createElement("th",null,"物种"),t.default.createElement("th",null,"实验"),t.default.createElement("th",null,"标准化测量"),t.default.createElement("th",null,"文献"),t.default.createElement("th",{"aria-label":"查看"}))),t.default.createElement("tbody",null,e.map(l=>t.default.createElement("tr",{key:l.id,onClick:()=>a(l)},t.default.createElement("td",null,t.default.createElement("button",{title:l.target,className:"link one"},l.gene||je(l.target)),t.default.createElement("small",null,l.gene?l.target:l.targetId||"—")),t.default.createElement("td",{title:l.organism},ue(l.organism)),t.default.createElement("td",null,t.default.createElement("span",{className:"assay"},t.default.createElement("i",{style:{background:Te[l.assayType]||Te.U}}),Re[l.assayType]||l.assayType||"—")),t.default.createElement("td",null,t.default.createElement("strong",null,pe(l)),(l.validity||l.duplicate)&&t.default.createElement("small",{className:"caution"},l.duplicate?"疑似重复":"有质量标记")),t.default.createElement("td",null,l.year||"—",l.pmid&&t.default.createElement("small",null,"PMID ",l.pmid)),t.default.createElement("td",null,t.default.createElement(G,{size:15})))))))}function Bo({rows:e,go:a}){let[l,u]=(0,t.useState)(0),d=_e(e,s=>s.doc||s.pmid||s.doi);return t.default.createElement(t.default.Fragment,null,t.default.createElement("p",{className:"hint"},"以文献编号分组，同一篇文献可含多个实验。共 ",d.length," 项。"),d.slice(l*8,l*8+8).map(([s,f])=>{let p=f[0];return t.default.createElement("div",{className:"doc",key:s},t.default.createElement(Ve,null),t.default.createElement("div",null,t.default.createElement(H,{url:La(p)},p.pmid?"PMID "+p.pmid:p.doi||s),t.default.createElement("small",null,[p.year,p.doc,J(f.map(L=>L.standardType)).slice(0,5).join("、")].filter(Boolean).join(" · "))),t.default.createElement("button",{className:"link",onClick:()=>a({q:s})},f.length," 条",t.default.createElement(G,null)))}),t.default.createElement(Je,{page:l,set:u,size:8,total:d.length}))}function oo({m:e,calc:a}){let l=[["分子量","mw","g/mol"],["精确质量","mass","Da"],["脂溶性","logp",""],["拓扑极性表面积","tpsa","Å²"],["氢键供体","hbd",""],["氢键受体","hba",""],["可旋转键","rot",""],["重原子","heavy",""],["环数","rings",""],["形式电荷","charge",""]],u=[["mw",500,"分子量"],["logp",5,"LogP"],["hbd",5,"氢键供体"],["hba",10,"氢键受体"]];return t.default.createElement("div",{className:"properties"},t.default.createElement("h3",null,"结构描述符"),t.default.createElement("p",{className:"hint"},"来源值与本地 RDKit 计算分列。XLogP 与 Crippen cLogP 使用不同算法。"),t.default.createElement("div",{className:"scroll-table"},t.default.createElement("table",null,t.default.createElement("thead",null,t.default.createElement("tr",null,t.default.createElement("th",null,"理化性质"),t.default.createElement("th",null,"数据库值"),t.default.createElement("th",null,"本地计算"),t.default.createElement("th",null,"单位"))),t.default.createElement("tbody",null,l.map(([d,s,f])=>t.default.createElement("tr",{key:s},t.default.createElement("td",null,d),t.default.createElement("td",null,s==="logp"&&E(e[s])?"XLogP ":"",M(e[s],s==="mass"?7:3)),t.default.createElement("td",null,s==="logp"&&E(a?.[s])?"cLogP ":"",M(a?.[s],s==="mass"?7:3)),t.default.createElement("td",null,f||"—")))))),t.default.createElement("h3",null,"五规则参考"),t.default.createElement("p",{className:"hint"},"按本地 RDKit 值标示四项上限。仅作理化性质参考，不能判断疗效、毒性或实际溶解度。"),t.default.createElement("div",{className:"rules"},u.map(([d,s,f])=>{let p=a?.[d],L=E(p);return t.default.createElement("div",{key:d},t.default.createElement("div",null,t.default.createElement("span",null,f),t.default.createElement("b",null,M(p)," ",t.default.createElement("small",null,"/ ",s))),t.default.createElement("div",{className:"meter"},t.default.createElement("i",{style:{width:(L?Math.min(Math.max(p/s,0),1.23)*80:0)+"%",background:p>s?"#e58d29":void 0}})))})),t.default.createElement("p",{className:"hint"},e.source," ",a&&" · "+a.source),a?.unspecified>0&&t.default.createElement("p",{className:"notice"},"结构含 ",a.unspecified," 个未指定的立体中心，请核对具体异构体。"))}function Do({rows:e,show:a}){let l=e.map(m=>[m,Ea(m)]).filter(m=>m[1]!==null),[u,d]=(0,t.useState)(null);if(!l.length)return t.default.createElement("p",{className:"hint"},"此筛选下没有可绘制的精确浓度。范围值、质量标记与非浓度单位仍保留在下表。");let s=l.map(m=>Math.log10(m[1])),f=Math.floor(Math.min(...s)),p=Math.max(f+1,Math.ceil(Math.max(...s))),L=m=>(m-f)/(p-f),h=l.find(m=>m[0].id===u),C=Array(36).fill(0);return t.default.createElement("div",{className:"distribution"},t.default.createElement("div",{className:"section-head"},t.default.createElement("h3",null,"浓度分布"),t.default.createElement("span",null,"nM · 对数轴 · ",l.length," 条精确值")),t.default.createElement("div",{className:"plot"},Array.from({length:p-f+1},(m,i)=>i).filter(m=>m%Math.max(1,Math.ceil((p-f)/5))===0).map(m=>t.default.createElement("i",{key:m,style:{left:100*L(f+m)+"%"}},t.default.createElement("span",null,"10",t.default.createElement("sup",null,f+m)))),l.map(([m,i],S)=>{let y=L(s[S]),z=Math.round(y*35),T=C[z]++%7;return t.default.createElement("button",{key:m.id,"aria-label":m.target+" "+pe(m),title:m.target+" · "+pe(m),onMouseEnter:()=>d(m.id),onFocus:()=>d(m.id),onClick:()=>a(m),style:{left:100*y+"%",bottom:8+12*T+"px",background:Te[m.assayType]||Te.U}})})),t.default.createElement("p",{className:"hint"},h?je(h[0].target)+" · "+pe(h[0])+" · "+h[0].assay:"点选圆点查看实验。纵向错位仅为减少重叠，不能跨体系比较效力。"))}function lo({rows:e,filter:a,setFilter:l,show:u,go:d}){let[s,f]=(0,t.useState)(0);(0,t.useEffect)(()=>f(0),[a,e]);let p=(0,t.useMemo)(()=>Zt(e,a),[e,a]),L=(m,i)=>l(S=>({...S,[m]:i})),h=[["standardType","全部指标"],["assayType","全部实验"],["organism","全部物种"]],C=e.find(m=>m.targetId===a.targetId&&a.targetId);return t.default.createElement(t.default.Fragment,null,t.default.createElement("div",{className:"section-head"},t.default.createElement("h3",null,a.view==="refs"?"来源文献":"活性明细"," ",t.default.createElement("small",null,"已筛选 ",M(p.length)," / ",M(e.length)," 条")),t.default.createElement("div",{className:"segments tiny"},t.default.createElement("button",{className:a.view!=="refs"?"on":"",onClick:()=>L("view","")},"记录"),t.default.createElement("button",{className:a.view==="refs"?"on":"",onClick:()=>L("view","refs")},"文献"))),t.default.createElement("div",{className:"filter-row"},t.default.createElement("label",{className:"search"},t.default.createElement(le,null),t.default.createElement("input",{"aria-label":"筛选靶点或文献",type:"search",placeholder:"靶点、基因、PMID…",value:a.q||"",onChange:m=>L("q",m.target.value)})),h.map(([m,i])=>t.default.createElement("select",{key:m,"aria-label":i,value:a[m]||"",onChange:S=>L(m,S.target.value)},t.default.createElement("option",{value:""},i),_e(e,S=>S[m]).map(([S,y])=>t.default.createElement("option",{key:S,value:S},m==="assayType"?Re[S]||S:m==="organism"?ue(S):S," (",y.length,")")))),t.default.createElement("button",{className:"icon",onClick:()=>l({}),"aria-label":"清空筛选",title:"清空筛选"},t.default.createElement(Se,null))),C&&t.default.createElement("button",{className:"pill",onClick:()=>L("targetId","")},C.target," · ",C.targetId," ×"),p.length?a.view==="refs"?t.default.createElement(Bo,{key:JSON.stringify(a),rows:p,go:d}):t.default.createElement(t.default.Fragment,null,a.standardType&&t.default.createElement(Do,{rows:p,show:u}),t.default.createElement("p",{className:"hint"},"选择单个指标可查看浓度分布。点击任意行查看原始数值、实验条件和文献。"),t.default.createElement(to,{rows:p.slice(s*10,s*10+10),show:u}),t.default.createElement(Je,{page:s,set:f,total:p.length,size:10})):t.default.createElement("p",{className:"empty"},"没有符合当前筛选条件的记录。",t.default.createElement("button",{className:"link",onClick:()=>l({})},"清空筛选")))}function ro({rows:e,m:a,go:l,source:u}){let d=t.default.useRef(),[s,f]=(0,t.useState)(!1),[p,L]=(0,t.useState)(!1);(0,t.useEffect)(()=>{if(!s)return;function g(B){B.key==="Escape"&&f(!1)}return window.addEventListener("keydown",g),()=>window.removeEventListener("keydown",g)},[s]);function h(g){let B=d.current.cloneNode(!0);B.setAttribute("width",1080),B.setAttribute("height",543),B.setAttribute("viewBox","0 -27 720 362"),B.setAttribute("font-family","Arial, Microsoft YaHei, Noto Sans CJK SC, sans-serif");let W=(D,q,R)=>{let U=document.createElementNS("http://www.w3.org/2000/svg",D);return Object.entries(q).forEach(([ae,we])=>U.setAttribute(ae,we)),R&&(U.textContent=R),B.appendChild(U),U};B.prepend(W("rect",{x:0,y:-27,width:720,height:362,fill:"#f6faff"})),W("text",{x:16,y:-6,"font-size":14,fill:"#173459"},O(a).slice(0,25)+" · 靶点与模型　"+(y+1)+" / "+Math.ceil(V.length/8)+" 页"),W("text",{x:16,y:324,"font-size":11,fill:"#526d90"},u+"　·　"+a.chembl+"　·　展示已载入的实验关联，连线不代表直接结合。"),B.querySelectorAll("g").forEach(D=>{let q=D.classList.contains("active");D.setAttribute("fill","#24456b");let R=D.querySelector("path"),U=D.querySelector("rect");R.setAttribute("stroke",q?"#3985f7":"#adc8ec"),R.setAttribute("fill","none"),U.setAttribute("stroke",q?"#3985f7":"#cfdef4"),U.setAttribute("fill",q?"#e8f3ff":"white")}),Ma(new XMLSerializer().serializeToString(B),"ChemLens-"+a.chembl+"-靶点与模型-"+(y+1),g).catch(()=>L(!0))}let[C,m]=(0,t.useState)(""),[i,S]=(0,t.useState)(!1),[y,z]=(0,t.useState)(0),[T,N]=(0,t.useState)(null),V=(0,t.useMemo)(()=>_t(e).filter(g=>(!i||g.type==="SINGLE PROTEIN")&&[g.id,g.name,g.gene,g.organism,g.uniprot].join(" ").toLowerCase().includes(C.trim().toLowerCase())).sort((g,B)=>+(B.type==="SINGLE PROTEIN")-+(g.type==="SINGLE PROTEIN")||B.count-g.count),[e,i,C]),j=V.slice(y*8,y*8+8),b=j.find(g=>g.id===T)||j[0],Z=J(V.filter(g=>g.type==="SINGLE PROTEIN"&&g.gene).map(g=>g.gene)),v=J(V.filter(g=>g.type==="SINGLE PROTEIN"&&g.gene).map(g=>g.organism));return t.default.createElement(t.default.Fragment,null,t.default.createElement("div",{className:"section-head"},t.default.createElement("h3",null,"靶点与模型 ",t.default.createElement("small",null,V.length," 项")),t.default.createElement("div",{className:"segments tiny"},t.default.createElement("button",{className:i?"":"on",onClick:()=>{S(!1),z(0)}},"全部"),t.default.createElement("button",{className:i?"on":"",onClick:()=>{S(!0),z(0)}},"单一蛋白"))),t.default.createElement("div",{className:"filter-row"},t.default.createElement("label",{className:"search"},t.default.createElement(le,null),t.default.createElement("input",{type:"search",placeholder:"名称、基因、物种、UniProt 编号","aria-label":"查找靶点",value:C,onChange:g=>{m(g.target.value),z(0)}})),Z.length>0&&v.length===1&&t.default.createElement(Ue,{value:Z.join(`
`),text:"复制 "+ue(v[0])+"基因名"})),b?t.default.createElement(t.default.Fragment,null,t.default.createElement("div",{className:"network"+(s?" expanded":"")},t.default.createElement("div",{className:"map-tools"},p&&t.default.createElement("span",null,"导出失败，请重试"),t.default.createElement("button",{className:"link",onClick:()=>f(!s)},t.default.createElement(De,null),s?"退出放大":"放大图谱"),t.default.createElement("button",{className:"link",onClick:()=>h("png")},"保存 PNG"),t.default.createElement("button",{className:"link",onClick:()=>h("svg")},"保存 SVG")),t.default.createElement("svg",{ref:d,viewBox:"0 0 720 306",role:"group","aria-label":"靶点与实验模型关系图"},j.map((g,B)=>{let W=B%2?1:-1,D=360+W*228,q=44+Math.floor(B/2)*73,R=b===g,U=g.gene||je(g.name);return t.default.createElement("g",{role:"button",tabIndex:"0","aria-label":U+" "+g.count+" 条",key:g.id,className:R?"active":"",onClick:()=>N(g.id),onKeyDown:ae=>{["Enter"," "].includes(ae.key)&&(ae.preventDefault(),N(g.id))}},t.default.createElement("title",null,U+" · "+ue(g.organism)+" · "+g.count+" 条"),t.default.createElement("path",{d:"M360 153 C"+(360+W*102)+" 153 "+(360+W*76)+" "+q+" "+(D-W*97)+" "+q,strokeWidth:R?3:1.7}),t.default.createElement("rect",{x:D-106,y:q-28,width:"212",height:"56",rx:"12"}),t.default.createElement("text",{x:D-91,y:q-4,fontSize:"14.5",fontWeight:"650"},U.length>22?U.slice(0,21)+"…":U),t.default.createElement("text",{x:D-91,y:q+16,fontSize:"12.5"},ue(g.organism).length>16?ue(g.organism).slice(0,15)+"…":ue(g.organism)," ","· ",g.count," 条"))}),t.default.createElement("circle",{cx:"360",cy:"153",r:"67",fill:"#e0edff"}),t.default.createElement("circle",{cx:"360",cy:"153",r:"58",fill:"#236ee1"}),t.default.createElement("text",{x:"360",y:"152",fill:"white",textAnchor:"middle",fontWeight:"700",fontSize:"16"},O(a).slice(0,9)),t.default.createElement("text",{x:"360",y:"174",fill:"white",textAnchor:"middle",fontSize:"12"},a.chembl)),t.default.createElement("div",{className:"mobile-targets"},j.map(g=>t.default.createElement("button",{className:b===g?"on":"",key:g.id,onClick:()=>N(g.id)},g.gene||je(g.name)," · ",ue(g.organism)," (",g.count,")"))),t.default.createElement("div",{className:"node-detail"},t.default.createElement("div",null,t.default.createElement(H,{url:ee("target",b.id)},je(b.name)),t.default.createElement("p",null,Na(b.type)," · ",ue(b.organism)," · ",b.assays," 个实验 ·"," ",b.docs," 项文献"),b.uniprot&&t.default.createElement(H,{url:"https://www.uniprot.org/uniprotkb/"+encodeURIComponent(b.uniprot)+"/entry"},b.uniprot)," ",b.gene&&t.default.createElement(Ue,{value:b.gene,text:b.gene})),t.default.createElement("button",{className:"btn",onClick:()=>l({targetId:b.id})},"查看 ",b.count," 条记录",t.default.createElement(Ge,null)))),t.default.createElement(Je,{page:y,set:z,size:8,total:V.length}),t.default.createElement("p",{className:"hint"},"每页最多 8 个对象，单一蛋白优先。连线表示有相应实验记录，不能证明直接结合或调控关系。点选节点后可查看对应实验。")):t.default.createElement("p",{className:"empty"},"没有符合条件的实验对象。"))}var r=oa(require("react"),1);var uo=`槲皮素
Quercetin
117-39-5
槲皮素二水合物
咖啡因
阿司匹林
儿茶素
槲皮素 | 50-78-2
CL-未收录`;function so({mode:e,switchMode:a,s:l,patch:u,ask:d,run:s,search:f,history:p,setHistory:L,notify:h,busy:C,meta:m,help:i,reset:S,online:y,live:z,network:T}){let{q:N,kind:V,paste:j,file:b,preview:Z,options:v}=l,[g,B]=(0,r.useState)([]),[W,D]=(0,r.useState)(!1),[q,R]=(0,r.useState)(-1),[U,ae]=(0,r.useState)(!1),we=(0,r.useRef)(),ga=(0,r.useRef)(),$e=(0,r.useRef)(0);(0,r.useEffect)(()=>{let c=!0,Q=setTimeout(async()=>{if(W&&e==="single"&&V==="auto"&&N.trim()&&N.length<=90&&!N.includes(" | "))try{let K=await d("suggest",{q:N});c&&B(K)}catch{}else c&&B([]);c&&R(-1)},125);return()=>{c=!1,clearTimeout(Q)}},[N,W,e,V]);async function ke(c,Q={}){let K=++$e.current;if(!c)return;let Le=c.name.split(".").pop().toLowerCase();if(!["csv","tsv","xlsx","sdf"].includes(Le)||!c.size||c.size>12*1024**2){h("请选择非空的 CSV、TSV、XLSX 或 SDF，最大 12 MiB。");return}let be={...Q,format:Le};u({file:c,preview:null,options:be});try{let Ee=new Uint8Array(await c.arrayBuffer()),A=await d("inspect",{bytes:Ee,options:be});if(K!==$e.current)return;u({preview:A,options:{...be,sheet:A.sheet||void 0,idColumn:A.canAutoSelect?A.idColumns[0].header:A.headers.length===1?A.headers[0]:""}})}catch(Ee){K===$e.current&&(h(Ee.message),u({file:null,preview:null}))}}let He=c=>{D(!1),B([]),f(c.cid?"CID "+c.cid:c.key,O(c))},me=()=>{if(D(!1),W&&q>=0&&g[q])return He(g[q]);s()},Oe=e==="single"?N.trim():e==="paste"?j.trim():Z&&v.idColumn;return r.default.createElement("aside",null,r.default.createElement("div",{className:"panel entry"},r.default.createElement("div",{className:"section-head"},r.default.createElement("h2",null,"查询化合物"),r.default.createElement("button",{className:"link muted",onClick:()=>{D(!1),e==="single"?f("槲皮素"):(a("paste"),u({paste:uo,kind:"auto"}),s("paste",uo,"auto"))}},r.default.createElement(Se,null),"载入示例")),r.default.createElement("div",{className:"segments mode"},[["single",le,"单个"],["paste",de,"批量"],["file",Me,"文件"]].map(([c,Q,K])=>r.default.createElement("button",{key:c,className:e===c?"on":"","aria-pressed":e===c,onClick:()=>a(c)},r.default.createElement(Q,null),K))),e==="single"?r.default.createElement(r.default.Fragment,null,r.default.createElement("div",{className:"auto",onBlur:c=>{c.currentTarget.contains(c.relatedTarget)||D(!1)}},r.default.createElement("label",{className:"field-label",htmlFor:"cl-input"},"名称、编号或结构"),r.default.createElement("div",{className:"search big"},r.default.createElement(le,null),r.default.createElement("input",{id:"cl-input",ref:ga,autoComplete:"off",value:N,onChange:c=>{u({q:c.target.value}),D(!0)},onFocus:()=>D(!0),onKeyDown:c=>{c.nativeEvent.isComposing||(c.key==="Enter"&&(c.preventDefault(),me()),c.key==="Escape"&&(D(!1),R(-1)),["ArrowDown","ArrowUp"].includes(c.key)&&g.length&&(c.preventDefault(),R((q+(c.key==="ArrowDown"?1:-1)+g.length)%g.length)))},placeholder:"名称 / CAS / SMILES"}),N&&r.default.createElement("button",{"aria-label":"清空输入",onClick:()=>{u({q:""}),B([]),ga.current?.focus()}},r.default.createElement(ce,null))),W&&g.length>0&&r.default.createElement("div",{className:"suggest"},g.map((c,Q)=>r.default.createElement("button",{key:$(c),className:q===Q?"on":"",onMouseDown:K=>K.preventDefault(),onClick:()=>He(c)},r.default.createElement("span",null,r.default.createElement("b",null,O(c)),r.default.createElement("small",null,[c.cas,c.cid&&"CID "+c.cid].filter(Boolean).join(" · "))),r.default.createElement(ve,null)))))):e==="paste"?r.default.createElement(r.default.Fragment,null,r.default.createElement("label",{className:"field-label",htmlFor:"cl-many"},"每行一个化合物"),r.default.createElement("textarea",{id:"cl-many",value:j,placeholder:`槲皮素
50-78-2
CID 2519`,onChange:c=>u({paste:c.target.value}),onKeyDown:c=>{c.key==="Enter"&&(c.ctrlKey||c.metaKey)&&me()}}),r.default.createElement("div",{className:"section-head footnote"},r.default.createElement("span",null,j?j.split(/\r?\n/).length:0," 行 · Ctrl + Enter"),r.default.createElement("button",{className:"link",onClick:()=>u({paste:""})},"清空"))):r.default.createElement(r.default.Fragment,null,r.default.createElement("input",{hidden:!0,type:"file",accept:".csv,.tsv,.xlsx,.sdf",ref:we,onChange:c=>{ke(c.target.files?.[0]),c.target.value=""}}),r.default.createElement("button",{className:"filebox"+(U?" hover":""),onClick:()=>we.current.click(),onDragOver:c=>{c.preventDefault(),ae(!0)},onDragLeave:()=>ae(!1),onDrop:c=>{c.preventDefault(),ae(!1),ke(c.dataTransfer.files[0])}},r.default.createElement(ma,null),r.default.createElement("strong",null,b?.name||"选择或拖入本地文件"),r.default.createElement("small",null,b?"点击更换文件":"CSV · TSV · XLSX · SDF")),b&&!Z&&r.default.createElement("p",{className:"hint"},"正在读取文件…"),Z&&v.format!=="sdf"&&r.default.createElement(r.default.Fragment,null,Z.visibleSheets?.length>0&&r.default.createElement("label",{className:"field-label"},"工作表",r.default.createElement("select",{value:v.sheet||"",onChange:c=>ke(b,{sheet:c.target.value,headerless:v.headerless})},Z.visibleSheets.map(c=>r.default.createElement("option",{key:c},c)))),r.default.createElement("label",{className:"field-label"},"化合物列",r.default.createElement("select",{value:v.idColumn||"",onChange:c=>u({options:{...v,idColumn:c.target.value}})},r.default.createElement("option",{value:""},"请选择列"),Z.headers.map(c=>r.default.createElement("option",{key:c},c)))),r.default.createElement("label",{className:"check"},r.default.createElement("input",{type:"checkbox",checked:!!v.headerless,onChange:c=>ke(b,{sheet:v.sheet,headerless:c.target.checked})}),"第一行也是数据"))),e!=="file"&&r.default.createElement("label",{className:"field-label"},"输入类型",r.default.createElement("select",{value:V,onChange:c=>u({kind:c.target.value})},Object.entries(Gt).filter(([c])=>c!=="mol").map(([c,Q])=>r.default.createElement("option",{key:c,value:c},Q)))),r.default.createElement("button",{className:"primary",disabled:C||!Oe,onClick:me},C?r.default.createElement(Y,{className:"spin"}):r.default.createElement(le,null),C?"正在核对…":e==="single"?"查询化合物":"开始核对"),e==="single"&&r.default.createElement(r.default.Fragment,null,r.default.createElement("span",{className:"field-label"},"快速体验"),r.default.createElement("div",{className:"examples"},["槲皮素","咖啡因","阿司匹林","山奈酚","芦丁","布洛芬"].map(c=>r.default.createElement("button",{className:"pill"+(N===c?" on":""),key:c,onClick:()=>f(c)},c)))),e!=="single"&&r.default.createElement("p",{className:"hint"},"上限 10,000 行。用「名称 | CAS」交叉核对，保留竖线两边的空格。文件仅在本地处理。")),r.default.createElement("div",{className:"panel recent"},r.default.createElement("div",{className:"section-head"},r.default.createElement("h3",null,r.default.createElement(Ce,null),"最近查看"),p.length>0&&r.default.createElement("button",{className:"link muted",onClick:()=>L([])},"清空")),p.length?p.map(c=>r.default.createElement("button",{className:"recentItem",key:$(c),onClick:()=>f(c.cid?"CID "+c.cid:c.key,O(c))},r.default.createElement("span",null,O(c)),r.default.createElement("small",null,c.cas||c.chembl||""),r.default.createElement(G,null))):r.default.createElement("p",{className:"hint"},"查询后可在这里切换分子。历史只保留在当前面板。")),r.default.createElement("div",{className:"leftnote"},r.default.createElement("button",{className:"link",onClick:i},r.default.createElement(qe,null),"数据与隐私"),r.default.createElement("span",null,"v0.1.0"),r.default.createElement("p",null,"本地收录 ",M(m.size)," 个分子")))}function fo({rows:e,open:a,info:l,cursor:u,setCursor:d}){let s=Fo(e),{state:f="",q:p="",page:L=0}=u,h=["#287af4","#16ac99","#efaa3a","#e65e77","#8ca3c4","#9766dd"],C=Oa.map((i,S)=>({key:i,label:ba[i],n:s[i],color:h[S]})).filter(i=>i.n),m=e.map((i,S)=>[i,S]).filter(([i])=>(!f||f===i.status)&&(!p||[i.input,i.match?.zh,i.match?.name,i.match?.cid,i.match?.chembl].join(" ").toLowerCase().includes(p.toLowerCase())));return r.default.createElement("div",{className:"panel batch"},r.default.createElement("div",{className:"section-head"},r.default.createElement("h2",null,"逐行核对"),r.default.createElement("span",null,[l.file,l.sheet,l.idColumn].filter(Boolean).join(" · ")||"粘贴的名单")),r.default.createElement("div",{className:"batch-summary"},r.default.createElement(za,{entries:C,count:e.length,center:"总行数",unit:"行",choose:i=>d({state:i})}),r.default.createElement("section",null,r.default.createElement("p",null,"唯一结构 ",r.default.createElement("b",null,s.unique)),r.default.createElement("p",null,"重复结构行 ",r.default.createElement("b",null,s.duplicates)),r.default.createElement("p",null,"需复核 ",r.default.createElement("b",null,e.length-s.confirmed-s.related)),r.default.createElement("small",null,"按已匹配的完整结构编号统计"))),r.default.createElement("div",{className:"filter-row"},r.default.createElement("label",{className:"search"},r.default.createElement(le,null),r.default.createElement("input",{type:"search",placeholder:"搜索原始输入、名称、编号","aria-label":"搜索核对结果",value:p,onChange:i=>d({state:f,q:i.target.value})})),r.default.createElement("select",{"aria-label":"筛选判定",value:f,onChange:i=>d({state:i.target.value,q:p})},r.default.createElement("option",{value:""},"全部 ",e.length," 行"),C.map(i=>r.default.createElement("option",{value:i.key,key:i.key},i.label," ",i.n))),r.default.createElement("button",{className:"icon",title:"清空筛选",onClick:()=>d({})},r.default.createElement(Se,null))),r.default.createElement("div",{className:"scroll-table"},r.default.createElement("table",{className:"batch-table"},r.default.createElement("thead",null,r.default.createElement("tr",null,r.default.createElement("th",null,"行"),r.default.createElement("th",null,"原始输入"),r.default.createElement("th",null,"判定"),r.default.createElement("th",null,"匹配结果"),r.default.createElement("th",null,"CAS 号"),r.default.createElement("th",null))),r.default.createElement("tbody",null,m.slice(L*12,L*12+12).map(([i,S])=>r.default.createElement("tr",{key:S,onClick:()=>a(S)},r.default.createElement("td",null,i.row),r.default.createElement("td",{title:i.input},r.default.createElement("button",{className:"link one"},i.input||"空行")),r.default.createElement("td",null,r.default.createElement(Ze,{value:i.status,reason:i.reason})),r.default.createElement("td",null,i.match?r.default.createElement(r.default.Fragment,null,r.default.createElement("b",null,O(i.match)),r.default.createElement("small",null,i.match.cid?"CID "+i.match.cid:i.match.chembl)):i.candidates?.length?i.candidates.length+" 个候选":i.reason),r.default.createElement("td",null,i.match?.cas||"—"),r.default.createElement("td",null,r.default.createElement(G,{size:15}))))))),!m.length&&r.default.createElement("div",{className:"empty"},"筛选后无记录"),r.default.createElement(Je,{page:L,set:i=>d({state:f,q:p,page:i}),total:m.length,size:12}),r.default.createElement("p",{className:"hint"},"点击一行查看身份与证据。Excel 保留完整原表顺序、所有复核项和已载入的活性，不受当前筛选影响。"))}function Fo(e){return r.default.useMemo(()=>Vt(e),[e])}var io='data:image/svg+xml,<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 64 64">%0A<defs><linearGradient id="a" x1="0" y1="0" x2=".82" y2="1"><stop stop-color="%2342bbff"/><stop offset=".6" stop-color="%23287af2"/><stop offset="1" stop-color="%231652d3"/></linearGradient></defs>%0A<rect width="64" height="64" rx="18" fill="url(%23a)"/>%0A<g fill="none" stroke="white" stroke-width="3.6" stroke-linejoin="round" stroke-linecap="round"><path d="M12 20 28 11 44 20V38L28 47 12 38Z"/><path d="M19 24 28 19M37 25V34M19 34 27 39M44 38 52 48"/></g><circle cx="44" cy="20" r="5.3" fill="%238ffff2"/><circle cx="53" cy="49" r="4.2" fill="white"/></svg>%0A';var no=`/* All rules stay inside the plugin surface. Container widths also cover split DSH windows. */
.cl-app {
  --ink: #173459;
  --sub: #4c6587;
  --muted: #627c9e;
  --line: #dae6f6;
  --blue: #1964d6;
  --aqua: #038678;
  --tint: #ebf4ff;
  --pale: #f5f9ff;
  --radius: 18px;
  --paper: white;
  color: var(--ink);
  width: 100%;
  height: 100%;
  min-width: 0;
  min-height: 0;
  overflow: auto;
  container: cl / inline-size;
  isolation: isolate;
  font:
    14px/1.55 Inter,
    -apple-system,
    BlinkMacSystemFont,
    'Segoe UI',
    Arial,
    'PingFang SC',
    'Microsoft YaHei UI',
    'Microsoft YaHei',
    'Noto Sans CJK SC',
    sans-serif;
  letter-spacing: normal;
  text-align: left;
  font-variant-numeric: tabular-nums;
  color-scheme: light;
  background:
    radial-gradient(ellipse 65% 500px at 88% -10%, #d9ebff, transparent),
    linear-gradient(150deg, #e9f3ff 0%, #f5f9ff 60%, #eaf4ff 100%);
}
.cl-app *,
.cl-app *:after,
.cl-app *:before {
  box-sizing: border-box;
}
.cl-app
  :where(
    h1,
    h2,
    h3,
    h4,
    p,
    small,
    dt,
    dd,
    dl,
    ul,
    li,
    button,
    input,
    select,
    textarea,
    table,
    th,
    td,
    pre,
    main,
    section,
    aside,
    nav,
    header,
    footer
  ) {
  margin: 0;
  padding: 0;
  font: inherit;
  color: inherit;
  letter-spacing: inherit;
  text-transform: none;
}
.cl-app :where(button, input, select, textarea) {
  border: 0;
  background: transparent;
  box-shadow: none;
  min-width: 0;
}
.cl-app :where(button, a, select) {
  cursor: pointer;
}
.cl-app button {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  color: var(--sub);
  gap: 6px;
  border-radius: 9px;
  font-weight: 550;
  line-height: 1.42;
  transition:
    background 0.15s,
    color 0.15s,
    border-color 0.15s,
    box-shadow 0.15s;
}
.cl-app button:hover:not(:disabled) {
  color: var(--blue);
  background: #edf5ff;
}
.cl-app :where(button, a, input, select, textarea, [tabindex]):focus-visible {
  outline: 3px solid #82b6ff;
  outline-offset: 2px;
}
.cl-app button:disabled {
  opacity: 0.5;
  cursor: default;
}
.cl-app
  :where(
    button,
    a,
    .cl-header,
    .tag,
    .section-head,
    .assay,
    .state,
    .privacy,
    .source-note,
    .related,
    .network-busy,
    .doc,
    .search
  )
  svg:not([viewBox='0 0 120 120']) {
  flex: none;
  width: 16px;
  height: 16px;
  vertical-align: middle;
}
.cl-app a,
.cl-app .link {
  color: var(--blue);
  text-decoration: none;
  font-weight: 550;
}
.cl-app a {
  overflow-wrap: anywhere;
}
.cl-app a:hover {
  text-decoration: underline;
}
.cl-app a svg {
  display: inline-block !important;
  width: 12px !important;
  height: 12px !important;
  margin-left: 3px;
  vertical-align: -1px !important;
}
.cl-app .link {
  font-size: 13px;
  padding: 3px 4px;
  gap: 5px;
}
.cl-app .muted,
.cl-app .hint,
.cl-app small {
  color: var(--muted);
  font-weight: 400;
}
.cl-app small {
  font-size: 12px;
}
.cl-app .hint {
  font-size: 12.5px;
  line-height: 1.7;
  margin: 9px 0;
  overflow-wrap: anywhere;
}
.cl-app h1,
.cl-app h2,
.cl-app h3 {
  color: var(--ink);
  line-height: 1.4;
  font-weight: 700;
  overflow-wrap: anywhere;
}
.cl-app h1 {
  font-size: 25px;
  letter-spacing: 0.2px;
}
.cl-app h2 {
  font-size: 17px;
}
.cl-app h3 {
  font-size: 15px;
}
.cl-app h3 svg {
  margin-right: 7px;
  color: var(--blue);
}
.cl-app b,
.cl-app strong {
  font-weight: 650;
}
.cl-app .cl-main {
  margin: 0 auto;
  padding: 23px clamp(18px, 2.55cqw, 42px) 24px;
  max-width: 1510px;
}
.cl-app .cl-header,
.cl-app .section-head,
.cl-app .coverage,
.cl-app .headline,
.cl-app .tools,
.cl-app .brand,
.cl-app .coverage > div,
.cl-app .batchnav,
.cl-app .related {
  display: flex;
  align-items: center;
  gap: 10px;
  flex-wrap: wrap;
}
.cl-app .cl-header,
.cl-app .section-head,
.cl-app .coverage {
  justify-content: space-between;
}
.cl-app .cl-header {
  margin-bottom: 21px;
}
.cl-app .brand {
  gap: 11px;
}
.cl-app .brand img {
  height: 45px;
  width: 45px;
  border-radius: 14px;
  box-shadow: 0 5px 12px #397edd27;
}
.cl-app .brand strong {
  font-size: 22px;
  line-height: 1.35;
  color: #112e54;
  font-weight: 750;
}
.cl-app .brand span {
  font-size: 16px;
  color: #547ba7;
  font-weight: 650;
}
.cl-app .tools {
  gap: 8px;
}
.cl-app .tools.middle {
  justify-content: center;
}
.cl-app .tools.end {
  justify-content: flex-end;
  margin-top: 20px;
}
.cl-app .btn,
.cl-app .icon {
  border: 1px solid #d4e3f6;
  background: #fff;
  min-height: 36px;
  font-size: 13px;
  color: #224367;
  box-shadow: 0 1px 2px #2d5d9408;
}
.cl-app .btn {
  padding: 7px 13px;
}
.cl-app .icon {
  width: 36px;
}
.cl-app .btn:hover,
.cl-app .icon:hover {
  border-color: #95bff7;
}
.cl-app .icon svg {
  width: 18px;
  height: 18px;
}
.cl-app .btn.tint,
.cl-app .cl-header .btn:nth-child(3) {
  color: #155ec6;
  border-color: #c6dbfc;
}
.cl-app .btn.tint {
  background: #f1f7ff;
}
.cl-app .privacy {
  padding: 6px 8px;
  color: #2164b6;
  font-size: 13px;
}
.cl-app .split {
  display: grid;
  grid-template-columns: clamp(275px, 24.6cqw, 325px) minmax(0, 1fr);
  gap: 20px;
  align-items: start;
}
.cl-app aside,
.cl-app .right {
  min-width: 0;
  display: flex;
  flex-direction: column;
  gap: 16px;
  scroll-margin-top: 12px;
}
.cl-app .panel {
  background: var(--paper);
  border: 1px solid #e2ebf8;
  border-radius: var(--radius);
  box-shadow:
    0 5px 20px #31578209,
    0 1px 3px #3662a206;
  min-width: 0;
  padding: 21px 22px;
}
.cl-app .entry {
  padding: 21px 19px 23px;
}
.cl-app .segments {
  display: flex;
  align-items: stretch;
  background: #edf4fd;
  border-radius: 11px;
  padding: 4px;
  gap: 3px;
}
.cl-app .segments button {
  flex: 1;
  font-size: 13px;
  font-weight: 600;
  padding: 7px 3px;
  border-radius: 8px;
}
.cl-app .segments button.on {
  background: #fff;
  box-shadow: 0 1px 5px #264c9621;
  color: var(--blue);
}
.cl-app .segments.tiny {
  padding: 3px;
  border-radius: 9px;
}
.cl-app .segments.tiny button {
  padding: 4px 10px;
  font-size: 12.5px;
  white-space: nowrap;
  border-radius: 6px;
}
.cl-app .segments.mode {
  margin-top: 17px;
}
.cl-app .field-label {
  display: block;
  font-weight: 600;
  font-size: 13px;
  line-height: 1.5;
  color: #365170;
  margin: 18px 0 8px;
}
.cl-app .auto {
  position: relative;
}
.cl-app .search,
.cl-app select,
.cl-app textarea {
  display: flex;
  align-items: center;
  gap: 8px;
  padding: 0 10px;
  width: 100%;
  height: 36px;
  font-size: 13px;
  line-height: 1.45;
  font-weight: 450;
  border: 1px solid var(--line);
  color: var(--ink);
  background: #fff;
  border-radius: 9px;
  min-width: 0;
}
.cl-app .search:focus-within,
.cl-app select:focus,
.cl-app textarea:focus {
  outline: none;
  box-shadow: 0 0 0 3px #2779ff1c;
  border-color: #649ef6;
}
.cl-app .search svg,
.cl-app .search button {
  color: #7188a7;
}
.cl-app .search input {
  color: var(--ink);
  outline: 0;
  flex: 1;
  width: 0;
  height: 100%;
  background: transparent;
}
.cl-app .search input::placeholder,
.cl-app textarea::placeholder {
  color: #8196b2;
}
.cl-app .search.big,
.cl-app .field-label select {
  height: 41px;
  font-size: 14px;
}
.cl-app .field-label select {
  margin-top: 8px;
}
.cl-app .search.big input {
  font-size: 15px;
}
.cl-app .suggest {
  position: absolute;
  max-height: 285px;
  overflow: auto;
  left: 0;
  right: 0;
  top: calc(100% + 5px);
  border: 1px solid var(--line);
  box-shadow: 0 13px 36px #12396624;
  border-radius: 12px;
  padding: 6px;
  background: #fff;
  z-index: 3;
}
.cl-app .suggest button,
.cl-app .recentItem {
  width: 100%;
  text-align: left;
  padding: 9px;
  justify-content: space-between;
}
.cl-app .suggest button.on {
  background: var(--tint);
}
.cl-app .suggest span {
  min-width: 0;
}
.cl-app .suggest b,
.cl-app .suggest small,
.cl-app .recentItem span,
.cl-app .recentItem small {
  display: block;
  white-space: nowrap;
  overflow: hidden;
  text-overflow: ellipsis;
}
.cl-app .suggest small {
  margin-top: 3px;
}
.cl-app .primary {
  height: 45px;
  width: 100%;
  margin-top: 12px;
  color: white;
  background: linear-gradient(112deg, #338cfb, #2266e6);
  box-shadow: 0 4px 11px #266de62e;
  font-weight: 650;
  font-size: 15px;
  letter-spacing: 0.3px;
}
.cl-app button.primary:hover:not(:disabled) {
  background: linear-gradient(112deg, #207ded, #1359d9);
  color: #fff;
  box-shadow: 0 5px 14px #266de643;
}
.cl-app .primary svg {
  width: 18px;
  height: 18px;
}
.cl-app .examples {
  display: flex;
  flex-wrap: wrap;
  gap: 8px;
}
.cl-app .pill {
  display: inline-flex;
  border-radius: 20px;
  padding: 5px 11px;
  background: #f4f8fe;
  border: 1px solid #e3ecfa;
  color: #42638f;
  font-size: 12.5px;
  font-weight: 500;
}
.cl-app .pill.on {
  color: #155ec9;
  border-color: #bbd7fe;
  background: #e8f3ff;
}
.cl-app .recent {
  padding: 17px 18px 12px;
}
.cl-app .recent .section-head {
  margin-bottom: 9px;
}
.cl-app .recentItem {
  border-top: 1px solid #eff4fa;
  border-radius: 0;
  padding: 10px 0;
  gap: 8px;
  font-size: 13px;
}
.cl-app .recentItem span {
  margin-right: auto;
  color: #1b406a;
}
.cl-app .recentItem small {
  flex: none;
}
.cl-app .leftnote {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  padding: 0 10px;
  justify-content: space-between;
  font-size: 12px;
  color: var(--muted);
}
.cl-app .leftnote p {
  width: 100%;
  padding: 4px;
}
.cl-app textarea {
  height: 174px;
  max-height: 440px;
  resize: vertical;
  display: block;
  line-height: 1.7;
  padding: 11px;
}
.cl-app .footnote {
  font-size: 12px;
  margin: 5px 1px;
}
.cl-app .filebox {
  padding: 22px 12px;
  display: flex;
  flex-direction: column;
  gap: 10px;
  border: 1.5px dashed #9ebfe9;
  background: #f6faff;
  color: var(--blue);
  width: 100%;
  margin-top: 15px;
  overflow-wrap: anywhere;
}
.cl-app .filebox svg {
  width: 26px;
  height: 26px;
}
.cl-app .filebox.hover {
  background: #e3f1ff;
}
.cl-app .check {
  display: flex;
  align-items: center;
  gap: 7px;
  font-size: 13px;
  color: var(--sub);
  padding: 7px 0;
}
.cl-app input[type='checkbox'] {
  appearance: auto;
  accent-color: var(--blue);
  width: 15px;
  height: 15px;
}
.cl-app .top {
  padding-bottom: 0;
}
.cl-app .hero {
  display: grid;
  grid-template-columns: minmax(207px, 32%) minmax(0, 1fr);
  gap: clamp(14px, 1.7cqw, 28px);
  align-items: stretch;
  margin: 15px 0 19px;
}
.cl-app .molecule {
  position: relative;
  min-height: 200px;
  border-radius: 13px;
  border: 1px solid #dce9fa;
  overflow: hidden;
  background-color: #f8fbff;
  background-image: radial-gradient(#bfd7f596 0.85px, transparent 0.94px);
  background-size: 13px 13px;
  cursor: zoom-in;
}
.cl-app .molecule:hover:not(:disabled) {
  background-color: #f1f7ff;
  background-image: radial-gradient(#bed6f4 1px, transparent 1px);
  background-size: 13px 13px;
  border-color: #9bc5ff;
}
.cl-app .molecule img {
  position: absolute;
  width: 97%;
  height: 94%;
  object-fit: contain;
}
.cl-app .molecule .stamp,
.cl-app .expand {
  display: flex;
  position: absolute;
  align-items: center;
  justify-content: center;
  z-index: 1;
  border: 1px solid #dce7f7;
  background: #ffffffdb;
  color: #4c76ab;
}
.cl-app .stamp {
  left: 10px;
  top: 10px;
  padding: 2px 6px;
  border-radius: 6px;
  font-size: 11.5px;
  font-weight: 650;
}
.cl-app .expand {
  right: 9px;
  bottom: 9px;
  width: 27px;
  height: 27px;
  border-radius: 7px;
}
.cl-app .summary {
  min-width: 0;
  padding: 2px 0;
}
.cl-app .summary h1 {
  font-size: clamp(22px, 2cqw, 28px);
}
.cl-app .state,
.cl-app .tag {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  gap: 4px;
  background: #eff4fc;
  color: #466593;
  border-radius: 7px;
  padding: 3px 8px;
  line-height: 1.5;
  font-size: 12px;
  font-weight: 600;
  white-space: nowrap;
}
.cl-app .state svg {
  width: 13px;
  height: 13px;
}
.cl-app .confirmed,
.cl-app .state.related {
  color: #00806d;
  background: #e1f7f1;
}
.cl-app .state.conflict,
.cl-app .state.invalid {
  color: #a32b4d;
  background: #ffedf2;
}
.cl-app .state.ambiguous,
.cl-app .notice,
.cl-app .caution {
  color: #9b580a;
  background: #fff3dc;
}
.cl-app .othername {
  white-space: nowrap;
  overflow: hidden;
  text-overflow: ellipsis;
  color: #627b9b;
  font-size: 15px;
  font-weight: 500;
  line-height: 1.5;
  margin-top: 2px;
}
.cl-app .metrics {
  display: flex;
  justify-content: flex-start;
  align-items: stretch;
  flex-wrap: wrap;
  row-gap: 12px;
  margin: 17px 0 14px;
}
.cl-app .metrics > div {
  padding: 0 clamp(10px, 1.4cqw, 23px);
  border-left: 1px solid #e1ebf8;
  min-width: 0;
}
.cl-app .metrics > div:first-child {
  padding-left: 0;
  border-left: 0;
}
.cl-app .metrics > div:last-child {
  padding-right: 0;
}
.cl-app .metrics > div > div {
  color: var(--muted);
  font-size: 12px;
}
.cl-app .metrics small {
  font-size: 11px;
}
.cl-app .metrics b {
  font-size: clamp(16px, 1.38cqw, 20px);
  font-weight: 650;
  line-height: 1.4;
  display: block;
  margin-top: 3px;
  overflow-wrap: anywhere;
}
.cl-app .ids {
  display: flex;
  align-items: center;
  gap: 4px 15px;
  flex-wrap: wrap;
  margin-bottom: 14px;
}
.cl-app .ids > span {
  display: inline-flex;
  align-items: center;
  gap: 5px;
  font-size: 13px;
  color: #2c4d76;
  font-weight: 550;
}
.cl-app .ids a svg {
  display: none !important;
}
.cl-app .copy {
  padding: 3px;
  border-radius: 5px;
  color: #6481a7;
}
.cl-app .copy svg {
  width: 14px;
  height: 14px;
}
.cl-app .copy.copied {
  color: #00846c;
}
.cl-app .copy.labeled {
  padding: 6px 9px;
  color: var(--blue);
  font-size: 13px;
}
.cl-app div.related {
  border-top: 1px solid #e4edf8;
  padding: 10px 0;
  color: var(--sub);
  font-size: 13px;
  gap: 5px 10px;
}
.cl-app .related small {
  margin-left: auto;
}
.cl-app .related svg {
  color: var(--blue);
}
.cl-app .lower {
  padding-top: 0;
}
.cl-app .viewtabs {
  display: flex;
  border-bottom: 1px solid #e0eaf7;
  gap: clamp(10px, 2cqw, 36px);
  min-height: 55px;
  flex-wrap: wrap;
}
.cl-app .viewtabs button {
  position: relative;
  border-radius: 0;
  gap: 7px;
  color: #527096;
  padding: 15px 5px 13px;
  font-weight: 600;
  font-size: 14px;
}
.cl-app .viewtabs button:hover:not(:disabled) {
  background: transparent;
}
.cl-app .viewtabs button.on {
  color: var(--blue);
}
.cl-app .viewtabs button.on:after {
  content: '';
  position: absolute;
  bottom: -1px;
  height: 3px;
  left: 0;
  right: 0;
  border-radius: 3px 3px 0 0;
  background: #2676ef;
}
.cl-app .viewtabs svg {
  width: 17px;
  height: 17px;
}
.cl-app .coverage {
  padding: 13px 0 12px;
  min-height: 51px;
  font-size: 12.5px;
  color: #547295;
}
.cl-app .coverage > div {
  gap: 7px;
}
.cl-app .coverage .tag {
  font-size: 11px;
  padding: 2px 6px;
  background: #edf4fe;
  color: #386ba7;
}
.cl-app .overview-grid,
.cl-app .batch-summary {
  background: linear-gradient(112deg, #f7fbff, #f0f7ff);
  border: 1px solid #e0ebf9;
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 0;
  padding: 17px 0;
  border-radius: 14px;
}
.cl-app .overview-grid section,
.cl-app .batch-summary > * {
  padding: 0 clamp(14px, 1.7cqw, 26px);
  min-width: 0;
}
.cl-app .overview-grid section + section,
.cl-app .batch-summary section {
  border-left: 1px solid #dce7f5;
}
.cl-app .section-head > span {
  color: var(--muted);
  font-size: 12px;
  overflow-wrap: anywhere;
}
.cl-app .overview-grid .section-head {
  height: 32px;
}
.cl-app .ringGroup {
  display: flex;
  align-items: center;
  gap: clamp(12px, 1.4cqw, 26px);
  margin-top: 8px;
  min-height: 142px;
}
.cl-app .ring {
  position: relative;
  width: 40%;
  min-width: 102px;
  max-width: 150px;
  aspect-ratio: 1;
  flex: none;
}
.cl-app .ring > svg {
  width: 100%;
  height: 100%;
  display: block;
  overflow: visible;
}
.cl-app .ring circle[role='button'] {
  cursor: pointer;
  transition: stroke-width 0.16s;
}
.cl-app .ring button {
  position: absolute;
  inset: 20%;
  flex-direction: column;
  gap: 2px;
  border-radius: 100%;
  color: var(--ink);
}
.cl-app .ring b {
  font-size: clamp(21px, 2.2cqw, 30px);
  font-weight: 700;
  line-height: 1.15;
}
.cl-app .ring button span {
  font-size: 11.5px;
  color: var(--muted);
  font-weight: 450;
}
.cl-app .ringLegend,
.cl-app .bars {
  display: flex;
  flex-direction: column;
  flex: 1;
  min-width: 0;
}
.cl-app .ringLegend button,
.cl-app .bars button {
  font-size: 13px;
  display: grid;
  grid-template-columns: 10px 1fr auto 44px;
  min-height: 30px;
  gap: 8px;
  align-items: center;
  padding: 3px 2px;
  text-align: left;
  color: #385574;
}
.cl-app .ringLegend i,
.cl-app .assay i {
  display: inline-block;
  width: 9px;
  height: 9px;
  border-radius: 3px;
}
.cl-app .ringLegend b,
.cl-app .bars strong {
  text-align: right;
  color: #19375f;
}
.cl-app .ringLegend small {
  text-align: right;
}
.cl-app .bars {
  margin-top: 9px;
  min-height: 140px;
  justify-content: center;
}
.cl-app .bars button {
  grid-template-columns: minmax(54px, 28%) 1fr 29px;
  min-height: 28px;
}
.cl-app .bars span {
  white-space: nowrap;
  overflow: hidden;
  text-overflow: ellipsis;
}
.cl-app .bars i,
.cl-app .meter {
  display: block;
  background: #e1ecfa;
  border-radius: 10px;
  height: 9px;
}
.cl-app .bars b,
.cl-app .meter i {
  display: block;
  background: linear-gradient(90deg, #4e9afb, #236ee5);
  border-radius: 10px;
  height: 100%;
  min-width: 3px;
}
.cl-app .overview-links {
  display: grid;
  grid-template-columns: repeat(3, 1fr);
  padding: 13px 0 14px;
  border-bottom: 1px solid #e3ecf8;
}
.cl-app .overview-links button {
  padding: 6px;
  gap: 9px;
  font-size: 13px;
  border-radius: 0;
}
.cl-app .overview-links button + button {
  border-left: 1px solid #deebfa;
}
.cl-app .overview-links svg:first-child {
  color: #2c76df;
}
.cl-app .overview-links svg:last-child {
  width: 14px;
  color: #6380a5;
}
.cl-app .overview-links b {
  font-size: 17px;
  color: #173763;
}
.cl-app .soft-top {
  padding: 15px 0 10px;
}
.cl-app .scroll-table {
  overflow: auto;
  width: 100%;
  border-radius: 10px;
}
.cl-app table {
  border-collapse: collapse;
  text-align: left;
  width: 100%;
  table-layout: fixed;
  min-width: 470px;
  font-size: 13px;
  line-height: 1.5;
}
.cl-app th,
.cl-app td {
  padding: 10px;
  text-align: left;
  overflow-wrap: anywhere;
  border-bottom: 1px solid #e7eff9;
  color: #2e4c72;
  vertical-align: middle;
}
.cl-app th {
  color: #3e5c82;
  font-size: 12.5px;
  font-weight: 600;
  background: #ecf5ff;
  border-bottom: 0;
  white-space: nowrap;
}
.cl-app td small {
  display: block;
  white-space: nowrap;
  text-overflow: ellipsis;
  overflow: hidden;
}
.cl-app td .one {
  max-width: 100%;
  text-overflow: ellipsis;
  overflow: hidden;
  white-space: nowrap;
  display: block;
  text-align: left;
  padding-left: 0;
}
.cl-app .measurements {
  min-width: 590px;
}
.cl-app .measurements th:nth-child(1) {
  width: 28%;
}
.cl-app .measurements th:nth-child(2) {
  width: 13%;
}
.cl-app .measurements th:nth-child(3) {
  width: 13%;
}
.cl-app .measurements th:nth-child(4) {
  width: 25%;
}
.cl-app .measurements th:last-child,
.cl-app .batch-table th:last-child {
  width: 29px;
}
.cl-app .measurements tbody tr,
.cl-app .batch-table tbody tr {
  cursor: pointer;
}
.cl-app .measurements tbody tr:hover,
.cl-app .batch-table tbody tr:hover {
  background: #f3f8ff;
}
.cl-app .assay {
  display: inline-flex;
  align-items: center;
  gap: 6px;
}
.cl-app .assay i {
  width: 7px;
  height: 7px;
  border-radius: 50%;
}
.cl-app .source-note {
  display: flex;
  gap: 6px;
  align-items: start;
  padding-top: 10px;
}
.cl-app .source-note svg {
  margin-top: 3px;
}
.cl-app .filter-row {
  display: flex;
  align-items: center;
  gap: 7px;
  flex-wrap: wrap;
  margin: 13px 0;
}
.cl-app .filter-row .search {
  flex: 1.5;
  min-width: 162px;
}
.cl-app .filter-row select {
  flex: 1;
  min-width: 105px;
  max-width: 175px;
}
.cl-app .pager,
.cl-app .doc {
  display: flex;
  gap: 10px;
  align-items: center;
  justify-content: flex-end;
  padding-top: 14px;
  font-size: 13px;
  color: var(--sub);
}
.cl-app .pager label {
  display: flex;
  align-items: center;
  white-space: nowrap;
  gap: 6px;
}
.cl-app .pager select {
  width: auto;
}
.cl-app .doc {
  border-bottom: 1px solid var(--line);
  padding: 11px 0;
}
.cl-app .doc div {
  margin-right: auto;
  min-width: 0;
}
.cl-app .doc small {
  display: block;
}
.cl-app .doc .link {
  flex: none;
}
.cl-app .distribution,
.cl-app .network,
.cl-app .desc {
  border: 1px solid var(--line);
  background: #f6faff;
  border-radius: 13px;
  padding: 13px 16px;
  margin-top: 12px;
}
.cl-app .plot {
  height: 101px;
  margin: 10px 17px 30px;
  position: relative;
  border-bottom: 1px solid #b3cbed;
}
.cl-app .plot i {
  position: absolute;
  height: 100%;
  border-left: 1px dashed #d3e3f8;
  font-style: normal;
}
.cl-app .plot span {
  position: absolute;
  bottom: -24px;
  transform: translateX(-50%);
  color: var(--muted);
  font-size: 12px;
}
.cl-app .plot button {
  width: 11px;
  height: 11px;
  position: absolute;
  transform: translateX(-50%);
  border: 1px solid #fff;
  opacity: 0.84;
}
.cl-app .plot button:hover {
  box-shadow: 0 0 0 4px #1672ee38;
  z-index: 2;
}
.cl-app .network > svg {
  display: block;
  width: 100%;
  height: auto;
  max-height: 380px;
}
.cl-app .network g {
  cursor: pointer;
  outline: none;
}
.cl-app .network path {
  stroke: #adc8ec;
  fill: none;
}
.cl-app .network rect {
  stroke: #cfdef4;
  fill: white;
}
.cl-app .network g text {
  fill: #24456b;
}
.cl-app .network g.active rect,
.cl-app .network g:hover rect,
.cl-app .network g:focus-visible rect {
  stroke: #3985f7;
  fill: #e8f3ff;
  stroke-width: 2;
}
.cl-app .network g.active path {
  stroke: #3985f7;
}
.cl-app .node-detail,
.cl-app .candidate {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  justify-content: space-between;
  gap: 12px;
  padding: 15px 6px 0;
  border-top: 1px solid var(--line);
  font-size: 13px;
  overflow-wrap: anywhere;
}
.cl-app .node-detail p,
.cl-app .candidate p {
  margin: 5px 0;
  color: var(--sub);
}
.cl-app .mobile-targets {
  display: none;
}
.cl-app .properties h3 {
  margin: 19px 0 8px;
}
.cl-app .rules {
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 14px 24px;
  padding: 9px 0;
}
.cl-app .rules > div > div:first-child {
  display: flex;
  justify-content: space-between;
  margin-bottom: 7px;
}
.cl-app .meter {
  position: relative;
}
.cl-app .meter:after {
  content: '';
  position: absolute;
  width: 2px;
  top: -2px;
  height: 13px;
  background: #5b7190;
  left: 80%;
}
.cl-app .batch-summary {
  margin-top: 16px;
  grid-template-columns: 1.3fr 1fr;
  align-items: center;
}
.cl-app .batch-summary .ringGroup {
  margin-top: 0;
}
.cl-app .batch-summary p {
  display: flex;
  align-items: center;
  justify-content: space-between;
  padding: 4px 0;
  font-size: 13px;
  color: var(--sub);
}
.cl-app .batch-summary b {
  font-size: 18px;
  color: var(--ink);
}
.cl-app .batch-table {
  min-width: 590px;
}
.cl-app .batch-table th:first-child {
  width: 48px;
}
.cl-app .batch-table th:nth-child(3) {
  width: 100px;
}
.cl-app .batch-table th:nth-child(5) {
  width: 115px;
}
.cl-app .batchnav {
  padding: 6px 12px;
  background: white;
  border-radius: 13px;
  border: 1px solid var(--line);
  font-size: 13px;
}
.cl-app .batchnav span {
  margin-right: auto;
  flex: 1;
  overflow-wrap: anywhere;
}
.cl-app .cl-footer {
  display: flex;
  flex-wrap: wrap;
  gap: 9px 18px;
  align-items: center;
  justify-content: center;
  margin-top: 22px;
  font-size: 12px;
  color: var(--muted);
}
.cl-app .cl-footer a {
  color: #536f94;
  font-weight: 450;
}
.cl-app .empty,
.cl-app .loading {
  text-align: center;
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 10px;
  color: var(--muted);
  padding: 25px 12px;
  min-height: 136px;
}
.cl-app .empty {
  flex-direction: column;
}
.cl-app .empty > svg {
  color: #689cdd;
}
.cl-app .spin {
  animation: cl-spin 0.9s linear infinite;
  color: #3581ef;
}
@keyframes cl-spin {
  to {
    transform: rotate(360deg);
  }
}
.cl-app .toast {
  position: sticky;
  z-index: 11;
  bottom: 18px;
  display: flex;
  gap: 18px;
  align-items: center;
  max-width: 92%;
  width: fit-content;
  margin: 0 auto;
  padding: 12px 17px;
  background: #143761;
  color: white;
  box-shadow: 0 9px 27px #132e4d29;
  border-radius: 11px;
  overflow-wrap: anywhere;
}
.cl-app .toast button {
  color: white;
}
.cl-app .network-busy {
  display: flex;
  gap: 8px;
  padding: 8px 14px;
  align-items: center;
  background: #fff;
  border-radius: 10px;
}
.cl-app .network-busy button {
  margin-left: auto;
}
.cl-app .cl-modal {
  margin: auto;
  padding: 0;
  border: 1px solid var(--line);
  border-radius: 20px;
  width: min(510px, 94vw);
  max-height: 90vh;
  box-shadow: 0 21px 80px #102d5d36;
  background: white;
  color: var(--ink);
  font: inherit;
  overflow: auto;
}
.cl-app .cl-modal.wide {
  width: min(695px, 94vw);
}
.cl-app .cl-modal::backdrop {
  background: #0c285d52;
  backdrop-filter: blur(3px);
}
.cl-app .cl-modal header {
  display: flex;
  align-items: center;
  justify-content: space-between;
  position: sticky;
  top: 0;
  padding: 15px 21px;
  background: white;
  border-bottom: 1px solid #e8eff8;
  z-index: 2;
}
.cl-app .dialog-body {
  padding: 20px 23px;
  overflow-wrap: anywhere;
}
.cl-app .dialog-body pre {
  background: var(--pale);
  padding: 12px;
  border-radius: 8px;
  white-space: pre-wrap;
  margin-top: 12px;
}
.cl-app .export-row {
  display: flex;
  gap: 13px;
  padding: 16px;
  text-align: left;
  margin-top: 14px;
  width: 100%;
  background: #f7faff;
  border: 1px solid #dce9f8;
}
.cl-app .export-row div {
  margin-right: auto;
}
.cl-app .export-row svg:first-child {
  width: 23px;
  height: 23px;
  color: var(--blue);
}
.cl-app .export-row small {
  display: block;
  margin-top: 4px;
}
.cl-app .notice {
  padding: 10px 14px;
  border-radius: 9px;
  margin-top: 12px;
}
.cl-app .details {
  margin: 16px 0 5px;
}
.cl-app .pair {
  display: flex;
  border-top: 1px solid #e7eef8;
  padding: 9px 0;
  align-items: flex-start;
  gap: 12px;
  font-size: 13.5px;
}
.cl-app .pair dt {
  color: var(--sub);
  flex: 0 0 105px;
}
.cl-app .pair dd {
  min-width: 0;
  overflow-wrap: anywhere;
}
.cl-app .pair .copy {
  vertical-align: middle;
  margin-left: 6px;
}
.cl-app .fullstructure img {
  display: block;
  width: 100%;
  max-height: 300px;
  object-fit: contain;
  margin: 8px auto 12px;
}
.cl-app .help p,
.cl-app .problem > p {
  font-size: 13.5px;
  color: var(--sub);
  line-height: 1.8;
  margin: 8px 0 17px;
}
.cl-app .candidate {
  padding: 16px 0;
}
`;var co=`@container cl (max-width:1120px) {
  .cl-app .split {
    gap: 14px;
    grid-template-columns: 264px minmax(0, 1fr);
  }
  .cl-app .cl-main {
    padding: 18px;
  }
  .cl-app .panel {
    padding: 17px;
  }
  .cl-app .panel.top {
    padding-bottom: 0;
  }
  .cl-app .panel.lower {
    padding-top: 0;
  }
  .cl-app .hero {
    grid-template-columns: minmax(185px, 31%) minmax(0, 1fr);
  }
  .cl-app .ids {
    gap: 4px 9px;
  }
  .cl-app .metrics > div {
    padding: 0 10px;
  }
  .cl-app .ringLegend button {
    gap: 5px;
    font-size: 12px;
  }
  .cl-app .ringGroup {
    gap: 11px;
  }
  .cl-app .overview-grid section,
  .cl-app .batch-summary > * {
    padding: 0 13px;
  }
  .cl-app .overview-grid {
    padding: 12px 0;
  }
  .cl-app .viewtabs {
    gap: 14px;
  }
  .cl-app .overview-links button {
    gap: 6px;
    padding: 6px 2px;
  }
}
@container cl (max-width:982px) {
  .cl-app .cl-main {
    padding: 14px;
  }
  .cl-app .cl-header {
    margin-bottom: 15px;
  }
  .cl-app .brand img {
    width: 38px;
    height: 38px;
    border-radius: 11px;
  }
  .cl-app .brand strong {
    font-size: 19px;
  }
  .cl-app .brand span {
    font-size: 14px;
  }
  .cl-app .split {
    grid-template-columns: 235px minmax(0, 1fr);
  }
  .cl-app .entry {
    padding: 15px;
  }
  .cl-app .segments.mode button {
    gap: 4px;
  }
  .cl-app .examples {
    gap: 6px;
  }
  .cl-app .pill {
    padding: 4px 8px;
  }
  .cl-app .metrics > div {
    padding: 0 8px;
    margin-bottom: 3px;
  }
  .cl-app .metrics {
    row-gap: 4px;
    margin: 10px 0;
  }
  .cl-app .hero {
    grid-template-columns: 34% 1fr;
    gap: 12px;
  }
  .cl-app .summary .ids {
    margin-bottom: 9px;
    gap: 4px 9px;
  }
  .cl-app .ring {
    min-width: 87px;
  }
  .cl-app .ringLegend button {
    gap: 4px;
    grid-template-columns: 9px 1fr auto 36px;
  }
  .cl-app .ring button span {
    font-size: 10px;
  }
  .cl-app .ringLegend small {
    font-size: 11px;
  }
  .cl-app .overview-grid section {
    padding: 0 10px;
  }
  .cl-app .bars button {
    font-size: 12px;
  }
  .cl-app .overview-links svg:last-child {
    display: none;
  }
  .cl-app .btn {
    padding: 7px 9px;
  }
  .cl-app .section-head h2 {
    font-size: 16px;
  }
  .cl-app .batch-summary {
    grid-template-columns: 1fr;
  }
  .cl-app .batch-summary section {
    margin-top: 16px;
    border: 0;
  }
}
@container cl (max-width:860px) {
  .cl-app .split {
    grid-template-columns: minmax(0, 1fr);
  }
  .cl-app .cl-header .privacy,
  .cl-app .recent,
  .cl-app .leftnote {
    display: none;
  }
  .cl-app .entry {
    display: grid;
    grid-template-columns: minmax(0, 1fr) 145px 135px;
    align-items: end;
    gap: 10px 12px;
  }
  .cl-app .entry .section-head {
    grid-column: 1/2;
    align-self: center;
  }
  .cl-app .entry .segments {
    margin: 0;
    grid-column: 2/4;
  }
  .cl-app .entry .field-label {
    margin: 0;
  }
  .cl-app .entry .primary {
    margin-top: 0;
    height: 41px;
  }
  .cl-app .entry .auto .field-label,
  .cl-app .entry .primary + .field-label {
    display: none;
  }
  .cl-app .entry .examples,
  .cl-app .entry textarea,
  .cl-app .entry .footnote,
  .cl-app .entry .filebox,
  .cl-app .entry .hint,
  .cl-app .entry .check {
    grid-column: 1/-1;
    margin: 0;
  }
  .cl-app .entry textarea {
    height: 120px;
  }
  .cl-app .entry:has(textarea) > .field-label,
  .cl-app .entry:has(.filebox) > .field-label {
    grid-column: 1/3;
  }
  .cl-app .entry .section-head.footnote {
    grid-column: 1/-1;
  }
  .cl-app .entry .filebox {
    padding: 12px;
  }
  .cl-app .ring {
    min-width: 98px;
  }
  .cl-app aside,
  .cl-app .right {
    gap: 12px;
  }
  .cl-app .viewtabs {
    justify-content: space-between;
  }
}
@container cl (max-width:655px) {
  .cl-app .cl-main {
    padding: 12px 10px;
  }
  .cl-app .cl-header {
    margin-bottom: 11px;
    gap: 6px;
  }
  .cl-app .brand {
    gap: 7px;
  }
  .cl-app .brand span {
    display: none;
  }
  .cl-app .brand strong {
    font-size: 17px;
  }
  .cl-app .brand img {
    width: 32px;
    height: 32px;
    border-radius: 9px;
  }
  .cl-app .cl-header .tools {
    gap: 5px;
  }
  .cl-app .cl-header .tools .btn {
    font-size: 12px;
    min-height: 31px;
    padding: 5px 8px;
    gap: 4px;
  }
  .cl-app .cl-header .icon {
    width: 31px;
    min-height: 31px;
  }
  .cl-app .panel {
    border-radius: 15px;
    padding: 14px;
  }
  .cl-app .panel.top {
    padding-bottom: 0;
  }
  .cl-app .panel.lower {
    padding-top: 0;
  }
  .cl-app .entry {
    grid-template-columns: minmax(0, 1fr) 120px;
    gap: 9px;
  }
  .cl-app .entry .segments {
    grid-row: 2;
    grid-column: 1/-1;
  }
  .cl-app .entry .section-head {
    grid-column: 1/-1;
  }
  .cl-app .entry .auto {
    grid-column: 1/-1;
  }
  .cl-app .entry:has(textarea) > .field-label,
  .cl-app .entry:has(.filebox) > .field-label {
    grid-column: 1/-1;
  }
  .cl-app .entry > .field-label:has(select) {
    font-size: 0;
  }
  .cl-app .field-label select {
    margin: 0;
  }
  .cl-app .entry .examples {
    display: grid;
    grid-template-columns: repeat(3, 1fr);
    padding: 2px 0;
  }
  .cl-app .entry .examples button {
    flex: none;
  }
  .cl-app .hero {
    grid-template-columns: 1fr;
    margin: 12px 0;
  }
  .cl-app .molecule {
    min-height: 151px;
  }
  .cl-app .summary .ids {
    gap: 5px 10px;
  }
  .cl-app .metrics {
    justify-content: space-between;
  }
  .cl-app .metrics > div {
    padding: 0 8px;
  }
  .cl-app .summary h1 {
    font-size: 21px;
  }
  .cl-app .othername {
    font-size: 14px;
  }
  .cl-app .related small {
    display: none;
  }
  .cl-app .viewtabs {
    gap: 2px;
    min-height: 44px;
    flex-wrap: nowrap;
  }
  .cl-app .viewtabs button {
    font-size: 13px;
    white-space: nowrap;
    gap: 3px;
    padding: 11px 3px;
  }
  .cl-app .viewtabs button svg {
    display: none;
  }
  .cl-app .overview-grid {
    grid-template-columns: 1fr;
    padding: 13px 16px;
    gap: 13px;
  }
  .cl-app .overview-grid section {
    padding: 0;
  }
  .cl-app .overview-grid section + section {
    padding-top: 12px;
    border-top: 1px solid #dce7f5;
    border-left: 0;
  }
  .cl-app .ringGroup {
    gap: 19px;
    min-height: 128px;
  }
  .cl-app .ringLegend button {
    font-size: 13px;
  }
  .cl-app .bars {
    margin-top: 5px;
  }
  .cl-app .overview-links button {
    flex-direction: column;
    gap: 4px;
    font-size: 12px;
  }
  .cl-app .overview-links button svg {
    display: none;
  }
  .cl-app .section-head {
    gap: 6px;
  }
  .cl-app .section-head .link {
    font-size: 12px;
  }
  .cl-app .node-detail {
    margin-top: 9px;
  }
  .cl-app .network > svg {
    display: none;
  }
  .cl-app .mobile-targets {
    display: flex;
    flex-direction: column;
    gap: 4px;
  }
  .cl-app .mobile-targets button {
    padding: 7px;
    font-size: 13px;
    justify-content: flex-start;
    text-align: left;
    overflow-wrap: anywhere;
  }
  .cl-app .mobile-targets .on {
    background: #deedff;
    color: var(--blue);
  }
  .cl-app .rules {
    grid-template-columns: 1fr;
  }
  .cl-app .pair dt {
    flex-basis: 84px;
  }
  .cl-app .filter-row .search {
    min-width: 100%;
  }
  .cl-app .dialog-body {
    padding: 16px;
  }
  .cl-app .measurements,
  .cl-app .batch-table {
    table-layout: auto;
    min-width: 0;
  }
  .cl-app .measurements :is(th, td):nth-child(5),
  .cl-app .measurements :is(th, td):nth-child(3),
  .cl-app .batch-table :is(th, td):nth-child(5),
  .cl-app .batch-table :is(th, td):last-child,
  .cl-app .measurements :is(th, td):last-child {
    display: none;
  }
  .cl-app :is(.measurements, .batch-table) :is(th, td) {
    padding: 9px 5px;
    font-size: 12px;
    width: auto;
  }
  .cl-app :is(.measurements, .batch-table) .one,
  .cl-app .measurements td small {
    white-space: normal;
    overflow-wrap: anywhere;
    word-break: break-word;
  }
  .cl-app .batch-table .state {
    font-size: 11px;
    padding: 3px 5px;
  }
  .cl-app .batch-table .state svg {
    display: none;
  }
  .cl-app .properties table {
    min-width: 0;
  }
  .cl-app .properties :is(td, th) {
    font-size: 12px;
    padding: 8px 5px;
    white-space: normal;
  }
  .cl-app .cl-footer {
    font-size: 11px;
    gap: 5px 10px;
  }
}
@container cl (max-width:467px) {
  .cl-app .cl-header .tools {
    width: 100%;
    margin-top: 4px;
  }
  .cl-app .cl-header .tools .privacy {
    display: flex;
    margin-right: auto;
    font-size: 12px;
    padding: 3px;
  }
  .cl-app .brand span {
    display: inline;
    font-size: 12px;
  }
  .cl-app .metrics > div {
    padding: 0 5px;
  }
  .cl-app .metrics b {
    font-size: 15px;
  }
  .cl-app .section-head .tools {
    gap: 1px;
  }
}
@container cl (max-width:355px) {
  .cl-app .cl-header .tools .privacy,
  .cl-app .brand span {
    display: none;
  }
  .cl-app .viewtabs button {
    font-size: 12px;
  }
  .cl-app .ringGroup {
    gap: 6px;
  }
  .cl-app .metrics {
    display: grid;
    grid-template-columns: 1fr 1fr;
  }
  .cl-app .metrics > div {
    border: 0;
    padding: 0;
  }
  .cl-app .entry {
    grid-template-columns: minmax(0, 1fr) 106px;
  }
  .cl-app .summary .tools {
    gap: 4px;
  }
}
@media (prefers-reduced-motion: reduce) {
  .cl-app * {
    transition: none !important;
    animation: none !important;
  }
}
.cl-app .state.related {
  display: inline-flex;
  flex-wrap: nowrap;
  gap: 4px;
}
.cl-app .coverage svg {
  width: 15px;
  height: 15px;
}
.cl-app .summary .metrics b {
  line-height: 1.3;
}
.cl-app .batch-table th:nth-child(3) {
  width: 109px;
}
.cl-app .cl-modal button:focus-visible {
  outline-offset: 0;
}
.cl-app .hero .headline {
  gap: 6px 10px;
}
.cl-app .form-hint {
  display: inline-flex;
  align-items: center;
  margin: 5px 0;
  color: #6b7790;
  font-size: 12px;
}
.cl-app .summary .tag {
  white-space: normal;
}
.cl-app .network .map-tools {
  display: flex;
  justify-content: flex-end;
  gap: 6px;
}
.cl-app .network .map-tools button {
  font-size: 12px;
  padding: 4px 6px;
}
.cl-app .network .map-tools svg {
  width: 14px;
  height: 14px;
}
.cl-app .network.expanded {
  position: fixed;
  inset: 3vh 3vw;
  background: #fff;
  z-index: 10;
  box-shadow: 0 0 0 100vmax #17345959;
  overflow: auto;
  border-radius: 20px;
  margin: 0;
  padding: 25px;
}
.cl-app .network.expanded > svg {
  max-height: 65vh;
}
.cl-app .network > svg g text {
  pointer-events: none;
}
.cl-app .cl-modal .tools.middle {
  gap: 5px;
}
.cl-app .network .node-detail a {
  font-size: 14px;
}
@container cl (max-width:655px) {
  .cl-app .network .map-tools {
    display: none;
  }
  .cl-app .batch-table th:nth-child(3) {
    width: auto;
  }
}
`;var Ho=no+co,Ba=class extends o.default.Component{state={failed:!1};static getDerivedStateFromError(){return{failed:!0}}render(){return this.state.failed?o.default.createElement("div",{style:{padding:32}},"显示异常。",o.default.createElement("button",{onClick:()=>this.setState({failed:!1})},"重新打开 ChemLens")):this.props.children}},Oo={mode:"single",q:"槲皮素",kind:"auto",paste:"",file:null,preview:null,options:{}},Ga={rows:[],active:0,bulk:!1,info:{}},Eo=[["home","活性概览",he],["properties","理化性质",Be],["evidence","实验记录",pa],["targets","靶点图谱",Fe]],Va=e=>e?.length>54?e.slice(0,52)+"…":e;function No({row:e,m:a,d:l,open:u,go:d,search:s,more:f,back:p,online:L,query:h,askAI:C}){let m=l?.structureData?.svg;return o.default.createElement(o.default.Fragment,null,o.default.createElement("div",{className:"hero"},o.default.createElement("button",{className:"molecule",disabled:!m,onClick:u,title:"放大结构与保存身份卡"},o.default.createElement("span",{className:"stamp"},"2D"),m?o.default.createElement(o.default.Fragment,null,o.default.createElement("img",{alt:O(a)+" 二维结构",src:Aa(m)}),o.default.createElement("span",{className:"expand"},o.default.createElement(De,null))):l?o.default.createElement("span",{className:"hint"},l.problem||"未收录结构"):o.default.createElement(va,null,"绘制结构")),o.default.createElement("div",{className:"summary"},o.default.createElement("div",{className:"headline"},o.default.createElement("h1",{title:O(a)},Va(O(a))),o.default.createElement(Ze,{value:e.status,reason:e.reason}),a.form&&a.form!=="母体"&&o.default.createElement("span",{className:"tag"},a.form)),o.default.createElement("div",{className:"othername",title:a.zh?a.name:a.iupac},a.zh?a.name:a.iupac||a.name),o.default.createElement("div",{className:"metrics"},[["分子式",Pa(a.formula)],["分子量",M(a.mw)],["XLogP",M(a.logp)],["TPSA",M(a.tpsa)]].map(([i,S],y)=>o.default.createElement("div",{key:i,title:S},o.default.createElement("div",null,i,y===1?o.default.createElement("small",null," g/mol"):y===3?o.default.createElement("small",null," Å²"):null),o.default.createElement("b",null,S)))),o.default.createElement("div",{className:"ids"},[["CAS",a.cas],["CID",a.cid,a.cid&&Ke(a.cid)],["ChEMBL",a.chembl,a.chembl&&ee("compound",a.chembl)]].map(([i,S,y])=>o.default.createElement("span",{key:i},o.default.createElement("small",null,i),o.default.createElement(H,{url:y},S||"—"),o.default.createElement(Ue,{value:S,label:i})))),o.default.createElement("div",{className:"tools"},o.default.createElement("button",{className:"btn tint",onClick:u},o.default.createElement(ca,null),"身份详情"),o.default.createElement(Ue,{value:a.smiles,text:"复制 SMILES"}),C&&o.default.createElement("button",{className:"link",onClick:C},o.default.createElement(na,null),"对话")))),(l?.related?.length>0||a.parent)&&o.default.createElement("div",{className:"related"},o.default.createElement(Ie,null),o.default.createElement("span",null,"关联形态"),(l?.related||[]).map(i=>o.default.createElement("button",{key:$(i),className:"link",onClick:()=>s(i.cid?"CID "+i.cid:i.key,O(i))},O(i)," ",o.default.createElement(ve,null))),o.default.createElement("small",null,"不同形态的活性分开统计")),e.reason?.includes("。")&&o.default.createElement("p",{className:"hint"},e.reason),f&&o.default.createElement("div",{className:"related"},o.default.createElement("button",{className:"link",onClick:p},o.default.createElement(ze,null),"重选候选")))}function zo({row:e,choices:a,online:l,query:u,busy:d,search:s}){return o.default.createElement("div",{className:"panel problem"},o.default.createElement("div",{className:"headline"},o.default.createElement("h2",null,Va(e.input)||"空白行"),o.default.createElement(Ze,{value:e.status})),o.default.createElement("p",null,e.reason),e.computed&&o.default.createElement(o.default.Fragment,null,o.default.createElement("p",{className:"hint"},"本地计算 · 尚未完成数据库身份确认"),o.default.createElement("dl",{className:"details"},o.default.createElement(w,{label:"InChIKey",value:e.computed.key,copy:!0}),o.default.createElement(w,{label:"SMILES",value:e.computed.smiles,copy:!0}),o.default.createElement(w,{label:"分子量",value:M(e.computed.mw)+" g/mol"}),o.default.createElement(w,{label:"cLogP",value:e.computed.logp}))),e.candidates.map((f,p)=>o.default.createElement("div",{className:"candidate",key:$(f)+p},o.default.createElement("div",null,o.default.createElement("h3",null,O(f)),o.default.createElement("p",null,f.name," · ",Pa(f.formula)," · ",f.form||"数据库登记形式"),o.default.createElement("p",null,"CAS ",f.cas||"—","　CID ",f.cid||"—"),o.default.createElement("small",null,f.key)),e.status==="ambiguous"?o.default.createElement("button",{className:"btn",onClick:()=>a(f)},"选择此项 ",o.default.createElement(G,null)):o.default.createElement(H,{url:f.cid&&Ke(f.cid)},"查看来源"))),e.status==="unmatched"&&!e.candidates.length&&l&&!e.issue&&o.default.createElement("button",{className:"btn",disabled:d,onClick:u},o.default.createElement(ne,null),"联网补查身份"),o.default.createElement("p",{className:"hint"},"只有明确匹配的分子才能关联活性。可尝试复制完整 InChIKey、英文名或 PubChem CID 再查。"))}function Go({meta:e,online:a}){return o.default.createElement("div",{className:"help"},o.default.createElement("h3",null,"核对身份"),o.default.createElement("p",null,"名称、CAS、CID、ChEMBL、ChEBI、SMILES、InChI 与完整 InChIKey 都可查询。已知是 SMILES 时可手动指定，区分大小写。同一行输入“槲皮素 | 117-39-5”可检查名称和编号是否一致。"),o.default.createElement("h3",null,"查看实验"),o.default.createElement("p",null,"点击环形图、条形图或靶点进入明细。选择一个浓度指标可查看分布，点开任意记录核对测试形式、关系符、原始单位和文献。靶点与模型包含细胞系、物种和未核实对象。请勿把记录数当作活性强度。"),o.default.createElement("h3",null,"批量与导出"),o.default.createElement("p",null,"每行一个输入，或导入 CSV、TSV、XLSX、SDF 文件。文件上限 12 MiB、10,000 行。Excel 包含全部输入、已确认分子的已载入证据和来源。不导出未载入的在线分页。CSV 仅含身份核对。"),o.default.createElement("h3",null,"本地数据 · ",e.date),o.default.createElement("p",null,M(e.size)," 个分子，其中 ",M(e.zhCount)," 个有中文名。",e.activityMolecules," 个分子附带"," ",M(e.activitySize)," 条实验测量样本。未收录不表示无活性。"),o.default.createElement("h3",null,"数据与隐私"),o.default.createElement("p",null,"检索和结构解析在本地进行，文件与历史不写入浏览器存储。",a?"只有点击联网并确认后，才向公共数据库发送单个标识。点击“对话”会把标识放入 DSH 草稿，发送后适用模型服务的数据规则。":"此独立版不会联网查询。外部链接在浏览器中另行打开。如需联网补查请使用 DSH 插件版。"),o.default.createElement("p",null,"身份信息来自 ",o.default.createElement(H,{url:"https://pubchem.ncbi.nlm.nih.gov/"},"PubChem"),"、",o.default.createElement(H,{url:"https://www.ebi.ac.uk/chebi/"},"ChEBI 258")," 和"," ",o.default.createElement(H,{url:"https://www.ebi.ac.uk/unichem/"},"UniChem"),"。生物活性摘自"," ",o.default.createElement(H,{url:"https://www.ebi.ac.uk/chembl/"},"ChEMBL 37"),"，按"," ",o.default.createElement(H,{url:"https://creativecommons.org/licenses/by-sa/3.0/"},"CC BY-SA 3.0")," ","整理。结构与本地描述符由 RDKit.js 生成。"),!a&&o.default.createElement("button",{className:"btn",onClick:()=>ha(document.getElementById("cl-credits").textContent,"ChemLens-来源与许可.txt","text/plain;charset=utf-8")},o.default.createElement(ie,null),"数据说明与许可"))}function po({load:e,online:a,session:l,compose:u}){let[d,s]=(0,o.useState)(l.s||Oo),[f,p]=(0,o.useState)(l.book||Ga),[L,h]=(0,o.useState)(l.tab||"home"),[C,m]=(0,o.useState)(l.filter||{}),[i,S]=(0,o.useState)(null),[y,z]=(0,o.useState)(null),[T,N]=(0,o.useState)(l.live||{}),[V,j]=(0,o.useState)(l.history||[]),[b,Z]=(0,o.useState)(l.cursor||{}),[v,g]=(0,o.useState)(null),[B,W]=(0,o.useState)(!1),[D,q]=(0,o.useState)(null),[R,U]=(0,o.useState)(""),[ae,we]=(0,o.useState)(""),[ga,$e]=(0,o.useState)(0),ke=(0,o.useRef)(),He=(0,o.useRef)(),me=(0,o.useRef)(),Oe=(0,o.useRef)(0),c=(0,o.useRef)(),Q=(0,o.useRef)(),{rows:K,active:Le,bulk:be,info:Ee}=f,A=K[Le],F=A?.match,_=F?.chembl,xe=y?.id===$(F)?y:null,te=T[_]||xe?.activity,ea=te?.rows||[],aa=(I,k)=>ke.current.ask(I,k),Da=I=>s(k=>({...k,...I}));function se(I){U(I),clearTimeout(He.current),He.current=setTimeout(()=>U(""),5800)}let ye=()=>g(null),Ia=()=>{c.current?.abort(),c.current=null,q(null)},Wa=()=>requestAnimationFrame(()=>{me.current?.clientWidth<860?Q.current?.scrollIntoView({block:"start"}):me.current&&(me.current.scrollTop=0)});(0,o.useEffect)(()=>{Object.assign(l,{s:d,book:f,tab:L,filter:C,live:T,history:V,cursor:b})},[d,f,L,C,T,V,b]),(0,o.useEffect)(()=>{let I=Rt(e);ke.current=I;let k=!0;return I.init().then(async P=>{let X=f.rows.length?null:await I.ask("lookup",{rows:[{row:1,input:"槲皮素"}]});k&&(X&&p({...Ga,...X}),S(P))}).catch(P=>{k&&we(P.message)}),()=>{k=!1,I.close(),clearTimeout(He.current),c.current?.abort()}},[ga]),(0,o.useEffect)(()=>{if(!F||!i)return;let I=!0;return aa("detail",{m:F}).then(k=>{I&&z({...k,id:$(F)})}).catch(k=>{I&&se(k.message)}),j(k=>[F,...k.filter(P=>$(P)!==$(F))].slice(0,5)),()=>{I=!1}},[F,i]);function Ca(I){Ia(),h("home"),m({}),ye(),p(k=>({...k,active:I})),Wa()}function Fa(I){p(k=>({...k,rows:k.rows.map((P,X)=>X===k.active?I:P)})),m({}),h("home"),ye()}async function Xa(I=d.mode,k,P=d.kind,X){let ta=++Oe.current;W(!0),Ia(),U(""),ye();try{let fe;if(I==="file"){if(!d.file||!d.options.idColumn)throw Error("请选择一个输入文件及列。");fe=await aa("batch",{bytes:new Uint8Array(await d.file.arrayBuffer()),file:d.file.name,options:d.options})}else{let Sa=k??(I==="single"?d.q:d.paste);if(!Sa.trim()||Sa.length>4194304)throw Error("请输入需要核对的化合物，最多 4 MiB。");let Co=I==="single"?[Sa.trim()]:Sa.replace(/\r\n?/g,`
`).replace(/\n+$/,"").split(`
`);fe=await aa("lookup",{rows:Co.map((Za,So)=>({row:So+1,input:Za,kind:P,issue:Za.trim()?"":"empty"}))}),X&&fe.rows[0].match&&(fe.rows[0].reason="已选择 "+X+" · "+fe.rows[0].reason)}if(ta!==Oe.current)return;p({...Ga,...fe,bulk:I!=="single",active:I==="single"?0:-1}),Z({}),h("home"),m({}),Wa()}catch(fe){ta===Oe.current&&se(fe.message)}finally{ta===Oe.current&&W(!1)}}function Ra(I,k){Da({q:k||I,kind:"auto",mode:"single"}),Xa("single",I,"auto",k)}function qa(I){m(I||{}),h("evidence")}function Ka(I){g({type:"record",r:I})}function xo(){g({type:"identity"})}async function _a(I,k){try{let P=xe.structureData.svg;await Ma(k?Yt(F,P):P,"ChemLens-"+(F.cid||F.key)+(k?"-身份卡":"-结构"),I)}catch(P){se(P.message)}}async function ja(I){ye();try{let k=await aa(I==="template"?"template":"report",{rows:K,live:T,info:Ee,format:I}),P="ChemLens-"+(I==="template"?"模板":be?"批量核对":F?.cid||"核对")+(I==="csv"?".csv":".xlsx");ha(k,P,I==="csv"?"text/csv;charset=utf-8":"application/vnd.openxmlformats-officedocument.spreadsheetml.sheet"),se("已生成 "+P)}catch(k){se(k.message)}}function Ta(I,k=0){let P=F?.key||A.computed?.key,X=I==="activity"?{chembl:_,offset:k}:P?{input:P,kind:"key"}:{input:A.input,kind:A.kind};g({type:"confirm",op:I,arg:X})}async function ho({op:I,arg:k}){ye(),Ia();let P=new AbortController;c.current=P,q(I);try{let X=await Kt(I,k,P.signal);if(P.signal.throwIfAborted(),I==="identity"){if(A.match&&X.status==="unmatched"){se("联网未匹配，已保留本地记录。");return}Fa(Xt(A,X)),se("联网身份核对完成。")}else{let ta=Jt(T[_],X);N(fe=>({...fe,[_]:ta})),se(X.rows.length?"已更新实验记录。":"此分子编号未查到测量记录。")}}catch(X){P.signal.aborted||se(X.message+" 当前结果已保留。")}finally{c.current===P&&(q(null),c.current=null)}}function go(I){Fa({...ya(A.row,A.input,A.kind,[I],"手动选择 · "+(I.cid?"CID "+I.cid:I.key)),before:A})}let Ua=()=>g({type:"help"}),Io={help:"使用指南与数据来源",record:"实验与文献证据",identity:"化合物身份证",export:"导出结果",confirm:"确认联网查询"};return o.default.createElement("div",{className:"cl-app",ref:me},o.default.createElement("style",null,Ho),o.default.createElement("main",{className:"cl-main"},o.default.createElement("header",{className:"cl-header"},o.default.createElement("div",{className:"brand"},o.default.createElement("img",{src:io,alt:""}),o.default.createElement("strong",null,"化合物身份与活性助手"),o.default.createElement("span",null,"ChemLens")),o.default.createElement("div",{className:"tools"},o.default.createElement("button",{className:"privacy",title:"数据与隐私",onClick:Ua,disabled:!i},o.default.createElement(qe,null),a?"本地优先":"离线版"),o.default.createElement("button",{className:"btn",onClick:()=>ja("template"),disabled:!i},o.default.createElement(fa,null),"下载模板"),o.default.createElement("button",{className:"btn",disabled:!K.length||B,onClick:()=>g({type:"export"})},o.default.createElement(ie,null),"导出结果",o.default.createElement(ra,null)),o.default.createElement("button",{"aria-label":"帮助",title:"使用指南与数据来源",className:"icon",onClick:Ua,disabled:!i},o.default.createElement(oe,null)))),i?o.default.createElement("div",{className:"split"},o.default.createElement(so,{s:d,meta:i,patch:Da,run:Xa,search:Ra,ask:aa,notify:se,busy:B,history:V,setHistory:j,help:Ua,mode:d.mode,switchMode:I=>Da({mode:I,kind:"auto"})}),o.default.createElement("div",{className:"right",ref:Q},D&&o.default.createElement("div",{className:"network-busy",role:"status"},o.default.createElement(Y,{className:"spin"}),"正在查询 ",D==="identity"?"PubChem / UniChem":"ChEMBL","…",o.default.createElement("button",{className:"link",onClick:Ia},"停止")),be&&A&&o.default.createElement("div",{className:"batchnav"},o.default.createElement("button",{className:"link",onClick:()=>Ca(-1)},o.default.createElement(ze,null),"返回核对表"),o.default.createElement("span",null,"第 ",A.row," 行 · ",Va(A.input)),o.default.createElement("button",{className:"icon",disabled:Le<=0,onClick:()=>Ca(Le-1),"aria-label":"上一条"},o.default.createElement(Ae,null)),o.default.createElement("button",{className:"icon",disabled:Le>=K.length-1,onClick:()=>Ca(Le+1),"aria-label":"下一条"},o.default.createElement(G,null))),be&&!A?o.default.createElement(fo,{rows:K,info:Ee,open:Ca,cursor:b,setCursor:Z}):F?o.default.createElement(o.default.Fragment,null,o.default.createElement("section",{className:"panel top"},o.default.createElement("div",{className:"section-head"},o.default.createElement("h2",null,"化合物身份证"),o.default.createElement("div",{className:"tools"},a&&o.default.createElement("button",{className:"link",disabled:!!D,onClick:()=>Ta("identity")},o.default.createElement(ne,null),"联网核对"),o.default.createElement("button",{className:"link",disabled:!xe?.structureData?.svg,onClick:()=>_a("png",!0)},o.default.createElement(ie,null),"保存身份卡"))),o.default.createElement(No,{m:F,row:A,d:xe,open:xo,search:Ra,online:a,more:A.before,back:()=>Fa(A.before),askAI:u?()=>u("/chemlens 请核对 "+(F.cid?"CID "+F.cid:F.key)+" 的身份，按实验类型和物种列出已收录的活性证据与文献来源，说明查询覆盖范围。"):null})),o.default.createElement("section",{className:"panel lower"},o.default.createElement("nav",{className:"viewtabs","aria-label":"分子详情"},Eo.map(([I,k,P])=>o.default.createElement("button",{key:I,className:L===I?"on":"","aria-pressed":L===I,onClick:()=>{m({}),h(I)}},o.default.createElement(P,null),k))),L!=="properties"&&o.default.createElement("div",{className:"coverage"},o.default.createElement("div",null,o.default.createElement(Xe,null),o.default.createElement("span",null,T[_]?"联网结果":"本地快照",te?" · "+M(ea.length)+(E(te.total)?" / "+M(te.total):"")+" 条测量":""),te?.partial&&o.default.createElement("span",{className:"tag"},"部分记录")),o.default.createElement("div",{className:"tools"},T[_]&&xe?.activity&&o.default.createElement("button",{className:"link",onClick:()=>{N(I=>({...I,[_]:void 0})),m({})}},"还原快照"),a&&_&&o.default.createElement("button",{className:"link",disabled:!!D,onClick:()=>Ta("activity",T[_]?.nextOffset||0)},o.default.createElement(ge,null),T[_]?.nextOffset?"再取 100 条":"联网查活性"))),xe?L==="properties"?o.default.createElement(oo,{m:F,calc:xe.structureData}):ea.length?o.default.createElement(o.default.Fragment,null,L==="home"?o.default.createElement(ao,{rows:ea,go:qa,show:Ka,choose:()=>h("targets")}):L==="evidence"?o.default.createElement(lo,{rows:ea,filter:C,setFilter:m,show:Ka,go:qa}):o.default.createElement(ro,{key:_,rows:ea,m:F,go:qa,source:(te.version||"ChEMBL")+" · "+te.date?.slice(0,10)+" · CC BY-SA 3.0"}),o.default.createElement("p",{className:"hint source-note"},o.default.createElement(ia,null),[te.version||"ChEMBL",te.date?.slice(0,10),te.metadataPartial?"部分关联字段未取回":"",te.note||"图表仅统计已载入记录，数量不代表活性强度。"].filter(Boolean).join(" · "))):o.default.createElement("div",{className:"empty"},o.default.createElement(Xe,{size:28}),o.default.createElement("h3",null,_?T[_]?"本次查询无测量记录":"当前离线快照未收录该分子的活性":"此形态尚未关联 ChEMBL 编号"),o.default.createElement("p",null,"未查到记录不能判定化合物无活性。",!a&&"可通过 DSH 插件版联网补查。"),_?o.default.createElement(H,{url:ee("compound",_)},"在 ChEMBL 中查看"):F.cid?o.default.createElement(H,{url:Ke(F.cid)},"在 PubChem 中查看"):null):o.default.createElement(va,null,"读取本地记录…"))):A?o.default.createElement(zo,{row:A,choices:go,online:a,query:()=>Ta("identity"),busy:!!D}):null)):ae?o.default.createElement("div",{className:"panel empty"},ae,o.default.createElement("button",{className:"link",onClick:()=>{we(""),$e(I=>I+1)}},"重新载入")):o.default.createElement(va,null,"正在打开本地化合物索引…"),o.default.createElement("footer",{className:"cl-footer"},o.default.createElement(H,{url:"https://pubchem.ncbi.nlm.nih.gov/"},"PubChem"),o.default.createElement(H,{url:"https://www.ebi.ac.uk/chebi/"},"ChEBI 258"),o.default.createElement(H,{url:"https://www.ebi.ac.uk/unichem/"},"UniChem"),o.default.createElement(H,{url:"https://www.ebi.ac.uk/chembl/"},"ChEMBL 37"),o.default.createElement(H,{url:"https://creativecommons.org/licenses/by-sa/3.0/"},"CC BY-SA 3.0"),o.default.createElement("span",null,"RDKit.js"))),R&&o.default.createElement("div",{className:"toast",role:"status"},R,o.default.createElement("button",{onClick:()=>U(""),"aria-label":"关闭提示"},o.default.createElement(ce,null))),v&&o.default.createElement(Qt,{title:Io[v.type],close:ye,wide:v.type==="identity"||v.type==="record"},v.type==="help"?o.default.createElement(Go,{meta:i,online:a}):v.type==="identity"?o.default.createElement($t,{m:F,row:A,diagram:xe?.structureData?.svg,saveImage:_a}):v.type==="record"?o.default.createElement(eo,{r:v.r}):v.type==="confirm"?o.default.createElement(o.default.Fragment,null,o.default.createElement("p",null,"将向 ",v.op==="activity"?"ChEMBL":"PubChem、UniChem 或 ChEMBL"," 发送以下单个标识。"),o.default.createElement("pre",null,v.arg.chembl||v.arg.input),o.default.createElement("p",{className:"hint"},"该标识可能揭示分子身份。请仅查询公开信息。不会上传完整表格。"),o.default.createElement("div",{className:"tools end"},o.default.createElement("button",{className:"btn",onClick:ye},"取消"),o.default.createElement("button",{className:"btn tint",onClick:()=>ho(v)},"确认查询"))):o.default.createElement(o.default.Fragment,null,o.default.createElement("p",null,"共 ",K.length," 行。保留原始输入、复核项和已载入的实验记录，页面筛选不影响导出。"),["xlsx","csv"].map(I=>o.default.createElement("button",{className:"export-row",key:I,onClick:()=>ja(I)},o.default.createElement(Me,null),o.default.createElement("div",null,o.default.createElement("b",null,I==="xlsx"?"Excel 完整报告":"CSV 身份表"),o.default.createElement("small",null,I==="xlsx"?"七张工作表，含理化性质、靶点、活性明细与出处":"适合继续整理编号和核对结果")),o.default.createElement(ie,null))))))}var mo={meta:{title:"化合物身份与活性助手",description:"用名称、CAS、分子结构或数据库编号核对化合物，查看实验与文献证据，批量导出 Excel。"}};var Lo={meta:{title:"ChemLens · Compound identity & activity",description:"Resolve compounds, inspect measured bioactivity and export traceable evidence."}};var Qe="chemlens",Xo=["slots","locale","layout","uiWorkspace"];function Ro(e){let a={};e.effect(()=>e.locale.register(Qe,{zh:{panel:mo.meta.title},en:{panel:Lo.meta.title}}),"ChemLens locale");let l=e.locale.bind(Qe),u=d=>e.uiWorkspace.startSession(void 0,{prompt:d,whenDraftExists:"append"});e.slots.inject("main",()=>e.slots.register({name:"main",key:Qe,locale:Qe},()=>Ye.default.createElement(Ba,null,Ye.default.createElement(po,{load:__LOAD_CL__,online:!0,session:a,compose:u})))),e.slots.inject("sidebar.panellist",()=>e.slots.register({name:"sidebar.panellist",id:Qe,locale:Qe,order:20,label:()=>l("panel")},()=>Ye.default.createElement("svg",{width:"19",height:"19",viewBox:"0 0 24 24",fill:"none",stroke:"currentColor",strokeWidth:"1.8",strokeLinecap:"round",strokeLinejoin:"round"},Ye.default.createElement("path",{d:"M3 7 11 2 19 7V16L11 21 3 16Z M7 9 11 6 M15.5 9V14 M19 16 22 20"}),Ye.default.createElement("circle",{cx:"19",cy:"7",r:"1.4",fill:"currentColor"}))))}
;return module.exports},meta:()=>({})});
