window.__ModuleLoader__.load({id:"dsh-chemlens",factory:require=>{var module={exports:{}};var exports=module.exports;const __LOAD_CL__=()=>require.async("./client.data.js");var xl=Object.create;var Ha=Object.defineProperty;var hl=Object.getOwnPropertyDescriptor;var Ll=Object.getOwnPropertyNames;var gl=Object.getPrototypeOf,Il=Object.prototype.hasOwnProperty;var Cl=(e,a)=>{for(var t in a)Ha(e,t,{get:a[t],enumerable:!0})},vt=(e,a,t,d)=>{if(a&&typeof a=="object"||typeof a=="function")for(let l of Ll(a))!Il.call(e,l)&&l!==t&&Ha(e,l,{get:()=>a[l],enumerable:!(d=hl(a,l))||d.enumerable});return e};var Ye=(e,a,t)=>(t=e!=null?xl(gl(e)):{},vt(a||!e||!e.__esModule?Ha(t,"default",{value:e,enumerable:!0}):t,e)),Sl=e=>vt(Ha({},"__esModule",{value:!0}),e);var _l={};Cl(_l,{apply:()=>Kl,inject:()=>Xl});module.exports=Sl(_l);var na=Ye(require("react"),1);var o=Ye(require("react"),1);var Oa=require("react");var Pt=e=>/^[a-z0-9]+(?:-[a-z0-9]+)*$/.test(e)?e:(e.match(/\d+[xX]\d+|[A-Z]?[a-z]+|[A-Z]|\d+/g)??[]).join("-").toLowerCase();function At(e,a,t=[]){if(a==null)throw new Error("[lucide]: iconNode is required when icon name is used");return{name:Pt(e),size:24,node:a,...t.length>0?{aliases:t}:{}}}var Mt=e=>{let a="",t=!1;for(let d of e){if(d==="-"||d==="_"||d<=" "){t=a.length>0;continue}a.length===0?a+=d.toLowerCase():a+=t?d.toUpperCase():d,t=!1}return a};var Bt=e=>{let a=Mt(e);return a.charAt(0).toUpperCase()+a.slice(1)};var xa=require("react");var ma=(...e)=>{let a=new Set;for(let t of e)if(typeof t=="string")for(let d of t.split(/\s+/))d&&a.add(d);return[...a].join(" ")};var Ve={xmlns:"http://www.w3.org/2000/svg",width:24,height:24,viewBox:"0 0 24 24",fill:"none",stroke:"currentColor","stroke-width":2,"stroke-linecap":"round","stroke-linejoin":"round"};function lt(e){return e!=null}function Dt(e,a={}){let t=a.attributeNames??{},d=c=>t[c]??c,l=e.size??e.width??Ve.width,f=e.size??e.height??Ve.height,u=e.aliases?.filter(c=>typeof c=="string"&&c.trim()!=="").map(c=>`lucide-${c}`)??[],s=[...e.name?[`lucide-${e.name}`]:[],...u],n=a.className?.split(" ").filter(Boolean)??[],x=a.includeDefaultClasses===!1?ma(...n):ma("lucide",...s,...n),g=a.strokeWidth??Ve["stroke-width"];if(a.absoluteStrokeWidth){let c=Number(g)*Number(e.size??e.width??Ve.width)/Number(a.size??a.width??Ve.width);Number.isFinite(c)&&(g=c)}return["svg",{...Object.entries(Ve).reduce((c,[k,y])=>(c[d(k)]=y,c),{}),..."color"in a&&a.color&&{[d("stroke")]:a.color},..."size"in a&&lt(a.size)&&{[d("width")]:a.size,[d("height")]:a.size},..."width"in a&&lt(a.width)&&{[d("width")]:a.width},..."height"in a&&lt(a.height)&&{[d("height")]:a.height},[d("stroke-width")]:g,...x&&{[d("class")]:x},[d("viewBox")]:`0 0 ${l} ${f}`,...a.hasA11yProp===!1?{[d("aria-hidden")]:"true"}:{},..."attributes"in a&&a.attributes},e.node.map(c=>{let[k,y,N]=c,H=a.nonScalingStroke?{[d("vector-effect")]:"non-scaling-stroke",...y}:y;return N?[k,H,N]:[k,H]})]}function qt(e,a={}){return Dt(e,{...a,attributeNames:{...a.attributeNames,class:"className","stroke-width":"strokeWidth","stroke-linecap":"strokeLinecap","stroke-linejoin":"strokeLinejoin","vector-effect":"vectorEffect"}})}var Ft=e=>{if(e==null||typeof e!="object")return!1;for(let a in e)if(Object.prototype.hasOwnProperty.call(e,a)&&(a.startsWith("aria-")||a==="role"||a==="title")&&e[a]!=null)return!0;return!1};var $e=require("react"),wl=(0,$e.createContext)({});var Tt=()=>(0,$e.useContext)(wl);/**
 * @license lucide-react v1.96.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */var Ut=(0,xa.forwardRef)(({color:e,size:a,width:t,height:d,strokeWidth:l,absoluteStrokeWidth:f,nonScalingStroke:u,className:s="",children:n,iconNode:x=[],icon:g={node:x,aliases:[],size:24},...h},c)=>{let{size:k=24,strokeWidth:y=2,absoluteStrokeWidth:N=!1,nonScalingStroke:H=!1,color:K="currentColor",className:E=""}=Tt()??{},T=Ft(h),[v,V,U=[]]=qt(g,{color:e??K,width:t??a??k,height:d??a??k,strokeWidth:l??y,absoluteStrokeWidth:f??N,nonScalingStroke:u??H,className:ma(E,s),hasA11yProp:T,attributes:h});return(0,xa.createElement)(v,{ref:c,...V},[...U.map(([C,A])=>(0,xa.createElement)(C,A)),...Array.isArray(n)?n:[n]])});function I(e,a=[],t=[]){let d=typeof e=="string"?At(e,a,t):e,l=(0,Oa.forwardRef)(({className:f,...u},s)=>(0,Oa.createElement)(Ut,{ref:s,icon:d,className:f,...u}));return d.name&&(l.displayName=Bt(d.name)),l}var Ht={name:"arrow-left",size:24,node:[["path",{d:"m12 19-7-7 7-7",key:"1l729n"}],["path",{d:"M19 12H5",key:"x3x0zl"}]]};Ht.node;var ea=I(Ht);var Ot={name:"arrow-right",size:24,node:[["path",{d:"M5 12h14",key:"1ays0h"}],["path",{d:"m12 5 7 7-7 7",key:"xquz4c"}]]};Ot.node;var aa=I(Ot);var Et={name:"arrow-up-right",size:24,node:[["path",{d:"M7 7h10v10",key:"1tivn9"}],["path",{d:"M7 17 17 7",key:"1vkiza"}]]};Et.node;var ye=I(Et);var zt={name:"book-open",size:24,node:[["path",{d:"M12 5v16",key:"1f6ucr"}],["path",{d:"M20.001 19A2 2 0 0 0 22 17V5a2 2 0 0 0-1.999-2L16 3.002A5 5 0 0 0 12 5a5 5 0 0 0-4-2H4a2 2 0 0 0-2 2v12a2 2 0 0 0 1.999 2H8a5 5 0 0 1 4 2 5 5 0 0 1 4-2z",key:"1hjely"}]]};zt.node;var ve=I(zt);var Nt={name:"chart-pie",size:24,node:[["path",{d:"M21 12c.552 0 1.005-.449.95-.998a10 10 0 0 0-8.953-8.951c-.55-.055-.998.398-.998.95v8a1 1 0 0 0 1 1z",key:"pzmjnu"}],["path",{d:"M21.21 15.89A10 10 0 1 1 8 2.83",key:"k2fpak"}]],aliases:["pie-chart"]};Nt.node;var Be=I(Nt);var Gt={name:"check",size:24,node:[["path",{d:"M20 6 9 17l-5-5",key:"1gmf2c"}]]};Gt.node;var ta=I(Gt);var Vt={name:"chevron-down",size:24,node:[["path",{d:"m6 9 6 6 6-6",key:"qrunsl"}]]};Vt.node;var We=I(Vt);var Wt={name:"chevron-left",size:24,node:[["path",{d:"m15 18-6-6 6-6",key:"1wnfg3"}]]};Wt.node;var Xe=I(Wt);var Xt={name:"chevron-right",size:24,node:[["path",{d:"m9 18 6-6-6-6",key:"mthhwq"}]]};Xt.node;var te=I(Xt);var Kt={name:"chevron-up",size:24,node:[["path",{d:"m18 15-6-6-6 6",key:"153udz"}]]};Kt.node;var ha=I(Kt);var _t={name:"circle-question-mark",size:24,node:[["circle",{cx:"12",cy:"12",r:"10",key:"1mglay"}],["path",{d:"M9 9.5a3 2.5 0 0 1 6 0c0 2-2 2-3 3.5",key:"1k8m61"}],["path",{d:"M12 17h.01",key:"p32p05"}]],aliases:["help-circle","circle-help"]};_t.node;var me=I(_t);var jt={name:"cloud-download",size:24,node:[["path",{d:"M12 21v-8",key:"1ytod3"}],["path",{d:"M5 16.748A7 7 0 1 1 15.71 9h1.79a4.5 4.5 0 0 1 1.5 8.742",key:"1ilems"}],["path",{d:"m9 18 3 3 3-3",key:"1ne217"}]],aliases:["download-cloud"]};jt.node;var we=I(jt);var Zt={name:"copy",size:24,node:[["rect",{width:"14",height:"14",x:"8",y:"8",rx:"2",ry:"2",key:"17jyea"}],["path",{d:"M4 16c-1.1 0-2-.9-2-2V4c0-1.1.9-2 2-2h10c1.1 0 2 .9 2 2",key:"zix9uf"}]]};Zt.node;var La=I(Zt);var Rt={name:"database",size:24,node:[["ellipse",{cx:"12",cy:"5",rx:"9",ry:"3",key:"msslwz"}],["path",{d:"M3 5v14a9 3 0 0 0 18 0V5",key:"aqi0yr"}],["path",{d:"M3 12a9 3 0 0 0 18 0",key:"115u2b"}]]};Rt.node;var De=I(Rt);var Jt={name:"download",size:24,node:[["path",{d:"M12 15V3",key:"m9g1x1"}],["path",{d:"M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4",key:"ih7n3h"}],["path",{d:"m7 10 5 5 5-5",key:"brsn70"}]]};Jt.node;var be=I(Jt);var Qt={name:"earth",size:24,node:[["path",{d:"M21.54 15H17a2 2 0 0 0-2 2v4.54",key:"1djwo0"}],["path",{d:"M7 3.34V5a3 3 0 0 0 3 3 2 2 0 0 1 2 2c0 1.1.9 2 2 2a2 2 0 0 0 2-2c0-1.1.9-2 2-2h3.17",key:"15o9aq"}],["path",{d:"M11 21.95V18a2 2 0 0 0-2-2 2 2 0 0 1-2-2v-1a2 2 0 0 0-2-2H2.05",key:"f02343"}],["circle",{cx:"12",cy:"12",r:"10",key:"1mglay"}]],aliases:["globe-2"]};Qt.node;var qe=I(Qt);var Yt={name:"external-link",size:24,node:[["path",{d:"M15 3h6v6",key:"1q9fwt"}],["path",{d:"M10 14 21 3",key:"gplh6r"}],["path",{d:"M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6",key:"a6xqqp"}]]};Yt.node;var ga=I(Yt);var $t={name:"file-down",size:24,node:[["path",{d:"M6 22a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h8a2.4 2.4 0 0 1 1.704.706l3.588 3.588A2.4 2.4 0 0 1 20 8v12a2 2 0 0 1-2 2z",key:"1oefj6"}],["path",{d:"M14 2v5a1 1 0 0 0 1 1h5",key:"wfsgrz"}],["path",{d:"M12 18v-6",key:"17g6i2"}],["path",{d:"m9 15 3 3 3-3",key:"1npd3o"}]]};$t.node;var Ia=I($t);var eo={name:"file-search",size:24,node:[["path",{d:"M6 22a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h8a2.4 2.4 0 0 1 1.704.706l3.588 3.588A2.4 2.4 0 0 1 20 8v12a2 2 0 0 1-2 2z",key:"1oefj6"}],["path",{d:"M14 2v5a1 1 0 0 0 1 1h5",key:"wfsgrz"}],["circle",{cx:"11.5",cy:"14.5",r:"2.5",key:"1bq0ko"}],["path",{d:"M13.3 16.3 15 18",key:"2quom7"}]]};eo.node;var Ca=I(eo);var ao={name:"file-spreadsheet",size:24,node:[["path",{d:"M6 22a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h8a2.4 2.4 0 0 1 1.704.706l3.588 3.588A2.4 2.4 0 0 1 20 8v12a2 2 0 0 1-2 2z",key:"1oefj6"}],["path",{d:"M14 2v5a1 1 0 0 0 1 1h5",key:"wfsgrz"}],["path",{d:"M8 13h2",key:"yr2amv"}],["path",{d:"M14 13h2",key:"un5t4a"}],["path",{d:"M8 17h2",key:"2yhykz"}],["path",{d:"M14 17h2",key:"10kma7"}]]};ao.node;var Ke=I(ao);var to={name:"flask-conical",size:24,node:[["path",{d:"M14 2v6a2 2 0 0 0 .245.96l5.51 10.08A2 2 0 0 1 18 22H6a2 2 0 0 1-1.755-2.96l5.51-10.08A2 2 0 0 0 10 8V2",key:"18mbvz"}],["path",{d:"M6.453 15h11.094",key:"3shlmq"}],["path",{d:"M8.5 2h7",key:"csnxdl"}]]};to.node;var _e=I(to);var oo={name:"info",size:24,node:[["circle",{cx:"12",cy:"12",r:"10",key:"1mglay"}],["path",{d:"M12 16v-4",key:"1dtifu"}],["path",{d:"M12 8h.01",key:"e9boi3"}]]};oo.node;var Sa=I(oo);var lo={name:"layers",size:24,node:[["path",{d:"M12.83 2.18a2 2 0 0 0-1.66 0L2.6 6.08a1 1 0 0 0 0 1.83l8.58 3.91a2 2 0 0 0 1.66 0l8.58-3.9a1 1 0 0 0 0-1.83z",key:"zw3jo"}],["path",{d:"M2 12a1 1 0 0 0 .58.91l8.6 3.91a2 2 0 0 0 1.65 0l8.58-3.9A1 1 0 0 0 22 12",key:"1wduqc"}],["path",{d:"M2 17a1 1 0 0 0 .58.91l8.6 3.91a2 2 0 0 0 1.65 0l8.58-3.9A1 1 0 0 0 22 17",key:"kqbvx6"}]],aliases:["layers-3"]};lo.node;var Fe=I(lo);var ro={name:"link-horizontal",size:24,node:[["path",{d:"M9 17H7A5 5 0 0 1 7 7h2",key:"8i5ue5"}],["path",{d:"M15 7h2a5 5 0 1 1 0 10h-2",key:"1b9ql8"}],["line",{x1:"8",x2:"16",y1:"12",y2:"12",key:"1jonct"}]],aliases:["link-2"]};ro.node;var Te=I(ro);var so={name:"loader-circle",size:24,node:[["path",{d:"M21 12a9 9 0 1 1-6.219-8.56",key:"13zald"}]],aliases:["loader-2"]};so.node;var ce=I(so);var uo={name:"maximize-2",size:24,node:[["path",{d:"M15 3h6v6",key:"1q9fwt"}],["path",{d:"m21 3-7 7",key:"1l2asr"}],["path",{d:"m3 21 7-7",key:"tjx5ai"}],["path",{d:"M9 21H3v-6",key:"wtvkvv"}]]};uo.node;var je=I(uo);var io={name:"message-circle",size:24,node:[["path",{d:"M2.992 16.342a2 2 0 0 1 .094 1.167l-1.065 3.29a1 1 0 0 0 1.236 1.168l3.413-.998a2 2 0 0 1 1.099.092 10 10 0 1 0-4.777-4.719",key:"1sd12s"}]]};io.node;var wa=I(io);var fo={name:"network",size:24,node:[["rect",{x:"16",y:"16",width:"6",height:"6",rx:"1",key:"4q2zg0"}],["rect",{x:"2",y:"16",width:"6",height:"6",rx:"1",key:"8cvhb9"}],["rect",{x:"9",y:"2",width:"6",height:"6",rx:"1",key:"1egb70"}],["path",{d:"M5 16v-3a1 1 0 0 1 1-1h12a1 1 0 0 1 1 1v3",key:"1jsf9p"}],["path",{d:"M12 12V8",key:"2874zd"}]]};fo.node;var Ze=I(fo);var no={name:"panel-right-open",size:24,node:[["rect",{width:"18",height:"18",x:"3",y:"3",rx:"2",key:"afitv7"}],["path",{d:"M15 3v18",key:"14nvp0"}],["path",{d:"m10 15-3-3 3-3",key:"1pgupc"}]]};no.node;var ba=I(no);var co={name:"rotate-ccw-clock",size:24,node:[["path",{d:"M3 12a9 9 0 1 0 9-9 9.75 9.75 0 0 0-6.74 2.74L3 8",key:"1357e3"}],["path",{d:"M3 3v5h5",key:"1xhq8a"}],["path",{d:"M12 7v5l4 2",key:"1fdv2h"}]],aliases:["history"]};co.node;var Ue=I(co);var po={name:"rotate-ccw",size:24,node:[["path",{d:"M3 12a9 9 0 1 0 9-9 9.75 9.75 0 0 0-6.74 2.74L3 8",key:"1357e3"}],["path",{d:"M3 3v5h5",key:"1xhq8a"}]]};po.node;var He=I(po);var mo={name:"rotate-cw",size:24,node:[["path",{d:"M21 12a9 9 0 1 1-9-9c2.52 0 4.93 1 6.74 2.74L21 8",key:"1p45f6"}],["path",{d:"M21 3v5h-5",key:"1q7to0"}]]};mo.node;var ka=I(mo);var xo={name:"search",size:24,node:[["path",{d:"m21 21-4.34-4.34",key:"14j7rj"}],["circle",{cx:"11",cy:"11",r:"8",key:"4ej97u"}]]};xo.node;var ie=I(xo);var ho={name:"shapes",size:24,node:[["path",{d:"M8.3 10a.7.7 0 0 1-.626-1.079L11.4 3a.7.7 0 0 1 1.198-.043L16.3 8.9a.7.7 0 0 1-.572 1.1Z",key:"1bo67w"}],["rect",{x:"3",y:"14",width:"7",height:"7",rx:"1",key:"1bkyp8"}],["circle",{cx:"17.5",cy:"17.5",r:"3.5",key:"w3z12y"}]]};ho.node;var oa=I(ho);var Lo={name:"shield-check",size:24,node:[["path",{d:"M20 13c0 5-3.5 7.5-7.66 8.95a1 1 0 0 1-.67-.01C7.5 20.5 4 18 4 13V6a1 1 0 0 1 1-1c2 0 4.5-1.2 6.24-2.72a1.17 1.17 0 0 1 1.52 0C14.51 3.81 17 5 19 5a1 1 0 0 1 1 1z",key:"oel41y"}],["path",{d:"m9 12 2 2 4-4",key:"dzmm74"}]]};Lo.node;var Re=I(Lo);var go={name:"table-2",size:24,node:[["path",{d:"M3 9h18",key:"1pudct"}],["path",{d:"M9 3v18",key:"fh3hqa"}],["rect",{x:"3",y:"3",width:"18",height:"18",rx:"2",key:"h1oib"}]]};go.node;var ya=I(go);var Io={name:"text-align-start",size:24,node:[["path",{d:"M21 5H3",key:"1fi0y6"}],["path",{d:"M15 12H3",key:"6jk70r"}],["path",{d:"M17 19H3",key:"z6ezky"}]],aliases:["text","align-left"]};Io.node;var xe=I(Io);var Co={name:"triangle-exclamation-point",size:24,node:[["path",{d:"m21.73 18-8-14a2 2 0 0 0-3.48 0l-8 14A2 2 0 0 0 4 21h16a2 2 0 0 0 1.73-3",key:"wmoenq"}],["path",{d:"M12 9v4",key:"juzpu7"}],["path",{d:"M12 17h.01",key:"p32p05"}]],aliases:["alert-triangle","triangle-alert"]};Co.node;var de=I(Co);var So={name:"upload",size:24,node:[["path",{d:"M12 3v12",key:"1x0j5s"}],["path",{d:"m17 8-5-5-5 5",key:"7q97r8"}],["path",{d:"M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4",key:"ih7n3h"}]]};So.node;var va=I(So);var wo={name:"x",size:24,node:[["path",{d:"M18 6 6 18",key:"1bl5f8"}],["path",{d:"m6 6 12 12",key:"d8bk6v"}]]};wo.node;var Pe=I(wo);var Ea={confirmed:"已确认",related:"关联形式",ambiguous:"待确认",conflict:"信息冲突",unmatched:"未匹配",invalid:"需检查"},rt={auto:"自动识别",name:"中文名 / 英文名",cas:"CAS 号",cid:"PubChem CID",chembl:"ChEMBL ID",chebi:"ChEBI ID",key:"InChIKey",smiles:"SMILES",inchi:"InChI",mol:"MolBlock"},dt=["confirmed","related","ambiguous","conflict","unmatched","invalid"],ke=/^[A-Z]{14}-[A-Z]{10}-[A-Z]$/,he=/^CHEMBL[1-9]\d{0,10}$/,bo=/^\d{2,7}-\d{2}-\d$/,bl=e=>String(e??"").normalize("NFKC").replace(/[‐‑‒–−]/g,"-").trim();function st(e){let a=e.replaceAll("-","");return bo.test(e)&&a.slice(0,-1).split("").reverse().reduce((t,d,l)=>t+Number(d)*(l+1),0)%10===Number(a.at(-1))}function ut(e,a="auto"){let t=bl(e);if(!t||t.length>4096||/[\u0000-\u001f]/.test(t))throw Error("请输入一个有效标识，长度不超过 4096。");if(!Object.hasOwn(rt,a))throw Error("输入类型无效");a==="auto"&&(/^(pubchem\s*)?cid[\s:]*\d+$/i.test(t)||/^\d+$/.test(t)?a="cid":/^chembl[\s:]*\d+$/i.test(t)?a="chembl":/^chebi[\s:]*\d+$/i.test(t)?a="chebi":/^cas[\s:]/i.test(t)||bo.test(t)?a="cas":/^inchikey[\s=:]/i.test(t)||ke.test(t.toUpperCase())?a="key":/^InChI=/.test(t)?a="inchi":/^smiles[\s:]/i.test(t)?a="smiles":a="name");let d=t;if(a==="cid"){if(d=t.replace(/^(pubchem\s*)?cid[\s:]*/i,""),!/^[1-9]\d{0,10}$/.test(d))throw Error("请检查 PubChem CID 数字。")}else if(a==="chembl"||a==="chebi"){let l=t.replace(a==="chembl"?/^chembl[\s:]*/i:/^chebi[\s:]*/i,"");if(!/^[1-9]\d{0,10}$/.test(l))throw Error("请检查数据库编号。");d=(a==="chembl"?"CHEMBL":"CHEBI:")+l}else if(a==="cas"){if(d=t.replace(/^cas(?:\s*rn)?[\s:]*/i,""),!st(d))throw Error("CAS 格式或校验位有误，请核对原文。")}else if(a==="key"){if(d=t.replace(/^inchikey[\s=:]*/i,"").toUpperCase(),!ke.test(d))throw Error("需要完整的 InChIKey，不能仅凭前 14 位确认结构。")}else if(a==="smiles")d=t.replace(/^smiles[\s:]*/i,"");else if(a==="inchi"&&!t.startsWith("InChI="))throw Error("InChI 应以 InChI= 开头。");return{kind:a,value:d}}var $=e=>e?.zh||e?.name||e?.chembl||(e?.cid?"CID "+e.cid:"本地结构"),X=e=>[...new Set(e.filter(a=>a!=null&&a!==""))],ee=e=>e?.key||e?.chembl||(e?.cid?"CID"+e.cid:"");function la(e,a,t,d,l){let f=[...new Map(d.map(s=>[ee(s),s])).values()],u=f.length===1?f[0]:null;return{row:e,input:a,kind:t,match:u,candidates:f,status:u?u.parent&&u.parent!==u.key?"related":"confirmed":"ambiguous",reason:u?l:l+"，有多个候选，请核实具体形态。"}}function ko(e){let a=new Set,t=Object.fromEntries(dt.map(l=>[l,0])),d=0;for(let l of e)if(t[l.status]++,l.match){let f=ee(l.match);a.has(f)&&d++,a.add(f)}return{...t,unique:a.size,duplicates:d,total:e.length}}function Pa(e){if(!e||e.issue||e.status==="conflict"||e.status==="ambiguous"||e.status==="invalid"||e.match?.disputed||e.blockOnline)return null;if(e.match?.refresh&&e.kind==="name"&&e.match.zh===e.input)return{input:e.input,kind:"name"};let a=e.match?.key||e.computed?.key;if(ke.test(a))return{input:a,kind:"key"};if(e.match&&he.test(e.match.chembl))return{input:e.match.chembl,kind:"chembl"};if(e.status!=="unmatched"||e.candidates?.length||!["name","key","cas","cid","chembl","chebi"].includes(e.kind))return null;let t=e.input?.trim();return!t||t.length>240||/[\u0000-\u001f]|\s+\|\s+/.test(t)||/^(?:[a-z][a-z\d+.-]*:\/\/|file:|[A-Za-z]:[\\/]|[\\/]|\.{1,2}[\\/]|~[\\/])/i.test(t)?null:{input:t,kind:e.kind}}var yo="/api/chemlens/v1/query";function za(e,a){let t=a.match;if(e?.match&&t&&(e.match.key!==t.key||t.chembl&&e.match.chembl&&e.match.chembl!==t.chembl||t.cid&&e.match.cid&&String(t.cid)!==String(e.match.cid)))return{...a,status:"conflict",row:e.row,input:e.input,match:null,candidates:[e.match,t],reason:"本地与联网标识不一致，请核对后再查询活性。"};if(!e)return a;let d={...a,input:e.input,row:e.row,kind:e.kind};if(!t&&e.computed&&(d.computed=e.computed),!e.match||!t)return d;let l={...e.match,...Object.fromEntries(Object.entries(t).filter(([f,u])=>u!=null&&u!==""&&f!=="aliases")),aliases:X([...e.match.aliases||[],...t.aliases||[]]),source:t.source+" + 本地索引"};return t.disputed&&delete l.chembl,la(e.row,e.input,e.kind,[l],a.reason)}function vo(e){let a=URL.createObjectURL(new Blob(['(()=>{var ga=Object.create;var bi=Object.defineProperty;var wa=Object.getOwnPropertyDescriptor;var ya=Object.getOwnPropertyNames;var xa=Object.getPrototypeOf,Ca=Object.prototype.hasOwnProperty;var Si=(r=>typeof require<"u"?require:typeof Proxy<"u"?new Proxy(r,{get:(n,o)=>(typeof require<"u"?require:n)[o]}):r)(function(r){if(typeof require<"u")return require.apply(this,arguments);throw Error(\'Dynamic require of "\'+r+\'" is not supported\')});var Rt=(r,n)=>()=>{try{return n||r((n={exports:{}}).exports,n),n.exports}catch(o){throw n=0,o}};var Ea=(r,n,o,a)=>{if(n&&typeof n=="object"||typeof n=="function")for(let f of ya(n))!Ca.call(r,f)&&f!==o&&bi(r,f,{get:()=>n[f],enumerable:!(a=wa(n,f))||a.enumerable});return r};var ki=(r,n,o)=>(o=r!=null?ga(xa(r)):{},Ea(n||!r||!r.__esModule?bi(o,"default",{value:r,enumerable:!0}):o,r));var Yi=Rt(ne=>{"use strict";/**\n * Character classes and associated utilities for the 5th edition of XML 1.0.\n *\n * @author Louis-Dominique Dubeau\n * @license MIT\n * @copyright Louis-Dominique Dubeau\n */Object.defineProperty(ne,"__esModule",{value:!0});ne.CHAR=`	\n\\r -퟿-�𐀀-􏿿`;ne.S=` 	\\r\n`;ne.NAME_START_CHAR=":A-Z_a-zÀ-ÖØ-öø-˿Ͱ-ͽͿ-῿‌‍⁰-↏Ⰰ-⿯、-퟿豈-﷏ﷰ-�𐀀-󯿿";ne.NAME_CHAR="-"+ne.NAME_START_CHAR+".0-9·̀-ͯ‿-⁀";ne.CHAR_RE=new RegExp("^["+ne.CHAR+"]$","u");ne.S_RE=new RegExp("^["+ne.S+"]+$","u");ne.NAME_START_CHAR_RE=new RegExp("^["+ne.NAME_START_CHAR+"]$","u");ne.NAME_CHAR_RE=new RegExp("^["+ne.NAME_CHAR+"]$","u");ne.NAME_RE=new RegExp("^["+ne.NAME_START_CHAR+"]["+ne.NAME_CHAR+"]*$","u");ne.NMTOKEN_RE=new RegExp("^["+ne.NAME_CHAR+"]+$","u");var sn=9,on=10,an=13,ln=32;ne.S_LIST=[ln,on,an,sn];function el(r){return r>=ln&&r<=55295||r===on||r===an||r===sn||r>=57344&&r<=65533||r>=65536&&r<=1114111}ne.isChar=el;function tl(r){return r===ln||r===on||r===an||r===sn}ne.isS=tl;function Qi(r){return r>=65&&r<=90||r>=97&&r<=122||r===58||r===95||r===8204||r===8205||r>=192&&r<=214||r>=216&&r<=246||r>=248&&r<=767||r>=880&&r<=893||r>=895&&r<=8191||r>=8304&&r<=8591||r>=11264&&r<=12271||r>=12289&&r<=55295||r>=63744&&r<=64975||r>=65008&&r<=65533||r>=65536&&r<=983039}ne.isNameStartChar=Qi;function rl(r){return Qi(r)||r>=48&&r<=57||r===45||r===46||r===183||r>=768&&r<=879||r>=8255&&r<=8256}ne.isNameChar=rl});var is=Rt(Y=>{"use strict";/**\n * Character classes and associated utilities for the 2nd edition of XML 1.1.\n *\n * @author Louis-Dominique Dubeau\n * @license MIT\n * @copyright Louis-Dominique Dubeau\n */Object.defineProperty(Y,"__esModule",{value:!0});Y.CHAR="-퟿-�𐀀-􏿿";Y.RESTRICTED_CHAR="-\\b\\v\\f---";Y.S=` 	\\r\n`;Y.NAME_START_CHAR=":A-Z_a-zÀ-ÖØ-öø-˿Ͱ-ͽͿ-῿‌‍⁰-↏Ⰰ-⿯、-퟿豈-﷏ﷰ-�𐀀-󯿿";Y.NAME_CHAR="-"+Y.NAME_START_CHAR+".0-9·̀-ͯ‿-⁀";Y.CHAR_RE=new RegExp("^["+Y.CHAR+"]$","u");Y.RESTRICTED_CHAR_RE=new RegExp("^["+Y.RESTRICTED_CHAR+"]$","u");Y.S_RE=new RegExp("^["+Y.S+"]+$","u");Y.NAME_START_CHAR_RE=new RegExp("^["+Y.NAME_START_CHAR+"]$","u");Y.NAME_CHAR_RE=new RegExp("^["+Y.NAME_CHAR+"]$","u");Y.NAME_RE=new RegExp("^["+Y.NAME_START_CHAR+"]["+Y.NAME_CHAR+"]*$","u");Y.NMTOKEN_RE=new RegExp("^["+Y.NAME_CHAR+"]+$","u");var Ji=9,es=10,ts=13,rs=32;Y.S_LIST=[rs,es,ts,Ji];function nl(r){return r>=1&&r<=55295||r>=57344&&r<=65533||r>=65536&&r<=1114111}Y.isChar=nl;function il(r){return r>=1&&r<=8||r===11||r===12||r>=14&&r<=31||r>=127&&r<=132||r>=134&&r<=159}Y.isRestrictedChar=il;function sl(r){return r===9||r===10||r===13||r>31&&r<127||r===133||r>159&&r<=55295||r>=57344&&r<=65533||r>=65536&&r<=1114111}Y.isCharAndNotRestricted=sl;function ol(r){return r===rs||r===es||r===ts||r===Ji}Y.isS=ol;function ns(r){return r>=65&&r<=90||r>=97&&r<=122||r===58||r===95||r===8204||r===8205||r>=192&&r<=214||r>=216&&r<=246||r>=248&&r<=767||r>=880&&r<=893||r>=895&&r<=8191||r>=8304&&r<=8591||r>=11264&&r<=12271||r>=12289&&r<=55295||r>=63744&&r<=64975||r>=65008&&r<=65533||r>=65536&&r<=983039}Y.isNameStartChar=ns;function al(r){return ns(r)||r>=48&&r<=57||r===45||r===46||r===183||r>=768&&r<=879||r>=8255&&r<=8256}Y.isNameChar=al});var os=Rt(Te=>{"use strict";/**\n * Character class utilities for XML NS 1.0 edition 3.\n *\n * @author Louis-Dominique Dubeau\n * @license MIT\n * @copyright Louis-Dominique Dubeau\n */Object.defineProperty(Te,"__esModule",{value:!0});Te.NC_NAME_START_CHAR="A-Z_a-zÀ-ÖØ-öø-˿Ͱ-ͽͿ-῿‌-‍⁰-↏Ⰰ-⿯、-퟿豈-﷏ﷰ-�𐀀-󯿿";Te.NC_NAME_CHAR="-"+Te.NC_NAME_START_CHAR+".0-9·̀-ͯ‿-⁀";Te.NC_NAME_START_CHAR_RE=new RegExp("^["+Te.NC_NAME_START_CHAR+"]$","u");Te.NC_NAME_CHAR_RE=new RegExp("^["+Te.NC_NAME_CHAR+"]$","u");Te.NC_NAME_RE=new RegExp("^["+Te.NC_NAME_START_CHAR+"]["+Te.NC_NAME_CHAR+"]*$","u");function ss(r){return r>=65&&r<=90||r===95||r>=97&&r<=122||r>=192&&r<=214||r>=216&&r<=246||r>=248&&r<=767||r>=880&&r<=893||r>=895&&r<=8191||r>=8204&&r<=8205||r>=8304&&r<=8591||r>=11264&&r<=12271||r>=12289&&r<=55295||r>=63744&&r<=64975||r>=65008&&r<=65533||r>=65536&&r<=983039}Te.isNCNameStartChar=ss;function ll(r){return ss(r)||r===45||r===46||r>=48&&r<=57||r===183||r>=768&&r<=879||r>=8255&&r<=8256}Te.isNCNameChar=ll});var Fs=Rt(Et=>{"use strict";Object.defineProperty(Et,"__esModule",{value:!0});Et.SaxesParser=Et.EVENTS=void 0;var bt=Yi(),ul=is(),En=os(),Ae=bt.isS,cl=bt.isChar,Vt=bt.isNameStartChar,as=bt.isNameChar,Cs=bt.S_LIST,fl=bt.NAME_RE,hl=ul.isChar,dl=En.isNCNameStartChar,ml=En.isNCNameChar,pl=En.NC_NAME_RE,Er="http://www.w3.org/XML/1998/namespace",Ct="http://www.w3.org/2000/xmlns/",vl={__proto__:null,xml:Er,xmlns:Ct},gl={__proto__:null,amp:"&",gt:">",lt:"<",quot:\'"\',apos:"\'"},oe=-1,je=-2,ls=0,wl=1,un=2,yl=3,wt=4,xl=5,Cl=6,El=7,cn=8,bl=9,Sl=10,kl=11,Fl=12,Fe=13,gr=14,fn=15,Dl=16,hn=17,Tl=18,Al=19,dn=20,_l=21,Nl=22,Ml=23,us=24,mn=25,wr=26,cs=27,Pl=28,Rl=29,fs=30,Il=31,$l=32,ct=33,Bl=34,pn=35,jt=36,vn=37,Ll=38,hs=39,ds=40,Ol=41,ms=42,zl=43,Ul=44,gn=9,Ue=10,wn=13,ps=32,vs=33,Es=34,Xt=38,bs=39,yr=45,xr=47,Hl=59,Je=60,yt=61,me=62,ge=63,Ss=91,xt=93,gs=133,ws=8232,Cr=r=>r===Es||r===bs,ks=[Es,bs],Wl=[...ks,Ss,me],Vl=[...ks,Je,xt],jl=[yt,ge,...Cs],Xl=[...Cs,me,Xt,Je];function xn(r,n,o){switch(n){case"xml":o!==Er&&r.fail(`xml prefix must be bound to ${Er}.`);break;case"xmlns":o!==Ct&&r.fail(`xmlns prefix must be bound to ${Ct}.`);break;default:}switch(o){case Ct:r.fail(n===""?`the default namespace may not be set to ${o}.`:`may not assign a prefix (even "xmlns") to the URI ${Ct}.`);break;case Er:switch(n){case"xml":break;case"":r.fail(`the default namespace may not be set to ${o}.`);break;default:r.fail("may not assign the xml namespace to another prefix.")}break;default:}}function ql(r,n){for(let o of Object.keys(n))xn(r,o,n[o])}var Kl=r=>pl.test(r),Gl=r=>fl.test(r),ft=0,ys=1,yn=2;Et.EVENTS=["xmldecl","text","processinginstruction","doctype","comment","opentagstart","attribute","opentag","closetag","cdata","error","end","ready"];var xs={xmldecl:"xmldeclHandler",text:"textHandler",processinginstruction:"piHandler",doctype:"doctypeHandler",comment:"commentHandler",opentagstart:"openTagStartHandler",attribute:"attributeHandler",opentag:"openTagHandler",closetag:"closeTagHandler",cdata:"cdataHandler",error:"errorHandler",end:"endHandler",ready:"readyHandler"},Cn=class{constructor(n){this.opt=n??{},this.fragmentOpt=!!this.opt.fragment;let o=this.xmlnsOpt=!!this.opt.xmlns;if(this.trackPosition=this.opt.position!==!1,this.fileName=this.opt.fileName,o){this.nameStartCheck=dl,this.nameCheck=ml,this.isName=Kl,this.processAttribs=this.processAttribsNS,this.pushAttrib=this.pushAttribNS,this.ns=Object.assign({__proto__:null},vl);let a=this.opt.additionalNamespaces;a!=null&&(ql(this,a),Object.assign(this.ns,a))}else this.nameStartCheck=Vt,this.nameCheck=as,this.isName=Gl,this.processAttribs=this.processAttribsPlain,this.pushAttrib=this.pushAttribPlain;this.stateTable=[this.sBegin,this.sBeginWhitespace,this.sDoctype,this.sDoctypeQuote,this.sDTD,this.sDTDQuoted,this.sDTDOpenWaka,this.sDTDOpenWakaBang,this.sDTDComment,this.sDTDCommentEnding,this.sDTDCommentEnded,this.sDTDPI,this.sDTDPIEnding,this.sText,this.sEntity,this.sOpenWaka,this.sOpenWakaBang,this.sComment,this.sCommentEnding,this.sCommentEnded,this.sCData,this.sCDataEnding,this.sCDataEnding2,this.sPIFirstChar,this.sPIRest,this.sPIBody,this.sPIEnding,this.sXMLDeclNameStart,this.sXMLDeclName,this.sXMLDeclEq,this.sXMLDeclValueStart,this.sXMLDeclValue,this.sXMLDeclSeparator,this.sXMLDeclEnding,this.sOpenTag,this.sOpenTagSlash,this.sAttrib,this.sAttribName,this.sAttribNameSawWhite,this.sAttribValue,this.sAttribValueQuoted,this.sAttribValueClosed,this.sAttribValueUnquoted,this.sCloseTag,this.sCloseTagSawWhite],this._init()}get closed(){return this._closed}_init(){var n;this.openWakaBang="",this.text="",this.name="",this.piTarget="",this.entity="",this.q=null,this.tags=[],this.tag=null,this.topNS=null,this.chunk="",this.chunkPosition=0,this.i=0,this.prevI=0,this.carriedFromPrevious=void 0,this.forbiddenState=ft,this.attribList=[];let{fragmentOpt:o}=this;this.state=o?Fe:ls,this.reportedTextBeforeRoot=this.reportedTextAfterRoot=this.closedRoot=this.sawRoot=o,this.xmlDeclPossible=!o,this.xmlDeclExpects=["version"],this.entityReturnState=void 0;let{defaultXMLVersion:a}=this.opt;if(a===void 0){if(this.opt.forceXMLVersion===!0)throw new Error("forceXMLVersion set but defaultXMLVersion is not set");a="1.0"}this.setXMLVersion(a),this.positionAtNewLine=0,this.doctype=!1,this._closed=!1,this.xmlDecl={version:void 0,encoding:void 0,standalone:void 0},this.line=1,this.column=0,this.ENTITIES=Object.create(gl),(n=this.readyHandler)===null||n===void 0||n.call(this)}get position(){return this.chunkPosition+this.i}get columnIndex(){return this.position-this.positionAtNewLine}on(n,o){this[xs[n]]=o}off(n){this[xs[n]]=void 0}makeError(n){var o;let a=(o=this.fileName)!==null&&o!==void 0?o:"";return this.trackPosition&&(a.length>0&&(a+=":"),a+=`${this.line}:${this.column}`),a.length>0&&(a+=": "),new Error(a+n)}fail(n){let o=this.makeError(n),a=this.errorHandler;if(a===void 0)throw o;return a(o),this}write(n){if(this.closed)return this.fail("cannot write after close; assign an onready handler.");let o=!1;n===null?(o=!0,n=""):typeof n=="object"&&(n=n.toString()),this.carriedFromPrevious!==void 0&&(n=`${this.carriedFromPrevious}${n}`,this.carriedFromPrevious=void 0);let a=n.length,f=n.charCodeAt(a-1);!o&&(f===wn||f>=55296&&f<=56319)&&(this.carriedFromPrevious=n[a-1],a--,n=n.slice(0,a));let{stateTable:h}=this;for(this.chunk=n,this.i=0;this.i<a;)h[this.state].call(this);return this.chunkPosition+=a,o?this.end():this}close(){return this.write(null)}getCode10(){let{chunk:n,i:o}=this;if(this.prevI=o,this.i=o+1,o>=n.length)return oe;let a=n.charCodeAt(o);if(this.column++,a<55296){if(a>=ps||a===gn)return a;switch(a){case Ue:return this.line++,this.column=0,this.positionAtNewLine=this.position,Ue;case wn:return n.charCodeAt(o+1)===Ue&&(this.i=o+2),this.line++,this.column=0,this.positionAtNewLine=this.position,je;default:return this.fail("disallowed character."),a}}if(a>56319)return a>=57344&&a<=65533||this.fail("disallowed character."),a;let f=65536+(a-55296)*1024+(n.charCodeAt(o+1)-56320);return this.i=o+2,f>1114111&&this.fail("disallowed character."),f}getCode11(){let{chunk:n,i:o}=this;if(this.prevI=o,this.i=o+1,o>=n.length)return oe;let a=n.charCodeAt(o);if(this.column++,a<55296){if(a>31&&a<127||a>159&&a!==ws||a===gn)return a;switch(a){case Ue:return this.line++,this.column=0,this.positionAtNewLine=this.position,Ue;case wn:{let h=n.charCodeAt(o+1);(h===Ue||h===gs)&&(this.i=o+2)}case gs:case ws:return this.line++,this.column=0,this.positionAtNewLine=this.position,je;default:return this.fail("disallowed character."),a}}if(a>56319)return a>=57344&&a<=65533||this.fail("disallowed character."),a;let f=65536+(a-55296)*1024+(n.charCodeAt(o+1)-56320);return this.i=o+2,f>1114111&&this.fail("disallowed character."),f}getCodeNorm(){let n=this.getCode();return n===je?Ue:n}unget(){this.i=this.prevI,this.column--}captureTo(n){let{i:o}=this,{chunk:a}=this;for(;;){let f=this.getCode(),h=f===je,g=h?Ue:f;if(g===oe||n.includes(g))return this.text+=a.slice(o,this.prevI),g;h&&(this.text+=`${a.slice(o,this.prevI)}\n`,o=this.i)}}captureToChar(n){let{i:o}=this,{chunk:a}=this;for(;;){let f=this.getCode();switch(f){case je:this.text+=`${a.slice(o,this.prevI)}\n`,o=this.i,f=Ue;break;case oe:return this.text+=a.slice(o),!1;default:}if(f===n)return this.text+=a.slice(o,this.prevI),!0}}captureNameChars(){let{chunk:n,i:o}=this;for(;;){let a=this.getCode();if(a===oe)return this.name+=n.slice(o),oe;if(!as(a))return this.name+=n.slice(o,this.prevI),a===je?Ue:a}}skipSpaces(){for(;;){let n=this.getCodeNorm();if(n===oe||!Ae(n))return n}}setXMLVersion(n){this.currentXMLVersion=n,n==="1.0"?(this.isChar=cl,this.getCode=this.getCode10):(this.isChar=hl,this.getCode=this.getCode11)}sBegin(){this.chunk.charCodeAt(0)===65279&&(this.i++,this.column++),this.state=wl}sBeginWhitespace(){let n=this.i,o=this.skipSpaces();switch(this.prevI!==n&&(this.xmlDeclPossible=!1),o){case Je:if(this.state=fn,this.text.length!==0)throw new Error("no-empty text at start");break;case oe:break;default:this.unget(),this.state=Fe,this.xmlDeclPossible=!1}}sDoctype(){var n;let o=this.captureTo(Wl);switch(o){case me:{(n=this.doctypeHandler)===null||n===void 0||n.call(this,this.text),this.text="",this.state=Fe,this.doctype=!0;break}case oe:break;default:this.text+=String.fromCodePoint(o),o===Ss?this.state=wt:Cr(o)&&(this.state=yl,this.q=o)}}sDoctypeQuote(){let n=this.q;this.captureToChar(n)&&(this.text+=String.fromCodePoint(n),this.q=null,this.state=un)}sDTD(){let n=this.captureTo(Vl);n!==oe&&(this.text+=String.fromCodePoint(n),n===xt?this.state=un:n===Je?this.state=Cl:Cr(n)&&(this.state=xl,this.q=n))}sDTDQuoted(){let n=this.q;this.captureToChar(n)&&(this.text+=String.fromCodePoint(n),this.state=wt,this.q=null)}sDTDOpenWaka(){let n=this.getCodeNorm();switch(this.text+=String.fromCodePoint(n),n){case vs:this.state=El,this.openWakaBang="";break;case ge:this.state=kl;break;default:this.state=wt}}sDTDOpenWakaBang(){let n=String.fromCodePoint(this.getCodeNorm()),o=this.openWakaBang+=n;this.text+=n,o!=="-"&&(this.state=o==="--"?cn:wt,this.openWakaBang="")}sDTDComment(){this.captureToChar(yr)&&(this.text+="-",this.state=bl)}sDTDCommentEnding(){let n=this.getCodeNorm();this.text+=String.fromCodePoint(n),this.state=n===yr?Sl:cn}sDTDCommentEnded(){let n=this.getCodeNorm();this.text+=String.fromCodePoint(n),n===me?this.state=wt:(this.fail("malformed comment."),this.state=cn)}sDTDPI(){this.captureToChar(ge)&&(this.text+="?",this.state=Fl)}sDTDPIEnding(){let n=this.getCodeNorm();this.text+=String.fromCodePoint(n),n===me&&(this.state=wt)}sText(){this.tags.length!==0?this.handleTextInRoot():this.handleTextOutsideRoot()}sEntity(){let{i:n}=this,{chunk:o}=this;e:for(;;)switch(this.getCode()){case je:this.entity+=`${o.slice(n,this.prevI)}\n`,n=this.i;break;case Hl:{let{entityReturnState:a}=this,f=this.entity+o.slice(n,this.prevI);this.state=a;let h;f===""?(this.fail("empty entity name."),h="&;"):(h=this.parseEntity(f),this.entity=""),(a!==Fe||this.textHandler!==void 0)&&(this.text+=h);break e}case oe:this.entity+=o.slice(n);break e;default:}}sOpenWaka(){let n=this.getCode();if(Vt(n))this.state=Bl,this.unget(),this.xmlDeclPossible=!1;else switch(n){case xr:this.state=zl,this.xmlDeclPossible=!1;break;case vs:this.state=Dl,this.openWakaBang="",this.xmlDeclPossible=!1;break;case ge:this.state=Ml;break;default:this.fail("disallowed character in tag name"),this.state=Fe,this.xmlDeclPossible=!1}}sOpenWakaBang(){switch(this.openWakaBang+=String.fromCodePoint(this.getCodeNorm()),this.openWakaBang){case"[CDATA[":!this.sawRoot&&!this.reportedTextBeforeRoot&&(this.fail("text data outside of root node."),this.reportedTextBeforeRoot=!0),this.closedRoot&&!this.reportedTextAfterRoot&&(this.fail("text data outside of root node."),this.reportedTextAfterRoot=!0),this.state=dn,this.openWakaBang="";break;case"--":this.state=hn,this.openWakaBang="";break;case"DOCTYPE":this.state=un,(this.doctype||this.sawRoot)&&this.fail("inappropriately located doctype declaration."),this.openWakaBang="";break;default:this.openWakaBang.length>=7&&this.fail("incorrect syntax.")}}sComment(){this.captureToChar(yr)&&(this.state=Tl)}sCommentEnding(){var n;let o=this.getCodeNorm();o===yr?(this.state=Al,(n=this.commentHandler)===null||n===void 0||n.call(this,this.text),this.text=""):(this.text+=`-${String.fromCodePoint(o)}`,this.state=hn)}sCommentEnded(){let n=this.getCodeNorm();n!==me?(this.fail("malformed comment."),this.text+=`--${String.fromCodePoint(n)}`,this.state=hn):this.state=Fe}sCData(){this.captureToChar(xt)&&(this.state=_l)}sCDataEnding(){let n=this.getCodeNorm();n===xt?this.state=Nl:(this.text+=`]${String.fromCodePoint(n)}`,this.state=dn)}sCDataEnding2(){var n;let o=this.getCodeNorm();switch(o){case me:{(n=this.cdataHandler)===null||n===void 0||n.call(this,this.text),this.text="",this.state=Fe;break}case xt:this.text+="]";break;default:this.text+=`]]${String.fromCodePoint(o)}`,this.state=dn}}sPIFirstChar(){let n=this.getCodeNorm();this.nameStartCheck(n)?(this.piTarget+=String.fromCodePoint(n),this.state=us):n===ge||Ae(n)?(this.fail("processing instruction without a target."),this.state=n===ge?wr:mn):(this.fail("disallowed character in processing instruction name."),this.piTarget+=String.fromCodePoint(n),this.state=us)}sPIRest(){let{chunk:n,i:o}=this;for(;;){let a=this.getCodeNorm();if(a===oe){this.piTarget+=n.slice(o);return}if(!this.nameCheck(a)){this.piTarget+=n.slice(o,this.prevI);let f=a===ge;f||Ae(a)?this.piTarget==="xml"?(this.xmlDeclPossible||this.fail("an XML declaration must be at the start of the document."),this.state=f?ct:cs):this.state=f?wr:mn:(this.fail("disallowed character in processing instruction name."),this.piTarget+=String.fromCodePoint(a));break}}}sPIBody(){if(this.text.length===0){let n=this.getCodeNorm();n===ge?this.state=wr:Ae(n)||(this.text=String.fromCodePoint(n))}else this.captureToChar(ge)&&(this.state=wr)}sPIEnding(){var n;let o=this.getCodeNorm();if(o===me){let{piTarget:a}=this;a.toLowerCase()==="xml"&&this.fail("the XML declaration must appear at the start of the document."),(n=this.piHandler)===null||n===void 0||n.call(this,{target:a,body:this.text}),this.piTarget=this.text="",this.state=Fe}else o===ge?this.text+="?":(this.text+=`?${String.fromCodePoint(o)}`,this.state=mn);this.xmlDeclPossible=!1}sXMLDeclNameStart(){let n=this.skipSpaces();if(n===ge){this.state=ct;return}n!==oe&&(this.state=Pl,this.name=String.fromCodePoint(n))}sXMLDeclName(){let n=this.captureTo(jl);if(n===ge){this.state=ct,this.name+=this.text,this.text="",this.fail("XML declaration is incomplete.");return}if(Ae(n)||n===yt){if(this.name+=this.text,this.text="",!this.xmlDeclExpects.includes(this.name))switch(this.name.length){case 0:this.fail("did not expect any more name/value pairs.");break;case 1:this.fail(`expected the name ${this.xmlDeclExpects[0]}.`);break;default:this.fail(`expected one of ${this.xmlDeclExpects.join(", ")}`)}this.state=n===yt?fs:Rl}}sXMLDeclEq(){let n=this.getCodeNorm();if(n===ge){this.state=ct,this.fail("XML declaration is incomplete.");return}Ae(n)||(n!==yt&&this.fail("value required."),this.state=fs)}sXMLDeclValueStart(){let n=this.getCodeNorm();if(n===ge){this.state=ct,this.fail("XML declaration is incomplete.");return}Ae(n)||(Cr(n)?this.q=n:(this.fail("value must be quoted."),this.q=ps),this.state=Il)}sXMLDeclValue(){let n=this.captureTo([this.q,ge]);if(n===ge){this.state=ct,this.text="",this.fail("XML declaration is incomplete.");return}if(n===oe)return;let o=this.text;switch(this.text="",this.name){case"version":{this.xmlDeclExpects=["encoding","standalone"];let a=o;this.xmlDecl.version=a,/^1\\.[0-9]+$/.test(a)?this.opt.forceXMLVersion||this.setXMLVersion(a):this.fail("version number must match /^1\\\\.[0-9]+$/.");break}case"encoding":/^[A-Za-z][A-Za-z0-9._-]*$/.test(o)||this.fail("encoding value must match /^[A-Za-z0-9][A-Za-z0-9._-]*$/."),this.xmlDeclExpects=["standalone"],this.xmlDecl.encoding=o;break;case"standalone":o!=="yes"&&o!=="no"&&this.fail(\'standalone value must match "yes" or "no".\'),this.xmlDeclExpects=[],this.xmlDecl.standalone=o;break;default:}this.name="",this.state=$l}sXMLDeclSeparator(){let n=this.getCodeNorm();if(n===ge){this.state=ct;return}Ae(n)||(this.fail("whitespace required."),this.unget()),this.state=cs}sXMLDeclEnding(){var n;this.getCodeNorm()===me?(this.piTarget!=="xml"?this.fail("processing instructions are not allowed before root."):this.name!=="version"&&this.xmlDeclExpects.includes("version")&&this.fail("XML declaration must contain a version."),(n=this.xmldeclHandler)===null||n===void 0||n.call(this,this.xmlDecl),this.name="",this.piTarget=this.text="",this.state=Fe):this.fail("The character ? is disallowed anywhere in XML declarations."),this.xmlDeclPossible=!1}sOpenTag(){var n;let o=this.captureNameChars();if(o===oe)return;let a=this.tag={name:this.name,attributes:Object.create(null)};switch(this.name="",this.xmlnsOpt&&(this.topNS=a.ns=Object.create(null)),(n=this.openTagStartHandler)===null||n===void 0||n.call(this,a),this.sawRoot=!0,!this.fragmentOpt&&this.closedRoot&&this.fail("documents may contain only one root."),o){case me:this.openTag();break;case xr:this.state=pn;break;default:Ae(o)||this.fail("disallowed character in tag name."),this.state=jt}}sOpenTagSlash(){this.getCode()===me?this.openSelfClosingTag():(this.fail("forward-slash in opening tag not followed by >."),this.state=jt)}sAttrib(){let n=this.skipSpaces();n!==oe&&(Vt(n)?(this.unget(),this.state=vn):n===me?this.openTag():n===xr?this.state=pn:this.fail("disallowed character in attribute name."))}sAttribName(){let n=this.captureNameChars();n===yt?this.state=hs:Ae(n)?this.state=Ll:n===me?(this.fail("attribute without value."),this.pushAttrib(this.name,this.name),this.name=this.text="",this.openTag()):n!==oe&&this.fail("disallowed character in attribute name.")}sAttribNameSawWhite(){let n=this.skipSpaces();switch(n){case oe:return;case yt:this.state=hs;break;default:this.fail("attribute without value."),this.text="",this.name="",n===me?this.openTag():Vt(n)?(this.unget(),this.state=vn):(this.fail("disallowed character in attribute name."),this.state=jt)}}sAttribValue(){let n=this.getCodeNorm();Cr(n)?(this.q=n,this.state=ds):Ae(n)||(this.fail("unquoted attribute value."),this.state=ms,this.unget())}sAttribValueQuoted(){let{q:n,chunk:o}=this,{i:a}=this;for(;;)switch(this.getCode()){case n:this.pushAttrib(this.name,this.text+o.slice(a,this.prevI)),this.name=this.text="",this.q=null,this.state=Ol;return;case Xt:this.text+=o.slice(a,this.prevI),this.state=gr,this.entityReturnState=ds;return;case Ue:case je:case gn:this.text+=`${o.slice(a,this.prevI)} `,a=this.i;break;case Je:this.text+=o.slice(a,this.prevI),this.fail("disallowed character.");return;case oe:this.text+=o.slice(a);return;default:}}sAttribValueClosed(){let n=this.getCodeNorm();Ae(n)?this.state=jt:n===me?this.openTag():n===xr?this.state=pn:Vt(n)?(this.fail("no whitespace between attributes."),this.unget(),this.state=vn):this.fail("disallowed character in attribute name.")}sAttribValueUnquoted(){let n=this.captureTo(Xl);switch(n){case Xt:this.state=gr,this.entityReturnState=ms;break;case Je:this.fail("disallowed character.");break;case oe:break;default:this.text.includes("]]>")&&this.fail(\'the string "]]>" is disallowed in char data.\'),this.pushAttrib(this.name,this.text),this.name=this.text="",n===me?this.openTag():this.state=jt}}sCloseTag(){let n=this.captureNameChars();n===me?this.closeTag():Ae(n)?this.state=Ul:n!==oe&&this.fail("disallowed character in closing tag.")}sCloseTagSawWhite(){switch(this.skipSpaces()){case me:this.closeTag();break;case oe:break;default:this.fail("disallowed character in closing tag.")}}handleTextInRoot(){let{i:n,forbiddenState:o}=this,{chunk:a,textHandler:f}=this;e:for(;;)switch(this.getCode()){case Je:{if(this.state=fn,f!==void 0){let{text:h}=this,g=a.slice(n,this.prevI);h.length!==0?(f(h+g),this.text=""):g.length!==0&&f(g)}o=ft;break e}case Xt:this.state=gr,this.entityReturnState=Fe,f!==void 0&&(this.text+=a.slice(n,this.prevI)),o=ft;break e;case xt:switch(o){case ft:o=ys;break;case ys:o=yn;break;case yn:break;default:throw new Error("impossible state")}break;case me:o===yn&&this.fail(\'the string "]]>" is disallowed in char data.\'),o=ft;break;case je:f!==void 0&&(this.text+=`${a.slice(n,this.prevI)}\n`),n=this.i,o=ft;break;case oe:f!==void 0&&(this.text+=a.slice(n));break e;default:o=ft}this.forbiddenState=o}handleTextOutsideRoot(){let{i:n}=this,{chunk:o,textHandler:a}=this,f=!1;e:for(;;){let h=this.getCode();switch(h){case Je:{if(this.state=fn,a!==void 0){let{text:g}=this,w=o.slice(n,this.prevI);g.length!==0?(a(g+w),this.text=""):w.length!==0&&a(w)}break e}case Xt:this.state=gr,this.entityReturnState=Fe,a!==void 0&&(this.text+=o.slice(n,this.prevI)),f=!0;break e;case je:a!==void 0&&(this.text+=`${o.slice(n,this.prevI)}\n`),n=this.i;break;case oe:a!==void 0&&(this.text+=o.slice(n));break e;default:Ae(h)||(f=!0)}}f&&(!this.sawRoot&&!this.reportedTextBeforeRoot&&(this.fail("text data outside of root node."),this.reportedTextBeforeRoot=!0),this.closedRoot&&!this.reportedTextAfterRoot&&(this.fail("text data outside of root node."),this.reportedTextAfterRoot=!0))}pushAttribNS(n,o){var a;let{prefix:f,local:h}=this.qname(n),g={name:n,prefix:f,local:h,value:o};if(this.attribList.push(g),(a=this.attributeHandler)===null||a===void 0||a.call(this,g),f==="xmlns"){let w=o.trim();this.currentXMLVersion==="1.0"&&w===""&&this.fail("invalid attempt to undefine prefix in XML 1.0"),this.topNS[h]=w,xn(this,h,w)}else if(n==="xmlns"){let w=o.trim();this.topNS[""]=w,xn(this,"",w)}}pushAttribPlain(n,o){var a;let f={name:n,value:o};this.attribList.push(f),(a=this.attributeHandler)===null||a===void 0||a.call(this,f)}end(){var n,o;this.sawRoot||this.fail("document must contain a root element.");let{tags:a}=this;for(;a.length>0;){let h=a.pop();this.fail(`unclosed tag: ${h.name}`)}this.state!==ls&&this.state!==Fe&&this.fail("unexpected end.");let{text:f}=this;return f.length!==0&&((n=this.textHandler)===null||n===void 0||n.call(this,f),this.text=""),this._closed=!0,(o=this.endHandler)===null||o===void 0||o.call(this),this._init(),this}resolve(n){var o,a;let f=this.topNS[n];if(f!==void 0)return f;let{tags:h}=this;for(let g=h.length-1;g>=0;g--)if(f=h[g].ns[n],f!==void 0)return f;return f=this.ns[n],f!==void 0?f:(a=(o=this.opt).resolvePrefix)===null||a===void 0?void 0:a.call(o,n)}qname(n){let o=n.indexOf(":");if(o===-1)return{prefix:"",local:n};let a=n.slice(o+1),f=n.slice(0,o);return(f===""||a===""||a.includes(":"))&&this.fail(`malformed name: ${n}.`),{prefix:f,local:a}}processAttribsNS(){var n;let{attribList:o}=this,a=this.tag;{let{prefix:g,local:w}=this.qname(a.name);a.prefix=g,a.local=w;let x=a.uri=(n=this.resolve(g))!==null&&n!==void 0?n:"";g!==""&&(g==="xmlns"&&this.fail(\'tags may not have "xmlns" as prefix.\'),x===""&&(this.fail(`unbound namespace prefix: ${JSON.stringify(g)}.`),a.uri=g))}if(o.length===0)return;let{attributes:f}=a,h=new Set;for(let g of o){let{name:w,prefix:x,local:S}=g,m,v;x===""?(m=w==="xmlns"?Ct:"",v=w):(m=this.resolve(x),m===void 0&&(this.fail(`unbound namespace prefix: ${JSON.stringify(x)}.`),m=x),v=`{${m}}${S}`),h.has(v)&&this.fail(`duplicate attribute: ${v}.`),h.add(v),g.uri=m,f[w]=g}this.attribList=[]}processAttribsPlain(){let{attribList:n}=this,o=this.tag.attributes;for(let{name:a,value:f}of n)o[a]!==void 0&&this.fail(`duplicate attribute: ${a}.`),o[a]=f;this.attribList=[]}openTag(){var n;this.processAttribs();let{tags:o}=this,a=this.tag;a.isSelfClosing=!1,(n=this.openTagHandler)===null||n===void 0||n.call(this,a),o.push(a),this.state=Fe,this.name=""}openSelfClosingTag(){var n,o,a;this.processAttribs();let{tags:f}=this,h=this.tag;h.isSelfClosing=!0,(n=this.openTagHandler)===null||n===void 0||n.call(this,h),(o=this.closeTagHandler)===null||o===void 0||o.call(this,h),(this.tag=(a=f[f.length-1])!==null&&a!==void 0?a:null)===null&&(this.closedRoot=!0),this.state=Fe,this.name=""}closeTag(){let{tags:n,name:o}=this;if(this.state=Fe,this.name="",o===""){this.fail("weird empty close tag."),this.text+="</>";return}let a=this.closeTagHandler,f=n.length;for(;f-- >0;){let h=this.tag=n.pop();if(this.topNS=h.ns,a?.(h),h.name===o)break;this.fail("unexpected close tag.")}f===0?this.closedRoot=!0:f<0&&(this.fail(`unmatched closing tag: ${o}.`),this.text+=`</${o}>`)}parseEntity(n){if(n[0]!=="#"){let a=this.ENTITIES[n];return a!==void 0?a:(this.fail(this.isName(n)?"undefined entity.":"disallowed character in entity name."),`&${n};`)}let o=NaN;return n[1]==="x"&&/^#x[0-9a-f]+$/i.test(n)?o=parseInt(n.slice(2),16):/^#[0-9]+$/.test(n)&&(o=parseInt(n.slice(1),10)),this.isChar(o)?String.fromCodePoint(o):(this.fail("malformed character entity."),`&${n};`)}};Et.SaxesParser=Cn});var co=Rt((uo,Fr)=>{var Bn=(()=>{var r=globalThis.document?.currentScript?.src;return async function(n={}){var o=n,a=!!globalThis.window,f=!!globalThis.WorkerGlobalScope,h=void 0,g="./this.program";typeof __filename<"u"?r=__filename:f&&(r=self.location.href);var w="";function x(e){return o.locateFile?o.locateFile(e,w):w+e}var S,m;if(h){var v=Si("node:fs");w=__dirname+"/",m=e=>{e=D(e)?new URL(e):e;var t=v.readFileSync(e);return t},S=async(e,t=!0)=>{e=D(e)?new URL(e):e;var i=v.readFileSync(e,t?void 0:"utf8");return i},process.argv.length>1&&(g=process.argv[1].replace(/\\\\/g,"/")),process.argv.slice(2)}else if(a||f){try{w=new URL(".",r).href}catch{}f&&(m=e=>{var t=new XMLHttpRequest;return t.open("GET",e,!1),t.responseType="arraybuffer",t.send(null),new Uint8Array(t.response)}),S=async e=>{if(D(e))return new Promise((i,s)=>{var l=new XMLHttpRequest;l.open("GET",e,!0),l.responseType="arraybuffer",l.onload=()=>{if(l.status==200||l.status==0&&l.response){i(l.response);return}s(l.status)},l.onerror=s,l.send(null)});var t=await fetch(e,{credentials:"same-origin"});if(t.ok)return t.arrayBuffer();throw new Error(t.status+" : "+t.url)}}var y=console.log.bind(console),E=console.error.bind(console),b=!1,D=e=>e.startsWith("file://");function T(){let e=Vr();e==0&&(e+=4),I[e>>>2>>>0]=34821223,I[e+4>>>2>>>0]=2310721022,I[0]=1668509029}function F(e){return"0x"+(e>>>0).toString(16).padStart(8,"0")}function A(){if(b)return;let e=Vr();e==0&&(e+=4);let t=I[e>>>2>>>0],i=I[e+4>>>2>>>0];(t!=34821223||i!=2310721022)&&j(`Stack overflow! Stack cookie has been overwritten at ${be(e)}, expected hex dwords ${F(2310721022)} and ${F(34821223)}, but received ${F(i)} ${F(t)}`),I[0]!=1668509029&&j("Runtime error: The application has corrupted its heap memory area (address zero)!")}var _=!1;function R(){return cr.buffer}function L(){if(!te?.buffer?.resizable){var e=R();te=new Int8Array(e),nt=new Int16Array(e),$e=new Uint8Array(e),Tt=new Uint16Array(e),z=new Int32Array(e),I=new Uint32Array(e),hi=new Float32Array(e),di=new Float64Array(e),De=new BigInt64Array(e),Kn=new BigUint64Array(e)}}function B(){var e=o.preRun;e&&(typeof e=="function"&&(e=[e]),Re.push(...e)),Ke(Re)}function O(){_=!0,A(),!o.noFSInit&&!u.initialized&&u.init(),Ge.init(),at.Y(),u.ignorePermissions=!1,A()}function X(){A();var e=o.postRun;e&&(typeof e=="function"&&(e=[e]),Ee.push(...e)),Ke(Ee)}function j(e){throw o.onAbort?.(e),e=`Aborted(${e})`,E(e),b=!0,e+=". Build with -sASSERTIONS for more info.",_&&wi(),new WebAssembly.RuntimeError(e)}var W;function re(){return x("RDKit_minimal.wasm")}function pe(e){if(m)return m(e);throw"both async and sync fetching of the wasm failed"}async function He(e){try{return await S(e)}catch{}return pe(e)}async function Ce(e,t){try{var i=await He(e),s=await WebAssembly.instantiate(i,t);return s}catch(l){E(`failed to asynchronously prepare wasm: ${l}`),j(l)}}async function we(e,t,i){if(!e&&!D(t)&&!h)try{var s=fetch(t,{credentials:"same-origin"}),l=await WebAssembly.instantiateStreaming(s,i);return l}catch(c){E(`wasm streaming compile failed: ${c}`),E("falling back to ArrayBuffer instantiation")}return Ce(t,i)}function he(){var e={a:ma};return e}var z,te,I,Ke=e=>{for(;e.length>0;)e.shift()(o)},Ee=[],Re=[];function be(e){return e>>>=0,"0x"+e.toString(16).padStart(8,"0")}var Se=(...e)=>u.createDataFile(...e),ie=[],Ie=async(e,t)=>{typeof Browser<"u"&&Browser.init();for(var i of ie)if(i.canHandle(t))return i.handle(e,t);return e},q={isAbs:e=>e.charAt(0)==="/",splitPath:e=>/^(\\/?|)([\\s\\S]*?)((?:\\.{1,2}|[^\\/]+?|)(\\.[^.\\/]*|))(?:[\\/]*)$/.exec(e).slice(1),normalizeArray:(e,t)=>{for(var i=0,s=e.length-1;s>=0;s--){var l=e[s];l==="."?e.splice(s,1):l===".."?(e.splice(s,1),i++):i&&(e.splice(s,1),i--)}if(t)for(;i;i--)e.unshift("..");return e},normalize:e=>{var t=q.isAbs(e),i=e.slice(-1)==="/";return e=q.normalizeArray(e.split("/").filter(s=>!!s),!t).join("/"),!e&&!t&&(e="."),e&&i&&(e+="/"),(t?"/":"")+e},dirname:e=>{var t=q.splitPath(e),i=t[0],s=t[1];return!i&&!s?".":(s&&(s=s.slice(0,-1)),i+s)},basename:e=>e&&e.match(/([^\\/]+|\\/)\\/*$/)[1],join:(...e)=>q.normalize(e.join("/")),join2:(e,t)=>q.normalize(e+"/"+t)},_e={resolve:(...e)=>{for(var t="",i=!1,s=e.length-1;s>=-1&&!i;s--){var l=s>=0?e[s]:u.cwd();if(typeof l!="string")throw new TypeError("Arguments to path.resolve must be strings");if(!l)return"";t=l+"/"+t,i=q.isAbs(l)}return t=q.normalizeArray(t.split("/").filter(c=>!!c),!i).join("/"),(i?"/":"")+t||"."},relative:(e,t)=>{e=_e.resolve(e).slice(1),t=_e.resolve(t).slice(1);function i(k){for(var N=0;N<k.length&&k[N]==="";N++);for(var $=k.length-1;$>=0&&k[$]==="";$--);return N>$?[]:k.slice(N,$-N+1)}for(var s=i(e.split("/")),l=i(t.split("/")),c=Math.min(s.length,l.length),d=c,p=0;p<c;p++)if(s[p]!==l[p]){d=p;break}var C=[];for(p=d;p<s.length;p++)C.push("..");return C=C.concat(l.slice(d)),C.join("/")}},et=null,tt=null,rt=async()=>et,Ne=0,dt=()=>{Ne--,o.monitorRunDependencies?.(Ne),Ne||tt()},Ft=()=>{Ne||(et=new Promise(e=>tt=e)),Ne++,o.monitorRunDependencies?.(Ne)},Dt=async e=>{var t=await S(e);return new Uint8Array(t)},vo=e=>e,Ln=async(e,t,i,s,l,c,d,p)=>{var C=t?_e.resolve(q.join2(e,t)):e;vo(`cp ${C}`),Ft();try{var k=i;typeof i=="string"&&(k=await Dt(i)),k=await Ie(k,C),p?.(),c||Se(e,t,k,s,l,d)}finally{dt()}},Dr=e=>{for(var t=0,i=0;i<e.length;++i){var s=e.codePointAt(i);s<=127?t++:s<=2047?t+=2:s<=65535?t+=3:(t+=4,i++)}return t},On=(e,t,i,s)=>{if(i>>>=0,!(s>0))return 0;for(var l=i,c=i+s-1,d=0;d<e.length;++d){var p=e.codePointAt(d);if(p<=127){if(i>=c)break;t[i++>>>0]=p}else if(p<=2047){if(i+1>=c)break;t[i++>>>0]=192|p>>6,t[i++>>>0]=128|p&63}else if(p<=65535){if(i+2>=c)break;t[i++>>>0]=224|p>>12,t[i++>>>0]=128|p>>6&63,t[i++>>>0]=128|p&63}else{if(i+3>=c)break;t[i++>>>0]=240|p>>18,t[i++>>>0]=128|p>>12&63,t[i++>>>0]=128|p>>6&63,t[i++>>>0]=128|p&63,d++}}return t[i>>>0]=0,i-l},Tr=(e,t,i)=>{var s=i>0?i:Dr(e)+1,l=new Array(s),c=On(e,l,0,l.length);return t&&(l.length=c),l},zn=e=>(typeof e=="string"&&(e=Tr(e,!0)),e.subarray||(e=new Uint8Array(e)),e),Ar=(e,t)=>{var i=0;return e&&(i|=365),t&&(i|=146),i},go=e=>{if(typeof e!="string")return e;var t={r:0,"r+":2,w:577,"w+":578,a:1089,"a+":1090},i=t[e];if(typeof i>"u")throw new Error(`Unknown file open mode: ${e}`);return i},Un=(e,t)=>Math.ceil(e/t)*t,$e,wo=(e,t)=>$e.fill(0,e,e+t),Hn=e=>{e=Un(e,65536);var t=gi(65536,e);return t&&wo(t,e),t},V={ops_table:null,mount(e){return V.createNode(null,"/",16895,0)},createNode(e,t,i,s){if(u.isBlkdev(i)||u.isFIFO(i))throw new u.ErrnoError(63);V.ops_table||={dir:{node:{getattr:V.node_ops.getattr,setattr:V.node_ops.setattr,lookup:V.node_ops.lookup,mknod:V.node_ops.mknod,rename:V.node_ops.rename,unlink:V.node_ops.unlink,rmdir:V.node_ops.rmdir,readdir:V.node_ops.readdir,symlink:V.node_ops.symlink},stream:{llseek:V.stream_ops.llseek}},file:{node:{getattr:V.node_ops.getattr,setattr:V.node_ops.setattr},stream:{llseek:V.stream_ops.llseek,read:V.stream_ops.read,write:V.stream_ops.write,mmap:V.stream_ops.mmap,msync:V.stream_ops.msync}},link:{node:{getattr:V.node_ops.getattr,setattr:V.node_ops.setattr,readlink:V.node_ops.readlink},stream:{}},chrdev:{node:{getattr:V.node_ops.getattr,setattr:V.node_ops.setattr},stream:u.chrdev_stream_ops}};var l=u.createNode(e,t,i,s);return u.isDir(l.mode)?(l.node_ops=V.ops_table.dir.node,l.stream_ops=V.ops_table.dir.stream,l.contents={}):u.isFile(l.mode)?(l.node_ops=V.ops_table.file.node,l.stream_ops=V.ops_table.file.stream,l.usedBytes=0,l.contents=V.emptyFileContents??=new Uint8Array(0)):u.isLink(l.mode)?(l.node_ops=V.ops_table.link.node,l.stream_ops=V.ops_table.link.stream):u.isChrdev(l.mode)&&(l.node_ops=V.ops_table.chrdev.node,l.stream_ops=V.ops_table.chrdev.stream),l.atime=l.mtime=l.ctime=Date.now(),e&&(e.contents[t]=l,e.atime=e.mtime=e.ctime=l.atime),l},getFileDataAsTypedArray(e){return e.contents.subarray(0,e.usedBytes)},expandFileStorage(e,t){var i=e.contents.length;if(!(i>=t)){t=Math.max(t,i*(i<1048576?2:1.125)>>>0),i&&(t=Math.max(t,256));var s=V.getFileDataAsTypedArray(e);e.contents=new Uint8Array(t),e.contents.set(s)}},resizeFileStorage(e,t){if(e.usedBytes!=t){var i=e.contents;e.contents=new Uint8Array(t),e.contents.set(i.subarray(0,Math.min(t,e.usedBytes))),e.usedBytes=t}},node_ops:{getattr(e){var t={};return t.dev=u.isChrdev(e.mode)?e.id:1,t.ino=e.id,t.mode=e.mode,t.nlink=1,t.uid=0,t.gid=0,t.rdev=e.rdev,u.isDir(e.mode)?t.size=4096:u.isFile(e.mode)?t.size=e.usedBytes:u.isLink(e.mode)?t.size=e.link.length:t.size=0,t.atime=new Date(e.atime),t.mtime=new Date(e.mtime),t.ctime=new Date(e.ctime),t.blksize=4096,t.blocks=Math.ceil(t.size/t.blksize),t},setattr(e,t){for(let i of["mode","atime","mtime","ctime"])t[i]!=null&&(e[i]=t[i]);t.size!==void 0&&V.resizeFileStorage(e,t.size)},lookup(e,t){throw V.doesNotExistError||(V.doesNotExistError=new u.ErrnoError(44),V.doesNotExistError.stack="<generic error, no stack>"),V.doesNotExistError},mknod(e,t,i,s){return V.createNode(e,t,i,s)},rename(e,t,i){var s;try{s=u.lookupNode(t,i)}catch{}if(s&&u.isDir(e.mode))for(var l in s.contents)throw new u.ErrnoError(55);delete e.parent.contents[e.name],t.contents[i]=e,e.name=i,t.ctime=t.mtime=e.parent.ctime=e.parent.mtime=Date.now()},unlink(e,t){delete e.contents[t],e.ctime=e.mtime=Date.now()},rmdir(e,t){var i=u.lookupNode(e,t);for(var s in i.contents)throw new u.ErrnoError(55);delete e.contents[t],e.ctime=e.mtime=Date.now()},readdir(e){return[".","..",...Object.keys(e.contents)]},symlink(e,t,i){var s=V.createNode(e,t,41471,0);return s.link=i,s},readlink(e){if(!u.isLink(e.mode))throw new u.ErrnoError(28);return e.link}},stream_ops:{read(e,t,i,s,l){var c=e.node.contents;if(l>=e.node.usedBytes)return 0;var d=Math.min(e.node.usedBytes-l,s);return t.set(c.subarray(l,l+d),i),d},write(e,t,i,s,l,c){if(t.buffer===te.buffer&&(c=!1),!s)return 0;var d=e.node;return d.mtime=d.ctime=Date.now(),c?(d.contents=t.subarray(i,i+s),d.usedBytes=s):!d.usedBytes&&!l?(d.contents=t.slice(i,i+s),d.usedBytes=s):(V.expandFileStorage(d,l+s),d.contents.set(t.subarray(i,i+s),l),d.usedBytes=Math.max(d.usedBytes,l+s)),s},llseek(e,t,i){var s=t;if(i===1?s+=e.position:i===2&&u.isFile(e.node.mode)&&(s+=e.node.usedBytes),s<0)throw new u.ErrnoError(28);return s},mmap(e,t,i,s,l){if(!u.isFile(e.node.mode))throw new u.ErrnoError(43);var c,d,p=e.node.contents;if(!(l&2)&&p.buffer===te.buffer)d=!1,c=p.byteOffset;else{if(d=!0,c=Hn(t),!c)throw new u.ErrnoError(48);p&&((i>0||i+t<p.length)&&(p.subarray?p=p.subarray(i,i+t):p=p.slice(i,i+t)),te.set(p,c>>>0))}return{ptr:c,allocated:d}},msync(e,t,i,s,l){return V.stream_ops.write(e,t,0,s,i,!1),0}}},_r=[],yo=()=>{if(!_r.length){var e=null;if(h){var t=Buffer.alloc(256),i=0;try{i=v.readSync(process.stdin.fd,t,0,256)}catch(s){if(s.toString().includes("EOF"))i=0;else throw s}i>0&&(e=t.toString("utf-8",0,i))}else globalThis.window?.prompt&&(e=window.prompt("Input: "),e!==null&&(e+=`\n`));if(!e)return null;_r=Tr(e,!0)}return _r.shift()},Wn=globalThis.TextDecoder&&new TextDecoder,Vn=(e,t,i,s)=>{var l=t+i;if(s)return l;for(;e[t]&&!(t>=l);)++t;return t},mt=(e,t=0,i,s)=>{t>>>=0;var l=Vn(e,t,i,s);if(l-t>16&&e.buffer&&Wn)return Wn.decode(e.subarray(t,l));for(var c="";t<l;){var d=e[t++];if(!(d&128)){c+=String.fromCharCode(d);continue}var p=e[t++]&63;if((d&224)==192){c+=String.fromCharCode((d&31)<<6|p);continue}var C=e[t++]&63;if((d&240)==224?d=(d&15)<<12|p<<6|C:d=(d&7)<<18|p<<12|C<<6|e[t++]&63,d<65536)c+=String.fromCharCode(d);else{var k=d-65536;c+=String.fromCharCode(55296|k>>10,56320|k&1023)}}return c},Ge={ttys:[],init(){},shutdown(){},register(e,t){Ge.ttys[e]={input:[],output:[],ops:t},u.registerDevice(e,Ge.stream_ops)},stream_ops:{open(e){var t=Ge.ttys[e.node.rdev];if(!t)throw new u.ErrnoError(43);e.tty=t,e.seekable=!1},close(e){e.tty.ops.fsync(e.tty)},fsync(e){e.tty.ops.fsync(e.tty)},read(e,t,i,s,l){if(!e.tty||!e.tty.ops.get_char)throw new u.ErrnoError(60);for(var c=0,d=0;d<s;d++){var p;try{p=e.tty.ops.get_char(e.tty)}catch{throw new u.ErrnoError(29)}if(p===void 0&&!c)throw new u.ErrnoError(6);if(p==null||(c++,t[i+d]=p,p===10))break}return c&&(e.node.atime=Date.now()),c},write(e,t,i,s,l){if(!e.tty||!e.tty.ops.put_char)throw new u.ErrnoError(60);try{for(var c=0;c<s;c++)e.tty.ops.put_char(e.tty,t[i+c])}catch{throw new u.ErrnoError(29)}return s&&(e.node.mtime=e.node.ctime=Date.now()),c}},default_tty_ops:{get_char(e){return yo()},put_char(e,t){t===null||t===10?(y(mt(e.output)),e.output=[]):t!=0&&e.output.push(t)},fsync(e){e.output?.length>0&&(y(mt(e.output)),e.output=[])},ioctl_tcgets(e){return{c_iflag:25856,c_oflag:5,c_cflag:191,c_lflag:35387,c_cc:[3,28,127,21,4,0,1,0,17,19,26,0,18,15,23,22,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0]}},ioctl_tcsets(e,t,i){return 0},ioctl_tiocgwinsz(e){return[24,80]}},default_tty1_ops:{put_char(e,t){t===null||t===10?(E(mt(e.output)),e.output=[]):t!=0&&e.output.push(t)},fsync(e){e.output?.length>0&&(E(mt(e.output)),e.output=[])}}},xo=()=>{if(h){var e=Si("node:crypto");return t=>(e.randomFillSync(t),0)}return t=>(crypto.getRandomValues(t),0)},Nr=e=>(Nr=xo())(e),u={root:null,mounts:[],devices:{},streams:[],nextInode:1,nameTable:[],currentPath:"/",initialized:!1,ignorePermissions:!0,syncFSRequests:0,ErrnoError:class{name="ErrnoError";constructor(e){this.errno=e}},FSStream:class{shared={};get object(){return this.node}set object(e){this.node=e}get isRead(){return(this.flags&2097155)!==1}get isWrite(){return(this.flags&2097155)!==0}get isAppend(){return this.flags&1024}get flags(){return this.shared.flags}set flags(e){this.shared.flags=e}get position(){return this.shared.position}set position(e){this.shared.position=e}},FSNode:class{node_ops={};stream_ops={};readMode=365;writeMode=146;mounted=null;constructor(e,t,i,s){e||(e=this),this.parent=e,this.mount=e.mount,this.id=u.nextInode++,this.name=t,this.mode=i,this.rdev=s,this.atime=this.mtime=this.ctime=Date.now()}get read(){return(this.mode&this.readMode)===this.readMode}set read(e){e?this.mode|=this.readMode:this.mode&=~this.readMode}get write(){return(this.mode&this.writeMode)===this.writeMode}set write(e){e?this.mode|=this.writeMode:this.mode&=~this.writeMode}get isFolder(){return u.isDir(this.mode)}get isDevice(){return u.isChrdev(this.mode)}addListener(e,t=!1){var i={cb:e,exclusive:t},s=this.listeners??=new Set;return s.add(i),{listeners:s,entry:i}}notifyListeners(e){if(this.listeners){var t;for(var i of this.listeners)i.exclusive?(t||=[]).push(i):i.cb(e);if(t){var s=(this.exclTurn||0)%t.length;this.exclTurn=s+1,t[s].cb(e)}}}},lookupPath(e,t={}){if(!e)throw new u.ErrnoError(44);t.follow_mount??=!0,q.isAbs(e)||(e=u.cwd()+"/"+e);e:for(var i=0;i<40;i++){for(var s=e.split("/").filter(k=>!!k),l=u.root,c="/",d=0;d<s.length;d++){var p=d===s.length-1;if(p&&t.parent)break;if(s[d]!=="."){if(s[d]===".."){if(c=q.dirname(c),u.isRoot(l)){e=c+"/"+s.slice(d+1).join("/"),i--;continue e}else l=l.parent;continue}c=q.join2(c,s[d]);try{l=u.lookupNode(l,s[d])}catch(k){if(k?.errno===44&&p&&t.noent_okay)return{path:c};throw k}if(u.isMountpoint(l)&&(!p||t.follow_mount)&&(l=l.mounted.root),u.isLink(l.mode)&&(!p||t.follow)){if(!l.node_ops.readlink)throw new u.ErrnoError(52);var C=l.node_ops.readlink(l);q.isAbs(C)||(C=q.dirname(c)+"/"+C),e=C+"/"+s.slice(d+1).join("/");continue e}}}return{path:c,node:l}}throw new u.ErrnoError(32)},getPath(e){for(var t;;){if(u.isRoot(e)){var i=e.mount.mountpoint;return t?i[i.length-1]!=="/"?`${i}/${t}`:i+t:i}t=t?`${e.name}/${t}`:e.name,e=e.parent}},hashName(e,t){for(var i=0,s=0;s<t.length;s++)i=(i<<5)-i+t.charCodeAt(s)|0;return(e+i>>>0)%u.nameTable.length},hashAddNode(e){var t=u.hashName(e.parent.id,e.name);e.name_next=u.nameTable[t],u.nameTable[t]=e},hashRemoveNode(e){var t=u.hashName(e.parent.id,e.name);if(u.nameTable[t]===e)u.nameTable[t]=e.name_next;else for(var i=u.nameTable[t];i;){if(i.name_next===e){i.name_next=e.name_next;break}i=i.name_next}},lookupNode(e,t){var i=u.mayLookup(e);if(i)throw new u.ErrnoError(i);for(var s=u.hashName(e.id,t),l=u.nameTable[s];l;l=l.name_next){var c=l.name;if(l.parent.id===e.id&&c===t)return l}return u.lookup(e,t)},createNode(e,t,i,s){var l=new u.FSNode(e,t,i,s);return u.hashAddNode(l),l},destroyNode(e){u.hashRemoveNode(e)},isRoot(e){return e===e.parent},isMountpoint(e){return!!e.mounted},isFile(e){return(e&61440)===32768},isDir(e){return(e&61440)===16384},isLink(e){return(e&61440)===40960},isChrdev(e){return(e&61440)===8192},isBlkdev(e){return(e&61440)===24576},isFIFO(e){return(e&61440)===4096},isSocket(e){return(e&49152)===49152},flagsToPermissionString(e){var t=["r","w","rw"][e&3];return e&512&&(t+="w"),t},nodePermissions(e,t){return u.ignorePermissions?0:t.includes("r")&&!(e.mode&292)||t.includes("w")&&!(e.mode&146)||t.includes("x")&&!(e.mode&73)?2:0},mayLookup(e){if(!u.isDir(e.mode))return 54;var t=u.nodePermissions(e,"x");return t||(e.node_ops.lookup?0:2)},mayCreate(e,t){if(!u.isDir(e.mode))return 54;try{return u.lookupNode(e,t),20}catch{}return u.nodePermissions(e,"wx")},mayDelete(e,t,i){var s;try{s=u.lookupNode(e,t)}catch(c){return c.errno}var l=u.nodePermissions(e,"wx");if(l)return l;if(i){if(!u.isDir(s.mode))return 54;if(u.isRoot(s)||u.getPath(s)===u.cwd())return 10}else if(u.isDir(s.mode))return 31;return 0},mayOpen(e,t){if(!e)return 44;if(u.isLink(e.mode))return 32;var i=u.flagsToPermissionString(t);return u.isDir(e.mode)&&(i!=="r"||t&576)?31:u.nodePermissions(e,i)},checkOpExists(e,t){if(!e)throw new u.ErrnoError(t);return e},nextfd(){for(var e=0;e<=4096;e++)if(!u.streams[e])return e;throw new u.ErrnoError(33)},getStreamChecked(e){var t=u.getStream(e);if(!t)throw new u.ErrnoError(8);return t},getStream:e=>u.streams[e],createStream(e,t=-1){return e=Object.assign(new u.FSStream,e),t==-1&&(t=u.nextfd()),e.fd=t,u.streams[t]=e,e},closeStream(e){u.streams[e]=null},dupStream(e,t=-1){var i=u.createStream(e,t);return i.stream_ops?.dup?.(i),i},doSetAttr(e,t,i){var s=e?.stream_ops.setattr,l=s?e:t;s??=t.node_ops.setattr,u.checkOpExists(s,63);try{s(l,i)}catch(c){throw c instanceof RangeError?new u.ErrnoError(22):c}},chrdev_stream_ops:{open(e){var t=u.getDevice(e.node.rdev);e.stream_ops=t.stream_ops,e.stream_ops.open?.(e)},llseek(){throw new u.ErrnoError(70)}},major:e=>e>>8,minor:e=>e&255,makedev:(e,t)=>e<<8|t,registerDevice(e,t){u.devices[e]={stream_ops:t}},getDevice:e=>u.devices[e],getMounts(e){for(var t=[],i=[e];i.length;){var s=i.pop();t.push(s),i.push(...s.mounts)}return t},syncfs(e,t){typeof e=="function"&&(t=e,e=!1),u.syncFSRequests++,u.syncFSRequests>1&&E(`warning: ${u.syncFSRequests} FS.syncfs operations in flight at once, probably just doing extra work`);var i=u.getMounts(u.root.mount),s=0;function l(p){return u.syncFSRequests--,t(p)}function c(p){if(p)return c.errored?void 0:(c.errored=!0,l(p));++s>=i.length&&l(null)}for(var d of i)d.type.syncfs?d.type.syncfs(d,e,c):c(null)},mount(e,t,i){var s=i==="/",l=!i,c;if(s&&u.root)throw new u.ErrnoError(10);if(!s&&!l){var d=u.lookupPath(i,{follow_mount:!1});if(i=d.path,c=d.node,u.isMountpoint(c))throw new u.ErrnoError(10);if(!u.isDir(c.mode))throw new u.ErrnoError(54)}var p={type:e,opts:t,mountpoint:i,mounts:[]},C=e.mount(p);return C.mount=p,p.root=C,s?u.root=C:c&&(c.mounted=p,c.mount&&c.mount.mounts.push(p)),C},unmount(e){var t=u.lookupPath(e,{follow_mount:!1});if(!u.isMountpoint(t.node))throw new u.ErrnoError(28);var i=t.node,s=i.mounted,l=u.getMounts(s);for(var[c,d]of Object.entries(u.nameTable))for(;d;){var p=d.name_next;l.includes(d.mount)&&u.destroyNode(d),d=p}i.mounted=null;var C=i.mount.mounts.indexOf(s);i.mount.mounts.splice(C,1)},lookup(e,t){return e.node_ops.lookup(e,t)},mknod(e,t,i){var s=u.lookupPath(e,{parent:!0}),l=s.node,c=q.basename(e);if(!c)throw new u.ErrnoError(28);if(c==="."||c==="..")throw new u.ErrnoError(20);var d=u.mayCreate(l,c);if(d)throw new u.ErrnoError(d);if(!l.node_ops.mknod)throw new u.ErrnoError(63);return l.node_ops.mknod(l,c,t,i)},statfs(e){return u.statfsNode(u.lookupPath(e,{follow:!0}).node)},statfsStream(e){return u.statfsNode(e.node)},statfsNode(e){var t={bsize:4096,frsize:4096,blocks:1e6,bfree:5e5,bavail:5e5,files:u.nextInode,ffree:u.nextInode-1,fsid:42,flags:2,namelen:255};return e.node_ops.statfs&&Object.assign(t,e.node_ops.statfs(e.mount.opts.root)),t},create(e,t=438){return t&=4095,t|=32768,u.mknod(e,t,0)},mkdir(e,t=511){return t&=1023,t|=16384,u.mknod(e,t,0)},mkdirTree(e,t=511){var i=e.split("/"),s="";for(var l of i)if(l){(s||q.isAbs(e))&&(s+="/"),s+=l;try{u.mkdir(s,t)}catch(c){if(c.errno!=20)throw c}}},mkdev(e,t,i){return typeof i>"u"&&(i=t,t=438),t|=8192,u.mknod(e,t,i)},symlink(e,t){if(!_e.resolve(e))throw new u.ErrnoError(44);var i=u.lookupPath(t,{parent:!0}),s=i.node;if(!s)throw new u.ErrnoError(44);var l=q.basename(t),c=u.mayCreate(s,l);if(c)throw new u.ErrnoError(c);if(!s.node_ops.symlink)throw new u.ErrnoError(63);return s.node_ops.symlink(s,l,e)},link(e,t,i){var s=u.lookupPath(t,{parent:!0}),l=s.node;if(!l)throw new u.ErrnoError(44);var c=q.basename(t),d=u.mayCreate(l,c);if(d)throw new u.ErrnoError(d);if(!l.node_ops.link)throw new u.ErrnoError(34);return l.node_ops.link(l,c,e,i)},rename(e,t){var i=q.dirname(e),s=q.dirname(t),l=q.basename(e),c=q.basename(t),d,p,C;if(d=u.lookupPath(e,{parent:!0}),p=d.node,d=u.lookupPath(t,{parent:!0}),C=d.node,!p||!C)throw new u.ErrnoError(44);if(p.mount!==C.mount)throw new u.ErrnoError(75);var k=u.lookupNode(p,l),N=_e.relative(e,s);if(N.charAt(0)!==".")throw new u.ErrnoError(28);if(N=_e.relative(t,i),N.charAt(0)!==".")throw new u.ErrnoError(55);var $;try{$=u.lookupNode(C,c)}catch{}if(k!==$){var M=u.isDir(k.mode),P=u.mayDelete(p,l,M);if(P)throw new u.ErrnoError(P);if(P=$?u.mayDelete(C,c,M):u.mayCreate(C,c),P)throw new u.ErrnoError(P);if(!p.node_ops.rename)throw new u.ErrnoError(63);if(u.isMountpoint(k)||$&&u.isMountpoint($))throw new u.ErrnoError(10);if(C!==p&&(P=u.nodePermissions(p,"w"),P))throw new u.ErrnoError(P);u.hashRemoveNode(k);try{p.node_ops.rename(k,C,c),$&&u.hashRemoveNode($),k.parent=C}catch(U){throw U}finally{u.hashAddNode(k)}}},rmdir(e){var t=u.lookupPath(e,{parent:!0}),i=t.node,s=q.basename(e),l=u.lookupNode(i,s),c=u.mayDelete(i,s,!0);if(c)throw new u.ErrnoError(c);if(!i.node_ops.rmdir)throw new u.ErrnoError(63);if(u.isMountpoint(l))throw new u.ErrnoError(10);i.node_ops.rmdir(i,s),u.destroyNode(l)},readdir(e){var t=u.lookupPath(e,{follow:!0}),i=t.node,s=u.checkOpExists(i.node_ops.readdir,54);return s(i)},unlink(e){var t=u.lookupPath(e,{parent:!0}),i=t.node;if(!i)throw new u.ErrnoError(44);var s=q.basename(e),l=u.lookupNode(i,s),c=u.mayDelete(i,s,!1);if(c)throw new u.ErrnoError(c);if(!i.node_ops.unlink)throw new u.ErrnoError(63);if(u.isMountpoint(l))throw new u.ErrnoError(10);i.node_ops.unlink(i,s),u.destroyNode(l)},readlink(e){var t=u.lookupPath(e),i=t.node;if(!i)throw new u.ErrnoError(44);if(!i.node_ops.readlink)throw new u.ErrnoError(28);return i.node_ops.readlink(i)},stat(e,t=!1){var i=u.lookupPath(e,{follow:!t}),s=i.node,l=u.checkOpExists(s.node_ops.getattr,63);return l(s)},fstat(e){var t=u.getStreamChecked(e),i=t.node,s=t.stream_ops.getattr,l=s?t:i;return s??=i.node_ops.getattr,u.checkOpExists(s,63),s(l)},lstat(e){return u.stat(e,!0)},doChmod(e,t,i,s=!1){u.doSetAttr(e,t,{mode:i&4095|t.mode&-4096,ctime:Date.now(),dontFollow:s})},chmod(e,t,i=!1){var s;if(typeof e=="string"){var l=u.lookupPath(e,{follow:!i});s=l.node}else s=e;u.doChmod(null,s,t,i)},lchmod(e,t){u.chmod(e,t,!0)},fchmod(e,t){var i=u.getStreamChecked(e);u.doChmod(i,i.node,t,!1)},doChown(e,t,i=!1){u.doSetAttr(e,t,{timestamp:Date.now(),dontFollow:i})},chown(e,t,i,s=!1){var l;if(typeof e=="string"){var c=u.lookupPath(e,{follow:!s});l=c.node}else l=e;u.doChown(null,l,s)},lchown(e,t,i){u.chown(e,t,i,!0)},fchown(e,t,i){var s=u.getStreamChecked(e);u.doChown(s,s.node,!1)},doTruncate(e,t,i){if(u.isDir(t.mode))throw new u.ErrnoError(31);if(!u.isFile(t.mode))throw new u.ErrnoError(28);var s=u.nodePermissions(t,"w");if(s)throw new u.ErrnoError(s);u.doSetAttr(e,t,{size:i,timestamp:Date.now()})},truncate(e,t){if(t<0)throw new u.ErrnoError(28);var i;if(typeof e=="string"){var s=u.lookupPath(e,{follow:!0});i=s.node}else i=e;u.doTruncate(null,i,t)},ftruncate(e,t){var i=u.getStreamChecked(e);if(t<0||(i.flags&2097155)===0)throw new u.ErrnoError(28);u.doTruncate(i,i.node,t)},utime(e,t,i,s=!1){var l=u.lookupPath(e,{follow:!s});u.doSetAttr(null,l.node,{atime:t,mtime:i,dontFollow:s})},open(e,t,i=438){if(e==="")throw new u.ErrnoError(44);t=go(t),t&64?i=i&4095|32768:i=0;var s,l;if(typeof e=="object")s=e;else{l=e.endsWith("/");var c=u.lookupPath(e,{follow:!(t&131072),noent_okay:!0});s=c.node,e=c.path}var d=!1;if(t&64)if(s){if(t&128)throw new u.ErrnoError(20)}else{if(l)throw new u.ErrnoError(31);s=u.mknod(e,i|511,0),d=!0}if(!s)throw new u.ErrnoError(44);if(u.isChrdev(s.mode)&&(t&=-513),t&65536&&!u.isDir(s.mode))throw new u.ErrnoError(54);if(!d){var p=u.mayOpen(s,t);if(p)throw new u.ErrnoError(p)}t&512&&!d&&u.truncate(s,0),t&=-131713;var C=u.createStream({node:s,path:u.getPath(s),flags:t,seekable:!0,position:0,stream_ops:s.stream_ops,ungotten:[],error:!1});return C.stream_ops.open&&C.stream_ops.open(C),d&&u.chmod(s,i&511),C},close(e){if(u.isClosed(e))throw new u.ErrnoError(8);e.getdents&&(e.getdents=null),e.node?.notifyListeners(32);try{e.stream_ops.close&&e.stream_ops.close(e)}catch(t){throw t}finally{u.closeStream(e.fd)}e.fd=null},isClosed(e){return e.fd===null},llseek(e,t,i){if(u.isClosed(e))throw new u.ErrnoError(8);if(!e.seekable||!e.stream_ops.llseek)throw new u.ErrnoError(70);if(i!=0&&i!=1&&i!=2)throw new u.ErrnoError(28);return e.position=e.stream_ops.llseek(e,t,i),e.ungotten=[],e.position},read(e,t,i,s,l){if(s<0||l<0)throw new u.ErrnoError(28);if(u.isClosed(e))throw new u.ErrnoError(8);if((e.flags&2097155)===1)throw new u.ErrnoError(8);if(u.isDir(e.node.mode))throw new u.ErrnoError(31);if(!e.stream_ops.read)throw new u.ErrnoError(28);var c=typeof l<"u";if(!c)l=e.position;else if(!e.seekable)throw new u.ErrnoError(70);var d=e.stream_ops.read(e,t,i,s,l);return c||(e.position+=d),d},write(e,t,i,s,l,c){if(s<0||l<0)throw new u.ErrnoError(28);if(u.isClosed(e))throw new u.ErrnoError(8);if((e.flags&2097155)===0)throw new u.ErrnoError(8);if(u.isDir(e.node.mode))throw new u.ErrnoError(31);if(!e.stream_ops.write)throw new u.ErrnoError(28);e.seekable&&e.flags&1024&&u.llseek(e,0,2);var d=typeof l<"u";if(!d)l=e.position;else if(!e.seekable)throw new u.ErrnoError(70);var p=e.stream_ops.write(e,t,i,s,l,c);return d||(e.position+=p),p},mmap(e,t,i,s,l){if(s&2&&!(l&2)&&(e.flags&2097155)!==2)throw new u.ErrnoError(2);if((e.flags&2097155)===1)throw new u.ErrnoError(2);if(!e.stream_ops.mmap)throw new u.ErrnoError(43);if(!t)throw new u.ErrnoError(28);return e.stream_ops.mmap(e,t,i,s,l)},msync(e,t,i,s,l){return e.stream_ops.msync?e.stream_ops.msync(e,t,i,s,l):0},ioctl(e,t,i){if(!e.stream_ops.ioctl)throw new u.ErrnoError(59);return e.stream_ops.ioctl(e,t,i)},readFile(e,t={}){t.flags??=0,t.encoding??="binary",t.encoding!=="utf8"&&t.encoding!=="binary"&&j(`Invalid encoding type "${t.encoding}"`);var i=u.open(e,t.flags),s=u.stat(e),l=s.size,c=new Uint8Array(l);return u.read(i,c,0,l,0),t.encoding==="utf8"&&(c=mt(c)),u.close(i),c},writeFile(e,t,i={}){i.flags??=577;var s=u.open(e,i.flags,i.mode);t=zn(t),u.write(s,t,0,t.byteLength,void 0,i.canOwn),u.close(s)},cwd:()=>u.currentPath,chdir(e){var t=u.lookupPath(e,{follow:!0});if(t.node===null)throw new u.ErrnoError(44);if(!u.isDir(t.node.mode))throw new u.ErrnoError(54);var i=u.nodePermissions(t.node,"x");if(i)throw new u.ErrnoError(i);u.currentPath=t.path},createDefaultDirectories(){u.mkdir("/tmp"),u.mkdir("/home"),u.mkdir("/home/web_user")},createDefaultDevices(){u.mkdir("/dev"),u.registerDevice(u.makedev(1,3),{read:()=>0,write:(s,l,c,d)=>d,llseek:()=>0}),u.mkdev("/dev/null",u.makedev(1,3)),Ge.register(u.makedev(5,0),Ge.default_tty_ops),Ge.register(u.makedev(6,0),Ge.default_tty1_ops),u.mkdev("/dev/tty",u.makedev(5,0)),u.mkdev("/dev/tty1",u.makedev(6,0));var e=new Uint8Array(1024),t=0,i=()=>(t||(Nr(e),t=e.byteLength),e[--t]);u.createDevice("/dev","random",i),u.createDevice("/dev","urandom",i),u.mkdir("/dev/shm"),u.mkdir("/dev/shm/tmp")},createSpecialDirectories(){u.mkdir("/proc");var e=u.mkdir("/proc/self");u.mkdir("/proc/self/fd"),u.mount({mount(){var t=u.createNode(e,"fd",16895,73);return t.stream_ops={llseek:V.stream_ops.llseek},t.node_ops={lookup(i,s){var l=+s,c=u.getStreamChecked(l),d={parent:null,mount:{mountpoint:"fake"},node_ops:{readlink:()=>c.path},id:l+1};return d.parent=d,d},readdir(){return Array.from(u.streams.entries()).filter(([i,s])=>s).map(([i,s])=>i.toString())}},t}},{},"/proc/self/fd")},createStandardStreams(e,t,i){e?u.createDevice("/dev","stdin",e):u.symlink("/dev/tty","/dev/stdin"),t?u.createDevice("/dev","stdout",null,t):u.symlink("/dev/tty","/dev/stdout"),i?u.createDevice("/dev","stderr",null,i):u.symlink("/dev/tty1","/dev/stderr"),u.open("/dev/stdin",0),u.open("/dev/stdout",1),u.open("/dev/stderr",1)},staticInit(){u.nameTable.length=4096,u.mount(V,{},"/"),u.createDefaultDirectories(),u.createDefaultDevices(),u.createSpecialDirectories()},init(e,t,i){u.initialized=!0,e??=o.stdin,t??=o.stdout,i??=o.stderr,u.createStandardStreams(e,t,i)},quit(){u.initialized=!1;for(var e of u.streams)e&&u.close(e)},analyzePath(e,t=!1){try{var i=u.lookupPath(e,{follow:!t});e=i.path}catch{}var s={isRoot:!1,exists:!1,error:0,name:null,path:null,object:null,parentExists:!1,parentPath:null,parentObject:null};try{i=u.lookupPath(e,{parent:!0}),s.parentExists=!0,s.parentPath=i.path,s.parentObject=i.node,s.name=q.basename(e),i=u.lookupPath(e,{follow:!t}),s.exists=!0,s.path=i.path,s.object=i.node,s.name=i.node.name,s.isRoot=i.path==="/"}catch(l){s.error=l.errno}return s},createPath(e,t,i,s){e=typeof e=="string"?e:u.getPath(e);for(var l=t.split("/").reverse();l.length;){var c=l.pop();if(c){var d=q.join2(e,c);try{u.mkdir(d)}catch(p){if(p.errno!=20)throw p}e=d}}return d},createFile(e,t,i,s,l){var c=q.join2(typeof e=="string"?e:u.getPath(e),t),d=Ar(s,l);return u.create(c,d)},createDataFile(e,t,i,s,l,c){var d=t;e&&(e=typeof e=="string"?e:u.getPath(e),d=t?q.join2(e,t):e);var p=Ar(s,l),C=u.create(d,p);if(i){i=zn(i),u.chmod(C,p|146);var k=u.open(C,577);u.write(k,i,0,i.length,0,c),u.close(k),u.chmod(C,p)}},createDevice(e,t,i,s){var l=q.join2(typeof e=="string"?e:u.getPath(e),t),c=Ar(!!i,!!s);u.createDevice.major??=64;var d=u.makedev(u.createDevice.major++,0);return u.registerDevice(d,{open(p){p.seekable=!1},close(p){s?.buffer?.length&&s(10)},read(p,C,k,N,$){for(var M=0,P=0;P<N;P++){var U;try{U=i()}catch{throw new u.ErrnoError(29)}if(U===void 0&&!M)throw new u.ErrnoError(6);if(U==null)break;M++,C[k+P]=U}return M&&(p.node.atime=Date.now()),M},write(p,C,k,N,$){for(var M=0;M<N;M++)try{s(C[k+M])}catch{throw new u.ErrnoError(29)}return N&&(p.node.mtime=p.node.ctime=Date.now()),M}}),u.mkdev(l,c,d)},forceLoadFile(e){if(e.isDevice||e.isFolder||e.link||e.contents)return!0;if(globalThis.XMLHttpRequest)j("Lazy loading should have been performed (contents set) in createLazyFile, but it was not. Lazy loading only works in web workers. Use --embed-file or --preload-file in emcc on the main thread.");else try{e.contents=m(e.url)}catch{throw new u.ErrnoError(29)}},createLazyFile(e,t,i,s,l){class c{lengthKnown=!1;chunks=[];get(M){if(!(M>this.length-1||M<0)){var P=M%this.chunkSize,U=M/this.chunkSize|0;return this.getter(U)[P]}}setDataGetter(M){this.getter=M}cacheLength(){var M=new XMLHttpRequest;M.open("HEAD",i,!1),M.send(null),M.status>=200&&M.status<300||M.status===304||j(`Couldn\'t load ${i}. Status: ${M.status}`);var P=Number(M.getResponseHeader("Content-length")),U,K=(U=M.getResponseHeader("Accept-Ranges"))&&U==="bytes",J=(U=M.getResponseHeader("Content-Encoding"))&&U==="gzip",ee=1048576;K||(ee=P);var ae=(ve,ke)=>{ve>ke&&j(`invalid range (${ve}, ${ke}) or no bytes requested!`),ke>P-1&&j(`only ${P} bytes available! programmer error!`);var ce=new XMLHttpRequest;return ce.open("GET",i,!1),P!==ee&&ce.setRequestHeader("Range",`bytes=${ve}-${ke}`),ce.responseType="arraybuffer",ce.overrideMimeType&&ce.overrideMimeType("text/plain; charset=x-user-defined"),ce.send(null),ce.status>=200&&ce.status<300||ce.status===304||j(`Couldn\'t load ${i}. Status: ${ce.status}`),ce.response!==void 0?new Uint8Array(ce.response||[]):Tr(ce.responseText??"",!0)},ue=this;ue.setDataGetter(ve=>{var ke=ve*ee,ce=(ve+1)*ee-1;return ce=Math.min(ce,P-1),typeof ue.chunks[ve]>"u"&&(ue.chunks[ve]=ae(ke,ce)),typeof ue.chunks[ve]>"u"&&j("doXHR failed!"),ue.chunks[ve]}),(J||!P)&&(ee=P=1,P=this.getter(0).length,ee=P,y("LazyFiles on gzip forces download of the whole file when length is accessed")),this._length=P,this._chunkSize=ee,this.lengthKnown=!0}get length(){return this.lengthKnown||this.cacheLength(),this._length}get chunkSize(){return this.lengthKnown||this.cacheLength(),this._chunkSize}}if(globalThis.XMLHttpRequest){f||j("Cannot do synchronous binary XHRs outside webworkers in modern browsers. Use --embed-file or --preload-file in emcc");var d=new c,p={isDevice:!1,contents:d}}else p={isDevice:!1,url:i};var C=u.createFile(e,t,p,s,l);p.contents?C.contents=p.contents:p.url&&(C.contents=null,C.url=p.url),Object.defineProperties(C,{usedBytes:{get:function(){return this.contents.length}}});var k={};for(let[$,M]of Object.entries(C.stream_ops))k[$]=(...P)=>(u.forceLoadFile(C),M(...P));function N($,M,P,U,K){var J=$.node.contents;if(K>=J.length)return 0;var ee=Math.min(J.length-K,U);if(J.slice)for(var ae=0;ae<ee;ae++)M[P+ae]=J[K+ae];else for(ae=0;ae<ee;ae++)M[P+ae]=J.get(K+ae);return ee}return k.read=($,M,P,U,K)=>(u.forceLoadFile(C),N($,M,P,U,K)),k.mmap=($,M,P)=>{u.forceLoadFile(C);var U=Hn(M);if(!U)throw new u.ErrnoError(48);return N($,te,U,M,P),{ptr:U,allocated:!0}},C.stream_ops=k,C}},nt,De,jn={},Xn=(e,t,i)=>{e>>>=0;var s=t==null&&e>=1024&&e<1242560;if(s){var l=jn[e];if(l!=null)return l}return l=e?mt($e,e,t,i):"",s&&(jn[e]=l),l},le={currentUmask:18,calculateAt(e,t,i=!1){if(q.isAbs(t))return t;var s;if(e===-100)s=u.cwd();else{var l=le.getStreamFromFD(e);s=l.path}if(t.length==0){if(!i)throw new u.ErrnoError(44);return s}return s+"/"+t},writeStat(e,t){I[e>>>2>>>0]=t.dev,I[e+4>>>2>>>0]=t.mode,I[e+8>>>2>>>0]=t.nlink,I[e+12>>>2>>>0]=t.uid,I[e+16>>>2>>>0]=t.gid,I[e+20>>>2>>>0]=t.rdev,De[e+24>>>3>>>0]=BigInt(t.size),z[e+32>>>2>>>0]=4096,z[e+36>>>2>>>0]=t.blocks;var i=t.atime.getTime(),s=t.mtime.getTime(),l=t.ctime.getTime();return De[e+40>>>3>>>0]=BigInt(Math.floor(i/1e3)),I[e+48>>>2>>>0]=i%1e3*1e3*1e3,De[e+56>>>3>>>0]=BigInt(Math.floor(s/1e3)),I[e+64>>>2>>>0]=s%1e3*1e3*1e3,De[e+72>>>3>>>0]=BigInt(Math.floor(l/1e3)),I[e+80>>>2>>>0]=l%1e3*1e3*1e3,De[e+88>>>3>>>0]=BigInt(t.ino),0},writeStatFs(e,t){I[e+4>>>2>>>0]=t.bsize,I[e+60>>>2>>>0]=t.bsize,De[e+8>>>3>>>0]=BigInt(t.blocks),De[e+16>>>3>>>0]=BigInt(t.bfree),De[e+24>>>3>>>0]=BigInt(t.bavail),De[e+32>>>3>>>0]=BigInt(t.files),De[e+40>>>3>>>0]=BigInt(t.ffree),I[e+48>>>2>>>0]=t.fsid,I[e+64>>>2>>>0]=t.flags,I[e+56>>>2>>>0]=t.namelen},doMsync(e,t,i,s,l){if(!u.isFile(t.node.mode))throw new u.ErrnoError(43);if(s&2)return 0;var c=$e.subarray(e>>>0,e+i>>>0);u.msync(t,c,l,i,s)},getStreamFromFD(e){var t=u.getStreamChecked(e);return t},varargs:void 0,getStr(e){var t=Xn(e);return t}},Jt=()=>{var e=z[+le.varargs>>>2>>>0];return le.varargs+=4,e},qn={},ye=e=>{e>>>=0;var t=e,i=e>=1024&&e<1242560;if(i){var s=qn[t];if(s!=null)return s}for(var l="";;){var c=$e[e++>>>0];if(!c)break;l+=String.fromCharCode(c)}return i&&(qn[t]=l),l},Tt,Kn,Gn=(e,t,i)=>{switch(t){case 1:return i?s=>te[s>>>0]:s=>$e[s>>>0];case 2:return i?s=>nt[s>>>1>>>0]:s=>Tt[s>>>1>>>0];case 4:return i?s=>z[s>>>2>>>0]:s=>I[s>>>2>>>0];case 8:return i?s=>De[s>>>3>>>0]:s=>Kn[s>>>3>>>0];default:throw new TypeError(`invalid integer width (${t}): ${e}`)}},er={},it={};class At extends Error{constructor(t){super(t),this.name="BindingError"}}var G=e=>{throw new At(e)},tr={};function Co(e,t,i={}){var s=t.name;if(e||G(`type "${s}" must have a positive integer typeid pointer`),it[e]){if(i.ignoreDuplicateRegistrations)return;G(`Cannot register type \'${s}\' twice`)}if(it[e]=t,delete tr[e],er[e]){var l=er[e];delete er[e],l.forEach(c=>c())}}function Le(e,t,i={}){return Co(e,t,i)}var Mr=!1,Zn=()=>{},Eo=e=>{e.smartPtr?e.smartPtrType.rawDestructor(e.smartPtr):e.ptrType.registeredClass.rawDestructor(e.ptr)},Qn=e=>{e.count.value-=1;var t=e.count.value===0;t&&Eo(e)},_t=e=>globalThis.FinalizationRegistry?(Mr=new FinalizationRegistry(t=>{Qn(t.$$)}),_t=t=>{var i=t.$$,s=!!i.smartPtr;if(s){var l={$$:i};Mr.register(t,l,t)}return t},Zn=t=>Mr.unregister(t),_t(e)):(_t=t=>t,e),rr=[],bu=()=>{for(;rr.length;){var e=rr.pop();e.$$.deleteScheduled=!1,e.delete()}},bo=e=>({count:e.count,deleteScheduled:e.deleteScheduled,preservePointerOnDelete:e.preservePointerOnDelete,ptr:e.ptr,ptrType:e.ptrType,smartPtr:e.smartPtr,smartPtrType:e.smartPtrType}),Pr=e=>{G((function(t){return t.$$.ptrType.registeredClass.name})(e)+" instance already deleted")};function nr(){}function So(e,t,i,s,l,c,d,p){this.name=e,this.constructor=t,this.instancePrototype=i,this.rawDestructor=s,this.baseClass=l,this.getActualType=c,this.upcast=d,this.downcast=p,this.pureVirtualFunctions=[]}var Rr=e=>{if(e===null)return"null";var t=typeof e;return t==="object"||t==="array"||t==="function"?e.toString():""+e},Ir=(e,t,i)=>{for(;t!==i;)t.upcast||G(`Expected null or instance of ${i.name}, got an instance of ${t.name}`),e=t.upcast(e),t=t.baseClass;return e};function ko(e,t){if(t===null)return this.isReference&&G(`null is not a valid ${this.name}`),0;t.$$||G(`Cannot pass "${Rr(t)}" as a ${this.name}`),t.$$.ptr||G(`Cannot pass deleted object as a pointer of type ${this.name}`);var i=t.$$.ptrType.registeredClass,s=Ir(t.$$.ptr,i,this.registeredClass);return s}var Yn=[],Ze=[0,1,,1,null,1,!0,1,!1,1],Q={toValue:e=>(e||G(`Cannot use deleted val. handle = ${e}`),Ze[e]),toHandle:e=>{switch(e){case void 0:return 2;case null:return 4;case!0:return 6;case!1:return 8;default:{let t=Yn.pop()||Ze.length;return Ze[t]=e,Ze[t+1]=1,t}}}};function Fo(e,t){var i;if(t===null)return this.isReference&&G(`null is not a valid ${this.name}`),this.isSmartPointer?(i=this.rawConstructor(),e!==null&&e.push(this.rawDestructor,i),i):0;(!t||!t.$$)&&G(`Cannot pass "${Rr(t)}" as a ${this.name}`),t.$$.ptr||G(`Cannot pass deleted object as a pointer of type ${this.name}`),!this.isConst&&t.$$.ptrType.isConst&&G(`Cannot convert argument of type ${t.$$.smartPtrType?t.$$.smartPtrType.name:t.$$.ptrType.name} to parameter type ${this.name}`);var s=t.$$.ptrType.registeredClass;if(i=Ir(t.$$.ptr,s,this.registeredClass),this.isSmartPointer)switch(t.$$.smartPtr===void 0&&G("Passing raw pointer to smart pointer is illegal"),this.sharingPolicy){case 0:t.$$.smartPtrType===this?i=t.$$.smartPtr:G(`Cannot convert argument of type ${t.$$.smartPtrType?t.$$.smartPtrType.name:t.$$.ptrType.name} to parameter type ${this.name}`);break;case 1:i=t.$$.smartPtr;break;case 2:if(t.$$.smartPtrType===this)i=t.$$.smartPtr;else{var l=t.clone();i=this.rawShare(i,Q.toHandle(()=>l.delete())),e!==null&&e.push(this.rawDestructor,i)}break;default:G("Unsupported sharing policy")}return i}var Jn=(e,t,i)=>{if(t===i)return e;if(i.baseClass===void 0)return null;var s=Jn(e,t,i.baseClass);return s===null?null:i.downcast(s)},Do=(e,t)=>{for(t===void 0&&G("ptr should not be undefined");e.baseClass;)t=e.upcast(t),e=e.baseClass;return t},To=new Map,Ao=(e,t)=>(t=Do(e,t),To.get(t));class _o extends Error{constructor(t){super(t),this.name="InternalError"}}var ir=e=>{throw new _o(e)},sr=(e,t)=>{(!t.ptrType||!t.ptr)&&ir("makeClassHandle requires ptr and ptrType");var i=!!t.smartPtrType,s=!!t.smartPtr;return i!==s&&ir("Both smartPtrType and smartPtr must be specified"),t.count={value:1},_t(Object.create(e,{$$:{value:t,writable:!0}}))},ei={};function No(e){var t=this.getPointee(e);if(!t)return this.destructor(e),null;var i=Ao(this.registeredClass,t);if(i!==void 0){if(i.$$.count.value===0)return i.$$.ptr=t,i.$$.smartPtr=e,i.clone();var s=i.clone();return this.destructor(e),s}function l(){return this.isSmartPointer?sr(this.registeredClass.instancePrototype,{ptrType:this.pointeeType,ptr:t,smartPtrType:this,smartPtr:e}):sr(this.registeredClass.instancePrototype,{ptrType:this,ptr:e})}var c=this.registeredClass.getActualType(t),d=ei[c];if(!d)return l.call(this);var p;this.isConst?p=d.constPointerType:p=d.pointerType;var C=Jn(t,this.registeredClass,p.registeredClass);return C===null?l.call(this):this.isSmartPointer?sr(p.registeredClass.instancePrototype,{ptrType:p,ptr:C,smartPtrType:this,smartPtr:e}):sr(p.registeredClass.instancePrototype,{ptrType:p,ptr:C})}function or(e){return this.fromWireType(I[e>>>2>>>0])}function Mo(e,t){if(t===null)return this.isReference&&G(`null is not a valid ${this.name}`),0;t.$$||G(`Cannot pass "${Rr(t)}" as a ${this.name}`),t.$$.ptr||G(`Cannot pass deleted object as a pointer of type ${this.name}`),t.$$.ptrType.isConst&&G(`Cannot convert argument of type ${t.$$.ptrType.name} to parameter type ${this.name}`);var i=t.$$.ptrType.registeredClass,s=Ir(t.$$.ptr,i,this.registeredClass);return s}function ar(e,t,i,s,l,c,d,p,C,k,N){this.name=e,this.registeredClass=t,this.isReference=i,this.isConst=s,this.isSmartPointer=l,this.pointeeType=c,this.sharingPolicy=d,this.rawGetPointee=p,this.rawConstructor=C,this.rawShare=k,this.rawDestructor=N,!l&&t.baseClass===void 0?s?this.toWireType=ko:this.toWireType=Mo:(this.toWireType=Fo,l&&(this.usesDestructor=!0))}var $r=(e,t)=>Object.defineProperty(t,"name",{value:e}),ti=[],ri=e=>{var t=ti[e];return t||(ti[e]=t=Ei.get(e)),t},Po=(e,t,i=[])=>{var s=ri(t),l=s(...i);return(function(c){return e[0]=="p"?c>>>0:c})(l)},Ro=(e,t)=>(...i)=>Po(e,t,i),st=(e,t)=>{e=ye(e);var i=(function(){if(e.includes("p"))return Ro(e,t);var s=ri(t);return s})();return typeof i!="function"&&G(`unknown function pointer with signature ${e}: ${t}`),i},ni=(e,t,i)=>{if(e[t].overloadTable===void 0){var s=e[t];e[t]=function(...l){return e[t].overloadTable[l.length]||G(`Function \'${i}\' called with an invalid number of arguments (${l.length}) - expects one of (${e[t].overloadTable})!`),e[t].overloadTable[l.length].apply(this,l)},e[t].overloadTable=[],e[t].overloadTable[s.argCount]=s}},ii=Object.hasOwn,si=(e,t,i)=>{ii(o,e)?((i===void 0||o[e].overloadTable!==void 0&&o[e].overloadTable[i]!==void 0)&&G(`Cannot register public name \'${e}\' twice`),ni(o,e,e),o[e].overloadTable[i]&&G(`Cannot register multiple overloads of a function with the same number of arguments (${i})!`),o[e].overloadTable[i]=t):(o[e]=t,o[e].argCount=i)},Io=e=>{e=e.replace(/[^a-zA-Z0-9_]/g,"$");var t=e.charCodeAt(0);return t>=48&&t<=57?`_${e}`:e},oi=(e,t,i)=>{ii(o,e)||ir("Replacing nonexistent public symbol"),o[e].overloadTable!==void 0&&i!==void 0?o[e].overloadTable[i]=t:(o[e]=t,o[e].argCount=i)};class $o extends Error{}var ai=e=>{var t=vi(e),i=ye(t);return ur(t),i},lr=(e,t)=>{var i=[],s={};throw t.forEach(function l(c){if(!s[c]&&!it[c]){if(tr[c]){tr[c].forEach(l);return}i.push(c),s[c]=!0}}),new $o(`${e}: `+i.map(ai).join([", "]))},ot=(e,t,i)=>{e.forEach(p=>tr[p]=t);function s(p){var C=i(p);C.length!==e.length&&ir("Mismatched type converter count");for(var k=0;k<e.length;++k)Le(e[k],C[k])}var l=new Array(t.length),c=[],d=0;for(let[p,C]of t.entries())it[C]?l[p]=it[C]:(c.push(C),(er[C]??=[]).push(()=>{l[p]=it[C],++d,d===c.length&&s(l)}));c.length===0&&s(l)};function Bo(e){for(var t=1;t<e.length;++t)if(e[t]!==null&&e[t].argStackAlloc)return!0;return!1}var li=e=>{for(;e.length;){var t=e.pop(),i=e.pop();i(t)}},Lo={fffn0:function(e,t,i,s){return function(){i(s)}},fffn1:function(e,t,i,s,l,c,d,p){return function(C){var k=p(null,C);i(s,k)}},ftfn0:function(e,t,i,s,l,c){return function(){var d=i(s),p=c(d);return p}},ftfn1:function(e,t,i,s,l,c,d,p){return function(C){var k=p(null,C),N=i(s,k),$=c(N);return $}},ftfn2:function(e,t,i,s,l,c,d,p,C){return function(k,N){var $=p(null,k),M=C(null,N),P=i(s,$,M),U=c(P);return U}},ftfn3:function(e,t,i,s,l,c,d,p,C,k){return function(N,$,M){var P=p(null,N),U=C(null,$),K=k(null,M),J=i(s,P,U,K),ee=c(J);return ee}},tffn0:function(e,t,i,s,l,c,d){return function(){var p=d(null,this);i(s,p)}},tffn1:function(e,t,i,s,l,c,d,p){return function(C){var k=d(null,this),N=p(null,C);i(s,k,N)}},tffn2:function(e,t,i,s,l,c,d,p,C){return function(k,N){var $=d(null,this),M=p(null,k),P=C(null,N);i(s,$,M,P)}},ttfn0:function(e,t,i,s,l,c,d){return function(){var p=d(null,this),C=i(s,p),k=c(C);return k}},ttfn1:function(e,t,i,s,l,c,d,p){return function(C){var k=d(null,this),N=p(null,C),$=i(s,k,N),M=c($);return M}},ttfn2:function(e,t,i,s,l,c,d,p,C){return function(k,N){var $=d(null,this),M=p(null,k),P=C(null,N),U=i(s,$,M,P),K=c(U);return K}},ttfn3:function(e,t,i,s,l,c,d,p,C,k){return function(N,$,M){var P=d(null,this),U=p(null,N),K=C(null,$),J=k(null,M),ee=i(s,P,U,K,J),ae=c(ee);return ae}},ttfn4:function(e,t,i,s,l,c,d,p,C,k,N){return function($,M,P,U){var K=d(null,this),J=p(null,$),ee=C(null,M),ae=k(null,P),ue=N(null,U),ve=i(s,K,J,ee,ae,ue),ke=c(ve);return ke}},ttfn5:function(e,t,i,s,l,c,d,p,C,k,N,$){return function(M,P,U,K,J){var ee=d(null,this),ae=p(null,M),ue=C(null,P),ve=k(null,U),ke=N(null,K),ce=$(null,J),Pt=i(s,ee,ae,ue,ve,ke,ce),fr=c(Pt);return fr}}},Oo=e=>xi(e),zo=()=>Ci();function Uo(e){for(var t=1;t<e.length;++t)if(e[t]?.usesDestructor)return!0;return!1}function Br(e,t,i,s,l,c){var d=t.length;d<2&&G("argTypes array size mismatch! Must at least get return value and receiver (this) types!");var p=t[1]!==null&&i!==null,C=Uo(t),k=Bo(t),N=k&&!c&&!C;k&&!N&&(C=!0);var $=!t[0].isVoid,M=d-2,P=t[0],U=t[1],K=[e,G,s,l,li,P.fromWireType.bind(P),U?.toWireType.bind(U)];N&&K.push(zo,Oo);for(var J=2;J<d;++J){var ee=t[J];K.push(ee.toWireType.bind(ee))}var ae=N?"s":C?"d":"n",ue=`${p?"t":"f"}${$?"t":"f"}${c?"t":"f"}${ae}${M}`,ve=Lo[ue],ke=ve(...K);return $r(e,ke)}var Lr=(e,t)=>{for(var i=[],s=0;s<e;s++)i.push(I[t+s*4>>>2>>>0]);return i},ui=e=>{e=e.trim();let t=e.indexOf("(");return t===-1?e:e.slice(0,t)},ci=[];function Or(e){if(e>>>=0,e>9&&--Ze[e+1]===0){var t=Ze[e];Ze[e]=void 0;var i=ci[e];i&&(ci[e]=void 0,i(t)),Yn.push(e)}}var fi={name:"emscripten::val",fromWireType:e=>{var t=Q.toValue(e);return Or(e),t},toWireType:(e,t)=>Q.toHandle(t),readValueFromPointer:or},hi,di,Ho=(e,t)=>{switch(t){case 4:return function(i){return this.fromWireType(hi[i>>>2>>>0])};case 8:return function(i){return this.fromWireType(di[i>>>3>>>0])};default:throw new TypeError(`invalid float width (${t}): ${e}`)}},Wo=(e,t,i)=>{let s=(l,c)=>{let d=0;return{next(){if(d>=l)return{done:!0};let p=d;return d++,{value:c(p),done:!1}},[Symbol.iterator](){return this}}};e[Symbol.iterator]||(e[Symbol.iterator]=function(){let l=this[t]();return s(l,c=>this[i](c))})},Vo=Object.assign({optional:!0},fi),pt=(e,t,i)=>On(e,$e,t,i),mi=globalThis.TextDecoder?new TextDecoder("utf-16le"):void 0,jo=(e,t,i)=>{var s=e>>>1,l=Vn(Tt,s,t/2,i);if(l-s>16&&mi)return mi.decode(Tt.subarray(s>>>0,l>>>0));for(var c="",d=s;d<l;++d){var p=Tt[d>>>0];c+=String.fromCharCode(p)}return c},Xo=(e,t,i)=>{for(var s="",l=e>>>2,c=0;!(c>=t/4);c++){var d=I[l+c>>>0];if(!d&&!i)break;s+=String.fromCodePoint(d)}return s},qo=e=>e.length*2,Ko=e=>{for(var t=0,i=0;i<e.length;++i){var s=e.codePointAt(i);s>65535&&i++,t+=4}return t},Go=(e,t,i=2147483647)=>{if(i<2)return 0;i-=2;for(var s=t,l=i<e.length*2?i/2:e.length,c=0;c<l;++c){var d=e.charCodeAt(c);nt[t>>>1>>>0]=d,t+=2}return nt[t>>>1>>>0]=0,t-s},Zo=(e,t,i=2147483647)=>{if(t>>>=0,i<4)return 0;for(var s=t,l=s+i-4,c=0;c<e.length;++c){var d=e.codePointAt(c);if(d>65535&&c++,z[t>>>2>>>0]=d,t+=4,t+4>l)break}return z[t>>>2>>>0]=0,t-s},zr=[],Qo=e=>{var t=zr.length;return zr.push(e),t},Ur=(e,t,i)=>{var s=[],l=e(s,i);return s.length&&(I[t>>>2>>>0]=Q.toHandle(s)),l},Yo={},Oe=e=>{var t=Yo[e];return t===void 0?ye(e):t},Jo={"1f0":()=>(e,t)=>{Q.toValue(e)[Oe(t)]()},"1f1":e=>(t,i,s,l)=>{Q.toValue(t)[Oe(i)](e(l))},"1f2":(e,t)=>(i,s,l,c)=>{Q.toValue(i)[Oe(s)](e(c),t(c+8))},"1f3":(e,t,i)=>(s,l,c,d)=>{Q.toValue(s)[Oe(l)](e(d),t(d+8),i(d+16))},"1f4":(e,t,i,s)=>(l,c,d,p)=>{Q.toValue(l)[Oe(c)](e(p),t(p+8),i(p+16),s(p+24))},"1f6":(e,t,i,s,l,c)=>(d,p,C,k)=>{Q.toValue(d)[Oe(p)](e(k),t(k+8),i(k+16),s(k+24),l(k+32),c(k+40))},"1f7":(e,t,i,s,l,c,d)=>(p,C,k,N)=>{Q.toValue(p)[Oe(C)](e(N),t(N+8),i(N+16),s(N+24),l(N+32),c(N+40),d(N+48))},"1t1":(e,t)=>(i,s,l,c)=>Ur(e,l,Q.toValue(i)[Oe(s)](t(c))),"2t1":(e,t)=>(i,s,l,c)=>Ur(e,l,new(Q.toValue(i))(t(c))),"3t1":(e,t)=>(i,s,l,c)=>Ur(e,l,t(c))},ea=(e,t)=>{var i=it[e];return i===void 0&&G(`${t} has unknown type ${ai(e)}`),i},ta=(e,t)=>{for(var i=new Array(e),s=0;s<e;++s)i[s]=ea(I[t+s*4>>>2>>>0],`parameter ${s}`);return i},Nt=e=>e<-9007199254740992||e>9007199254740992?NaN:Number(e),ra=[0,31,60,91,121,152,182,213,244,274,305,335],na=[0,31,59,90,120,151,181,212,243,273,304,334],ia=e=>e%4===0&&(e%100!==0||e%400===0),sa=e=>{var t=ia(e.getFullYear()),i=t?ra:na,s=i[e.getMonth()]+e.getDate()-1;return s},oa=e=>e>=0&&e<=3,pi=()=>Date.now(),aa=()=>performance.now(),la=()=>4294901760,ua=e=>{var t=cr.buffer.byteLength,i=(e-t+65535)/65536|0;try{return cr.grow(i),L(),1}catch{}},Hr={},ca=()=>g,Mt=()=>{if(!Mt.strings){var e=(globalThis.navigator?.language??"C").replace("-","_")+".UTF-8",t={USER:"web_user",LOGNAME:"web_user",PATH:"/",PWD:"/",HOME:"/home/web_user",LANG:e,_:ca()};for(var i in Hr)Hr[i]===void 0?delete t[i]:t[i]=Hr[i];var s=[];for(var i in t)s.push(`${i}=${t[i]}`);Mt.strings=s}return Mt.strings},fa=(e,t,i,s)=>{for(var l=0,c=0;c<i;c++){var d=I[t>>>2>>>0],p=I[t+4>>>2>>>0];t+=8;try{var C=u.read(e,te,d,p,s)}catch(k){if(l>0&&k instanceof u.ErrnoError&&(k.errno==6||k.errno==6))break;throw k}if(C<0)return-1;if(l+=C,C<p)break;typeof s<"u"&&(s+=C)}return l},ha=(e,t,i,s)=>{if(i==1)return u.write(e,te,I[t>>>2>>>0],I[t+4>>>2>>>0],s);for(var l=0,c=0,d=t;c<i;c++,d+=8)l+=I[d+4>>>2>>>0];var p=new Uint8Array(l),C=0;for(c=0;c<i;c++,t+=8){var k=I[t>>>2>>>0],N=I[t+4>>>2>>>0];p.set($e.subarray(k>>>0,k+N>>>0),C),C+=N}return u.write(e,p,0,l,s)},vt=Jt;u.createPreloadedFile=(e,t,i,s,l,c,d,p,C,k)=>{Ln(e,t,i,s,l,p,C,k).then(c).catch(d)},u.preloadFile=Ln,u.staticInit(),(()=>{let e=nr.prototype;Object.assign(e,{isAliasOf(i){if(!(this instanceof nr)||!(i instanceof nr))return!1;var s=this.$$.ptrType.registeredClass,l=this.$$.ptr;i.$$=i.$$;for(var c=i.$$.ptrType.registeredClass,d=i.$$.ptr;s.baseClass;)l=s.upcast(l),s=s.baseClass;for(;c.baseClass;)d=c.upcast(d),c=c.baseClass;return s===c&&l===d},clone(){if(this.$$.ptr||Pr(this),this.$$.preservePointerOnDelete)return this.$$.count.value+=1,this;var i=_t(Object.create(Object.getPrototypeOf(this),{$$:{value:bo(this.$$)}}));return i.$$.count.value+=1,i.$$.deleteScheduled=!1,i},delete(){this.$$.ptr||Pr(this),this.$$.deleteScheduled&&!this.$$.preservePointerOnDelete&&G("Object already scheduled for deletion"),Zn(this),Qn(this.$$),this.$$.preservePointerOnDelete||(this.$$.smartPtr=void 0,this.$$.ptr=void 0)},isDeleted(){return!this.$$.ptr},deleteLater(){return this.$$.ptr||Pr(this),this.$$.deleteScheduled&&!this.$$.preservePointerOnDelete&&G("Object already scheduled for deletion"),rr.push(this),rr.length,this.$$.deleteScheduled=!0,this}});let t=Symbol.dispose;t&&(e[t]=e.delete)})(),Object.assign(ar.prototype,{getPointee(e){return this.rawGetPointee&&(e=this.rawGetPointee(e)),e},destructor(e){this.rawDestructor?.(e)},readValueFromPointer:or,fromWireType:No}),o.noExitRuntime&&o.noExitRuntime,o.print&&(y=o.print),o.printErr&&(E=o.printErr),o.arguments&&o.arguments,o.thisProgram&&(g=o.thisProgram);var gt=o.preInit;if(gt)for(typeof gt=="function"&&(o.preInit=gt=[gt]);gt.length>0;)gt.shift()();var vi,Wr,ur,gi,Vr,wi,yi,xi,Ci,cr,Ei;function da(e){vi=e.Z,Wr=e.$,ur=e.aa,gi=e.ba,Vr=e.ca,wi=e.da,yi=e.ea,xi=e.fa,Ci=e.ga,cr=e.X,Ei=e._}var ma={q:function(e,t,i){i>>>=0,le.varargs=i;try{var s=le.getStreamFromFD(e);switch(t){case 0:var l=Jt();if(l<0)return-28;for(;u.streams[l];)l++;var c;return c=u.dupStream(s,l),c.fd;case 1:case 2:return 0;case 3:return s.flags;case 4:return l=Jt(),s.flags=s.flags&-289793|l&289792,0;case 12:return l=vt(),nt[l+0>>>1>>>0]=2,0;case 13:case 14:return 0}return-28}catch(d){if(typeof u>"u"||d.name!=="ErrnoError")throw d;return-d.errno}},Q:function(e,t){t>>>=0;try{return le.writeStat(t,u.fstat(e))}catch(i){if(typeof u>"u"||i.name!=="ErrnoError")throw i;return-i.errno}},R:function(e,t,i){i>>>=0,le.varargs=i;try{var s=le.getStreamFromFD(e);switch(t){case 21509:return s.tty?0:-59;case 21505:if(!s.tty)return-59;if(s.tty.ops.ioctl_tcgets){var l=s.tty.ops.ioctl_tcgets(s),c=vt();z[c>>>2>>>0]=l.c_iflag||0,z[c+4>>>2>>>0]=l.c_oflag||0,z[c+8>>>2>>>0]=l.c_cflag||0,z[c+12>>>2>>>0]=l.c_lflag||0;for(var d=0;d<32;d++)te[c+d+17>>>0]=l.c_cc[d]||0;return 0}return 0;case 21510:case 21511:case 21512:return s.tty?0:-59;case 21506:case 21507:case 21508:if(!s.tty)return-59;if(s.tty.ops.ioctl_tcsets){c=vt();var p=z[c>>>2>>>0],C=z[c+4>>>2>>>0],k=z[c+8>>>2>>>0],N=z[c+12>>>2>>>0],$=[];for(d=0;d<32;d++)$.push(te[c+d+17>>>0]);return s.tty.ops.ioctl_tcsets(s.tty,t,{c_iflag:p,c_oflag:C,c_cflag:k,c_lflag:N,c_cc:$})}return 0;case 21519:return s.tty?(c=vt(),z[c>>>2>>>0]=0,0):-59;case 21520:return s.tty?-28:-59;case 21537:case 21531:return c=vt(),u.ioctl(s,t,c);case 21523:if(!s.tty)return-59;if(s.tty.ops.ioctl_tiocgwinsz){var M=s.tty.ops.ioctl_tiocgwinsz(s.tty);c=vt(),nt[c>>>1>>>0]=M[0],nt[c+2>>>1>>>0]=M[1]}return 0;case 21524:return s.tty?0:-59;case 21515:return s.tty?0:-59;default:return-28}}catch(P){if(typeof u>"u"||P.name!=="ErrnoError")throw P;return-P.errno}},P:function(e,t,i,s){t>>>=0,i>>>=0;try{t=le.getStr(t);var l=s&256,c=s&4096;return s&=-6401,t=le.calculateAt(e,t,c),le.writeStat(i,l?u.lstat(t):u.stat(t))}catch(d){if(typeof u>"u"||d.name!=="ErrnoError")throw d;return-d.errno}},B:function(e,t,i,s){t>>>=0,s>>>=0,le.varargs=s;try{t=le.getStr(t),t=le.calculateAt(e,t);var l=s?Jt():0;return i&64&&(l&=~le.currentUmask),u.open(t,i,l).fd}catch(c){if(typeof u>"u"||c.name!=="ErrnoError")throw c;return-c.errno}},H:()=>j(""),E:function(e,t,i,s,l){e>>>=0,t>>>=0,i>>>=0,t=ye(t);let c=s===0n,d=p=>p;if(c){let p=i*8;d=C=>BigInt.asUintN(p,C),l=d(l)}Le(e,{name:t,fromWireType:d,toWireType:(p,C)=>(typeof C=="number"&&(C=BigInt(C)),C),readValueFromPointer:Gn(t,i,!c)})},V:function(e,t,i,s){e>>>=0,t>>>=0,t=ye(t),Le(e,{name:t,fromWireType:function(l){return!!l},toWireType:function(l,c){return c?i:s},readValueFromPointer:function(l){return this.fromWireType($e[l>>>0])}})},l:function(e,t,i,s,l,c,d,p,C,k,N,$,M){e>>>=0,t>>>=0,i>>>=0,s>>>=0,l>>>=0,c>>>=0,d>>>=0,p>>>=0,C>>>=0,k>>>=0,N>>>=0,$>>>=0,M>>>=0,N=ye(N),c=st(l,c),p&&=st(d,p),k&&=st(C,k),M=st($,M);var P=Io(N);si(P,function(){lr(`Cannot construct ${N} due to unbound types`,[s])}),ot([e,t,i],s?[s]:[],U=>{U=U[0];var K,J;s?(K=U.registeredClass,J=K.instancePrototype):J=nr.prototype;var ee=$r(N,function(...Pt){if(Object.getPrototypeOf(this)!==ae)throw new At(`Use \'new\' to construct ${N}`);if(ue.constructor_body===void 0)throw new At(`${N} has no accessible constructor`);var fr=ue.constructor_body[Pt.length];if(fr===void 0)throw new At(`Tried to invoke ctor of ${N} with invalid number of parameters (${Pt.length}) - expected (${Object.keys(ue.constructor_body).toString()}) parameters instead!`);return fr.apply(this,Pt)}),ae=Object.create(J,{constructor:{value:ee}});ee.prototype=ae;var ue=new So(N,ee,ae,M,K,c,p,k);ue.baseClass&&(ue.baseClass.__derivedClasses??=[],ue.baseClass.__derivedClasses.push(ue));var ve=new ar(N,ue,!0,!1,!1),ke=new ar(N+"*",ue,!1,!1,!1),ce=new ar(N+" const*",ue,!1,!0,!1);return ei[e]={pointerType:ke,constPointerType:ce},oi(P,ee),[ve,ke,ce]})},o:function(e,t,i,s,l,c){e>>>=0,i>>>=0,s>>>=0,l>>>=0,c>>>=0;var d=Lr(t,i);l=st(s,l),ot([],[e],p=>{p=p[0];var C=`constructor ${p.name}`;if(p.registeredClass.constructor_body===void 0&&(p.registeredClass.constructor_body=[]),p.registeredClass.constructor_body[t-1]!==void 0)throw new At(`Cannot register multiple constructors with identical number of parameters (${t-1}) for class \'${p.name}\'! Overload resolution is currently only performed using the parameter count, not actual type info!`);return p.registeredClass.constructor_body[t-1]=()=>{lr(`Cannot construct ${p.name} due to unbound types`,d)},ot([],d,k=>(k.splice(1,0,null),p.registeredClass.constructor_body[t-1]=Br(C,k,null,l,c),[])),[]})},a:function(e,t,i,s,l,c,d,p,C){e>>>=0,t>>>=0,s>>>=0,l>>>=0,c>>>=0,d>>>=0;var k=Lr(i,s);t=ye(t),t=ui(t),c=st(l,c),ot([],[e],N=>{N=N[0];var $=`${N.name}.${t}`;t.startsWith("@@")&&(t=Symbol[t.substring(2)]),p&&N.registeredClass.pureVirtualFunctions.push(t);function M(){lr(`Cannot call ${$} due to unbound types`,k)}var P=N.registeredClass.instancePrototype,U=P[t];return U===void 0||U.overloadTable===void 0&&U.className!==N.name&&U.argCount===i-2?(M.argCount=i-2,M.className=N.name,P[t]=M):(ni(P,t,$),P[t].overloadTable[i-2]=M),ot([],k,K=>{var J=Br($,K,N,c,d,C);return P[t].overloadTable===void 0?(J.argCount=i-2,P[t]=J):P[t].overloadTable[i-2]=J,[]}),[]})},T:function(e){return e>>>=0,Le(e,fi)},D:function(e,t,i){e>>>=0,t>>>=0,i>>>=0,t=ye(t),Le(e,{name:t,fromWireType:s=>s,toWireType:(s,l)=>l,readValueFromPointer:Ho(t,i)})},f:function(e,t,i,s,l,c,d){e>>>=0,i>>>=0,s>>>=0,l>>>=0,c>>>=0;var p=Lr(t,i);e=ye(e),e=ui(e),l=st(s,l),si(e,function(){lr(`Cannot call ${e} due to unbound types`,p)},t-1),ot([],p,C=>{var k=[C[0],null].concat(C.slice(1));return oi(e,Br(e,k,null,l,c,d),t-1),[]})},k:function(e,t,i,s,l){e>>>=0,t>>>=0,i>>>=0,t=ye(t);let c=s===0,d=C=>C;if(c){var p=32-8*i;d=C=>C<<p>>>p,l=d(l)}Le(e,{name:t,fromWireType:d,toWireType:(C,k)=>k,readValueFromPointer:Gn(t,i,s!==0)})},x:function(e,t,i,s){e>>>=0,t>>>=0,i>>>=0,s>>>=0,i=ye(i),s=ye(s),ot([],[e,t],l=>{let c=l[0];return Wo(c.registeredClass.instancePrototype,i,s),[]})},g:function(e,t,i){e>>>=0,i>>>=0;var s=[Int8Array,Uint8Array,Int16Array,Uint16Array,Int32Array,Uint32Array,Float32Array,Float64Array,Uint8ClampedArray,BigInt64Array,BigUint64Array],l=s[t];function c(d){var p=I[d>>>2>>>0],C=I[d+4>>>2>>>0];return new l(te.buffer,C,p)}i=ye(i),Le(e,{name:i,fromWireType:c,readValueFromPointer:c},{ignoreDuplicateRegistrations:!0})},y:function(e,t){e>>>=0,t>>>=0,Le(e,Vo)},U:function(e,t){e>>>=0,t>>>=0,t=ye(t),Le(e,{name:t,fromWireType(i){var s=I[i>>>2>>>0],l=i+4,c;if(1)c=Xn(l,s,!0);else for(var d;d<s;++d);return ur(i),c},toWireType(i,s){s instanceof ArrayBuffer&&(s=new Uint8Array(s));var l,c=typeof s=="string";c||ArrayBuffer.isView(s)&&s.BYTES_PER_ELEMENT==1||G("Cannot pass non-string to std::string"),c?l=Dr(s):l=s.length;var d=Wr(4+l+1),p=d+4;if(I[d>>>2>>>0]=l,c)if(1)pt(s,p,l+1);else for(var C;C<l;++C)var k;else $e.set(s,p>>>0);return d},readValueFromPointer:or})},s:function(e,t,i){e>>>=0,t>>>=0,i>>>=0,i=ye(i);var s,l,c;t===2?(s=jo,l=Go,c=qo):(s=Xo,l=Zo,c=Ko),Le(e,{name:i,fromWireType:d=>{var p=I[d>>>2>>>0],C=s(d+4,p*t,!0);return ur(d),C},toWireType:(d,p)=>{typeof p!="string"&&G(`Cannot pass non-string to C++ string type ${i}`);var C=c(p),k=Wr(4+C+t);return I[k>>>2>>>0]=C/t,l(p,k+4,C+t),k},readValueFromPointer:or})},W:function(e,t){e>>>=0,t>>>=0,t=ye(t),Le(e,{isVoid:!0,name:t,fromWireType:()=>{},toWireType:()=>{}})},e:function(e,t,i){t>>>=0;var[s,...l]=ta(e,t),c=l.map($=>$.readValueFromPointer.bind($));e--;var d=`${i}${s.isVoid?"f":"t"}${e}`,p=Jo[d],C=s.isVoid?c:[s.toWireType.bind(s),...c],k=p(...C),N=`methodCaller<(${l.map($=>$.name)}) => ${s.name}>`;return Qo($r(N,k))},b:Or,u:function(e){return e>>>=0,e?(e=Oe(e),Q.toHandle(globalThis[e])):Q.toHandle(globalThis)},t:function(e){return e>>>=0,e=Oe(e),Q.toHandle(o[e])},j:function(e,t){return e>>>=0,t>>>=0,e=Q.toValue(e),t=Q.toValue(t),Q.toHandle(e[t])},i:function(e){e>>>=0,e>9&&(Ze[e+1]+=1)},n:function(e,t){return e>>>=0,t>>>=0,e=Q.toValue(e),t=Q.toValue(t),e instanceof t},d:function(e,t,i,s,l){return e>>>=0,t>>>=0,i>>>=0,s>>>=0,l>>>=0,zr[e](t,i,s,l)},v:function(){return Q.toHandle([])},h:function(e){return e>>>=0,Q.toHandle(Oe(e))},p:function(){return Q.toHandle({})},c:function(e){e>>>=0;var t=Q.toValue(e);li(t),Or(e)},m:function(e,t,i){e>>>=0,t>>>=0,i>>>=0,e=Q.toValue(e),t=Q.toValue(t),i=Q.toValue(i),e[t]=i},w:function(e){return e>>>=0,e=Q.toValue(e),Q.toHandle(typeof e)},K:function(e,t){e=Nt(e),t>>>=0;var i=new Date(e*1e3);if(isNaN(i.getTime()))return 1;z[t>>>2>>>0]=i.getSeconds(),z[t+4>>>2>>>0]=i.getMinutes(),z[t+8>>>2>>>0]=i.getHours(),z[t+12>>>2>>>0]=i.getDate(),z[t+16>>>2>>>0]=i.getMonth(),z[t+20>>>2>>>0]=i.getFullYear()-1900,z[t+24>>>2>>>0]=i.getDay();var s=sa(i)|0;z[t+28>>>2>>>0]=s,z[t+36>>>2>>>0]=-i.getTimezoneOffset()*60;var l=new Date(i.getFullYear(),0,1),c=new Date(i.getFullYear(),6,1).getTimezoneOffset(),d=l.getTimezoneOffset(),p=(c!=d&&i.getTimezoneOffset()==Math.min(d,c))|0;return z[t+32>>>2>>>0]=p,0},I:function(e,t,i,s,l,c,d){e>>>=0,l=Nt(l),c>>>=0,d>>>=0;try{var p=le.getStreamFromFD(s),C=u.mmap(p,e,l,t,i),k=C.ptr;return z[c>>>2>>>0]=C.allocated,I[d>>>2>>>0]=k,0}catch(N){if(typeof u>"u"||N.name!=="ErrnoError")throw N;return-N.errno}},J:function(e,t,i,s,l,c){e>>>=0,t>>>=0,c=Nt(c);try{var d=le.getStreamFromFD(l);i&2&&le.doMsync(e,d,t,s,c)}catch(p){if(typeof u>"u"||p.name!=="ErrnoError")throw p;return-p.errno}},L:function(e,t,i,s){e>>>=0,t>>>=0,i>>>=0,s>>>=0;var l=new Date().getFullYear(),c=new Date(l,0,1),d=new Date(l,6,1),p=c.getTimezoneOffset(),C=d.getTimezoneOffset(),k=Math.max(p,C);I[e>>>2>>>0]=k*60,z[t>>>2>>>0]=+(p!=C);var N=P=>{var U=P>=0?"-":"+",K=Math.abs(P),J=String(Math.floor(K/60)).padStart(2,"0"),ee=String(K%60).padStart(2,"0");return`UTC${U}${J}${ee}`},$=N(p),M=N(C);C<p?(pt($,i,17),pt(M,s,17)):(pt($,s,17),pt(M,i,17))},S:function(e,t,i){if(t=Nt(t),i>>>=0,!oa(e))return 28;var s;e===0?s=pi():s=aa();var l=Math.round(s*1e6);return De[i>>>3>>>0]=BigInt(l),0},C:pi,G:function(e){e>>>=0;var t=$e.length,i=la();if(e>i)return!1;for(var s=1;s<=4;s*=2){var l=t*(1+.2/s);l=Math.min(l,e+100663296);var c=Math.min(i,Un(Math.max(e,l),65536)),d=ua(c);if(d)return!0}return!1},N:function(e,t){e>>>=0,t>>>=0;var i=0,s=0;for(var l of Mt()){var c=t+i;I[e+s>>>2>>>0]=c,i+=pt(l,c,1/0)+1,s+=4}return 0},O:function(e,t){e>>>=0,t>>>=0;var i=Mt();I[e>>>2>>>0]=i.length;var s=0;for(var l of i)s+=Dr(l)+1;return I[t>>>2>>>0]=s,0},r:function(e){try{var t=le.getStreamFromFD(e);return u.close(t),0}catch(i){if(typeof u>"u"||i.name!=="ErrnoError")throw i;return i.errno}},z:function(e,t,i,s){t>>>=0,i>>>=0,s>>>=0;try{var l=le.getStreamFromFD(e),c=fa(l,t,i);return I[s>>>2>>>0]=c,0}catch(d){if(typeof u>"u"||d.name!=="ErrnoError")throw d;return d.errno}},M:function(e,t,i,s){t=Nt(t),s>>>=0;try{if(isNaN(t))return 22;var l=le.getStreamFromFD(e);return u.llseek(l,t,i),De[s>>>3>>>0]=BigInt(l.position),l.getdents&&!t&&i===0&&(l.getdents=null),0}catch(c){if(typeof u>"u"||c.name!=="ErrnoError")throw c;return c.errno}},A:function(e,t,i,s){t>>>=0,i>>>=0,s>>>=0;try{var l=le.getStreamFromFD(e),c=ha(l,t,i);return I[s>>>2>>>0]=c,0}catch(d){if(typeof u>"u"||d.name!=="ErrnoError")throw d;return d.errno}},F:function(e,t){return e>>>=0,t>>>=0,Nr($e.subarray(e>>>0,e+t>>>0))}};function pa(e){var t=l=>c=>l(c)>>>0,i=l=>()=>l()>>>0,s=e;return e={},e.Z=t(s.Z),e.$=t(s.$),e.ba=(l=>(c,d)=>l(c,d)>>>0)(s.ba),e.ca=i(s.ca),e.emscripten_stack_get_base=i(s.emscripten_stack_get_base),e.emscripten_stack_get_free=i(s.emscripten_stack_get_free),e._emscripten_stack_alloc=t(s._emscripten_stack_alloc),e.ga=i(s.ga),Object.setPrototypeOf(e,s),e}function va(){yi(),T()}var at;return at=await(async function(){function e(c){return at=c.exports,at=pa(at),da(at),L(),at}var t=he(),i=o.instantiateWasm;if(i)return new Promise(c=>{i(t,d=>c(e(d)))});W??=re();var s=await we(void 0,W,t),l=(function(c){return e(c.instance)})(s);return l})(),await(async function(){va(),B(),Ne&&await rt();var e=o.setStatus;e&&(e("Running..."),await new Promise(t=>setTimeout(t,1)),setTimeout(e,1,"")),!b&&(O(),o.onRuntimeInitialized?.(),X())})(),o}})();typeof uo=="object"&&typeof Fr=="object"?(Fr.exports=Bn,Fr.exports.default=Bn):typeof define=="function"&&define.amd&&define([],()=>Bn)});var se=Uint8Array,Me=Uint16Array,en=Int32Array,mr=new se([0,0,0,0,0,0,0,0,1,1,1,1,2,2,2,2,3,3,3,3,4,4,4,4,5,5,5,5,0,0,0,0]),pr=new se([0,0,0,0,1,1,2,2,3,3,4,4,5,5,6,6,7,7,8,8,9,9,10,10,11,11,12,12,13,13,0,0]),Kr=new se([16,17,18,0,8,7,9,6,10,5,11,4,12,3,13,2,14,1,15]),Ni=function(r,n){for(var o=new Me(31),a=0;a<31;++a)o[a]=n+=1<<r[a-1];for(var f=new en(o[30]),a=1;a<30;++a)for(var h=o[a];h<o[a+1];++h)f[h]=h-o[a]<<5|a;return{b:o,r:f}},Mi=Ni(mr,2),Pi=Mi.b,Gr=Mi.r;Pi[28]=258,Gr[258]=28;var Ri=Ni(pr,0),ba=Ri.b,Fi=Ri.r,Zr=new Me(32768);for(Z=0;Z<32768;++Z)Xe=(Z&43690)>>1|(Z&21845)<<1,Xe=(Xe&52428)>>2|(Xe&13107)<<2,Xe=(Xe&61680)>>4|(Xe&3855)<<4,Zr[Z]=((Xe&65280)>>8|(Xe&255)<<8)>>1;var Xe,Z,Ve=(function(r,n,o){for(var a=r.length,f=0,h=new Me(n);f<a;++f)r[f]&&++h[r[f]-1];var g=new Me(n);for(f=1;f<n;++f)g[f]=g[f-1]+h[f-1]<<1;var w;if(o){w=new Me(1<<n);var x=15-n;for(f=0;f<a;++f)if(r[f])for(var S=f<<4|r[f],m=n-r[f],v=g[r[f]-1]++<<m,y=v|(1<<m)-1;v<=y;++v)w[Zr[v]>>x]=S}else for(w=new Me(a),f=0;f<a;++f)r[f]&&(w[f]=Zr[g[r[f]-1]++]>>15-r[f]);return w}),Ye=new se(288);for(Z=0;Z<144;++Z)Ye[Z]=8;var Z;for(Z=144;Z<256;++Z)Ye[Z]=9;var Z;for(Z=256;Z<280;++Z)Ye[Z]=7;var Z;for(Z=280;Z<288;++Z)Ye[Z]=8;var Z,Lt=new se(32);for(Z=0;Z<32;++Z)Lt[Z]=5;var Z,Sa=Ve(Ye,9,0),ka=Ve(Ye,9,1),Fa=Ve(Lt,5,0),Da=Ve(Lt,5,1),jr=function(r){for(var n=r[0],o=1;o<r.length;++o)r[o]>n&&(n=r[o]);return n},ze=function(r,n,o){var a=n/8|0;return(r[a]|r[a+1]<<8)>>(n&7)&o},Xr=function(r,n){var o=n/8|0;return(r[o]|r[o+1]<<8|r[o+2]<<16)>>(n&7)},tn=function(r){return(r+7)/8|0},Ot=function(r,n,o){return(n==null||n<0)&&(n=0),(o==null||o>r.length)&&(o=r.length),new se(r.subarray(n,o))};var Ta=["unexpected EOF","invalid block type","invalid length/literal","invalid distance","stream finished","no stream handler",,"no callback","invalid UTF-8 data","invalid extra field","date not in range 1980-2099","filename too long","stream finishing","invalid zip data","comment too long"],fe=function(r,n,o){var a=new Error(n||Ta[r]);if(a.code=r,Error.captureStackTrace&&Error.captureStackTrace(a,fe),!o)throw a;return a},Ii=function(r,n,o,a){var f=r.length,h=a?a.length:0,g=f*8,w=!o,x=n.i,S=w||x!=2,m=n.f||0,v=n.p||0,y=n.b||0,E=n.l,b=n.d,D=n.m,T=n.n;if(!f||m&&!E)return w?new se(0):o.subarray(0,n.b||0);w&&(o=new se(f*3));var F=function(rt){var Ne=o.length;if(rt>Ne){var dt=new se(Math.max(Ne*2,rt));dt.set(o),o=dt}};do{if(!E){m=ze(r,v,1);var A=ze(r,v+1,3);if(v+=3,A)if(A==1)E=ka,b=Da,D=9,T=5;else if(A==2){var B=ze(r,v,31)+257,O=ze(r,v+10,15)+4,X=B+ze(r,v+5,31)+1;v+=14;for(var j=new se(X),W=new se(19),re=0;re<O;++re)W[Kr[re]]=ze(r,v+re*3,7);v+=O*3;for(var pe=jr(W),He=(1<<pe)-1,Ce=Ve(W,pe,1),re=0;re<X;){var we=Ce[ze(r,v,He)];v+=we&15;var _=we>>4;if(_<16)j[re++]=_;else{var he=0,z=0;for(_==16?(z=3+ze(r,v,3),v+=2,he=j[re-1]):_==17?(z=3+ze(r,v,7),v+=3):_==18&&(z=11+ze(r,v,127),v+=7);z--;)j[re++]=he}}var te=j.subarray(0,B),I=j.subarray(B);D=jr(te),T=jr(I),E=Ve(te,D,1),b=Ve(I,T,1)}else fe(1);else{var _=tn(v)+4,R=r[_-4]|r[_-3]<<8,L=_+R;if(L>f){x&&fe(0);break}S&&F(y+R),o.set(r.subarray(_,Math.min(L,_+o.length-y)),y),n.b=y+=R,n.p=v=L*8,n.f=m;continue}if(v>g){x&&fe(0);break}}S&&F(y+131072);for(var Ke=(1<<D)-1,Ee=(1<<T)-1,Re=v;;Re=v){var he=E[Xr(r,v)&Ke],be=he>>4;if(v+=he&15,v>g){x&&fe(0);break}if(he||fe(2),be<256)o[y++]=be;else if(be==256){Re=v,E=null;break}else{var Se=be-254;if(be>264){var re=be-257,ie=mr[re];Se=ze(r,v,(1<<ie)-1)+Pi[re],v+=ie}var Ie=b[Xr(r,v)&Ee],q=Ie>>4;Ie||fe(3),v+=Ie&15;var I=ba[q];if(q>3){var ie=pr[q];I+=Xr(r,v)&(1<<ie)-1,v+=ie}if(v>g){x&&fe(0);break}S&&F(y+131072);var _e=y+Se;if(y<I){var et=h-I,tt=Math.min(I,_e);for(et+y<0&&fe(3);y<tt;++y)o[y]=a[et+y]}for(;y<_e;++y)o[y]=o[y-I]}}n.l=E,n.p=Re,n.b=y,n.f=m,E&&(m=1,n.m=D,n.d=b,n.n=T)}while(!m&&(S||y<o.length));return y!=o.length&&w?Ot(o,0,y):o.subarray(0,y)},qe=function(r,n,o){o<<=n&7;var a=n/8|0;r[a]|=o,r[a+1]|=o>>8},It=function(r,n,o){o<<=n&7;var a=n/8|0;r[a]|=o,r[a+1]|=o>>8,r[a+2]|=o>>16},qr=function(r,n){for(var o=[],a=0;a<r.length;++a)r[a]&&o.push({s:a,f:r[a]});var f=o.length,h=o.slice();if(f<=1){var g=f&&o[0].s,w=new se(g+1);return w[g]=1,{t:w,l:1}}o.sort(function(B,O){return B.f-O.f}),o.push({s:-1,f:25001});var x=o[0],S=o[1],m=0,v=1,y=2;for(o[0]={s:-1,f:x.f+S.f,l:x,r:S};v!=f-1;)x=o[o[m].f<o[y].f?m++:y++],S=o[m!=v&&o[m].f<o[y].f?m++:y++],o[v++]={s:-1,f:x.f+S.f,l:x,r:S};for(var E=h[0].s,a=1;a<f;++a)h[a].s>E&&(E=h[a].s);var b=new Me(E+1),D=Qr(o[v-1],b,0);if(D>n){var a=0,T=0,F=D-n,A=1<<F;for(h.sort(function(O,X){return b[X.s]-b[O.s]||O.f-X.f});a<f;++a){var _=h[a].s;if(b[_]>n)T+=A-(1<<D-b[_]),b[_]=n;else break}for(T>>=F;T>0;){var R=h[a].s;b[R]<n?T-=1<<n-b[R]++-1:++a}for(;a>=0&&T;--a){var L=h[a].s;b[L]==n&&(--b[L],++T)}D=n}return{t:new se(b),l:D}},Qr=function(r,n,o){return r.s==-1?Math.max(Qr(r.l,n,o+1),Qr(r.r,n,o+1)):n[r.s]=o},Di=function(r){for(var n=r.length;n&&!r[--n];);for(var o=new Me(++n),a=0,f=r[0],h=1,g=function(x){o[a++]=x},w=1;w<=n;++w)if(r[w]==f&&w!=n)++h;else{if(!f&&h>2){for(;h>138;h-=138)g(32754);h>2&&(g(h>10?h-11<<5|28690:h-3<<5|12305),h=0)}else if(h>3){for(g(f),--h;h>6;h-=6)g(8304);h>2&&(g(h-3<<5|8208),h=0)}for(;h--;)g(f);h=1,f=r[w]}return{c:o.subarray(0,a),n}},$t=function(r,n){for(var o=0,a=0;a<n.length;++a)o+=r[a]*n[a];return o},$i=function(r,n,o){var a=o.length,f=tn(n+2);r[f]=a,r[f+1]=a>>8,r[f+2]=r[f]^255,r[f+3]=r[f+1]^255;for(var h=0;h<a;++h)r[f+h+4]=o[h];return(f+4+a)*8},Ti=function(r,n,o,a,f,h,g,w,x,S,m){qe(n,m++,o),++f[256];for(var v=qr(f,15),y=v.t,E=v.l,b=qr(h,15),D=b.t,T=b.l,F=Di(y),A=F.c,_=F.n,R=Di(D),L=R.c,B=R.n,O=new Me(19),X=0;X<A.length;++X)++O[A[X]&31];for(var X=0;X<L.length;++X)++O[L[X]&31];for(var j=qr(O,7),W=j.t,re=j.l,pe=19;pe>4&&!W[Kr[pe-1]];--pe);var He=S+5<<3,Ce=$t(f,Ye)+$t(h,Lt)+g,we=$t(f,y)+$t(h,D)+g+14+3*pe+$t(O,W)+2*O[16]+3*O[17]+7*O[18];if(x>=0&&He<=Ce&&He<=we)return $i(n,m,r.subarray(x,x+S));var he,z,te,I;if(qe(n,m,1+(we<Ce)),m+=2,we<Ce){he=Ve(y,E,0),z=y,te=Ve(D,T,0),I=D;var Ke=Ve(W,re,0);qe(n,m,_-257),qe(n,m+5,B-1),qe(n,m+10,pe-4),m+=14;for(var X=0;X<pe;++X)qe(n,m+3*X,W[Kr[X]]);m+=3*pe;for(var Ee=[A,L],Re=0;Re<2;++Re)for(var be=Ee[Re],X=0;X<be.length;++X){var Se=be[X]&31;qe(n,m,Ke[Se]),m+=W[Se],Se>15&&(qe(n,m,be[X]>>5&127),m+=be[X]>>12)}}else he=Sa,z=Ye,te=Fa,I=Lt;for(var X=0;X<w;++X){var ie=a[X];if(ie>255){var Se=ie>>18&31;It(n,m,he[Se+257]),m+=z[Se+257],Se>7&&(qe(n,m,ie>>23&31),m+=mr[Se]);var Ie=ie&31;It(n,m,te[Ie]),m+=I[Ie],Ie>3&&(It(n,m,ie>>5&8191),m+=pr[Ie])}else It(n,m,he[ie]),m+=z[ie]}return It(n,m,he[256]),m+z[256]},Aa=new en([65540,131080,131088,131104,262176,1048704,1048832,2114560,2117632]),_a=new se(0),Na=function(r,n,o,a,f,h){var g=h.z==null?r.length:h.z,w=new se(a+g+5*(1+Math.ceil(g/7e3))+f),x=w.subarray(a,w.length-f),S=h.l,m=(h.r||0)&7,v=h.w||0;if(n){m&&(x[0]=h.r>>3);for(var y=Aa[n-1],E=y>>13,b=y&8191,D=(1<<o)-1,T=h.p||new Me(32768),F=h.h||new Me(D+1),A=Math.ceil(o/3),_=2*A,R=function(Dt){return(r[Dt]^r[Dt+1]<<A^r[Dt+2]<<_)&D},L=new en(25e3),B=new Me(288),O=new Me(32),X=0,j=0,W=h.i||0,re=0,pe=v;W+2<g;++W){var He=R(W),Ce=W&32767,we=F[He];if(T[Ce]=we,F[He]=Ce,v<=W){var he=g-W;if((X>7e3||re>24576)&&(he>423||!S)){m=Ti(r,x,0,L,B,O,j,re,pe,W-pe,m),re=X=j=0,pe=W;for(var z=0;z<286;++z)B[z]=0;for(var z=0;z<30;++z)O[z]=0}var te=2,I=0,Ke=b,Ee=Ce-we&32767;if(he>2&&He==R(W-Ee))for(var Re=Math.min(E,he)-1,be=Math.min(32767,W),Se=Math.min(258,he);Ee<=be&&--Ke&&Ce!=we;){if(r[W+te]==r[W+te-Ee]){for(var ie=0;ie<Se&&r[W+ie]==r[W+ie-Ee];++ie);if(ie>te){if(te=ie,I=Ee,ie>Re)break;for(var Ie=Math.min(Ee,ie-2),q=0,z=0;z<Ie;++z){var _e=W-Ee+z&32767,et=T[_e],tt=_e-et&32767;tt>q&&(q=tt,we=_e)}}}Ce=we,we=T[Ce],Ee+=Ce-we&32767}if(I){L[re++]=268435456|Gr[te]<<18|Fi[I];var rt=Gr[te]&31,Ne=Fi[I]&31;j+=mr[rt]+pr[Ne],++B[257+rt],++O[Ne],v=W+te,++X}else L[re++]=r[W],++B[r[W]]}}for(W=Math.max(W,v);W<g;++W)L[re++]=r[W],++B[r[W]];m=Ti(r,x,S,L,B,O,j,re,pe,W-pe,m),S||(h.r=m&7|x[m/8|0]<<3,m-=7,h.h=F,h.p=T,h.i=W)}else{for(var dt=Math.max(g,v+S),W=v;W<dt;W+=65535){var Ft=W+65535;Ft>=g&&(x[m/8|0]=S,Ft=g),m=$i(x,m+1,r.subarray(W,Ft))}h.i=g}return Ot(w,0,a+tn(m)+f)},Ma=(function(){for(var r=new Int32Array(256),n=0;n<256;++n){for(var o=n,a=9;--a;)o=(o&1&&-306674912)^o>>>1;r[n]=o}return r})(),Pa=function(){var r=-1;return{p:function(n){for(var o=r,a=0;a<n.length;++a)o=Ma[o&255^n[a]]^o>>>8;r=o},d:function(){return~r}}};var Ra=function(r,n,o,a,f){if(!f&&(f={l:1},n.dictionary)){var h=n.dictionary.subarray(-32768),g=new se(h.length+r.length);g.set(h),g.set(r,h.length),r=g,f.w=h.length}return Na(r,n.level==null?6:n.level,n.mem==null?f.l?Math.ceil(Math.max(8,Math.min(13,Math.log(r.length)))*1.5):20:12+n.mem,o,a,f)},rn=function(r,n){var o={};for(var a in r)o[a]=r[a];for(var a in n)o[a]=n[a];return o};var We=function(r,n){return r[n]|r[n+1]<<8},Be=function(r,n){return(r[n]|r[n+1]<<8|r[n+2]<<16|r[n+3]<<24)>>>0},Bt=function(r,n){return Be(r,n)+Be(r,n+4)*4294967296},de=function(r,n,o){for(;o;++n)r[n]=o,o>>>=8},Qe=function(r,n,o){for(;o;++n)o-=r[n]=o%256,o/=256};var Ia=function(r){(r[0]!=31||r[1]!=139||r[2]!=8)&&fe(6,"invalid gzip data");var n=r[3],o=10;n&4&&(o+=(r[10]|r[11]<<8)+2);for(var a=(n>>3&1)+(n>>4&1);a>0;a-=!r[o++]);return o+(n&2)},$a=function(r){var n=r.length;return(r[n-4]|r[n-3]<<8|r[n-2]<<16|r[n-1]<<24)>>>0};function Ba(r,n){return Ra(r,n||{},0,0)}function La(r,n){return Ii(r,{i:2},n&&n.out,n&&n.dictionary)}function Bi(r,n){var o=Ia(r),a=r.length-o-8,f=$a(r);return(a<0||f>a*1032)&&fe(6,"invalid gzip data"),Ii(r.subarray(o,-8),{i:2},n&&n.out||new se(f),n&&n.dictionary)}var Li=function(r,n,o,a){for(var f in r){var h=r[f],g=n+f,w=a;Array.isArray(h)&&(w=rn(a,h[1]),h=h[0]),ArrayBuffer.isView(h)?o[g]=[h,w]:(o[g+="/"]=[new se(0),w],Li(h,g,o,a))}},Ai=typeof TextEncoder<"u"&&new TextEncoder,Yr=typeof TextDecoder<"u"&&new TextDecoder,Oa=0;try{Yr.decode(_a,{stream:!0}),Oa=1}catch{}var za=function(r){for(var n="",o=0;;){var a=r[o++],f=(a>127)+(a>223)+(a>239);if(o+f>r.length)return{s:n,r:Ot(r,o-1)};f?f==3?(a=((a&15)<<18|(r[o++]&63)<<12|(r[o++]&63)<<6|r[o++]&63)-65536,n+=String.fromCharCode(55296|a>>10,56320|a&1023)):f&1?n+=String.fromCharCode((a&31)<<6|r[o++]&63):n+=String.fromCharCode((a&15)<<12|(r[o++]&63)<<6|r[o++]&63):n+=String.fromCharCode(a)}};function hr(r,n){if(n){for(var o=new se(r.length),a=0;a<r.length;++a)o[a]=r.charCodeAt(a);return o}if(Ai)return Ai.encode(r);for(var f=r.length,h=new se(r.length+(r.length>>1)),g=0,w=function(m){h[g++]=m},a=0;a<f;++a){if(g+5>h.length){var x=new se(g+8+(f-a<<1));x.set(h),h=x}var S=r.charCodeAt(a);S<128||n?w(S):S<2048?(w(192|S>>6),w(128|S&63)):S>55295&&S<57344?(S=65536+((S&1023)<<10)|r.charCodeAt(++a)&1023,w(240|S>>18),w(128|S>>12&63),w(128|S>>6&63),w(128|S&63)):(w(224|S>>12),w(128|S>>6&63),w(128|S&63))}return Ot(h,0,g)}function dr(r,n){if(n){for(var o="",a=0;a<r.length;a+=16384)o+=String.fromCharCode.apply(null,r.subarray(a,a+16384));return o}else{if(Yr)return Yr.decode(r);var f=za(r),h=f.s,o=f.r;return o.length&&fe(8),h}}var Ua=function(r,n){return n+30+We(r,n+26)+We(r,n+28)},Ha=function(r,n,o){return n?dr(r):o?o(r):dr(r,!0)},Wa=function(r){return new Date((r>>25)+1980,(r>>21&15)-1,r>>16&31,r>>11&31,r>>5&63,(r&31)<<1)},Va=function(r,n,o){var a=We(r,n+28),f=We(r,n+30),h=Ha(r.subarray(n+46,n+46+a),We(r,n+8)&2048,o),g=n+46+a,w=ja(r,g,f,Be(r,n+20),Be(r,n+24),Be(r,n+42)),x=w[0],S=w[1],m=w[2];return[We(r,n+10),Wa(Be(r,n+12)),x,S,h,g+f+We(r,n+32),Be(r,n+38),m]},ja=function(r,n,o,a,f,h){var g=a==4294967295,w=f==4294967295,x=h==4294967295,S=n+o,m=g+w+x;if(m){for(;n+4<S;n+=4+We(r,n+2))if(We(r,n)==1)return[g?Bt(r,n+4+8*w):a,w?Bt(r,n+4):f,x?Bt(r,n+4+8*(w+g)):h,1]}return[a,f,h,0]},Oi=function(r){var n=0;if(r)for(var o in r){var a=r[o].length;n+=a+4}return n>65535&&fe(9),n},Jr=function(r,n,o){return Math.max(r,n,o)>4294967295?o<0?20:28:0},_i=function(r,n,o,a,f,h,g,w){var x=a.length,S=w&&w.length,m=o.extra,v=o.size;m&&m[1]&&fe(9),de(r,n,g>=0?33639248:67324752),n+=4,g>=0&&(r[n++]=20,r[n++]=o.os),r[n]=20,n+=2,r[n++]=o.flag<<1|(h<0&&8),r[n++]=f&&8,r[n++]=o.compression,r[n++]=o.compression>>8;var y=new Date(o.mtime==null?Date.now():o.mtime),E=y.getFullYear()-1980;if((E<0||E>119)&&fe(10),de(r,n,E<<25|y.getMonth()+1<<21|y.getDate()<<16|y.getHours()<<11|y.getMinutes()<<5|y.getSeconds()>>1),n+=4,h>=0){var b=Jr(v,h,g);if(b){var D=new se(b-4);m=rn(m||{},{1:D}),Qe(D,0,v),Qe(D,8,h),g>=0&&(Qe(D,16,g),g=4294967295),v=h=4294967295}de(r,n,o.crc),de(r,n+4,h),de(r,n+8,v)}de(r,n+12,x),de(r,n+14,Oi(m)),n+=16,g>=0&&(de(r,n,S),de(r,n+6,o.attrs),de(r,n+10,g),n+=14),r.set(a,n),n+=x;for(var T in m){var F=m[T],A=F.length;de(r,n,+T),de(r,n+2,A),r.set(F,n+4),n+=4+A}return S&&(r.set(w,n),n+=S),n},Xa=function(r,n){return r>65535||n>4294967295?98:22},qa=function(r,n,o,a,f,h){(a>65535||h>4294967295)&&(de(r,n,101075792),r[n+4]=44,r[n+12]=r[n+14]=45,Qe(r,n+24,a),Qe(r,n+32,a),Qe(r,n+40,f),Qe(r,n+48,h),de(r,n+56,117853008),Qe(r,n+64,n+o),r[n+72]=1,a=65535,f=h=4294967295,n+=76),de(r,n,101010256),de(r,n+8,a),de(r,n+10,a),de(r,n+12,f),de(r,n+16,h)};function zi(r,n){n||(n={});var o=Object.create(null),a=[];Li(r,"",o,n);var f=0,h=0;for(var g in o){var w=o[g],x=w[0],S=w[1],m=S.level==0?0:8,v=hr(g),y=v.length,E=S.comment,b=E&&hr(E),D=b?b.length:0,T=Oi(S.extra);y>65535&&fe(11),D>65535&&fe(15);var F=m?Ba(x,S):x,A=F.length,_=Pa();_.p(x),a.push(rn(S,{size:x.length,crc:_.d(),c:F,f:v,m:b,u:y!=g.length||b&&E.length!=D,o:f,compression:m}));var R=30+y+T+Jr(x.length,A,-1)+A;h+=R+46+y+T+Jr(x.length,A,f)+D,f+=R}for(var L=new se(h+Xa(a.length,f)),B=f,O=h-f,X=0;X<a.length;++X){var v=a[X];L.set(v.c,_i(L,v.o,v,v.f,v.u,v.c.length,-1)),f=_i(L,f,v,v.f,v.u,v.c.length,v.o,v.m)}return qa(L,f,0,a.length,O,B),L}function Ui(r,n){for(var o=Object.create(null),a=r.length,f=a-22;Be(r,f)!=101010256;--f)(f<0||a-f>65558)&&fe(13);var h=We(r,f+8),g=Be(r,f+16);if(Be(r,f-20)==117853008){var w=Bt(r,f-12);Be(r,w)==101075792&&(h=Be(r,w+32),g=Bt(r,w+48))}if(!h)return o;for(var x=n&&n.filter,S=n&&n.filenameDecoder,m=0;m<h;++m){var v=Va(r,g,S),y=v[0],E=v[1],b=v[2],D=v[3],T=v[4],F=v[5],A=v[6],_=v[7],R=Ua(r,_);g=F,(g>a||R+b>a||y==8&&D>b*1032)&&fe(13),(!x||x({name:T,compression:y,mtime:E,attrs:A,size:b,originalSize:D}))&&(y?y==8?o[T]=La(r.subarray(R,R+b),{out:new se(D)}):fe(14,"unknown compression type "+y):o[T]=Ot(r,R,R+b))}return o}function zt(r,n,o=!1){if(!n||n.length>18e4)throw Error("结构为空或超长");let a;try{if(a=r.get_mol(n,JSON.stringify({sanitize:!0,removeHs:!0})),!a||!a.is_valid())throw Error("无法解析化学结构");if(a.get_num_atoms()>600)throw Error("结构超过 600 个原子");let f=a.get_inchi();if(!f||!f.startsWith("InChI=1S/"))throw Error("无法生成标准 InChI");let h=r.get_inchikey_for_inchi(f);if(!h)throw Error("无法生成完整结构标识符");let g=a.get_smiles(),w=JSON.parse(a.get_descriptors()),x=(m,v=3)=>Number.isFinite(m)?Number(m.toFixed(v)):void 0,S={key:h,inchi:f,smiles:g,formula:f.split("/")[1],mw:x(w.amw),mass:x(w.exactmw,6),logp:x(w.CrippenClogP),tpsa:x(w.tpsa),hbd:w.NumHBD,hba:w.NumHBA,rot:w.NumRotatableBonds,rings:w.NumRings,heavy:w.NumHeavyAtoms,unspecified:w.NumUnspecifiedAtomStereoCenters,source:"RDKit "+r.version()+" 本地结构计算"};if(o){let m=a.get_svg_with_highlights(JSON.stringify({width:460,height:265,clearBackground:!1,bondLineWidth:2.5,padding:.06,addStereoAnnotation:!1}));if(!m.includes("<svg")||/<script|foreignObject|on[a-z]+=|href\\s*=/i.test(m.replaceAll("version=","")))throw Error("结构图格式无效");S.svg=m.slice(m.indexOf("<svg")).replaceAll("#000000","#162F50")}return S}finally{a?.delete()}}var nn={auto:"自动识别",name:"中文名 / 英文名",cas:"CAS 号",cid:"PubChem CID",chembl:"ChEMBL ID",chebi:"ChEBI ID",key:"InChIKey",smiles:"SMILES",inchi:"InChI",mol:"MolBlock"},Ka=["confirmed","related","ambiguous","conflict","unmatched","invalid"],Ht=/^[A-Z]{14}-[A-Z]{10}-[A-Z]$/,Wt=/^CHEMBL[1-9]\\d{0,10}$/,Wi=/^\\d{2,7}-\\d{2}-\\d$/,Vi=r=>String(r??"").normalize("NFKC").replace(/[‐‑‒–−]/g,"-").trim(),vr=r=>Vi(r).replace(/\\s+/g," ").toLowerCase();function Ga(r){let n=r.replaceAll("-","");return Wi.test(r)&&n.slice(0,-1).split("").reverse().reduce((o,a,f)=>o+Number(a)*(f+1),0)%10===Number(n.at(-1))}function Za(r,n="auto"){let o=Vi(r);if(!o||o.length>4096||/[\\u0000-\\u001f]/.test(o))throw Error("请输入一个有效标识，长度不超过 4096。");if(!Object.hasOwn(nn,n))throw Error("输入类型无效");n==="auto"&&(/^(pubchem\\s*)?cid[\\s:]*\\d+$/i.test(o)||/^\\d+$/.test(o)?n="cid":/^chembl[\\s:]*\\d+$/i.test(o)?n="chembl":/^chebi[\\s:]*\\d+$/i.test(o)?n="chebi":/^cas[\\s:]/i.test(o)||Wi.test(o)?n="cas":/^inchikey[\\s=:]/i.test(o)||Ht.test(o.toUpperCase())?n="key":/^InChI=/.test(o)?n="inchi":/^smiles[\\s:]/i.test(o)?n="smiles":n="name");let a=o;if(n==="cid"){if(a=o.replace(/^(pubchem\\s*)?cid[\\s:]*/i,""),!/^[1-9]\\d{0,10}$/.test(a))throw Error("请检查 PubChem CID 数字。")}else if(n==="chembl"||n==="chebi"){let f=o.replace(n==="chembl"?/^chembl[\\s:]*/i:/^chebi[\\s:]*/i,"");if(!/^[1-9]\\d{0,10}$/.test(f))throw Error("请检查数据库编号。");a=(n==="chembl"?"CHEMBL":"CHEBI:")+f}else if(n==="cas"){if(a=o.replace(/^cas(?:\\s*rn)?[\\s:]*/i,""),!Ga(a))throw Error("CAS 格式或校验位有误，请核对原文。")}else if(n==="key"){if(a=o.replace(/^inchikey[\\s=:]*/i,"").toUpperCase(),!Ht.test(a))throw Error("需要完整的 InChIKey，不能仅凭前 14 位确认结构。")}else if(n==="smiles")a=o.replace(/^smiles[\\s:]*/i,"");else if(n==="inchi"&&!o.startsWith("InChI="))throw Error("InChI 应以 InChI= 开头。");return{kind:n,value:a}}var Qa=r=>!!r&&r.length<=4096&&!/\\s/.test(r)&&/^(?:Br|Cl|[BCNOFPSI]|[cnospb]|\\[)/.test(r)&&/^[A-Za-z@0-9+\\\\/%=#$.:*()[\\]\\-]+$/.test(r)&&(/[\\[\\]=#@()]|[cnos]\\d/i.test(r)||/^(?:Br|Cl|[BCNOFPSI]|[cnospb]|[0-9./\\\\-])+$/.test(r));var lt=r=>[...new Set(r.filter(n=>n!=null&&n!==""))],Ut=r=>r?.key||r?.chembl||(r?.cid?"CID"+r.cid:""),Ya=r=>[r.zh,r.name,...r.aliases||[],r.iupac],Ja=["cid","key","chembl","cas","chebi","smiles","inchi"];function ji(r,n){let o=new Map,a=new Map,f=[],h=(v,y,E)=>{let b=v.get(y);b?b.includes(E)||b.push(E):v.set(y,[E])};for(let v of r){for(let E of Ja)v[E]&&h(o,E+":"+v[E],v);v.altSmiles&&h(o,"smiles:"+v.altSmiles,v);for(let E of v.extraCas||[])h(o,"cas:"+E,v);v.parent&&v.parent!==v.key&&h(a,v.parent,v);let y=lt(Ya(v).map(vr));for(let E of y)h(o,"name:"+E,v);f.push([v,[...y.slice(0,8),...["cid","cas","chembl","chebi","key"].map(E=>vr(v[E]))].filter(Boolean)])}let g=(v,y)=>o.get(v+":"+(v==="name"?vr(y):y))||[];function w(v){let y=v.parent||v.key;return[...g("key",y),...a.get(y)||[]].filter(E=>E.key!==v.key)}function x(v){let y=vr(v);if(!y||y.length>90)return[];let E=[[],[],[],[]];for(let[b,D]of f){let T=D.findIndex(F=>F.startsWith(y));T>=0?E[D[T]===y?0:T<2?1:2].push(b):y.length>1&&E[3].length<8&&D.some(F=>F.includes(y))&&E[3].push(b)}return E.flat().slice(0,7)}async function S(v){let{input:y,row:E=1,kind:b="auto",issue:D,molblock:T}=v,F,A,_=R=>({row:E,input:y,kind:F?.kind||b,status:"invalid",issue:D,reason:R,match:null,candidates:[]});if(D&&!(D==="structure"&&T))return _({empty:"空白输入",formula:"公式单元格，请先粘贴为值",date:"疑似被表格转换为日期",error:"单元格含错误",structure:"缺少可解析的结构"}[D]||"请检查输入");if(b==="auto"&&typeof y=="string"&&/\\s+\\|\\s+/.test(y)){let R=y.split(/\\s+\\|\\s+/);if(R.length>5)return _("每行最多核对 5 个标识。");let L=await Promise.all(R.map(j=>S({row:E,input:j}))),B=lt(L.flatMap(j=>j.candidates)),O=B.filter(j=>L.every(W=>W.candidates.some(re=>Ut(re)===Ut(j))));return O.length===1?{...Hi(E,y,"auto",O,"多项标识指向同一条目")}:L.some(j=>j.status==="invalid")?_("有标识格式无效，请检查各项输入。"):lt(L.filter(j=>j.match).map(j=>Ut(j.match))).length>1?{row:E,input:y,kind:b,status:"conflict",match:null,candidates:B,reason:"已有标识指向不同结构，已暂停关联活性。"}:L.some(j=>!j.candidates.length)?{row:E,input:y,kind:b,parts:L,blockOnline:!!T,status:"unmatched",reason:"至少有一个标识未核实，请拆行检查。",match:null,candidates:B}:{row:E,input:y,kind:b,status:O.length?"ambiguous":"conflict",reason:O.length?"交集仍有多个候选":"同一行的标识指向不同结构，已暂停关联活性。",match:null,candidates:O.length?O:B}}try{if(T&&b!=="mol"){let B=zt(await n(),T),O=await S({row:E,input:y,kind:b}),X=g("key",B.key);if(O.match?.key===B.key)return{...O,reason:"SDF 结构与标识符一致 · "+O.reason};if(!O.candidates.length&&O.computed?.key===B.key)return O;let j=!!(O.computed||O.candidates.length)&&!O.candidates.some(W=>W.key===B.key);return{row:E,input:y,kind:b,match:null,status:j?"conflict":"unmatched",reason:j?"SDF 结构与附带标识冲突，已暂停关联活性。":"SDF 结构和附带标识尚未同时核实。",blockOnline:!0,candidates:lt([...X,...O.candidates])}}F=Za(y,b);let R=g(F.kind,F.value);if(F.kind==="cas"&&R.some(B=>B.extraCas?.includes(F.value)))return{row:E,input:y,kind:F.kind,status:"ambiguous",match:null,candidates:R,reason:"仅在补充来源找到关联 CAS，需核实形态和结构。"};let L=nn[F.kind]+"精确匹配";if(!R.length&&(["smiles","mol","inchi"].includes(F.kind)||b==="auto"&&F.kind==="name"&&Qa(F.value))){if(F.kind==="name"&&(F.kind="smiles"),F.kind==="smiles"&&/\\s/.test(F.value))return _("SMILES 不能含尾随名称或空格。");let B=await n(),O;if(F.kind==="inchi"){if(O=B.get_inchikey_for_inchi(F.value),!Ht.test(O))return _("InChI 无法转为完整 InChIKey。");A={key:O}}else A=zt(B,T||F.value),O=A.key;R=g("key",O),L="由 "+nn[F.kind]+" 生成的完整 InChIKey 一致"}return R.length?Hi(E,y,F.kind,R,L):{row:E,input:y,kind:F.kind,match:null,candidates:[],status:"unmatched",computed:A,reason:A?"结构可解析，本地暂无对应条目。":"本地索引没有匹配的条目。"}}catch(R){return _(R.message||"无法核对")}}async function m(v){if(!Array.isArray(v)||!v.length||v.length>1e4)throw Error("一次可核对 1 至 10,000 行。");let y=new Map,E=[];for(let b of v){let D=JSON.stringify([b.input,b.kind,b.issue]);if(!b.molblock&&y.has(D))E.push({...y.get(D),row:b.row});else{let T=await S(b);E.push(T),b.molblock||y.set(D,T)}}return E}return{lookup:S,find:g,resolve:m,suggest:x,related:w}}function Hi(r,n,o,a,f){let h=[...new Map(a.map(w=>[Ut(w),w])).values()],g=h.length===1?h[0]:null;return{row:r,input:n,kind:o,match:g,candidates:h,status:g?g.parent&&g.parent!==g.key?"related":"confirmed":"ambiguous",reason:g?f:f+"，有多个候选，请核实具体形态。"}}function Xi(r,n){let o=new Set(r.map(a=>a.match?.chembl).filter(Boolean));return Object.fromEntries([...o].filter(a=>Wt.test(a)&&n[a]).map(a=>[a,n[a]]))}function qi(r){let n=new Set,o=Object.fromEntries(Ka.map(f=>[f,0])),a=0;for(let f of r)if(o[f.status]++,f.match){let h=Ut(f.match);n.has(h)&&a++,n.add(h)}return{...o,unique:n.size,duplicates:a,total:r.length}}var ut=r=>r!=null&&r!=="";function Ki(r,n=!1){let[o,a,f,h,g,w]=n?[r.rawType,r.rawRelation,r.rawValue,r.rawUnit,r.rawUpperValue,r.rawTextValue]:[r.standardType,r.relation,r.value,r.unit,r.upperValue,r.textValue],x=ut(f)?String(f)+(ut(g)?" – "+g:""):w;return[o,ut(x)?a:null,x,ut(x)?h:null].filter(ut).join(" ")||"—"}var Gi=r=>{if(r.relation!=="="||!ut(r.value)||ut(r.upperValue)||r.duplicate||r.validity&&r.validity!=="Manually validated")return null;let n=new Map([["pM",.001],["nM",1],["uM",1e3],["μM",1e3],["µM",1e3],["mM",1e6],["M",1e9]]).get(r.unit),o=Number(r.value)*n;return Number.isFinite(o)&&o>0?o:null};var Zi=["PubChem · https://pubchem.ncbi.nlm.nih.gov/","ChEBI 258 · https://www.ebi.ac.uk/chebi/","UniChem · https://www.ebi.ac.uk/unichem/","ChEMBL 37 · https://www.ebi.ac.uk/chembl/ · CC BY-SA 3.0","PDB 结构 · https://www.rcsb.org/ · PDBe 接触链 https://www.ebi.ac.uk/pdbe/","UniProt · https://www.uniprot.org/ · CC BY 4.0","Wikidata 中文名 · https://www.wikidata.org/ · CC0","RDKit.js 2026.09.3 · 本地结构与描述符"];var Ms=ki(Fs(),1);var Zl=[["key",["inchikey","standardinchikey","pubchemiupacinchikey","pubcheminchikey"]],["inchi",["inchi","standardinchi","pubchemiupacinchi","pubcheminchi"]],["smiles",["isomericsmiles","pubchemisomericsmiles","pubchemsmiles"]],["cid",["cid","pubchemcid","pubchemcompoundcid","pubchemid"]],["chembl",["chembl","chemblid","moleculechemblid"]],["chebi",["chebi","chebiid"]],["cas",["cas","casrn","casnumber","casregistrynumber","cas号"]]],Ql=r=>r.trim().toLowerCase().replace(/[\\s_-]/g,"");var qt=r=>{throw new Error("ChemLens · "+r)},Kt="结构或标识符";function Ds(r){let n=[],o=r.replace(/\\r\\n?/g,`\n`),a=0,f=o.split(/^\\${4}[ \\t]*(?:\\n|$)/gm,10002);f.length>10001&&qt("每次最多导入 10000 条 SDF 记录。");for(let h of f){if(!h.trim())continue;n.length>=1e4&&qt("每次最多导入 10000 条 SDF 记录。");let g=n.length+1;h.length>2*1024*1024&&qt("第 "+g+" 条 SDF 记录过大，请先去除大段附加说明。");let w=/^M  END[ \\t]*(?:\\n|$)/m.exec(h),x=w?h.slice(0,w.index+w[0].length):"";if(!x||x.length>18e4||!/V(?:2|3)000[ \\t]*$/m.test(x)){n.push({row:g,input:"SDF #"+g,kind:"mol",issue:"structure"});continue}let S=new Map,m=h.slice(x.length).split(/^>[ \\t]*(?:\\([^)\\n]*\\)[ \\t]*)?<([^>\\n]{1,160})>[^\\n]*\\n/gm);for(let b=1;b+1<m.length;b+=2){let D=Ql(m[b]),T=m[b+1].trim();T&&(S.has(D)||S.set(D,new Set),S.get(D).add(T))}let v="",y="",E="";for(let[b,D]of Zl){let T=new Set;for(let F of D)for(let A of S.get(F)||[])T.add(A);if(T.size){v=[...T][0],y=b,(T.size>1||/[\\n\\r]/.test(v))&&(E="structure");break}}y||(y="mol",v=x.split(`\n`,1)[0].trim()||"SDF #"+g),a+=v.length,(v.length>32767||a>4*1024*1024)&&qt("SDF 标识符过长，请检查数据字段。"),n.push({row:g,input:v,kind:y,issue:E,...E?{}:{molblock:x}})}return n.length||qt("没有可读取的 SDF 记录。"),n}var br=1024*1024,St=32767,An=256,Yl=1e4,H=r=>{throw Error("ChemLens · "+r)},_n=r=>String(r??"").normalize("NFKC").trim().toLowerCase().replace(/[\\s._-]/g,""),Ps=new Map(Object.entries({auto:["id","input","query","identifier","compound","compounds","molecule","chemical","drug","compound identifier","compound id","chemical id","输入","原始输入","待查化合物","化合物","化合物或编号","化合物标识符","化合物编号","查询值","编号","标识符"],name:["name","compound name","molecule name","chemical name","alias","drug name","iupac name","中文名","中文名称","化合物名","化合物名称","英文名","英文名称","名称","标准名称","药物名称","别名","化学名","化学名称","分子名","分子名称"],cid:["cid","pubchem","pubchem id","pubchem cid","pubchem compound cid","pubchem编号"],cas:["cas","cas no.","cas rn","cas registry number","cas number","cas号","cas编号","cas登录号","cas#","cas登记号"],key:["inchi key","standard inchi key","pubchem iupac inchi key"],inchi:["inchi","standard inchi","pubchem iupac inchi"],smiles:["smiles","isomeric smiles","canonical smiles","pubchem smiles","pubchem isomeric smiles","异构smiles","结构smiles"],chembl:["chembl","chembl id","chembl编号","molecule chembl id","chembl molecule id"],chebi:["chebi","chebi id","chebi编号"]}).flatMap(([r,n])=>n.map(o=>[_n(o),r]))),Ts=r=>Ps.get(_n(r))||"auto";function bn(r){let n=String(r??"").trim();return n?/^\\d{2,7}-\\d{2}-\\d$/.test(n)?"":/^[=+@]|^-(?:[=+@-]|\\d+\\s*[+*/]|[a-z_]+\\s*\\()/i.test(n)?"formula":/^#(?:N\\/A|REF!|DIV\\/0!|NAME\\?|VALUE!|NUM!|NULL!)$/i.test(n)||/[\\x00-\\x08\\x0b\\x0c\\x0e-\\x1f]/.test(n)?"error":/^(?:\\d{4}[-/.年]\\d{1,2}[-/.月]\\d{1,2}日?|\\d{1,2}[-/.]\\d{1,2}[-/.]\\d{2,4})(?:[ t]\\d{1,2}:\\d{2}.*)?$/i.test(n)?"date":"":"empty"}function Jl(r,n,o){let a=[],f="",h=!1,g=!1,w=1;function x(){(a.length===An||f.length>St)&&H("列数超过 256 或单元格超过 32767 个字符。"),a.push({value:f}),f="",g=!1}function S(){x(),o(w++,a),a=[]}for(let m=0;m<r.length;m++){let v=r[m];h?v!==\'"\'?f+=v:r[m+1]===\'"\'?(f+=\'"\',m++):(h=!1,g=!0):v===n?x():v==="\\r"||v===`\n`?(v==="\\r"&&r[m+1]===`\n`&&m++,S()):g||v===\'"\'&&f.length?H("第 "+w+" 行的双引号位置有误。"):v===\'"\'?h=!0:f+=v,f.length>St&&H("单元格超过 32767 个字符。")}h&&H("文本表格含未闭合的引号。"),(f||g||a.length)&&S()}function Tn(r){try{return new TextDecoder("utf-8",{fatal:!0}).decode(r)}catch{H("无法解码，请另存为 UTF-8 或标准 XLSX。")}}function Gt(r,n,o,a){r||H("XLSX 缺少必要的工作簿或工作表。");let f=new Ms.SaxesParser,h=0,g=w=>w.slice(w.indexOf(":")+1);f.on("doctype",()=>H("XLSX 不允许 XML 文档类型声明。")),f.on("error",()=>H("XLSX 内部 XML 格式错误。")),f.on("opentag",({name:w,attributes:x})=>{++h>64&&H("XLSX 内部 XML 嵌套过深。"),n(g(w),x)}),f.on("closetag",({name:w})=>{h--,o?.(g(w))}),a&&(f.on("text",a),f.on("cdata",a)),f.write(Tn(r)).close()}function eu(r){let n=0,o=0,a=0,f=new Set;try{let h=Ui(r,{filter({name:g,size:w,originalSize:x,compression:S}){return++a>2048&&H("XLSX 压缩包条目过多。"),/^xl\\/(?:workbook\\.xml|_rels\\/workbook\\.xml\\.rels|styles\\.xml|sharedStrings\\.xml|worksheets\\/[\\w.-]+\\.xml)$/.test(g)?((!Number.isSafeInteger(x)||x<0||!Number.isSafeInteger(w)||w<0||![0,8].includes(S))&&H("XLSX 内部文件大小或压缩方式异常。"),n+=x,o+=w,(n>48*br||o>r.length||!S&&w!==x||f.has(g))&&H("XLSX 内部文件超过 48 MiB、大小异常或有重名文件。"),f.add(g),!0):!1}});return Object.values(h).reduce((g,w)=>g+w.length,0)!==n&&H("XLSX 实际解压大小不一致。"),h}catch(h){if(h.message.startsWith("ChemLens"))throw h;H("无法打开 XLSX，请使用未加密的有效 .xlsx 文件。")}}var Rs=r=>r.replace(/_x([\\da-f]{4})_/gi,(n,o)=>String.fromCharCode(parseInt(o,16)));function tu(r){let n=[];if(!r)return n;let o="",a=!1,f=!1;return Gt(r,h=>{h==="si"&&(o=""),h==="rPh"&&(f=!0),h==="t"&&!f&&(a=!0)},h=>{h==="si"&&((n.length>=5e5||o.length>St)&&H("XLSX 共享字符串超限。"),n.push(Rs(o))),h==="rPh"&&(f=!1),h==="t"&&(a=!1)},h=>{a&&(o+=h)}),n}function ru(r){let n=new Map,o=[];if(!r)return o;let a=!1;return Gt(r,(f,h)=>{if(f==="numFmt"){h.formatCode?.length>1024&&H("XLSX 单元格格式过长。");let g=(h.formatCode||"").replace(/"[^"]*"|\\\\.|\\[[^\\]]*\\]/g,"");n.set(+h.numFmtId,/[ymdhs]/i.test(g)||/\\[[hms]+\\]/i.test(h.formatCode||""))}if(f==="cellXfs"&&(a=!0),a&&f==="xf"){let g=+h.numFmtId;o.push(n.get(g)??(g>=14&&g<=22||g>=27&&g<=36||g>=45&&g<=47||g>=50&&g<=58))}},f=>{f==="cellXfs"&&(a=!1)}),o}function nu(r,n,o,a){let f=eu(r),h=[],g=new Map;Gt(f["xl/workbook.xml"],(F,A)=>{F==="sheet"&&h.push({name:A.name,hidden:["hidden","veryHidden"].includes(A.state),rel:A["r:id"]??A[Object.keys(A).find(_=>_.endsWith(":id"))]})});let w=h.filter(F=>!F.hidden);(!w.length||w.some(F=>!F.name||F.name.length>31)||new Set(w.map(F=>F.name.toLowerCase())).size!==w.length)&&H("需要名称有效且唯一的可见工作表。");let x=n?w.find(F=>F.name===n):w[0];a?.(w.map(F=>F.name),h.length-w.length,x?.name),x||H("未找到所选工作表，请核对表名。"),Gt(f["xl/_rels/workbook.xml.rels"],(F,A)=>{F==="Relationship"&&A.TargetMode!=="External"&&A.Target&&A.Type?.endsWith("/worksheet")&&(g.has(A.Id)&&H("工作表引用重复。"),g.set(A.Id,A.Target.startsWith("/")?A.Target.slice(1):"xl/"+A.Target.replace(/^\\.\\//,"")))}),/^xl\\/worksheets\\/[\\w.-]+\\.xml$/.test(g.get(x.rel))||H("所选页面不是可读取的工作表。");let S=tu(f["xl/sharedStrings.xml"]),m=ru(f["xl/styles.xml"]),v=0,y,E,b,D,T=!1;return Gt(f[g.get(x.rel)],(F,A)=>{if(F==="row"){let _=A.r===void 0?v+1:+A.r;(!Number.isInteger(_)||_<=v||y||_>1048576)&&H("工作表行号重复或无效。"),v=_,y=[]}else if(F==="c"&&y){if(E=y.length,A.r){let _=/^([A-Z]{1,3})(\\d+)$/.exec(A.r);(!_||+_[2]!==v)&&H("单元格地址无效。"),E=0;for(let R of _[1])E=E*26+R.charCodeAt(0)-64;E--}(b||E>=An||y[E])&&H("工作表列数超过 256 或存在重复单元格。"),b={type:A.t||"n",style:+A.s||0,value:""}}else b&&(F==="rPh"&&(T=!0),F==="f"&&(b.formula="",D="formula"),(F==="v"||F==="t"&&!T)&&(D="value"))},F=>{if(F==="row"&&y&&(o(v,y),y=null),F==="rPh"&&(T=!1),["t","v","f"].includes(F)&&(D=void 0),F!=="c"||!b)return;let{value:A,type:_,style:R,formula:L}=b,B="";L!==void 0?(B="formula",A="="+L):_==="s"?((!/^\\d+$/.test(A)||S[+A]===void 0)&&H("共享字符串索引无效。"),A=S[+A]):_==="inlineStr"||_==="str"?A=Rs(A):["n","d"].includes(_)?A&&(_==="d"||m[R])?B="date":A&&R!==0&&m[R]===void 0&&(B="error"):B="error",A.length>St&&H("单元格超过 32767 个字符。"),y[E]={value:A,issue:B},b=void 0},F=>{D&&b&&(b[D]+=F,b[D].length>St&&H("单元格超过 32767 个字符。"))}),x.name}function Is(r,{format:n,sheet:o,idColumn:a,headerless:f=!1}={},h=!1){let g=r instanceof ArrayBuffer?new Uint8Array(r):r;(!(g instanceof Uint8Array)||!g.length||g.length>12*br)&&H("请选择 12 MiB 以内的非空文件。"),n=String(n||"").toLowerCase().replace(/^\\./,""),["xlsx","csv","tsv","sdf"].includes(n)||H("请选择 CSV、TSV、XLSX 或 SDF 文件。");for(let D of[o,a])D!=null&&typeof D!="string"&&H("工作表与列名须使用文本。");if(o&&n!=="xlsx"&&H("仅 XLSX 可指定工作表。"),f&&!["csv","tsv"].includes(n)&&H("无表头模式仅限 CSV 和 TSV。"),n==="sdf"){a&&a!==Kt&&H("SDF 由结构或标识符自动识别。");let D={format:n,headers:[Kt],sheet:"",visibleSheets:[],hiddenSheets:0,idColumns:[{header:Kt,kind:"auto"}],canAutoSelect:!0,columnCount:1},T=Tn(g);if(h)return D;let F=Ds(T);for(let A of F)A.kind!=="mol"&&(A.issue||=bn(A.input));return{...D,idColumn:Kt,columnKind:"auto",rows:F}}let w=f?1:2,x=[],S=Symbol("headers"),m={format:n,sheet:"",visibleSheets:[],hiddenSheets:0},v,y,E=0;function b(D,T){if(!m.headers){(D!==1||T.every(B=>!B?.value?.trim()))&&H("第一行需要表头或有效输入。"),!f&&T.some(B=>B?.issue||bn(B?.value)==="formula"||B?.value?.length>160)&&H("请使用 160 字符以内的纯文本表头。");let _=Array.from(T,(B,O)=>f?"第 "+(O+1)+" 列":B?.value?.trim()||""),R=_.filter(B=>Ps.has(_n(B))).map(B=>({header:B,kind:Ts(B)}));if(f&&_.length===1&&R.push({header:_[0],kind:"auto"}),Object.assign(m,{headers:_,idColumns:R,canAutoSelect:R.length===1,columnCount:_.length}),h)throw S;let L=a?.trim()||(m.canAutoSelect?R[0].header:"");if(!L&&R.length>1&&H("识别到多个化合物列，请选择一列。"),(!L||!_.includes(L))&&H("未找到化合物列，请指定有效表头或使用“化合物”列。"),_.indexOf(L)!==_.lastIndexOf(L)&&H("所选列名重复，请修改表头后重试。"),v=_.indexOf(L),y=Ts(L),!f)return}if(!T.some(_=>_?.value||_?.issue))return;D-w>=Yl&&H("每次最多处理 10000 行数据，请拆分表格。"),T.length>m.headers.length&&T.slice(m.headers.length).some(_=>_?.value||_?.issue)&&H("第 "+D+" 行多出非空列，请检查表头、分隔符及含逗号的名称是否已加双引号。");let F=T[v],A=F?.value||"";for(E+=A.length,E>4*br&&H("输入列的文本过长，请拆分表格。");x.length<D-w;)x.push({row:x.length+w,input:"",issue:"empty",kind:y});x.push({row:D,input:A,issue:F?.issue||bn(A),kind:y})}try{n==="xlsx"?nu(g,o,b,(D,T,F)=>Object.assign(m,{sheet:F,visibleSheets:D,hiddenSheets:T})):Jl(Tn(g),n==="csv"?",":"	",b)}catch(D){if(D!==S)throw D}return(!m.headers||!h&&!x.length)&&H("表格缺少表头或有效数据行。"),h?m:{...m,idColumn:m.headers[v],columnKind:y,rows:x}}var $s=(r,n)=>Is(r,n),Bs=(r,n)=>Is(r,n,!0),Nn="http://schemas.openxmlformats.org/spreadsheetml/2006/main",Mn="http://schemas.openxmlformats.org/officeDocument/2006/relationships",Sn="application/vnd.openxmlformats-officedocument.spreadsheetml.",Zt=r=>hr(\'<?xml version="1.0" encoding="UTF-8" standalone="yes"?>\'+r),Pn=r=>r.replaceAll("&","&amp;").replaceAll("<","&lt;").replaceAll(">","&gt;").replaceAll(\'"\',"&quot;"),kn=r=>Zt(\'<Relationships xmlns="http://schemas.openxmlformats.org/package/2006/relationships">\'+r.map(([n,o],a)=>\'<Relationship Id="rId\'+(a+1)+\'" Type="\'+Mn+"/"+n+\'" Target="\'+Pn(o)+\'"\'+(n==="hyperlink"?\' TargetMode="External"\':"")+"/>").join("")+"</Relationships>");function Fn(r){let n="";for(let o=r+1;o>0;o=Math.floor((o-1)/26))n=String.fromCharCode(65+(o-1)%26)+n;return n}var As=[["213F56"],["FFFFFF","<b/>"],["096956","<b/>"],["905400","<b/>"],["A33443","<b/>"],["1152AA","<u/>"],["124864","<b/>"],["175D91","<b/>"]],_s=["0F5075","F1F8FC","D8F4E9","FFF0C9","FFE4E7","DBF1F5","E3F0FF"],Ns=[[0,0],[1,2],[0,3],[2,4,0,"center"],[3,5,0,"center"],[4,6,0,"center"],[0,0,49],[5,0],[5,3],[6,7],[7,8,0,"center"],[6,0,10,"right"]],iu=\'<styleSheet xmlns="\'+Nn+\'"><fonts count="\'+As.length+\'">\'+As.map(([r,n=""])=>"<font>"+n+\'<sz val="11"/><color rgb="FF\'+r+\'"/><name val="Microsoft YaHei"/></font>\').join("")+\'</fonts><fills count="\'+(_s.length+2)+\'"><fill><patternFill patternType="none"/></fill><fill><patternFill patternType="gray125"/></fill>\'+_s.map(r=>\'<fill><patternFill patternType="solid"><fgColor rgb="FF\'+r+\'"/><bgColor indexed="64"/></patternFill></fill>\').join("")+\'</fills><borders count="1"><border><left/><right/><top/><bottom/><diagonal/></border></borders><cellStyleXfs count="1"><xf numFmtId="0" fontId="0" fillId="0" borderId="0"/></cellStyleXfs><cellXfs count="\'+Ns.length+\'">\'+Ns.map(([r,n,o=0,a="general"])=>\'<xf numFmtId="\'+o+\'" fontId="\'+r+\'" fillId="\'+n+\'" borderId="0" xfId="0" applyFill="1" applyNumberFormat="1" applyFont="1" applyAlignment="1"><alignment horizontal="\'+a+\'" vertical="center" wrapText="1"/></xf>\').join("")+\'</cellXfs><cellStyles count="1"><cellStyle name="Normal" xfId="0" builtinId="0"/></cellStyles></styleSheet>\',su=new Map([["已确认",3],["关联形式",10],["待确认",4],["未匹配",4],["需检查",5],["信息冲突",5],["部分返回",4],["未查询",4],["未映射",4],["映射冲突",5],["查询失败",5]]);function ou(r){return Pn(r.replace(/_x([\\da-f]{4})_/gi,"_x005F_x$1_").replace(/[\\x00-\\x08\\x0b\\x0c\\x0e-\\x1f\\ufffe\\uffff]/g,n=>"_x"+n.charCodeAt(0).toString(16).padStart(4,"0")+"_")).replaceAll("\\r","&#13;")}var Dn=r=>r.replace(/[^\\x00-\\x7f]/g,"xx").length,au=/^https:\\/\\/(?:www\\.ebi\\.ac\\.uk|pubchem\\.ncbi\\.nlm\\.nih\\.gov|pubmed\\.ncbi\\.nlm\\.nih\\.gov|www\\.uniprot\\.org|www\\.rcsb\\.org|www\\.wikidata\\.org|doi\\.org|creativecommons\\.org)\\/[^\\\\\\s\\x00-\\x1f]*$/i;function lu(r=[]){return r.map(([n,o,a],f)=>((!/^[A-Z]+\\d+(?::[A-Z]+\\d+)?$/.test(n)||!Number.isFinite(o)||o<=0||!/^[0-9A-F]{6}$/.test(a))&&H("数据条配置无效。"),\'<conditionalFormatting sqref="\'+n+\'"><cfRule type="dataBar" priority="\'+(f+1)+\'"><dataBar minLength="0" maxLength="100" showValue="1"><cfvo type="num" val="0"/><cfvo type="num" val="\'+o+\'"/><color rgb="FF\'+a+\'"/></dataBar></cfRule></conditionalFormatting>\')).join("")}function uu(r,n,o,a){let f=r[0]?.length;(!f||f>An||r.length>1048576)&&H("工作表行列数无效。"),(a.cells+=r.length*f)>62e4&&H("导出明细过多，请分批处理。");let h="A1:"+Fn(f-1)+r.length,g=r[0].map((y,E)=>Math.min(90,Math.max(n.widths?.[E]||13,Dn(y)+5)));if(!n.widths)for(let y of r.slice(1,150))y.forEach((E,b)=>g[b]=Math.max(g[b],Math.min(54,Dn(String(E??""))+4)));let w=r[0].map((y,E)=>Fn(E)),x=r[0].map(y=>["状态","需复核项","证据范围"].includes(y)),S=[],m=[];for(let[y,E]of r.entries()){E.length>f&&H("数据超过表头列数。");let b="",D=y?23:32;for(let T=0;T<f;T++){let F=E[T]??"",A=String(F),_=w[T]+(y+1);A.length>St&&H("第 "+(y+1)+" 行的单元格超过 32767 个字符。");let R=y?y%2?0:2:1;y&&x[T]&&A&&(R=su.get(A)??R),y&&T===0&&n.labelColumn&&(R=9),y&&n.percentCells?.includes(_)&&(R=11);let L=y&&A&&n.link?.(E,T,y);L&&typeof L=="string"&&(au.test(L)&&L.length<1900?(o.push(["hyperlink",L]),m.push(\'<hyperlink ref="\'+_+\'" r:id="rId\'+o.length+\'"/>\'),R=y%2?7:8):/^#\\d\\d [\\u4e00-\\u9fff]+$/.test(L)&&(m.push(\'<hyperlink ref="\'+_+\'" location="&apos;\'+L.slice(1)+\'&apos;!A1"/>\'),R=y%2?7:8)),y&&(D=Math.max(D,Math.min(78,Math.ceil(Dn(A)/Math.max(6,g[T]-2))*17+5))),b+=\'<c r="\'+_+\'" s="\'+R+\'"\',Number.isFinite(F)?b+="><v>"+F+"</v></c>":A?b+=\' t="inlineStr"><is><t xml:space="preserve">\'+ou(A)+"</t></is></c>":b+="/>"}((a.chars+=b.length)>44*br||m.length>64e3)&&H("表格输出体积超限，请分批处理。"),S.push(\'<row r="\'+(y+1)+\'" ht="\'+D+\'" customHeight="1">\'+b+"</row>")}let v=Math.min(n.freeze||0,f-1);return Zt(\'<worksheet xmlns="\'+Nn+\'" xmlns:r="\'+Mn+\'"><sheetPr><tabColor rgb="FF\'+(n.color||"0D90A0")+\'"/></sheetPr><dimension ref="\'+h+\'"/><sheetViews><sheetView showGridLines="0" workbookViewId="0"><pane \'+(v?\'xSplit="\'+v+\'" \':"")+\'ySplit="1" topLeftCell="\'+Fn(v)+\'2" activePane="\'+(v?"bottomRight":"bottomLeft")+\'" state="frozen"/></sheetView></sheetViews><sheetFormatPr defaultRowHeight="23"/><cols>\'+g.map((y,E)=>\'<col min="\'+(E+1)+\'" max="\'+(E+1)+\'" width="\'+y+\'" customWidth="1"\'+(n.textColumns?.includes(E)?\' style="6"\':"")+"/>").join("")+"</cols><sheetData>"+S.join("")+"</sheetData>"+(n.filter===!1?"":\'<autoFilter ref="\'+h+\'"/>\')+lu(n.bars)+(m.length?"<hyperlinks>"+m.join("")+"</hyperlinks>":"")+\'<pageMargins left="0.35" right="0.35" top="0.55" bottom="0.55" header="0.25" footer="0.25"/><pageSetup orientation="landscape"/></worksheet>\')}function Rn(r){r.length||H("缺少输出工作表。");let n={"_rels/.rels":kn([["officeDocument","xl/workbook.xml"]]),"xl/styles.xml":Zt(iu)},o={cells:0,chars:0},a=new Set,f=[],h=[],g=[];for(let[x,{name:S,rows:m}]of r.entries()){(!S||S.length>31||/[:\\\\/?*[\\]\\x00-\\x1f]|^\'|\'$/.test(S)||a.has(S.toLowerCase()))&&H("工作表名称重复或无效。"),a.add(S.toLowerCase());let v=x+1,y="worksheets/sheet"+v+".xml";f.push(\'<sheet name="\'+Pn(S)+\'" sheetId="\'+v+\'" r:id="rId\'+v+\'"/>\'),h.push(["worksheet",y]),g.push(\'<Override PartName="/xl/\'+y+\'" ContentType="\'+Sn+\'worksheet+xml"/>\');let E=[];n["xl/"+y]=uu(m,r[x],E,o),E.length&&(n["xl/worksheets/_rels/sheet"+v+".xml.rels"]=kn(E))}n["xl/workbook.xml"]=Zt(\'<workbook xmlns="\'+Nn+\'" xmlns:r="\'+Mn+\'"><bookViews><workbookView/></bookViews><sheets>\'+f.join("")+"</sheets></workbook>"),n["xl/_rels/workbook.xml.rels"]=kn([...h,["styles","styles.xml"]]),n["[Content_Types].xml"]=Zt(\'<Types xmlns="http://schemas.openxmlformats.org/package/2006/content-types"><Default Extension="rels" ContentType="application/vnd.openxmlformats-package.relationships+xml"/><Default Extension="xml" ContentType="application/xml"/><Override PartName="/xl/workbook.xml" ContentType="\'+Sn+\'sheet.main+xml"/><Override PartName="/xl/styles.xml" ContentType="\'+Sn+\'styles+xml"/>\'+g.join("")+"</Types>");let w=zi(n,{level:4,mtime:new Date(2e3,0,1)});return typeof Buffer>"u"?w:Buffer.from(w.buffer,w.byteOffset,w.byteLength)}var zs={structure:"结构接触",mechanism:"直接互作注释",affinity:"亲和力测量",inhibition:"抑制测量"},Ls={structure:0,mechanism:1,affinity:2,inhibition:3},In=/^[1-9]\\d{0,18}$/,Us=/^(?:[OPQ][0-9][A-Z0-9]{3}[0-9]|[A-NR-Z][0-9](?:[A-Z][A-Z0-9]{2}[0-9]){1,2})(?:-\\d+)?$/,cu=/\\b(?:inactive|inconclusive|inconclusive activity|not (?:active|determined|detected|tested|inhibitory)|no (?:activity|inhibition|binding|effect|interaction)|non[- ]?binder|negative|undetermined|inaccurate|interference|unreliable|invalid)\\b/i;function Os(r,n){return!Wt.test(n)||r?.chembl!==n||r.targetType!=="SINGLE PROTEIN"||!Wt.test(r.targetId)||!Us.test(r.uniprot)||!r.target||r.componentAccessions?.length||r.duplicate||r.validity&&r.validity!=="Manually validated"||r.variantAccession&&r.variantAccession.split("-")[0]!==r.uniprot.split("-")[0]?null:r.mechanismId?r.direct===!0&&In.test(r.mechanismId)&&r.mechanism?"mechanism":null:!In.test(r.id)||!Wt.test(r.assay)||r.confidence!==9||r.assayType!=="B"||Gi(r)===null||cu.test([r.comment,r.textValue,r.rawTextValue].join(" "))||r.mutation&&/multiple|unspecified/i.test(r.mutation)?null:["Kd","Ki"].includes(r.standardType)?"affinity":r.standardType==="IC50"?"inhibition":null}var Hs=r=>r.pdb?"PDB "+r.pdb+" · 链 "+r.chain:r.mechanism||Ki(r);var Ws=r=>"https://www.ebi.ac.uk/chembl/api/data/mechanism/"+encodeURIComponent(r)+".json";var Vs=r=>"https://www.rcsb.org/structure/"+encodeURIComponent(r),Sr=r=>r.pdb?"p"+r.pdb+"-"+r.ligand+"-"+r.uniprot:r.mechanismId?"m"+r.mechanismId:"a"+r.id,js=r=>lt([r.pmid,...r.pmids||[]].filter(n=>In.test(n)));function Xs(r,n=[],o={},a){let f=new Map,h=a&&o?.key&&o.key!==a?{}:o,g=w=>w?.key&&a&&w.key!==a?[]:w?.rows;for(let w of[n,g(h?.binding),g(h?.mechanisms)])for(let x of w||[]){if(x?.chembl!==r)continue;let S=Sr(x),m=f.get(S);if(m&&m.targetId!==x.targetId||m&&!Os(x,r)&&!x.targetType&&!x.validity&&!x.duplicate)continue;let v=m&&m.doc===x.doc&&m.assay===x.assay&&!(m.pmid&&x.pmid&&m.pmid!==x.pmid)&&!(m.doi&&x.doi&&m.doi!==x.doi),y={...x};if(v)for(let b of["pmid","doi","paper","journal"])!y[b]&&m[b]&&(y[b]=m[b]);let E=Os(y,r);E?f.set(S,{...y,kind:E}):f.delete(S)}for(let w of g(h?.structures)||[])Ht.test(a)&&w.key===a&&Us.test(w.uniprot)&&w.target&&w.chain&&/^[A-Z0-9]{3,5}$/.test(w.ligand)&&/^[1-9][A-Z0-9]{3}$/.test(w.pdb)&&f.set(Sr(w),{...w,kind:"structure"});return[...f.values()].sort((w,x)=>Ls[w.kind]-Ls[x.kind]||(x.year||0)-(w.year||0)||Sr(w).localeCompare(Sr(x),"en"))}var Ks={confirmed:"已确认",related:"关联形式",ambiguous:"待确认",conflict:"信息冲突",unmatched:"未匹配",invalid:"需检查"},qs={formula:"请复制原始值并粘贴为纯文本。公式及缓存值均未作为编号。",date:"请回到原始文件检查日期自动转换，重新导入文本格式的编号。",error:"请核对错误值、控制字符或非文本单元格。",structure:"请核对 SDF 结构、属性冲突或重复字段。",empty:"请补充这一行的输入。",ambiguous:"请用完整结构标识符、盐型或权威编号区分候选。",conflict:"请核对名称、编号、立体化学和水合状态。",unmatched:"请检查拼写和数据库覆盖范围。未命中不表示该化合物不存在。",invalid:"请核对格式，每行只放一个标识符。",related:"请确认形态。母体与关联形式的活性记录按各自编号分开。"},fu={auto:"混合识别",name:"名称",key:"InChIKey",inchi:"InChI",smiles:"SMILES",mol:"SDF 结构",cas:"CAS",cid:"PubChem CID",chebi:"ChEBI",chembl:"ChEMBL"},xe=["01 查询概览","02 身份核对","03 理化性质","04 靶点汇总","05 活性明细","06 待复核项","07 数据来源","08 互作蛋白"],Gs=["原行号","原始输入","状态","中文名","英文名","分子式","CAS 号","PubChem CID","ChEMBL ID","ChEBI ID","形态","匹配依据","重复输入首行","同一身份首行","证据范围","测量记录数","完整 InChIKey","SMILES","InChI","IUPAC 名称","母体 InChIKey","候选数","输入类型","身份来源"],Zs=["首次原行号","化合物","分子式","分子量 (g/mol)","精确质量 (Da)","LogP","TPSA (Å²)","氢键供体","氢键受体","可旋转键","形式电荷","形态","完整 InChIKey","PubChem CID","ChEMBL ID","性质来源"],Qs=["ChEMBL ID","化合物","靶点","基因符号","靶点物种","靶点类型","靶点 ID","UniProt","突变","实验类型","细胞系","标准指标","实验物种","变体编号","测量记录数","实验数","文献记录数","疑似重复数","证据范围"],Ys=["ChEMBL ID","化合物","测量 ID","靶点","靶点物种","标准指标","关系符","标准值","标准上限","标准单位","标准文本","原始指标","原始关系符","原始值","原始上限","原始单位","原始文本","pChEMBL","活性注释","有效性注释","疑似重复","实验 ID","实验类型","实验描述","实验物种","细胞系","作用方式","突变","靶点 ID","靶点类型","UniProt","基因符号","靶点映射置信分","文献 ID","PMID","DOI","年份","数据库","来源编号","证据范围","数据版本","数据日期","变体编号","靶点组分编号"],Js=["原行号","原始输入","需复核项","原因","复核建议","候选序号","候选中文名","候选英文名","形态","分子式","CAS 号","PubChem CID","ChEMBL ID","完整 InChIKey","候选来源"],$n=r=>r!==""&&r!=null,Pe=r=>Array.isArray(r)?r.join(" | "):r??"",kr=r=>r.zh||r.name||r.key||r.chembl||r.cid||"",eo=r=>/^CHEMBL[1-9]\\d*$/.test(r||""),to=r=>[1,!0,"1","true","Y"].includes(r),hu=r=>$n(r)?to(r)?"是":[0,!1,"0","false","N"].includes(r)?"否":Pe(r):"",ht=r=>$n(r)?String(r):"",Qt=()=>new Set,du=r=>{if(r>1e4)throw Error("ChemLens · 单次最多导出 10000 行输入，请分批处理。")},Yt=r=>{if(typeof r!="string"||!/^[-+]?(?:\\d+\\.?\\d*|\\.\\d+)(?:e[-+]?\\d+)?$/i.test(r)||r.replace(/\\D/g,"").length>15)return r;let n=Number(r);return Number.isFinite(n)&&(n!==0||!/[1-9]/.test(r.split(/[eE]/)[0]))?n:r},ro=(r,n)=>{if(!$n(n))return"";let o=String(n);if(r==="PDB 结构"&&/^[1-9][A-Z0-9]{3}$/.test(o))return Vs(o);if(r==="机制 ID"&&/^[1-9]\\d{0,18}$/.test(o))return Ws(o);if(r==="配体"&&/^[A-Z0-9]{3,5}$/.test(o))return"https://www.rcsb.org/ligand/"+o;if(r==="PubChem CID"&&/^\\d+$/.test(o))return"https://pubchem.ncbi.nlm.nih.gov/compound/"+o;if(r==="ChEBI ID"&&/^CHEBI:\\d+$/i.test(o))return"https://www.ebi.ac.uk/chebi/"+o;if(r==="测量 ID"&&/^\\d+$/.test(o))return"https://www.ebi.ac.uk/chembl/api/data/activity.json?activity_id="+o;let a={"ChEMBL ID":"compound","靶点 ID":"target","文献 ID":"document","实验 ID":"assay"}[r];return a&&eo(o)?"https://www.ebi.ac.uk/chembl/explore/"+a+"/"+o:r==="PMID"&&/^[1-9]\\d*$/.test(o)?"https://pubmed.ncbi.nlm.nih.gov/"+o+"/":r==="DOI"&&/^10\\.\\d{4,9}\\/[^\\s\\\\]+$/.test(o)?"https://doi.org/"+o.replace(/[#?]/g,encodeURIComponent):r==="UniProt"&&/^[A-Z0-9]{6,10}(-\\d+)?$/.test(o)?"https://www.uniprot.org/uniprotkb/"+o+"/entry":""},kt=r=>(n,o)=>ro(r[o],n[o]),mu=(r,n)=>r.key?"key:"+r.key:r.inchi?"inchi:"+r.inchi:r.cid?"cid:"+r.cid:r.chembl?"chembl:"+r.chembl:r.chebi?"chebi:"+r.chebi:"row:"+n,pu=r=>["confirmed","related"].includes(r.status)&&r.match&&!r.issue;function vu(r,n,o){if(!n)return{scope:"未映射",rows:[],note:"无确切 ChEMBL 分子编号。"};if(o)return{scope:"映射冲突",rows:[],note:"不同身份指向相同 ChEMBL 编号，请核对结构。未计入测量。"};if(!r||!Array.isArray(r.rows))return{scope:"未查询",rows:[],note:r?.note||"本次未提供该分子的活性数据。"};let a=r.rows.filter(x=>x?.chembl===n),f=r.rows.length-a.length,h=!!r.partial||f>0||Number(r.total)>a.length,g=r.error?"查询失败":h?"部分返回":a.length?"已返回":r.total===0?"未检出":"待核实",w=[r.note,r.metadataPartial&&!r.note&&"部分关联信息未取回。",f&&"剔除 "+f+" 条缺少精确分子编号或编号不一致的测量。"].filter(Boolean).join(" ");return{...r,rows:a,scope:g,note:w}}var no=r=>r.rows.length||(["未检出","已返回"].includes(r.scope)?0:"");function io({rows:r=[],activities:n={}}){du(r.length);let o=[Gs],a=[],f=new Map,h=new Map,g=new Map,w=new Map,x={},S=0;for(let m of r){let v=pu(m)?m.match:null,y=m.kind==="mol"?"":String(m.input??"").trim(),E=y&&h.get(y);y&&!E&&h.set(y,m.row),E&&S++;let b=v||["invalid","ambiguous","conflict","unmatched"].includes(m.status)?m.status:"invalid";x[b]=(x[b]||0)+1;let D=v&&mu(v,m.row),T=v&&f.get(D)?.row;v&&!T&&f.set(D,{row:m.row,c:v});let F=v&&eo(v.chembl)?v.chembl:"";F&&(g.has(F)||g.set(F,new Set),g.get(F).add(D)),a.push({r:m,c:v,status:b,cid:F,same:T,inputFirst:E})}for(let{r:m,c:v,status:y,cid:E,same:b,inputFirst:D}of a){E&&!w.has(E)&&w.set(E,{c:v,...vu(n?.[E],E,g.get(E).size>1||!!(n?.[E]?.key&&v.key&&n[E].key!==v.key)||!!v.disputed)});let T=w.get(E);o.push([m.row,m.input,Ks[y],v?.zh,v?.name,v?.formula,Pe(v?.cas),ht(v?.cid),v?.chembl,v?.chebi,v?.form,m.reason,D,b,T?.scope??(v?"未映射":""),T?no(T):"",v?.key,v?.smiles,v?.inchi,v?.iupac,v?.parent,m.candidates?.length??(v?1:0),fu[m.kind]||m.kind,Pe(v?.source)])}return{checked:a,audit:o,entities:f,evidence:w,tally:x,repeats:S}}function gu(r){let n=[Ys],o=[Qs],a=new Map,f=Qt(),h=Qt(),g=Qt(),w=0;for(let[x,S]of r){S.scope==="部分返回"&&w++;for(let m of S.rows){if(n.length>12e3)throw Error("ChemLens · 活性记录超过 12000 条，请按分子分批导出。");let v=kr(S.c);n.push([x,v,ht(m.id),m.target,m.organism,m.standardType,m.relation,Yt(m.value),Yt(m.upperValue),m.unit,m.textValue,m.rawType,m.rawRelation,m.rawValue,m.rawUpperValue,m.rawUnit,m.rawTextValue,Yt(m.pchembl),m.comment,m.validity,hu(m.duplicate),m.assay,m.assayType,m.description,m.assayOrganism,m.cell,m.actionType,m.mutation,m.targetId,m.targetType,Pe(m.uniprot),Pe(m.gene),Yt(m.confidence),m.doc,ht(m.pmid),m.doi,m.year,Pe(m.source),m.srcId,S.scope,S.version,S.date,m.variantAccession,Pe(m.componentAccessions)]),m.assay&&g.add(m.assay);let y=m.doc||m.pmid||m.doi;if(y&&h.add(y),!m.targetId&&!m.target)continue;let E=[x,v,m.target,Pe(m.gene),m.organism,m.targetType,m.targetId,Pe(m.uniprot),m.mutation,m.assayType,m.cell,m.standardType,m.assayOrganism,m.variantAccession],b=JSON.stringify(E);a.has(b)||a.set(b,{fields:E,n:0,d:0,assays:Qt(),docs:Qt(),scope:S.scope});let D=a.get(b);D.n++,to(m.duplicate)&&D.d++,m.assay&&D.assays.add(m.assay),y&&D.docs.add(y),m.targetId&&f.add(m.targetId)}}for(let x of a.values())o.push([...x.fields,x.n,x.assays.size,x.docs.size,x.d,x.scope]);return{activities:n,targets:o,nPartial:w,knownTargets:f,knownDocs:h,assays:g}}function wu(r,n){let o=[Js];for(let{r:a,c:f,status:h,same:g,cid:w}of r){let x=[a.row,a.input];if(g&&o.push([...x,"身份重复","首次出现于第 "+g+" 行","原始输入逐行保留，同一分子编号的测量只列一次。"]),n.get(w)?.scope==="映射冲突"&&o.push([...x,"映射冲突",w,"请核对被测化合物编号及完整 InChIKey。"]),h==="confirmed")continue;let S=[...x,Ks[h],a.reason,qs[a.issue]||qs[h]],m=a.candidates?.length?a.candidates:f?[f]:[];m.length||o.push(S);for(let[v,y]of m.entries()){if(o.length>2e4)throw Error("ChemLens · 待复核候选较多，请分批导出。");o.push([...S,v+1,y.zh,y.name,y.form,y.formula,Pe(y.cas),ht(y.cid),y.chembl,y.key,Pe(y.source)])}}return o}function yu(r,n){let o=[Zs],a=(f,h,g)=>o.push([f,g,h.formula,...[h.mw,h.mass,h.logp,h.tpsa,h.hbd,h.hba,h.rot,h.charge].map(Yt),h.form,h.key,ht(h.cid),h.chembl,Pe(h.source)]);for(let{c:f,row:h}of r.values())a(h,f,kr(f));for(let{r:f,c:h,status:g}of n)g==="unmatched"&&!h&&f.computed&&a(f.row,f.computed,"未匹配 · 本地结构计算");return o}function xu(r,n,o){let a=[["项目","内容","ChEMBL ID","证据范围","本次记录数","来源总数","版本","数据日期","备注"],["软件","ChemLens","","","","",r.version||"0.2.0",r.date,"数据日期、来源版本和收录范围可能因记录不同。"],["输入来源",n.file||"直接输入","","","","","","","输入数据不回写。表格行号包含表头，SDF 行号指记录序号。"],["工作表",n.sheet],["读取列",n.idColumn],["匹配规则","身份优先","","","","","","","仅为已确认或已明确形态的化合物关联精确分子编号的测量。多候选、信息冲突、未命中及输入异常请查待复核项。"],["实验记录","ChEMBL","","","","","","","实验与靶点的映射置信分不等于作用强度。保留限定符及异常、疑似重复记录。原始值与标准值分列。"],["实验类型","ChEMBL 分类","","","","","","","B 结合，F 功能，A 吸收分布代谢排泄，T 毒性，P 理化，U 未分类。"],["基因与蛋白","靶点注释","","","","","","","靶点组分编号仅表示组成信息，不能据此推断化合物直接作用于各个组分。"],["靶点汇总","仅作计数","","","","","","","靶点汇总按受试化合物、靶点和实验上下文分组。实验数和文献记录数按非空编号分别去重。无靶点信息的测量仍保留在活性明细中。"],["空白字段","无可用值","","","","","","","未查询、未检出、未完成或未提供不代表无活性。定性判定仅适用于相应实验。"],["属性说明","见性质来源","","","","","","","不同来源的理化属性可能采用不同计算方式。结构计算结果不能代替实验测量。"]];for(let f of Array.isArray(r.sources)?r.sources:[])a.push(["数据与方法",Pe(f)]);for(let[f,h]of o)a.push(["活性数据",kr(h.c),f,h.scope,no(h),h.total,h.version,h.date,h.note]);return a}var so=["化合物","ChEMBL ID","InChIKey","基因","蛋白名称","物种","UniProt","变体","证据类型","测量或结构","来源","PMID","DOI","文献 ID","年份","PDB 结构","配体","接触链","靶点 ID","实验 ID","测量 ID","机制 ID","其他 PMID","来源日期","范围说明","期刊","文献标题"];function Cu(r,n,o={}){let a=[so];for(let{c:f}of r.values()){if(!f.key||f.disputed)continue;let h=f.chembl,g=n.get(h);if(g?.scope==="映射冲突"||g?.key&&g.key!==f.key)continue;let w=Object.hasOwn(o,f.key)?o[f.key]:{};for(let x of Xs(h,g?.rows||[],w,f.key)){if(a.length>2e4)throw Error("互作证据超过 20000 条，请分批导出。");let S=x.pdb?w.structures:x.mechanismId?w.mechanisms:w.binding?.rows?.some(m=>m.id===x.id)?w.binding:g;a.push([kr(f),h,f.key,x.gene,x.target,x.organism,x.uniprot,x.mutation||x.variantAccession,zs[x.kind],Hs(x),x.source,ht(x.pmid),x.doi,x.doc,x.year,x.pdb,x.ligand,x.chain,x.targetId,x.assay,ht(x.id),x.mechanismId,js(x).slice(1).join(", "),S?.date?.slice(0,10),x.pdb?"结构接触不等于生理作用":x.kind==="inhibition"?"抑制测量不能单独证明直接结合":x.mechanismId?"数据库直接互作注释":"结合实验中的亲和力测量",x.journal,x.paper])}}return a}function oo(r,n={},o={}){let{audit:a,checked:f,entities:h,evidence:g,tally:w,repeats:x}=io(r),{activities:S,targets:m,nPartial:v,knownTargets:y,assays:E,knownDocs:b}=gu(g),D=yu(h,f),T=wu(f,g),F=xu(n,o,g),A=Cu(h,g,r.proteins);F.push(["互作蛋白","已加载证据","","按结构及测量去重",A.length-1,"","","","保留经完整 InChIKey 核实的 PDBe 接触链、ChEMBL 单蛋白直接互作注释及归属评分 9 的有效结合实验。文献和实验编号可点击。"]);let _=f.length,R=(w.confirmed||0)+(w.related||0),L=[["ChemLens "+(n.version||"0.2.0"),"本次结果","如何阅读","快速跳转"],["输入总行数",_,"保留原始行号和中间空白行。蓝色下划线可跳转到对应工作表或原始记录。",xe[1]],["身份核对通过率",_?R/_:"","已确认和关联形式行数占输入总行数的比例，保留重复输入。"],["已确认",w.confirmed||0,"此行对应一个明确的化合物。"],["关联形式",w.related||0,"已识别出具体形态。请核对与母体的差异。",xe[5]],["不同化合物",h.size,"已确认与关联形式按完整结构标识或可用的数据库编号去重。",xe[2]],["同一身份重复行",R-h.size,"包括不同名称或编号指向同一化合物的后续行。"],["重复输入行",x,"去掉首尾空白后相同的后续输入。纯结构记录的标题不参与计数。"],["身份未确认",_-R,"以下四种状态都不自动带入活性。",xe[5]],["待确认",w.ambiguous||0,"有多个候选，需进一步区分。"],["信息冲突",w.conflict||0,"标识间冲突，请核对原始资料。"],["未匹配",w.unmatched||0,"本次未找到对应条目。"],["需检查",w.invalid||0,"含公式、空白、格式异常等输入。"],["靶点编号数",y.size,"非空的不同靶点编号，包含不同靶点类型。",xe[3]],["测量记录数",S.length-1,"按确切受试分子编号各列一次，保留疑似重复的来源记录。",xe[4]],["实验编号数",E.size,"按实验 ID 去重。测量条数不等于实验次数。"],["文献记录数",b.size,"按 ChEMBL 文献 ID 去重，缺失时取 PMID 或 DOI。来源可能含数据库提交记录。"],["部分返回的分子数",v,"以上统计限本次导出的记录。请留意缺失、未查询或截断的结果。",xe[6]],["蛋白互作证据数",A.length-1,"每条结构、机制或测量各列一行，可能包含同一蛋白的多条证据。覆盖范围限已加载记录。",xe[7]]];return Rn([{name:xe[0],rows:L,widths:[28,21,73,23],filter:!1,percentCells:["B3"],bars:_?[["B3",1,"53C6B4"],["B4:B5",_,"8CDCCB"],["B6",_,"83C5E8"],["B7:B8",_,"A2C8F2"],["B9:B10",_,"F8CE7C"],["B11",_,"FDA69B"],["B12",_,"F8CE7C"],["B13",_,"FDA69B"]]:[],labelColumn:!0,color:"115C86",link:(B,O)=>O===3?"#"+B[O]:""},{name:xe[1],rows:a,freeze:2,widths:[12,30,15,22,30,17,18,18,19,18,18,42,19,19,15,16,36,49,49,56,36,12,17,30],link:kt(Gs)},{name:xe[2],rows:D,freeze:2,widths:[15,26,19,19,19,14,16,14,14,15,14,20,36,18,20,39],link:kt(Zs)},{name:xe[3],rows:m,bars:m.length>1?[["O2:O"+m.length,Math.max(...m.slice(1).map(B=>B[14])),"8CDCCB"]]:[],freeze:2,widths:[19,22,35,17,23,24,19,19,18,16,18,17,22,18,18,13,18,18,17],color:"137A96",link:kt(Qs)},{name:xe[4],rows:S,freeze:2,widths:[19,22,17,36,23,16,13,16,16,15,26,16,16,16,16,15,26,16,30,30,14,19,16,65,22,18,20,18,19,25,20,17,23,20,16,39,12,29,16,15,20,25,18,36],color:"137A96",link:kt(Ys)},{name:xe[5],rows:T,freeze:2,widths:[12,29,16,38,44,16,21,30,16,18,18,18,19,36,30],color:"D18C35",link:kt(Js)},{name:xe[6],rows:F,freeze:1,widths:[20,40,19,15,16,14,22,30,64],color:"526E86",labelColumn:!0,link:(B,O)=>O===1&&B[0]==="数据与方法"?String(B[1]).match(/https:\\/\\/\\S+/)?.[0]:ro(F[0][O],B[O])},{name:xe[7],rows:A,freeze:2,widths:[24,18,35,16,40,23,18,19,18,29,22,16,35,20,12,16,14,20,19,19,19,17,28,18,39,23,72],color:"07867D",link:kt(so)}])}var Eu=r=>{let n=String(r??"");return typeof r=="string"&&(/^[\\s\\x00-\\x1f]*[=+@-]/.test(n.normalize("NFKC"))||/^[\\t\\r\\n]/.test(n))&&(n="\'"+n),\'"\'+n.replaceAll(\'"\',\'""\')+\'"\'};function ao(r,n={},o={}){let{audit:a}=io(r),f=0,h=a.map(g=>{let w=g.map(Eu).join(",");if((f+=w.length)>32*1024*1024)throw Error("ChemLens · CSV 数据较多，请拆分后导出。");return w});return new TextEncoder().encode("\\uFEFF"+h.join(`\\r\n`)+`\\r\n`)}function lo(){return Rn([{name:"输入",rows:[["化合物或编号","备注（不参与检索）"]],widths:[54,42],textColumns:[0,1],filter:!1},{name:"填写说明",labelColumn:!0,filter:!1,widths:[24,78],rows:[["ChemLens 0.2.0","填写说明"],["第一步","打开「输入」，从第 2 行开始填写。第一列输入化合物名称或标识符，每行一项。"],["编号","混合输入时建议保留 CID、CHEMBL 或 CHEBI 前缀。裸数字按 PubChem CID 识别。"],["结构","可填写完整 InChIKey、InChI 或 SMILES。输入 SMILES 时建议加上 SMILES: 前缀。"],["格式","输入列已设为文本，请粘贴为值。公式和日期单元格会被拦截。"],["第二步","将表格保存为 XLSX，在 ChemLens 中导入并核对工作表和列名。原始文件不会被改写。"],["第三步","查看身份核对和待复核项。需要活性记录时请检查对应分子的证据范围。"],["试用","切换到「示例」工作表可单独核对示例。"]]},{name:"示例",widths:[40,40],textColumns:[0,1],rows:[["化合物或编号","备注（不参与检索）"],["槲皮素","中文名"],["Quercetin","英文名"],["CID 5280343","PubChem CID"],["槲皮素二水合物","核对具体形态"],["未收录示例 X-001","演示待复核输入"]]}])}var ho=ki(co(),1),fo=r=>Bi(Uint8Array.fromBase64?Uint8Array.fromBase64(r):Uint8Array.from(atob(r),n=>n.charCodeAt(0)));function mo(r){let{molecules:n,activities:o,proteins:a={},date:f}=JSON.parse(dr(fo(r.data))),h;function g(){return h??=WebAssembly.compile(fo(r.wasm)).then(y=>(0,ho.default)({instantiateWasm(E,b){b(new WebAssembly.Instance(y,E))},printErr:()=>{}})).catch(()=>{throw Error("RDKit 模块加载失败，请在支持 WebAssembly 的新版浏览器打开。")})}let w=ji(n,g),x={version:"0.2.0",date:f,sources:Zi,size:n.length,activitySize:Object.values(o).reduce((y,E)=>y+E.rows.length,0),activityMolecules:Object.keys(o).length,zhCount:n.filter(y=>y.zh).length},S=async y=>({rows:await w.resolve(y)}),m=(y,E={},b={},D="xlsx",T={})=>{let F={};for(let _ of y)if(_.match?.key){let R=_.match.key;F[R]={...a[R],...T[R]}}let A={rows:y,activities:Xi(y,{...o,...E}),proteins:F};return(D==="csv"?ao:oo)(A,x,b)};async function v(y,E={}){switch(y){case"meta":return x;case"suggest":return w.suggest(E.q);case"lookup":return S(E.rows);case"inspect":return Bs(E.bytes,E.options);case"batch":{let b=$s(E.bytes,E.options),{rows:D}=await S(b.rows);return{rows:D,info:{file:E.file,sheet:b.sheet,idColumn:b.idColumn}}}case"detail":{let b=E.m,D,T,F=!1;if(b.smiles)try{if(D=zt(await g(),b.smiles,!0),b.key&&b.key!==D.key)throw F=!0,Error("渲染结构与数据库标识不一致，请核对来源。")}catch(L){T=L.message||"无法绘制该结构。",D=null}let A=w.related(b),_=o[b.chembl],R=_?.key===b.key?_:void 0;return{structureData:D,problem:T,blockEvidence:F,related:A,activity:F?void 0:R,proteins:F?void 0:a[b.key]}}case"report":return m(E.rows,E.live,E.info,E.format,E.proteins);case"template":return lo();default:throw Error("未知本地操作")}}return{index:w,meta:x,activities:o,proteins:a,task:v,makeReport:m,stats:qi}}var po;self.onmessage=async({data:{op:r,id:n,x:o}})=>{try{r==="init"&&(po=mo(o));let a=await po.task(r==="init"?"meta":r,o);self.postMessage({id:n,result:a},a instanceof Uint8Array?[a.buffer]:[])}catch(a){self.postMessage({id:n,error:a.message||"无法完成此项操作。"})}};})();\n'],{type:"text/javascript"})),t=new Worker(a);URL.revokeObjectURL(a);let d=0,l=new Map,f=()=>{for(let{reject:s}of l.values())s(Error("本地模块已停止，请重新打开 ChemLens。"));l.clear()};t.onerror=f,t.onmessage=({data:{id:s,result:n,error:x}})=>{let g=l.get(s);g&&(l.delete(s),x?g.reject(Error(x)):g.resolve(n))};let u=(s,n)=>new Promise((x,g)=>{let h=++d;l.set(h,{resolve:x,reject:g}),t.postMessage({id:h,op:s,x:n})});return{ask:u,init:async()=>u("init",await e()),close:()=>{t.terminate(),f()}}}async function Po(e,a,t){let d=await fetch(yo,{method:"POST",headers:{"Content-Type":"application/json"},credentials:"same-origin",body:JSON.stringify({op:e,...a}),signal:t});if(!d.headers.get("content-type")?.includes("application/json"))throw Error("请确认已在 DSH 中加载插件服务。");let l=await d.json();if(!l.ok)throw Error(l.error||"未收到有效响应。");return l.result}var Ie=require("react");var ra={B:"结合",F:"功能",A:"ADME",T:"毒性",P:"理化",U:"未分类"},Je={B:"#2376ed",F:"#0aa699",A:"#8462dc",T:"#ec8354",P:"#00a7cf",U:"#94a6c3"},J=(e,a)=>"https://www.ebi.ac.uk/chembl/explore/"+e+"/"+encodeURIComponent(a),da=e=>"https://pubchem.ncbi.nlm.nih.gov/compound/"+encodeURIComponent(e),Le=e=>e.pmid?"https://pubmed.ncbi.nlm.nih.gov/"+encodeURIComponent(e.pmid)+"/":e.doi?"https://doi.org/"+encodeURIComponent(e.doi).replaceAll("%2F","/"):e.doc?J("document",e.doc):null,ae=e=>e!=null&&e!=="";function ge(e,a=!1){let[t,d,l,f,u,s]=a?[e.rawType,e.rawRelation,e.rawValue,e.rawUnit,e.rawUpperValue,e.rawTextValue]:[e.standardType,e.relation,e.value,e.unit,e.upperValue,e.textValue],n=ae(l)?String(l)+(ae(u)?" – "+u:""):s;return[t,ae(n)?d:null,n,ae(n)?f:null].filter(ae).join(" ")||"—"}function sa(e,a){let t=new Map;for(let d of e){let l=a(d);l&&(t.has(l)||t.set(l,[]),t.get(l).push(d))}return[...t.entries()].sort((d,l)=>l[1].length-d[1].length)}var Ao=e=>sa(e,a=>a.targetId).map(([a,t])=>{let d=l=>t.find(f=>ae(f[l]))?.[l];return{id:a,name:d("target")||a,gene:d("gene"),type:d("targetType"),organism:d("organism"),uniprot:d("uniprot"),count:t.length,types:X(t.map(l=>l.standardType)),assays:X(t.map(l=>l.assay)).length,docs:X(t.map(l=>l.doc||l.pmid||l.doi)).length}});function Mo(e){return{records:e.length,targets:X(e.map(a=>a.targetId)).length,assays:X(e.map(a=>a.assay)).length,docs:X(e.map(a=>a.doc||a.pmid||a.doi)).length}}var Aa=e=>{if(e.relation!=="="||!ae(e.value)||ae(e.upperValue)||e.duplicate||e.validity&&e.validity!=="Manually validated")return null;let a=new Map([["pM",.001],["nM",1],["uM",1e3],["μM",1e3],["µM",1e3],["mM",1e6],["M",1e9]]).get(e.unit),t=Number(e.value)*a;return Number.isFinite(t)&&t>0?t:null};function Bo(e,{targetId:a,organism:t,standardType:d,assayType:l,q:f,exact:u}={}){let s=String(f||"").trim().toLowerCase();return e.filter(n=>(!a||a===n.targetId)&&(!t||n.organism===t)&&(!d||d===n.standardType)&&(!l||l===n.assayType)&&(!u||Aa(n)!==null)&&(!s||[n.target,n.gene,n.targetId,n.assay,n.pmid,n.doi,n.doc,n.id,n.standardType,n.description,n.uniprot,n.cell,n.comment,n.mutation].join(" ").toLowerCase().includes(s)))}function Do(e,a){if(!e||!a.offset)return a;if(e.total!==a.total||a.offset!==e.nextOffset||a.offset!==e.rows.length||a.rows.some(l=>l.chembl!==e.rows[0]?.chembl))throw Error("分页范围或分子发生变化，请还原快照后重新查询。");let t=[...new Map([...e.rows,...a.rows].map(l=>[l.id,l])).values()];if(t.length!==e.rows.length+a.rows.length)throw Error("数据源出现跨页重复，请重新查询。");let d=e.metadataPartial||a.metadataPartial;return{...a,offset:0,rows:t,metadataPartial:d,partial:a.nextOffset!=null||a.total==null||t.length<a.total,note:d?"部分关联信息未取回。":void 0}}var Va={structure:"结构接触",mechanism:"直接互作注释",affinity:"亲和力测量",inhibition:"抑制测量"},Na={structure:0,mechanism:1,affinity:2,inhibition:3},Ga=/^[1-9]\d{0,18}$/,Fo=/^(?:[OPQ][0-9][A-Z0-9]{3}[0-9]|[A-NR-Z][0-9](?:[A-Z][A-Z0-9]{2}[0-9]){1,2})(?:-\d+)?$/,kl=/\b(?:inactive|inconclusive|inconclusive activity|not (?:active|determined|detected|tested|inhibitory)|no (?:activity|inhibition|binding|effect|interaction)|non[- ]?binder|negative|undetermined|inaccurate|interference|unreliable|invalid)\b/i;function qo(e,a){return!he.test(a)||e?.chembl!==a||e.targetType!=="SINGLE PROTEIN"||!he.test(e.targetId)||!Fo.test(e.uniprot)||!e.target||e.componentAccessions?.length||e.duplicate||e.validity&&e.validity!=="Manually validated"||e.variantAccession&&e.variantAccession.split("-")[0]!==e.uniprot.split("-")[0]?null:e.mechanismId?e.direct===!0&&Ga.test(e.mechanismId)&&e.mechanism?"mechanism":null:!Ga.test(e.id)||!he.test(e.assay)||e.confidence!==9||e.assayType!=="B"||Aa(e)===null||kl.test([e.comment,e.textValue,e.rawTextValue].join(" "))||e.mutation&&/multiple|unspecified/i.test(e.mutation)?null:["Kd","Ki"].includes(e.standardType)?"affinity":e.standardType==="IC50"?"inhibition":null}var it=e=>e.pdb?"PDB "+e.pdb+" · 链 "+e.chain:e.mechanism||ge(e),To=e=>e.pmid&&Ga.test(e.pmid)?{label:"PMID "+e.pmid,url:Le({pmid:e.pmid})}:e.doi&&/^10\.\d{4,9}\/[^\s\\]+$/i.test(e.doi)?{label:"DOI "+e.doi,url:Le({doi:e.doi})}:he.test(e.doc)?{label:"文献 "+e.doc,url:J("document",e.doc)}:e.pdb?{label:"PDB "+e.pdb,url:nt(e.pdb)}:e.mechanismId?{label:"ChEMBL 机制 #"+e.mechanismId,url:ft(e.mechanismId)}:{label:"实验 "+e.assay,url:J("assay",e.assay)},ft=e=>"https://www.ebi.ac.uk/chembl/api/data/mechanism/"+encodeURIComponent(e)+".json",Uo=e=>"https://www.uniprot.org/uniprotkb/"+encodeURIComponent(e)+"/entry",nt=e=>"https://www.rcsb.org/structure/"+encodeURIComponent(e),Ae=e=>e.pdb?"p"+e.pdb+"-"+e.ligand+"-"+e.uniprot:e.mechanismId?"m"+e.mechanismId:"a"+e.id,Wa=e=>X([e.pmid,...e.pmids||[]].filter(a=>Ga.test(a))),ct=e=>{let a=Wa(e);return a.length?a.map(t=>"pmid:"+t):e.doi?["doi:"+e.doi.toLowerCase()]:e.doc?[e.doc]:[]};function Ho(e,a=[],t={},d){let l=new Map,f=d&&t?.key&&t.key!==d?{}:t,u=s=>s?.key&&d&&s.key!==d?[]:s?.rows;for(let s of[a,u(f?.binding),u(f?.mechanisms)])for(let n of s||[]){if(n?.chembl!==e)continue;let x=Ae(n),g=l.get(x);if(g&&g.targetId!==n.targetId||g&&!qo(n,e)&&!n.targetType&&!n.validity&&!n.duplicate)continue;let h=g&&g.doc===n.doc&&g.assay===n.assay&&!(g.pmid&&n.pmid&&g.pmid!==n.pmid)&&!(g.doi&&n.doi&&g.doi!==n.doi),c={...n};if(h)for(let y of["pmid","doi","paper","journal"])!c[y]&&g[y]&&(c[y]=g[y]);let k=qo(c,e);k?l.set(x,{...c,kind:k}):l.delete(x)}for(let s of u(f?.structures)||[])ke.test(d)&&s.key===d&&Fo.test(s.uniprot)&&s.target&&s.chain&&/^[A-Z0-9]{3,5}$/.test(s.ligand)&&/^[1-9][A-Z0-9]{3}$/.test(s.pdb)&&l.set(Ae(s),{...s,kind:"structure"});return[...l.values()].sort((s,n)=>Na[s.kind]-Na[n.kind]||(n.year||0)-(s.year||0)||Ae(s).localeCompare(Ae(n),"en"))}function pt(e,{kind:a,q:t,organism:d}={}){let l=(t||"").trim().toLowerCase(),f=new Map;for(let s of e){if(a&&s.kind!==a||d&&s.organism!==d)continue;let n=[s.uniprot,s.organism||"",s.mutation||"",s.variantAccession||""].join("|");f.has(n)||f.set(n,{key:n,name:s.target,gene:s.gene,uniprot:s.uniprot,organism:s.organism,mutation:s.mutation,variant:s.variantAccession,rows:[]});let x=f.get(n);x.gene||=s.gene,x.rows.push(s)}let u=s=>[s.gene,s.target,s.uniprot,s.targetId,s.organism,s.mutation,s.variantAccession,s.mechanism,s.assay,s.doc,s.id,s.doi,s.pdb,s.ligand,s.paper,s.journal,...Wa(s)].join(" ").toLowerCase().includes(l);return[...f.values()].filter(s=>!l||s.rows.some(u)).map(s=>l?{...s,rows:s.rows.slice().sort((n,x)=>Number(u(x))-Number(u(n)))}:s).map(s=>({...s,kinds:X(s.rows.map(n=>n.kind)),citations:X(s.rows.flatMap(ct))})).sort((s,n)=>Na[s.kinds[0]]-Na[n.kinds[0]]||n.citations.length-s.citations.length||n.rows.length-s.rows.length||(s.gene||s.name).localeCompare(n.gene||n.name,"en"))}var yl=["identity","activity","structures","binding","mechanisms"],Ma=yl.slice(2),Xa={identity:"分子身份",activity:"活性测量",binding:"单蛋白实验",mechanisms:"作用机制",structures:"PDB 结构"};function Oo(e){if(!e?.parts)return Pa(e);if(e.blockOnline||e.status!=="unmatched"||e.parts.length>5||e.parts.length<2)return null;let a=e.parts.map(t=>t.match?{match:t.match}:Pa(t));return a.every(Boolean)?{parts:a}:null}function mt(e){let a=e?.match;return!e?.checked&&!!Oo(e)&&(!a||!a.chembl||a.refresh&&!a.live)}function Eo({row:e,enabled:a,busy:t,tab:d,detail:l,live:f,proteins:u,jobs:s}){if(!e||!a||t)return[];let n=[],x=e.match,g=h=>{s[h]||n.push(h)};return mt(e)&&g("identity"),!x||x.disputed||!l||l.id!==ee(x)||l.blockEvidence||(he.test(x.chembl)&&(!f&&(!l.activity?.rows?.length||l.activity?.refresh)&&g("activity"),d==="proteins"&&(u?.binding||g("binding"),u?.mechanisms||g("mechanisms"))),d==="proteins"&&ke.test(x.key)&&!u?.structures&&g("structures")),n}function zo(e,a,t=0){return e==="identity"?Oo(a):e==="structures"?{key:a?.match?.key}:he.test(a?.match?.chembl)?{chembl:a.match.chembl,offset:t,progressive:!0}:null}function No(e,a,t){if(!a?.rows?.length||!e.rows.length||e.offset||!e.metadataPartial&&!e.partial&&t!=="structures")return e;let d=new Map(a.rows.map(u=>[Ae(u),u])),l=!1,f=e.rows.map(u=>{let s=d.get(Ae(u));if(!s||u.chembl!==s.chembl||s.targetId!==u.targetId||s.assay!==u.assay||s.doc!==u.doc||u.pdb&&(s.key!==u.key||s.chain!==u.chain)||s.uniprot&&u.uniprot&&s.uniprot!==u.uniprot||s.pmid&&u.pmid&&s.pmid!==u.pmid||s.doi&&u.doi&&s.doi!==u.doi)return u;let n={...u},x=["gene","pmid","doi","year","paper","journal"];e.metadataPartial&&!u.componentAccessions?.length&&(!u.targetType||u.targetType===s.targetType)&&x.push("uniprot","targetType","confidence","assayOrganism","cell");for(let g of x)(n[g]===""||n[g]==null)&&s[g]!=null&&s[g]!==""&&(n[g]=s[g],l=!0);return n});return l?{...e,rows:f,supplemented:!0,note:[e.note,"部分字段沿用同一记录的已核实信息。"].filter(Boolean).join(" ")}:e}async function vl(e,a,t){let d;for(let l of[...a].sort((f,u)=>+!!u.match-+!!f.match)){if(t.throwIfAborted(),!l.match&&d?.match){let{kind:u,value:s}=ut(l.input,l.kind);if(["cid","chembl","chebi","key","cas"].includes(u)&&String(d.match[u])===s)continue}let f=l.match?la(1,"","auto",[l.match],"已核对"):await e("identity",l,t);if(t.throwIfAborted(),!f.match||!ke.test(f.match.key)||f.match.disputed)return{status:"unmatched",match:null,candidates:[],reason:"部分标识未能唯一核实，已暂停关联。请逐项核对。"};if(d=d?za(d,f):f,!d.match)return{...d,reason:"各项标识的查询结果不一致，已暂停关联活性。"}}return{...d,reason:"多项标识已核对，指向同一完整结构。"}}async function Go(e,a,t,d,l,f){if(l.throwIfAborted(),a==="identity"&&t.parts)return vl(e,t.parts,l);let u=await e(a,t,l);if(l.throwIfAborted(),a==="identity")return u;function s(h){if(!Array.isArray(h?.rows))throw Error("返回的记录格式异常。");if(a==="structures"){if(h.key!==t.key||h.rows.some(c=>c.key!==t.key))throw Error("结构与所选分子不一致。");return h}if(h.rows.some(c=>c.chembl!==t.chembl))throw Error("证据与所选分子不一致。");if(a==="mechanisms")return h;if(h.offset!==t.offset)throw Error("分页位置已变更。");return Do(d,h)}let{annotationId:n,...x}=u;if(!n||!["activity","binding"].includes(a))return s(x);let g=s(x);f(g);try{let h=await e("annotations",{id:n,chembl:t.chembl,offset:t.offset},l);if(l.throwIfAborted(),h.total!==x.total||h.rows?.length!==x.rows.length||h.rows.some((c,k)=>c.id!==x.rows[k].id))throw Error("补全详情时测量编号发生变化。");return s(h)}catch(h){return l.throwIfAborted(),{...g,metadataPartial:!0,note:"已保留测量，暂时未能补全关联信息。"+h.message}}}function Vo({online:e,session:a,row:t,active:d,busy:l,tab:f,meta:u,d:s,setBook:n,notify:x}){let[g,h]=(0,Ie.useState)(a.auto??!0),[c,k]=(0,Ie.useState)(a.live||{}),[y,N]=(0,Ie.useState)(a.proteins||{}),[H,K]=(0,Ie.useState)({}),E=(0,Ie.useRef)(new Map),T=!!e&&g,v=t?.match,V=v?.chembl,U=ee(v),C=c[V]?.key===U?c[V]:void 0,A=C||s?.activity,O={...s?.proteins,...y[U]},q=(w,Q)=>K(Se=>({...Se,[w]:Q})),G=w=>H[w]?.busy;function z(w){let Q=E.current.get(w);Q&&(E.current.delete(w),Q.abort())}function F(){for(let w of E.current.keys())z(w);K({})}function le(w){z(w),q(w,{stopped:!0,error:"查询已停止。"})}function pe(){F(),h(!g)}function fe(){z("activity"),k(w=>({...w,[V]:void 0})),q("activity",{done:!0})}(0,Ie.useEffect)(()=>{Object.assign(a,{auto:g,live:c,proteins:y})},[g,c,y]),(0,Ie.useEffect)(()=>()=>{for(let w of E.current.keys())z(w)},[]);async function ne(w,Q=0,Se=!1){if(!T||!t||l||E.current.has(w))return;let _=zo(w,t,Q);if(!_)return;let p=new AbortController;E.current.set(w,p),q(w,{busy:!0,offset:Q});let j=()=>E.current.get(w)===p&&!p.signal.aborted,Z=w==="activity"?C:O[w],ue=R=>{j()&&(w==="activity"?k(W=>({...W,[V]:{...R,key:U}})):N(W=>({...W,[U]:{...W[U],[w]:R}})))};try{let R=await Go(Po,w,_,Z,p.signal,W=>{j()&&(q(w,{busy:!0,annotating:!0,offset:Q}),!Z?.rows?.length&&!s?.activity?.rows?.length&&w==="activity"&&ue(W))});if(!j())return;if(w==="identity"){if(t.match&&(R.status==="unmatched"||R.status==="ambiguous")){q(w,{done:!0,note:"联网未能唯一核实，已保留原有身份。"});return}let W={...za(t,R),checked:!0};if(t.before&&(W.before=t.before),t.match&&(!W.match||W.match.chembl!==V||ee(W.match)!==U)){for(let oe of["activity",...Ma])z(oe);K({})}n(oe=>oe.active!==d||oe.rows[d]!==t?oe:{...oe,rows:oe.rows.map((re,Ee)=>Ee===d?W:re)}),Se&&W.match&&x("身份已核对。")}else{let W=w==="activity"?A:O[w];if(!Q&&W?.rows?.length&&!R.rows.length){q(w,{done:!0,note:"本次未返回记录，已保留原有数据。"});return}ue(No(R,W,w))}q(w,{done:!0})}catch(R){j()&&q(w,{offset:Q,error:R.name==="TypeError"?"暂时无法连接数据服务，已有结果已保留。":R.message||"检索暂不可用。"})}finally{j()&&E.current.delete(w)}}(0,Ie.useEffect)(()=>{if(u)for(let w of Eo({row:t,enabled:T,busy:l,tab:f,detail:s,live:C,proteins:y[U],jobs:H}))ne(w)},[t,d,T,l,f,s,u,C,y,H]);let Ce=T&&(G("identity")||mt(t)&&!H.identity),S=!!(T&&(G("activity")||V&&!A&&!H.activity&&!v.disputed&&!s?.blockEvidence));return{enabled:T,toggle:pe,live:c,proteins:y,data:A,page:C,extra:O,jobs:H,running:G,looking:Ce,waiting:S,stop:le,reset:F,restore:fe,query:(w,Q)=>ne(w,Q,!0)}}var m=Ye(require("react"),1);var L=Ye(require("react"),1);var B=(e,a=3)=>ae(e)&&Number.isFinite(+e)?Number(e).toLocaleString("en-US",{maximumFractionDigits:a}):"—",Ka=e=>e?.replace(/\d/g,a=>"₀₁₂₃₄₅₆₇₈₉"[a])||"—",se=e=>({"Homo sapiens":"人","Mus musculus":"小鼠","Rattus norvegicus":"大鼠","Bos taurus":"牛","Oryctolagus cuniculus":"家兔","Sus scrofa":"猪","Canis lupus familiaris":"犬"})[e]||e||"未标注",ua=e=>({Unchecked:"未核实对象",Unassigned:"未分配对象",Unknown:"未知对象"})[e]||e||"未指定",xt=e=>({"SINGLE PROTEIN":"单一蛋白","PROTEIN COMPLEX":"蛋白复合物","PROTEIN FAMILY":"蛋白家族","CELL-LINE":"细胞系",ORGANISM:"生物体",TISSUE:"组织",UNCHECKED:"未核实",UNKNOWN:"未知"})[e]||e||"未标注";function ia({value:e,reason:a}){let t=["confirmed","related"].includes(e);return L.default.createElement("span",{className:"state "+e,title:a},t?L.default.createElement(ta,{size:14,strokeWidth:2.7}):L.default.createElement(de,{size:13}),Ea[e])}function D({url:e,children:a}){return e?L.default.createElement("a",{href:e,target:"_blank",rel:"noopener noreferrer"},a,L.default.createElement(ga,{size:12})):L.default.createElement(L.default.Fragment,null,a)}function Qe({value:e,label:a,text:t}){let[d,l]=(0,L.useState)(0),f=(0,L.useRef)();if((0,L.useEffect)(()=>()=>clearTimeout(f.current),[]),!ae(e))return null;async function u(n){n.stopPropagation();try{await navigator.clipboard.writeText(String(e)),l(1)}catch{let x=document.createElement("textarea");x.value=String(e),x.style.cssText="position:fixed;opacity:0;top:0",(n.target.closest("dialog")||document.body).append(x),x.select();let g=document.execCommand("copy");x.remove(),l(g?1:2)}clearTimeout(f.current),f.current=setTimeout(()=>l(0),1600)}let s=d===1?"已复制":d===2?"请手动复制":"复制"+(a||t||"");return L.default.createElement("button",{type:"button",onClick:u,className:"copy "+(d===1?"copied":"")+(t?" labeled":""),"aria-label":s,title:s},d===1?L.default.createElement(ta,{size:14}):L.default.createElement(La,{size:14}),d&&t||d===2?s:t||null)}function P({label:e,value:a,url:t,copy:d=!1}){return L.default.createElement("div",{className:"pair"},L.default.createElement("dt",null,e),L.default.createElement("dd",null,L.default.createElement(D,{url:t},ae(a)?a:"—"),d&&L.default.createElement(Qe,{value:a,label:e})))}function Wo({title:e,close:a,children:t,wide:d}){let l=(0,L.useRef)(null);return(0,L.useEffect)(()=>{let f=l.current;return f.showModal(),()=>f.close()},[]),L.default.createElement("dialog",{className:"cl-modal"+(d?" wide":""),ref:l,"aria-label":e,onCancel:f=>{f.preventDefault(),a()},onClick:f=>{if(f.target===f.currentTarget){let u=f.currentTarget.getBoundingClientRect();(f.clientX<u.left||f.clientX>u.right||f.clientY<u.top||f.clientY>u.bottom)&&a()}}},L.default.createElement("header",null,L.default.createElement("h2",null,e),L.default.createElement("button",{className:"icon","aria-label":"关闭",onClick:a},L.default.createElement(Pe,null))),L.default.createElement("div",{className:"dialog-body"},t))}function Oe({page:e,total:a,size:t,set:d}){let l=Math.ceil(a/t);return l<2?null:L.default.createElement("div",{className:"pager"},L.default.createElement("span",null,"共 ",B(a)," 条"),L.default.createElement("button",{className:"icon",disabled:!e,onClick:()=>d(e-1),"aria-label":"上一页"},L.default.createElement(Xe,null)),L.default.createElement("label",null,L.default.createElement("select",{"aria-label":"跳至第几页",value:e,onChange:f=>d(+f.target.value)},Array.from({length:l},(f,u)=>L.default.createElement("option",{key:u,value:u},u+1)))," ","/ ",l),L.default.createElement("button",{className:"icon",disabled:e>=l-1,onClick:()=>d(e+1),"aria-label":"下一页"},L.default.createElement(te,null)))}function qa({children:e}){return L.default.createElement("div",{className:"loading",role:"status"},L.default.createElement(ce,{className:"spin",size:23}),e)}function Da(e,a,t="application/octet-stream"){let d=URL.createObjectURL(new Blob([e],{type:t})),l=document.createElement("a");l.href=d,l.download=a,l.rel="noopener",document.body.append(l),l.click(),l.remove(),setTimeout(()=>URL.revokeObjectURL(d),45e3)}var _a=e=>"data:image/svg+xml;charset=utf-8,"+encodeURIComponent(e),Ba=e=>String(e??"—").replaceAll("&","&amp;").replaceAll("<","&lt;").replaceAll(">","&gt;").replaceAll('"',"&quot;");function Xo(e,a){let t=$(e),d=[["分子式",Ka(e.formula)],["分子量",B(e.mw)+" g/mol"],["CAS",e.cas],["PubChem CID",e.cid],["ChEMBL",e.chembl],["ChEBI",e.chebi]],l=a.replace("<svg ",'<svg x="32" y="135" ');return'<svg xmlns="http://www.w3.org/2000/svg" width="1020" height="555" viewBox="0 0 1020 555"><rect width="1020" height="555" fill="#f1f7ff"/><rect x="18" y="18" width="984" height="519" rx="24" fill="white"/><g font-family="Arial,Microsoft YaHei,Noto Sans CJK SC,sans-serif" fill="#17365a"><text x="55" y="84" font-size="35" font-weight="bold">'+Ba(t.slice(0,26))+'</text><text x="824" y="80" font-size="25" fill="#1c6ce5" font-weight="bold">ChemLens</text><text x="55" y="120" font-size="19">'+Ba((e.zh?e.name:e.iupac)?.slice(0,78)||"")+"</text>"+l+d.map(([f,u],s)=>'<text x="520" y="'+(169+s*43)+'" font-size="18" fill="#59718f">'+f+'</text><text x="705" y="'+(169+s*43)+'" font-size="20" font-weight="bold">'+Ba(String(u||"—").slice(0,22))+"</text>").join("")+'<path d="M55 426H956" stroke="#d8e5f6"/><text x="55" y="467" font-size="21">InChIKey　'+Ba(e.key)+'</text><text x="55" y="508" font-size="16" fill="#59718f">'+Ba(String(e.source||"").slice(0,86))+"　·　"+new Date().toISOString().slice(0,10)+"</text></g></svg>"}async function ja(e,a,t){if(t==="svg")return Da(e,a+".svg","image/svg+xml;charset=utf-8");let d=new Image;d.src=_a(e),await d.decode();let l=document.createElement("canvas");l.width=d.width*2,l.height=d.height*2;let f=l.getContext("2d");f.fillStyle="white",f.fillRect(0,0,l.width,l.height),f.drawImage(d,0,0,l.width,l.height);let u=await new Promise(s=>l.toBlob(s,"image/png"));if(!u)throw Error("无法转换 PNG，请改用 SVG。");Da(u,a+".png","image/png")}function Ko({m:e,row:a,diagram:t,saveImage:d}){return L.default.createElement(L.default.Fragment,null,L.default.createElement("div",{className:"headline"},L.default.createElement("h2",null,$(e)),L.default.createElement(ia,{value:a.status,reason:a.reason})),L.default.createElement("p",{className:"hint"},a.reason),t&&L.default.createElement("div",{className:"fullstructure"},L.default.createElement("img",{src:_a(t),alt:"二维结构"})),t&&L.default.createElement("div",{className:"tools middle"},["png","svg"].map(l=>L.default.createElement("button",{className:"btn",key:l,onClick:()=>d(l,!0)},L.default.createElement(be,null),"身份卡 ",l.toUpperCase())),L.default.createElement("button",{className:"btn",onClick:()=>d("svg",!1)},"仅结构 SVG")),L.default.createElement("dl",{className:"details"},L.default.createElement(P,{label:"英文名",value:e.name,copy:!0}),L.default.createElement(P,{label:"分子式",value:e.formula,copy:!0}),L.default.createElement(P,{label:"形态",value:e.form||"数据库登记形式"}),L.default.createElement(P,{label:"CAS",value:e.cas,copy:!0,url:e.casSource?.startsWith("https://pubchem.ncbi.nlm.nih.gov/")?e.casSource:null}),e.extraCas?.length>0&&L.default.createElement(P,{label:"其他关联编号",value:e.extraCas.join("、")+"（需复核）",url:e.extraCasSource}),L.default.createElement(P,{label:"PubChem CID",value:e.cid,url:e.cid&&da(e.cid),copy:!0}),L.default.createElement(P,{label:"ChEMBL",value:e.chembl,url:e.chembl&&J("compound",e.chembl),copy:!0}),L.default.createElement(P,{label:"ChEBI",value:e.chebi,url:e.chebi&&"https://www.ebi.ac.uk/chebi/"+e.chebi,copy:!0}),L.default.createElement(P,{label:"InChIKey",value:e.key,copy:!0}),L.default.createElement(P,{label:"SMILES",value:e.smiles,copy:!0}),L.default.createElement(P,{label:"InChI",value:e.inchi,copy:!0}),L.default.createElement(P,{label:"IUPAC",value:e.iupac,copy:!0}),L.default.createElement(P,{label:"别名",value:e.aliases?.join(" · ")}),L.default.createElement(P,{label:"数据来源",value:e.source}),e.wd&&L.default.createElement(P,{label:"中文名来源",value:"Wikidata · "+e.wd,url:"https://www.wikidata.org/wiki/"+encodeURIComponent(e.wd)})),L.default.createElement("p",{className:"hint"},"CAS 为来源数据库中的交叉引用或同义名，需结合结构核实。数据库条目不代表对手中试剂的实物鉴定。"))}function _o({r:e}){return L.default.createElement(L.default.Fragment,null,L.default.createElement("div",{className:"headline"},L.default.createElement("h2",null,ge(e)),L.default.createElement("span",{className:"tag"},ra[e.assayType]||"未分类","实验")),L.default.createElement("p",{className:"desc",lang:"en"},e.description||"暂无实验描述"),(e.validity||e.duplicate)&&L.default.createElement("p",{className:"notice"},e.validity," ",e.duplicate?"疑似重复记录":""),L.default.createElement("dl",{className:"details"},L.default.createElement(P,{label:"原始测量",value:ge(e,!0)}),L.default.createElement(P,{label:"标准化",value:ge(e)}),L.default.createElement(P,{label:"pChEMBL",value:e.pchembl}),L.default.createElement(P,{label:"受试分子",value:e.chembl,url:J("compound",e.chembl)}),L.default.createElement(P,{label:"实验编号",value:e.assay,url:e.assay&&J("assay",e.assay)}),L.default.createElement(P,{label:"测量编号",value:e.id,url:"https://www.ebi.ac.uk/chembl/api/data/activity.json?activity_id="+e.id}),L.default.createElement(P,{label:"实验对象",value:e.target,url:e.targetId&&J("target",e.targetId)}),L.default.createElement(P,{label:"对象类型",value:xt(e.targetType)}),L.default.createElement(P,{label:"靶点物种",value:e.organism}),L.default.createElement(P,{label:"实验物种",value:e.assayOrganism}),L.default.createElement(P,{label:"基因符号",value:e.gene,copy:!0}),L.default.createElement(P,{label:"UniProt",value:e.uniprot,url:e.uniprot&&"https://www.uniprot.org/uniprotkb/"+encodeURIComponent(e.uniprot)+"/entry",copy:!0}),L.default.createElement(P,{label:"细胞系",value:e.cell}),L.default.createElement(P,{label:"突变",value:e.mutation}),L.default.createElement(P,{label:"作用注释",value:e.actionType}),L.default.createElement(P,{label:"靶点映射分",value:ae(e.confidence)?e.confidence+" / 9，仅反映实验与靶点的映射可信度":"—"}),L.default.createElement(P,{label:"记录备注",value:e.comment}),L.default.createElement(P,{label:"文献",value:[e.doc,e.year].filter(Boolean).join(" · "),url:e.doc&&J("document",e.doc)}),L.default.createElement(P,{label:"PMID",value:e.pmid,url:e.pmid&&Le(e),copy:!0}),L.default.createElement(P,{label:"DOI",value:e.doi,url:e.doi&&Le({doi:e.doi}),copy:!0}),L.default.createElement(P,{label:"来源",value:e.source})))}function Fa({lookup:e,ops:a}){let t=a.filter(u=>e.jobs[u]?.busy),d=a.filter(u=>e.jobs[u]?.error||e.jobs[u]?.note),l=a.includes("binding"),f=t.map(u=>e.jobs[u].annotating?"靶点与文献":Xa[u]);return m.default.createElement(m.default.Fragment,null,t.length>0&&m.default.createElement("div",{className:"network-busy",role:"status"},m.default.createElement(ce,{className:"spin",size:16}),m.default.createElement("span",null,"正在",l?"补充":"查询",X(f).join("、"),"…"),m.default.createElement("button",{className:"link",onClick:()=>t.forEach(e.stop)},"停止")),d.length>0&&m.default.createElement("div",{className:"cl-warning",role:"status"},m.default.createElement(de,{size:15}),m.default.createElement("div",null,d.map(u=>m.default.createElement("p",{key:u},Xa[u]," · ",e.jobs[u].error||e.jobs[u].note))),e.enabled&&d.some(u=>e.jobs[u].error)&&m.default.createElement("button",{className:"link",onClick:()=>d.filter(u=>e.jobs[u].error).forEach(u=>e.query(u,e.jobs[u].offset||0))},"重试")))}function Pl({r:e,show:a}){let t=To(e),d=Wa(e);return m.default.createElement("div",{className:"protein-line"},m.default.createElement("div",{className:"protein-assay"},m.default.createElement("span",{className:"protein-type "+e.kind},Va[e.kind]),e.pdb?m.default.createElement(D,{url:nt(e.pdb)},it(e)):e.mechanismId?m.default.createElement(D,{url:ft(e.mechanismId)},e.mechanism):m.default.createElement("button",{className:"link",onClick:()=>a(e),title:"查看原始实验与文献"},it(e)," ",m.default.createElement(ye,{size:14}))),m.default.createElement("div",{className:"protein-source"},e.year&&m.default.createElement("span",null,e.year),!(e.pdb&&!e.pmid&&!e.doi||e.mechanismId&&!e.pmid&&!e.doi)&&m.default.createElement(D,{url:t.url},t.label),d.slice(1).map(l=>m.default.createElement(D,{key:l,url:Le({pmid:l})},"PMID ",l)),e.doi&&e.pmid&&m.default.createElement(D,{url:Le({doi:e.doi})},"DOI"),e.pdb?m.default.createElement(D,{url:"https://www.rcsb.org/ligand/"+e.ligand},"配体 ",e.ligand):e.mechanismId?m.default.createElement(D,{url:J("target",e.targetId)},"靶点 ",e.targetId):m.default.createElement(D,{url:J("assay",e.assay)},"ChEMBL ",e.assay)),e.paper&&m.default.createElement("div",{className:"protein-paper"},m.default.createElement(ve,{size:14,"aria-hidden":"true"}),m.default.createElement("span",null,e.journal&&m.default.createElement("strong",null,e.journal," · "),e.paper)))}function Al({g:e,show:a}){let[t,d]=(0,m.useState)(!1),l=e.rows[0],f=e.gene||e.name,u=t?e.rows:[l],s=e.rows.length-1,n=X(e.rows.map(x=>x.targetId));return m.default.createElement("article",{className:"protein-card"},m.default.createElement("div",{className:"protein-title"},m.default.createElement("div",{className:"protein-name"},m.default.createElement("h3",{title:e.name},f),e.gene&&m.default.createElement("span",null,e.name)),m.default.createElement("div",{className:"protein-id"},m.default.createElement("span",{title:e.organism},se(e.organism)),m.default.createElement(D,{url:Uo(e.uniprot)},"UniProt ",e.uniprot))),(e.variant||e.mutation)&&m.default.createElement("p",{className:"variant"},"变体 · ",[e.variant,e.mutation].filter(Boolean).join(" / ")),u.map(x=>m.default.createElement(Pl,{key:Ae(x),r:x,show:a})),s>0&&m.default.createElement("div",{className:"protein-more"},m.default.createElement("span",null,e.kinds.map(x=>Va[x]).join("、")," · ",e.rows.length," 条证据",e.citations.length>0?" · "+e.citations.length+" 篇文献":""),m.default.createElement("button",{className:"link","aria-expanded":t,onClick:()=>d(x=>!x)},t?"收起":"查看其余 "+s+" 条",t?m.default.createElement(ha,null):m.default.createElement(We,null))),t&&n.length>0&&m.default.createElement("div",{className:"protein-source"},n.map(x=>m.default.createElement(D,{url:J("target",x),key:x},"ChEMBL 靶点 ",x))))}function jo({m:e,lookup:a,show:t}){let{data:d,extra:l,enabled:f,running:u,query:s,jobs:n}=a,[x,g]=(0,m.useState)(""),[h,c]=(0,m.useState)(""),[k,y]=(0,m.useState)(""),[N,H]=(0,m.useState)(0),K=(0,m.useMemo)(()=>Ho(e.chembl,d?.rows,l,e.key),[e.chembl,e.key,d,l.binding,l.mechanisms,l.structures]),E=(0,m.useMemo)(()=>pt(K),[K]),T=X(E.map(S=>S.organism)).sort((S,w)=>+(w==="Homo sapiens")-+(S==="Homo sapiens")||S.localeCompare(w,"en")),v=pt(K,{q:x,kind:h,organism:k}),V=X(K.flatMap(ct)),U=8,C=Math.max(0,Math.min(N,Math.ceil(v.length/U)-1)),A=Ma.filter(S=>S==="structures"?e.key:e.chembl),O=A.some(u),q=f&&(O||A.some(S=>!n[S]&&!a.proteins[e.key]?.[S])),G=!!(h||k||x),z=()=>{H(0),y(""),c(""),g("")},F=A.filter(S=>l[S]),le=F.some(S=>l[S].partial||l[S].metadataPartial),pe=F.some(S=>!l[S].fromCache)||!!a.page,fe=F.some(S=>l[S].fromCache||l[S].supplemented)||!a.page&&!!d,ne=pe?fe?"本地与联网":"联网结果":"本地快照",Ce=a.proteins[e.key]?.binding;return m.default.createElement("div",{className:"protein-view"},m.default.createElement("div",{className:"coverage"},m.default.createElement("div",null,m.default.createElement(De,null),m.default.createElement("span",null,K.length?ne+" · ":"",e.chembl?"ChEMBL · ":"","PDBe · UniProt"),(le||d?.partial)&&m.default.createElement("span",{className:"tag"},"部分记录")),f&&!q&&m.default.createElement("div",{className:"tools"},Ce?.nextOffset!=null&&m.default.createElement("button",{className:"link",onClick:()=>s("binding",Ce.nextOffset)},m.default.createElement(we,null),"更多实验"),m.default.createElement("button",{className:"link",onClick:()=>A.forEach(S=>s(S))},m.default.createElement(ka,null),"刷新"))),m.default.createElement(Fa,{lookup:a,ops:Ma}),K.length>0?m.default.createElement("div",null,m.default.createElement("div",{className:"protein-summary"},m.default.createElement("div",null,m.default.createElement(oa,null),m.default.createElement("b",null,B(E.length)),m.default.createElement("span",null,"蛋白条目")),m.default.createElement("div",null,m.default.createElement(Ca,null),m.default.createElement("b",null,B(K.length)),m.default.createElement("span",null,"证据")),m.default.createElement("div",null,m.default.createElement(ve,null),m.default.createElement("b",null,B(V.length)),m.default.createElement("span",null,"文献记录"))),m.default.createElement("div",{className:"protein-filters"},m.default.createElement("div",{className:"search"},m.default.createElement(ie,null),m.default.createElement("input",{"aria-label":"搜索互作蛋白",placeholder:"基因、蛋白、编号或文献",value:x,onChange:S=>{g(S.target.value),H(0)}})),m.default.createElement("select",{"aria-label":"互作证据类型",value:h,onChange:S=>{c(S.target.value),H(0)}},m.default.createElement("option",{value:""},"全部证据"),Object.entries(Va).filter(([S])=>K.some(w=>w.kind===S)).map(([S,w])=>m.default.createElement("option",{key:S,value:S},w))),m.default.createElement("select",{"aria-label":"蛋白物种",value:k,onChange:S=>{y(S.target.value),H(0)}},m.default.createElement("option",{value:""},"全部物种"),T.map(S=>m.default.createElement("option",{key:S,value:S},se(S),se(S)!==S?" · "+S:"")))),G&&m.default.createElement("div",{className:"protein-more"},m.default.createElement("span",null,"符合条件的蛋白条目 ",v.length," / ",E.length),m.default.createElement("button",{className:"link",onClick:z},"清空筛选")),m.default.createElement("p",{className:"protein-caption"},"按 UniProt、物种及变体分组。结构接触、亲和力与抑制测量分列，IC₅₀ 不能单独证明直接结合。"),v.length?v.slice(C*U,C*U+U).map(S=>m.default.createElement(Al,{key:S.key+"|"+h,g:S,show:t})):m.default.createElement("p",{className:"hint"},"没有匹配当前筛选的记录。"),m.default.createElement(Oe,{page:C,total:v.length,size:U,set:H})):q||a.looking||a.waiting?m.default.createElement("div",{className:"loading-rows","aria-label":"正在收集互作证据"},m.default.createElement("i",null),m.default.createElement("i",null),m.default.createElement("i",null)):m.default.createElement("div",{className:"empty"},m.default.createElement(oa,null),m.default.createElement("h3",null,A.some(S=>n[S]?.error)?"暂未取回可核实的蛋白证据":"当前证据中没有符合条件的互作蛋白"),m.default.createElement("p",null,"仅列出有结构接触、直接互作注释或明确归属的单蛋白测量。没有收录不代表不存在互作。")),m.default.createElement("details",{className:"protein-method"},m.default.createElement("summary",null,"查看来源、覆盖范围与收录标准"),m.default.createElement("p",null,"PDBe 只收录完整 InChIKey 一致、有接触链及 UniProt 编号的结构。结构中的接触不等于生理作用。"),m.default.createElement("p",null,"ChEMBL 只采用标为直接互作的单蛋白机制注释，或实验类型 B、靶点归属评分 9、有效精确值的 Kd、Ki 和 IC₅₀ 记录。去除疑似重复、阴性和异常测量。评分描述靶点归属，不代表作用强度。"),m.default.createElement("p",null,"在已加载的 ",B(d?.rows?.length||0)," ","条活性记录之外独立检索互作证据。同一测量按编号去重。来源未提供论文时可查数据库原始条目。"),F.map(S=>m.default.createElement("p",{key:S},Xa[S]," · ",l[S].fromCache?"本地":"联网"," · ",l[S].date?.slice(0,10),S==="binding"?" · 已查 "+B(l[S].read??l[S].rows.length)+" / "+B(l[S].total)+" 条结合实验测量":""," ",l[S].note||"")),m.default.createElement("div",{className:"protein-source"},m.default.createElement(D,{url:"https://www.ebi.ac.uk/pdbe/"},"PDBe"),m.default.createElement(D,{url:"https://www.uniprot.org/"},"UniProt"),e.chembl&&m.default.createElement(D,{url:J("compound",e.chembl)},"ChEMBL ",e.chembl))))}var Zo=`.cl-app .auto-net {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 5px 10px;
  flex-wrap: wrap;
  margin-top: 14px;
  color: var(--muted);
  font-size: 11.5px;
  grid-column: 1/-1;
}
.cl-app .auto-net button {
  font-size: 12.5px;
  color: var(--blue);
  padding: 2px 0;
}
.cl-app .auto-net button[aria-checked='false'] {
  color: var(--sub);
}
.cl-app .auto-net i {
  display: block;
  background: #90a3bd;
  position: relative;
  width: 27px;
  height: 16px;
  border-radius: 10px;
}
.cl-app .auto-net i:after {
  content: '';
  position: absolute;
  left: 2px;
  top: 2px;
  width: 12px;
  height: 12px;
  border-radius: 50%;
  background: white;
  box-shadow: 0 1px 3px #00488945;
}
.cl-app .auto-net button[aria-checked='true'] i {
  background: #2277ee;
}
.cl-app .auto-net button[aria-checked='true'] i:after {
  left: 13px;
}
.cl-app .auto-net + button.primary {
  margin-top: 10px;
}
.cl-app .network-busy,
.cl-app .cl-warning {
  background: #f1f7ff;
  display: flex;
  gap: 9px;
  align-items: center;
  padding: 9px 12px;
  border-radius: 10px;
  color: #235998;
  margin: 0 0 12px;
  font-size: 12.5px;
  overflow-wrap: anywhere;
}
.cl-app .network-busy button,
.cl-app .cl-warning button {
  margin-left: auto;
  flex: none;
}
.cl-app .cl-warning {
  background: #fff8eb;
  color: #845215;
}
.cl-app .cl-warning p {
  font-size: 12px;
  color: inherit;
}
.cl-app .network-busy > svg,
.cl-app .cl-warning > svg {
  flex: none;
}
.cl-app .top .network-busy,
.cl-app .top .cl-warning {
  margin-top: 10px;
}
.cl-app .loading-rows {
  border: 1px solid var(--line);
  padding: 22px 18px;
  border-radius: 12px;
  display: grid;
  gap: 16px;
  margin-bottom: 8px;
}
.cl-app .loading-rows i {
  height: 13px;
  border-radius: 5px;
  background: linear-gradient(95deg, #e8f1ff, #f3f8ff, #e8f1ff);
  background-size: 200% 100%;
  animation: cl-shimmer 1.5s infinite;
}
.cl-app .loading-rows i:first-child {
  width: 54%;
}
.cl-app .loading-rows i:last-child {
  width: 73%;
}
@keyframes cl-shimmer {
  from {
    background-position: 100% 0;
  }
  to {
    background-position: -100% 0;
  }
}
@media (prefers-reduced-motion: reduce) {
  .cl-app .loading-rows i {
    animation: none;
  }
}
.cl-app .search-progress {
  text-align: center;
  padding: 22px;
}
.cl-app .search-progress .loading {
  min-height: 90px;
  padding: 18px;
}
.cl-app .lower {
  container: evidence / inline-size;
}
.cl-app .viewtabs {
  flex-wrap: nowrap;
  gap: clamp(5px, 2.3cqw, 32px);
}
.cl-app .viewtabs button {
  white-space: nowrap;
}
.cl-app .protein-view {
  font-size: 13px;
  overflow-wrap: anywhere;
}
.cl-app .protein-summary {
  display: grid;
  grid-template-columns: repeat(3, minmax(0, 1fr));
  background: linear-gradient(105deg, #f2f8ff 0%, #f4f9ff 40%, #effaf9 100%);
  border: 1px solid #dcebf9;
  border-radius: 12px;
  padding: 14px 0;
}
.cl-app .protein-summary > div {
  display: flex;
  justify-content: center;
  align-items: center;
  gap: 8px;
  color: var(--sub);
  font-size: 12px;
}
.cl-app .protein-summary > div + div {
  border-left: 1px solid #dae7f4;
}
.cl-app .protein-summary b {
  font-size: 22px;
  color: var(--ink);
  font-weight: 690;
  line-height: 1.3;
}
.cl-app .protein-summary svg {
  width: 19px;
  height: 19px;
  color: #307beb;
}
.cl-app .protein-summary > div:nth-child(2) svg {
  color: #7764cf;
}
.cl-app .protein-summary > div:nth-child(3) svg {
  color: #0d9a8f;
}
.cl-app .protein-filters {
  display: grid;
  grid-template-columns: minmax(0, 1.6fr) minmax(0, 0.84fr) minmax(0, 1fr);
  gap: 8px;
  margin: 14px 0 8px;
}
.cl-app .protein-filters :is(select, .search) {
  height: 35px;
  font-size: 12.5px;
}
.cl-app .protein-filters select {
  text-overflow: ellipsis;
}
.cl-app .protein-filters svg {
  width: 16px;
  height: 16px;
}
.cl-app .protein-caption {
  font-size: 12px;
  color: var(--sub);
  line-height: 1.65;
  margin: 10px 0;
}
.cl-app .protein-card {
  background: #fff;
  border-radius: 12px;
  border: 1px solid var(--line);
  margin-bottom: 10px;
  padding: 13px 15px;
  min-width: 0;
}
.cl-app .protein-card:hover {
  border-color: #b9d6f7;
}
.cl-app .protein-title,
.cl-app .protein-name,
.cl-app .protein-id,
.cl-app .protein-line,
.cl-app .protein-source,
.cl-app .protein-more,
.cl-app .protein-assay {
  display: flex;
  align-items: center;
  gap: 6px 10px;
  flex-wrap: wrap;
  min-width: 0;
}
.cl-app .protein-title,
.cl-app .protein-line,
.cl-app .protein-more {
  justify-content: space-between;
}
.cl-app .protein-name {
  flex: 1 1 230px;
  font-size: 13px;
  color: var(--sub);
  gap: 3px 9px;
}
.cl-app .protein-name h3 {
  font-size: 15px;
  font-weight: 680;
  line-height: 1.45;
  display: block;
  color: var(--ink);
}
.cl-app .protein-id {
  color: var(--sub);
  font-size: 12px;
}
.cl-app .protein-id > span {
  background: #f2f6fc;
  padding: 1px 7px;
  border-radius: 6px;
  max-width: 240px;
}
.cl-app .protein-line {
  margin-top: 10px;
  padding-top: 10px;
  border-top: 1px dashed #e1eaf6;
  gap: 7px 15px;
}
.cl-app .protein-assay {
  flex: 1 1 auto;
  font-size: 12.5px;
}
.cl-app .protein-assay button.link {
  font-size: 13px;
  text-align: left;
  padding: 0;
  font-weight: 600;
}
.cl-app .protein-card a {
  min-width: 0;
  display: inline;
  line-height: 1.55;
  white-space: normal;
  overflow-wrap: anywhere;
  word-break: break-word;
}
.cl-app .protein-card a svg,
.cl-app .protein-method a svg {
  margin-left: 3px;
  display: inline-block;
  vertical-align: -1px;
  width: 11px;
  height: 11px;
}
.cl-app .protein-source {
  font-size: 12px;
  color: #5b7193;
  gap: 5px 11px;
}
.cl-app .protein-paper {
  display: flex;
  align-items: flex-start;
  gap: 7px;
  flex: 1 0 100%;
  min-width: 0;
  color: var(--sub);
  font-size: 12.5px;
  line-height: 1.55;
  overflow-wrap: anywhere;
}
.cl-app .protein-paper svg {
  margin-top: 3px;
  flex: none;
  color: var(--muted);
}
.cl-app .protein-paper span {
  min-width: 0;
}
.cl-app .protein-paper strong {
  font-weight: 600;
}
.cl-app .protein-type {
  display: inline-flex;
  align-items: center;
  white-space: nowrap;
  border-radius: 6px;
  padding: 3px 7px;
  background: #e9f3ff;
  color: #1b5cb4;
  font-weight: 600;
  font-size: 11.5px;
}
.cl-app .protein-type.mechanism {
  color: #623db0;
  background: #f3eeff;
}
.cl-app .protein-type.structure {
  color: #05786b;
  background: #e3f8f3;
}
.cl-app .protein-type.inhibition {
  color: #90501c;
  background: #fff3df;
}
.cl-app .protein-more {
  margin: 9px 0 1px;
  color: var(--muted);
  font-size: 12px;
}
.cl-app .protein-more .link {
  font-size: 12px;
  padding: 2px 0;
}
.cl-app .variant {
  color: #7952bd;
  font-size: 12px;
  margin-top: 5px;
}
.cl-app .protein-method {
  font-size: 12px;
  color: var(--sub);
  margin: 12px 0 2px;
  line-height: 1.7;
}
.cl-app .protein-method summary {
  cursor: pointer;
  color: var(--blue);
  padding: 6px 0;
}
.cl-app .protein-method p {
  margin-bottom: 6px;
  line-height: 1.7;
  font-size: 12px;
}
@container cl (max-width:860px) {
  .cl-app .entry .auto-net {
    order: 1;
    margin: 0;
    justify-content: flex-start;
    gap: 10px;
  }
  .cl-app .auto-net + button.primary {
    margin: 0;
  }
}
@container evidence (max-width:580px) {
  .cl-app .viewtabs {
    justify-content: space-between;
    gap: 0;
    min-height: 46px;
  }
  .cl-app .viewtabs button {
    padding: 12px 2px;
    font-size: 13px;
    gap: 4px;
  }
  .cl-app .viewtabs button svg {
    display: none;
  }
  .cl-app .protein-filters {
    grid-template-columns: minmax(0, 1fr) minmax(0, 1fr);
  }
  .cl-app .protein-filters .search {
    grid-column: 1/-1;
  }
  .cl-app .protein-card {
    padding: 12px;
  }
  .cl-app .protein-name {
    flex-basis: 100%;
  }
  .cl-app .protein-summary > div {
    gap: 5px;
  }
}
@container evidence (max-width:420px) {
  .cl-app .protein-summary b {
    font-size: 19px;
  }
  .cl-app .protein-summary svg {
    display: none;
  }
  .cl-app .protein-summary > div {
    gap: 3px;
    font-size: 11.5px;
    flex-direction: column;
  }
  .cl-app .protein-summary {
    padding: 10px 0;
  }
  .cl-app .viewtabs button .long-label {
    display: none;
  }
  .cl-app .viewtabs button {
    font-size: 12.5px;
    padding: 13px 0;
  }
  .cl-app .protein-id > span {
    max-width: 100%;
  }
}
@container evidence (max-width:285px) {
  .cl-app .viewtabs button {
    font-size: 11.5px;
  }
}
@container evidence (max-width:245px) {
  .cl-app .viewtabs {
    flex-wrap: wrap;
    justify-content: flex-start;
    column-gap: 12px;
  }
}
`;var r=Ye(require("react"),1);function ht({entries:e,count:a,center:t="测量记录",choose:d,unit:l="条"}){let[f,u]=(0,r.useState)(null),s=0,n=e.find(x=>x.key===f);return r.default.createElement("div",{className:"ringGroup"},r.default.createElement("div",{className:"ring"},r.default.createElement("svg",{viewBox:"0 0 120 120",role:"group","aria-label":t+"分布"},r.default.createElement("circle",{cx:"60",cy:"60",r:"49",stroke:"#ebf3ff",strokeWidth:"13",fill:"none"}),e.map(({key:x,label:g,n:h,color:c})=>{let k=h/a,y=s;s+=k;let N=Math.max(.09,k*100-(e.length===1?0:Math.min(.85,k*25)));return r.default.createElement("circle",{key:x,cx:"60",cy:"60",r:"49",fill:"none",pathLength:"100",stroke:c,strokeWidth:f===x?16:13,strokeDasharray:N+" "+(100-N),strokeDashoffset:-100*y,transform:"rotate(-90 60 60)",role:"button","aria-label":g+" "+h+l,onClick:()=>d(x),onMouseEnter:()=>u(x),onMouseLeave:()=>u(null)},r.default.createElement("title",null,g," · ",h," ",l))})),r.default.createElement("button",{title:"查看对应记录",onClick:()=>d(f||"")},r.default.createElement("b",null,B(n?.n??a)),r.default.createElement("span",null,n?.label||t))),r.default.createElement("div",{className:"ringLegend"},e.map(({key:x,n:g,label:h,color:c})=>r.default.createElement("button",{key:x,onClick:()=>d(x),onMouseEnter:()=>u(x),onMouseLeave:()=>u(null),onFocus:()=>u(x),onBlur:()=>u(null)},r.default.createElement("i",{style:{background:c}}),r.default.createElement("span",null,h),r.default.createElement("b",null,B(g)),r.default.createElement("small",null,(100*g/a).toFixed(1),"%")))))}function Ro({rows:e,go:a,show:t,choose:d}){let[l,f]=(0,r.useState)("standardType"),u=Mo(e),s=sa(e,x=>x[l]).slice(0,5),n=sa(e,x=>x.assayType||"U").map(([x,g])=>({key:x,label:ra[x]||x,n:g.length,color:Je[x]||Je.U}));return r.default.createElement(r.default.Fragment,null,r.default.createElement("div",{className:"overview-grid"},r.default.createElement("section",null,r.default.createElement("div",{className:"section-head"},r.default.createElement("h3",null,"实验类型"),r.default.createElement("span",null,"按测量条数")),r.default.createElement(ht,{entries:n,count:e.length,choose:x=>a({assayType:x})})),r.default.createElement("section",null,r.default.createElement("div",{className:"section-head"},r.default.createElement("h3",null,l==="standardType"?"常见指标":"靶点物种"),r.default.createElement("div",{className:"segments tiny"},r.default.createElement("button",{className:l==="standardType"?"on":"",onClick:()=>f("standardType")},"指标"),r.default.createElement("button",{className:l==="organism"?"on":"",onClick:()=>f("organism")},"物种"))),r.default.createElement("div",{className:"bars"},s.map(([x,g],h)=>r.default.createElement("button",{key:x,onClick:()=>a({[l]:x}),title:x+" · "+g.length+" 条，点击筛选"},r.default.createElement("span",null,l==="organism"?se(x):x),r.default.createElement("i",null,r.default.createElement("b",{style:{width:100*g.length/s[0][1].length+"%",opacity:1-h*.08}})),r.default.createElement("strong",null,B(g.length)))),!s.length&&r.default.createElement("p",{className:"muted"},"缺少物种注释")))),r.default.createElement("div",{className:"overview-links"},r.default.createElement("button",{onClick:()=>a({})},r.default.createElement(_e,null),r.default.createElement("span",null,"实验编号"),r.default.createElement("b",null,B(u.assays)),r.default.createElement(te,null)),r.default.createElement("button",{onClick:d},r.default.createElement(Ze,null),r.default.createElement("span",null,"靶点与模型"),r.default.createElement("b",null,B(u.targets)),r.default.createElement(te,null)),r.default.createElement("button",{onClick:()=>a({view:"refs"})},r.default.createElement(ve,null),r.default.createElement("span",null,"文献记录"),r.default.createElement("b",null,B(u.docs)),r.default.createElement(te,null))),r.default.createElement("div",{className:"section-head soft-top"},r.default.createElement("h3",null,"实验记录"),r.default.createElement("button",{className:"link",onClick:()=>a({})},"查看全部 ",B(e.length)," 条 ",r.default.createElement(aa,null))),r.default.createElement(Jo,{rows:e.slice(0,4),show:t}))}function Jo({rows:e,show:a}){return r.default.createElement("div",{className:"scroll-table"},r.default.createElement("table",{className:"measurements"},r.default.createElement("thead",null,r.default.createElement("tr",null,r.default.createElement("th",null,"靶点或模型"),r.default.createElement("th",null,"物种"),r.default.createElement("th",null,"实验"),r.default.createElement("th",null,"标准化测量"),r.default.createElement("th",null,"文献"),r.default.createElement("th",{"aria-label":"查看"}))),r.default.createElement("tbody",null,e.map(t=>r.default.createElement("tr",{key:t.id,onClick:()=>a(t)},r.default.createElement("td",null,r.default.createElement("button",{title:t.target,className:"link one"},t.gene||ua(t.target)),r.default.createElement("small",null,t.gene?t.target:t.targetId||"—")),r.default.createElement("td",{title:t.organism},se(t.organism)),r.default.createElement("td",null,r.default.createElement("span",{className:"assay"},r.default.createElement("i",{style:{background:Je[t.assayType]||Je.U}}),ra[t.assayType]||t.assayType||"—")),r.default.createElement("td",null,r.default.createElement("strong",null,ge(t)),(t.validity||t.duplicate)&&r.default.createElement("small",{className:"caution"},t.duplicate?"疑似重复":"有质量标记")),r.default.createElement("td",null,t.year||"—",t.pmid&&r.default.createElement("small",null,"PMID ",t.pmid)),r.default.createElement("td",null,r.default.createElement(te,{size:15})))))))}function Bl({rows:e,go:a}){let[t,d]=(0,r.useState)(0),l=sa(e,f=>f.doc||f.pmid||f.doi);return r.default.createElement(r.default.Fragment,null,r.default.createElement("p",{className:"hint"},"以文献编号分组，同一篇文献可含多个实验。共 ",l.length," 项。"),l.slice(t*8,t*8+8).map(([f,u])=>{let s=u[0];return r.default.createElement("div",{className:"doc",key:f},r.default.createElement(ve,null),r.default.createElement("div",null,r.default.createElement(D,{url:Le(s)},s.pmid?"PMID "+s.pmid:s.doi||f),r.default.createElement("small",null,[s.year,s.doc,X(u.map(n=>n.standardType)).slice(0,5).join("、")].filter(Boolean).join(" · "))),r.default.createElement("button",{className:"link",onClick:()=>a({q:f})},u.length," 条",r.default.createElement(te,null)))}),r.default.createElement(Oe,{page:t,set:d,size:8,total:l.length}))}function Qo({m:e,calc:a}){let t=[["分子量","mw","g/mol"],["精确质量","mass","Da"],["脂溶性","logp",""],["拓扑极性表面积","tpsa","Å²"],["氢键供体","hbd",""],["氢键受体","hba",""],["可旋转键","rot",""],["重原子","heavy",""],["环数","rings",""],["形式电荷","charge",""]],d=[["mw",500,"分子量"],["logp",5,"LogP"],["hbd",5,"氢键供体"],["hba",10,"氢键受体"]];return r.default.createElement("div",{className:"properties"},r.default.createElement("h3",null,"结构描述符"),r.default.createElement("p",{className:"hint"},"来源值与本地 RDKit 计算分列。XLogP 与 Crippen cLogP 使用不同算法。"),r.default.createElement("div",{className:"scroll-table"},r.default.createElement("table",null,r.default.createElement("thead",null,r.default.createElement("tr",null,r.default.createElement("th",null,"理化性质"),r.default.createElement("th",null,"数据库值"),r.default.createElement("th",null,"本地计算"),r.default.createElement("th",null,"单位"))),r.default.createElement("tbody",null,t.map(([l,f,u])=>r.default.createElement("tr",{key:f},r.default.createElement("td",null,l),r.default.createElement("td",null,f==="logp"&&ae(e[f])?"XLogP ":"",B(e[f],f==="mass"?7:3)),r.default.createElement("td",null,f==="logp"&&ae(a?.[f])?"cLogP ":"",B(a?.[f],f==="mass"?7:3)),r.default.createElement("td",null,u||"—")))))),r.default.createElement("h3",null,"五规则参考"),r.default.createElement("p",{className:"hint"},"按本地 RDKit 值标示四项上限。仅作理化性质参考，不能判断疗效、毒性或实际溶解度。"),r.default.createElement("div",{className:"rules"},d.map(([l,f,u])=>{let s=a?.[l],n=ae(s);return r.default.createElement("div",{key:l},r.default.createElement("div",null,r.default.createElement("span",null,u),r.default.createElement("b",null,B(s)," ",r.default.createElement("small",null,"/ ",f))),r.default.createElement("div",{className:"meter"},r.default.createElement("i",{style:{width:(n?Math.min(Math.max(s/f,0),1.23)*80:0)+"%",background:s>f?"#e58d29":void 0}})))})),r.default.createElement("p",{className:"hint"},e.source," ",a&&" · "+a.source),a?.unspecified>0&&r.default.createElement("p",{className:"notice"},"结构含 ",a.unspecified," 个未指定的立体中心，请核对具体异构体。"))}function Dl({rows:e,show:a}){let t=e.map(h=>[h,Aa(h)]).filter(h=>h[1]!==null),[d,l]=(0,r.useState)(null);if(!t.length)return r.default.createElement("p",{className:"hint"},"此筛选下没有可绘制的精确浓度。范围值、质量标记与非浓度单位仍保留在下表。");let f=t.map(h=>Math.log10(h[1])),u=Math.floor(Math.min(...f)),s=Math.max(u+1,Math.ceil(Math.max(...f))),n=h=>(h-u)/(s-u),x=t.find(h=>h[0].id===d),g=Array(36).fill(0);return r.default.createElement("div",{className:"distribution"},r.default.createElement("div",{className:"section-head"},r.default.createElement("h3",null,"浓度分布"),r.default.createElement("span",null,"nM · 对数轴 · ",t.length," 条精确值")),r.default.createElement("div",{className:"plot"},Array.from({length:s-u+1},(h,c)=>c).filter(h=>h%Math.max(1,Math.ceil((s-u)/5))===0).map(h=>r.default.createElement("i",{key:h,style:{left:100*n(u+h)+"%"}},r.default.createElement("span",null,"10",r.default.createElement("sup",null,u+h)))),t.map(([h,c],k)=>{let y=n(f[k]),N=Math.round(y*35),H=g[N]++%7;return r.default.createElement("button",{key:h.id,"aria-label":h.target+" "+ge(h),title:h.target+" · "+ge(h),onMouseEnter:()=>l(h.id),onFocus:()=>l(h.id),onClick:()=>a(h),style:{left:100*y+"%",bottom:8+12*H+"px",background:Je[h.assayType]||Je.U}})})),r.default.createElement("p",{className:"hint"},x?ua(x[0].target)+" · "+ge(x[0])+" · "+x[0].assay:"点选圆点查看实验。纵向错位仅为减少重叠，不能跨体系比较效力。"))}function Yo({rows:e,filter:a,setFilter:t,show:d,go:l}){let[f,u]=(0,r.useState)(0);(0,r.useEffect)(()=>u(0),[a,e]);let s=(0,r.useMemo)(()=>Bo(e,a),[e,a]),n=(h,c)=>t(k=>({...k,[h]:c})),x=[["standardType","全部指标"],["assayType","全部实验"],["organism","全部物种"]],g=e.find(h=>h.targetId===a.targetId&&a.targetId);return r.default.createElement(r.default.Fragment,null,r.default.createElement("div",{className:"section-head"},r.default.createElement("h3",null,a.view==="refs"?"来源文献":"活性明细"," ",r.default.createElement("small",null,"已筛选 ",B(s.length)," / ",B(e.length)," 条")),r.default.createElement("div",{className:"segments tiny"},r.default.createElement("button",{className:a.view!=="refs"?"on":"",onClick:()=>n("view","")},"记录"),r.default.createElement("button",{className:a.view==="refs"?"on":"",onClick:()=>n("view","refs")},"文献"))),r.default.createElement("div",{className:"filter-row"},r.default.createElement("label",{className:"search"},r.default.createElement(ie,null),r.default.createElement("input",{"aria-label":"筛选靶点或文献",type:"search",placeholder:"靶点、基因、PMID…",value:a.q||"",onChange:h=>n("q",h.target.value)})),x.map(([h,c])=>r.default.createElement("select",{key:h,"aria-label":c,value:a[h]||"",onChange:k=>n(h,k.target.value)},r.default.createElement("option",{value:""},c),sa(e,k=>k[h]).map(([k,y])=>r.default.createElement("option",{key:k,value:k},h==="assayType"?ra[k]||k:h==="organism"?se(k):k," (",y.length,")")))),r.default.createElement("button",{className:"icon",onClick:()=>t({}),"aria-label":"清空筛选",title:"清空筛选"},r.default.createElement(He,null))),g&&r.default.createElement("button",{className:"pill",onClick:()=>n("targetId","")},g.target," · ",g.targetId," ×"),s.length?a.view==="refs"?r.default.createElement(Bl,{key:JSON.stringify(a),rows:s,go:l}):r.default.createElement(r.default.Fragment,null,a.standardType&&r.default.createElement(Dl,{rows:s,show:d}),r.default.createElement("p",{className:"hint"},"选择单个指标可查看浓度分布。点击任意行查看原始数值、实验条件和文献。"),r.default.createElement(Jo,{rows:s.slice(f*10,f*10+10),show:d}),r.default.createElement(Oe,{page:f,set:u,total:s.length,size:10})):r.default.createElement("p",{className:"empty"},"没有符合当前筛选条件的记录。",r.default.createElement("button",{className:"link",onClick:()=>t({})},"清空筛选")))}function $o({rows:e,m:a,go:t,source:d}){let l=r.default.useRef(),[f,u]=(0,r.useState)(!1),[s,n]=(0,r.useState)(!1);(0,r.useEffect)(()=>{if(!f)return;function C(A){A.key==="Escape"&&u(!1)}return window.addEventListener("keydown",C),()=>window.removeEventListener("keydown",C)},[f]);function x(C){let A=l.current.cloneNode(!0);A.setAttribute("width",1080),A.setAttribute("height",543),A.setAttribute("viewBox","0 -27 720 362"),A.setAttribute("font-family","Arial, Microsoft YaHei, Noto Sans CJK SC, sans-serif");let O=(q,G,z)=>{let F=document.createElementNS("http://www.w3.org/2000/svg",q);return Object.entries(G).forEach(([le,pe])=>F.setAttribute(le,pe)),z&&(F.textContent=z),A.appendChild(F),F};A.prepend(O("rect",{x:0,y:-27,width:720,height:362,fill:"#f6faff"})),O("text",{x:16,y:-6,"font-size":14,fill:"#173459"},$(a).slice(0,25)+" · 靶点与模型　"+(y+1)+" / "+Math.ceil(E.length/8)+" 页"),O("text",{x:16,y:324,"font-size":11,fill:"#526d90"},d+"　·　"+a.chembl+"　·　展示已载入的实验关联，连线不代表直接结合。"),A.querySelectorAll("g").forEach(q=>{let G=q.classList.contains("active");q.setAttribute("fill","#24456b");let z=q.querySelector("path"),F=q.querySelector("rect");z.setAttribute("stroke",G?"#3985f7":"#adc8ec"),z.setAttribute("fill","none"),F.setAttribute("stroke",G?"#3985f7":"#cfdef4"),F.setAttribute("fill",G?"#e8f3ff":"white")}),ja(new XMLSerializer().serializeToString(A),"ChemLens-"+a.chembl+"-靶点与模型-"+(y+1),C).catch(()=>n(!0))}let[g,h]=(0,r.useState)(""),[c,k]=(0,r.useState)(!1),[y,N]=(0,r.useState)(0),[H,K]=(0,r.useState)(null),E=(0,r.useMemo)(()=>Ao(e).filter(C=>(!c||C.type==="SINGLE PROTEIN")&&[C.id,C.name,C.gene,C.organism,C.uniprot].join(" ").toLowerCase().includes(g.trim().toLowerCase())).sort((C,A)=>+(A.type==="SINGLE PROTEIN")-+(C.type==="SINGLE PROTEIN")||A.count-C.count),[e,c,g]),T=E.slice(y*8,y*8+8),v=T.find(C=>C.id===H)||T[0],V=X(E.filter(C=>C.type==="SINGLE PROTEIN"&&C.gene).map(C=>C.gene)),U=X(E.filter(C=>C.type==="SINGLE PROTEIN"&&C.gene).map(C=>C.organism));return r.default.createElement(r.default.Fragment,null,r.default.createElement("div",{className:"section-head"},r.default.createElement("h3",null,"靶点与模型 ",r.default.createElement("small",null,E.length," 项")),r.default.createElement("div",{className:"segments tiny"},r.default.createElement("button",{className:c?"":"on",onClick:()=>{k(!1),N(0)}},"全部"),r.default.createElement("button",{className:c?"on":"",onClick:()=>{k(!0),N(0)}},"单一蛋白"))),r.default.createElement("div",{className:"filter-row"},r.default.createElement("label",{className:"search"},r.default.createElement(ie,null),r.default.createElement("input",{type:"search",placeholder:"名称、基因、物种、UniProt 编号","aria-label":"查找靶点",value:g,onChange:C=>{h(C.target.value),N(0)}})),V.length>0&&U.length===1&&r.default.createElement(Qe,{value:V.join(`
`),text:"复制 "+se(U[0])+"基因名"})),v?r.default.createElement(r.default.Fragment,null,r.default.createElement("div",{className:"network"+(f?" expanded":"")},r.default.createElement("div",{className:"map-tools"},s&&r.default.createElement("span",null,"导出失败，请重试"),r.default.createElement("button",{className:"link",onClick:()=>u(!f)},r.default.createElement(je,null),f?"退出放大":"放大图谱"),r.default.createElement("button",{className:"link",onClick:()=>x("png")},"保存 PNG"),r.default.createElement("button",{className:"link",onClick:()=>x("svg")},"保存 SVG")),r.default.createElement("svg",{ref:l,viewBox:"0 0 720 306",role:"group","aria-label":"靶点与实验模型关系图"},T.map((C,A)=>{let O=A%2?1:-1,q=360+O*228,G=44+Math.floor(A/2)*73,z=v===C,F=C.gene||ua(C.name);return r.default.createElement("g",{role:"button",tabIndex:"0","aria-label":F+" "+C.count+" 条",key:C.id,className:z?"active":"",onClick:()=>K(C.id),onKeyDown:le=>{["Enter"," "].includes(le.key)&&(le.preventDefault(),K(C.id))}},r.default.createElement("title",null,F+" · "+se(C.organism)+" · "+C.count+" 条"),r.default.createElement("path",{d:"M360 153 C"+(360+O*102)+" 153 "+(360+O*76)+" "+G+" "+(q-O*97)+" "+G,strokeWidth:z?3:1.7}),r.default.createElement("rect",{x:q-106,y:G-28,width:"212",height:"56",rx:"12"}),r.default.createElement("text",{x:q-91,y:G-4,fontSize:"14.5",fontWeight:"650"},F.length>22?F.slice(0,21)+"…":F),r.default.createElement("text",{x:q-91,y:G+16,fontSize:"12.5"},se(C.organism).length>16?se(C.organism).slice(0,15)+"…":se(C.organism)," ","· ",C.count," 条"))}),r.default.createElement("circle",{cx:"360",cy:"153",r:"67",fill:"#e0edff"}),r.default.createElement("circle",{cx:"360",cy:"153",r:"58",fill:"#236ee1"}),r.default.createElement("text",{x:"360",y:"152",fill:"white",textAnchor:"middle",fontWeight:"700",fontSize:"16"},$(a).slice(0,9)),r.default.createElement("text",{x:"360",y:"174",fill:"white",textAnchor:"middle",fontSize:"12"},a.chembl)),r.default.createElement("div",{className:"mobile-targets"},T.map(C=>r.default.createElement("button",{className:v===C?"on":"",key:C.id,onClick:()=>K(C.id)},C.gene||ua(C.name)," · ",se(C.organism)," (",C.count,")"))),r.default.createElement("div",{className:"node-detail"},r.default.createElement("div",null,r.default.createElement(D,{url:J("target",v.id)},ua(v.name)),r.default.createElement("p",null,xt(v.type)," · ",se(v.organism)," · ",v.assays," 个实验 ·"," ",v.docs," 项文献"),v.uniprot&&r.default.createElement(D,{url:"https://www.uniprot.org/uniprotkb/"+encodeURIComponent(v.uniprot)+"/entry"},v.uniprot)," ",v.gene&&r.default.createElement(Qe,{value:v.gene,text:v.gene})),r.default.createElement("button",{className:"btn",onClick:()=>t({targetId:v.id})},"查看 ",v.count," 条记录",r.default.createElement(aa,null)))),r.default.createElement(Oe,{page:y,set:N,size:8,total:E.length}),r.default.createElement("p",{className:"hint"},"每页最多 8 个对象，单一蛋白优先。连线表示有相应实验记录，不能证明直接结合或调控关系。点选节点后可查看对应实验。")):r.default.createElement("p",{className:"empty"},"没有符合条件的实验对象。"))}var i=Ye(require("react"),1);var el=`槲皮素
Quercetin
117-39-5
槲皮素二水合物
咖啡因
阿司匹林
儿茶素
槲皮素 | 50-78-2
CL-未收录`;function al({mode:e,switchMode:a,s:t,patch:d,ask:l,run:f,search:u,history:s,setHistory:n,notify:x,busy:g,meta:h,help:c,reset:k,online:y,enabled:N,toggle:H,live:K,network:E}){let{q:T,kind:v,paste:V,file:U,preview:C,options:A}=t,[O,q]=(0,i.useState)([]),[G,z]=(0,i.useState)(!1),[F,le]=(0,i.useState)(-1),[pe,fe]=(0,i.useState)(!1),ne=(0,i.useRef)(),Ce=(0,i.useRef)(),S=(0,i.useRef)(0);(0,i.useEffect)(()=>{let p=!0,j=setTimeout(async()=>{if(G&&e==="single"&&v==="auto"&&T.trim()&&T.length<=90&&!T.includes(" | "))try{let Z=await l("suggest",{q:T});p&&q(Z)}catch{}else p&&q([]);p&&le(-1)},125);return()=>{p=!1,clearTimeout(j)}},[T,G,e,v]);async function w(p,j={}){let Z=++S.current;if(!p)return;let ue=p.name.split(".").pop().toLowerCase();if(!["csv","tsv","xlsx","sdf"].includes(ue)||!p.size||p.size>12*1024**2){x("请选择非空的 CSV、TSV、XLSX 或 SDF，最大 12 MiB。");return}let R={...j,format:ue};d({file:p,preview:null,options:R});try{let W=new Uint8Array(await p.arrayBuffer()),oe=await l("inspect",{bytes:W,options:R});if(Z!==S.current)return;d({preview:oe,options:{...R,sheet:oe.sheet||void 0,idColumn:oe.canAutoSelect?oe.idColumns[0].header:oe.headers.length===1?oe.headers[0]:""}})}catch(W){Z===S.current&&(x(W.message),d({file:null,preview:null}))}}let Q=p=>{z(!1),q([]),u(p.cid?"CID "+p.cid:p.key,$(p))},Se=()=>{if(z(!1),G&&F>=0&&O[F])return Q(O[F]);f()},_=e==="single"?T.trim():e==="paste"?V.trim():C&&A.idColumn;return i.default.createElement("aside",null,i.default.createElement("div",{className:"panel entry"},i.default.createElement("div",{className:"section-head"},i.default.createElement("h2",null,"查询化合物"),i.default.createElement("button",{className:"link muted",onClick:()=>{z(!1),e==="single"?u("槲皮素"):(a("paste"),d({paste:el,kind:"auto"}),f("paste",el,"auto"))}},i.default.createElement(He,null),"载入示例")),i.default.createElement("div",{className:"segments mode"},[["single",ie,"单个"],["paste",xe,"批量"],["file",Ke,"文件"]].map(([p,j,Z])=>i.default.createElement("button",{key:p,className:e===p?"on":"","aria-pressed":e===p,onClick:()=>a(p)},i.default.createElement(j,null),Z))),e==="single"?i.default.createElement(i.default.Fragment,null,i.default.createElement("div",{className:"auto",onBlur:p=>{p.currentTarget.contains(p.relatedTarget)||z(!1)}},i.default.createElement("label",{className:"field-label",htmlFor:"cl-input"},"名称、编号或结构"),i.default.createElement("div",{className:"search big"},i.default.createElement(ie,null),i.default.createElement("input",{id:"cl-input",ref:Ce,autoComplete:"off",value:T,onChange:p=>{d({q:p.target.value}),z(!0)},onFocus:()=>z(!0),onKeyDown:p=>{p.nativeEvent.isComposing||(p.key==="Enter"&&(p.preventDefault(),Se()),p.key==="Escape"&&(z(!1),le(-1)),["ArrowDown","ArrowUp"].includes(p.key)&&O.length&&(p.preventDefault(),le((F+(p.key==="ArrowDown"?1:-1)+O.length)%O.length)))},placeholder:"名称 / CAS / SMILES"}),T&&i.default.createElement("button",{"aria-label":"清空输入",onClick:()=>{d({q:""}),q([]),Ce.current?.focus()}},i.default.createElement(Pe,null))),G&&O.length>0&&i.default.createElement("div",{className:"suggest"},O.map((p,j)=>i.default.createElement("button",{key:ee(p),className:F===j?"on":"",onMouseDown:Z=>Z.preventDefault(),onClick:()=>Q(p)},i.default.createElement("span",null,i.default.createElement("b",null,$(p)),i.default.createElement("small",null,[p.cas,p.cid&&"CID "+p.cid].filter(Boolean).join(" · "))),i.default.createElement(ye,null)))))):e==="paste"?i.default.createElement(i.default.Fragment,null,i.default.createElement("label",{className:"field-label",htmlFor:"cl-many"},"每行一个化合物"),i.default.createElement("textarea",{id:"cl-many",value:V,placeholder:`槲皮素
50-78-2
CID 2519`,onChange:p=>d({paste:p.target.value}),onKeyDown:p=>{p.key==="Enter"&&(p.ctrlKey||p.metaKey)&&Se()}}),i.default.createElement("div",{className:"section-head footnote"},i.default.createElement("span",null,V?V.split(/\r?\n/).length:0," 行 · Ctrl + Enter"),i.default.createElement("button",{className:"link",onClick:()=>d({paste:""})},"清空"))):i.default.createElement(i.default.Fragment,null,i.default.createElement("input",{hidden:!0,type:"file",accept:".csv,.tsv,.xlsx,.sdf",ref:ne,onChange:p=>{w(p.target.files?.[0]),p.target.value=""}}),i.default.createElement("button",{className:"filebox"+(pe?" hover":""),onClick:()=>ne.current.click(),onDragOver:p=>{p.preventDefault(),fe(!0)},onDragLeave:()=>fe(!1),onDrop:p=>{p.preventDefault(),fe(!1),w(p.dataTransfer.files[0])}},i.default.createElement(va,null),i.default.createElement("strong",null,U?.name||"选择或拖入本地文件"),i.default.createElement("small",null,U?"点击更换文件":"CSV · TSV · XLSX · SDF")),U&&!C&&i.default.createElement("p",{className:"hint"},"正在读取文件…"),C&&A.format!=="sdf"&&i.default.createElement(i.default.Fragment,null,C.visibleSheets?.length>0&&i.default.createElement("label",{className:"field-label"},"工作表",i.default.createElement("select",{value:A.sheet||"",onChange:p=>w(U,{sheet:p.target.value,headerless:A.headerless})},C.visibleSheets.map(p=>i.default.createElement("option",{key:p},p)))),i.default.createElement("label",{className:"field-label"},"化合物列",i.default.createElement("select",{value:A.idColumn||"",onChange:p=>d({options:{...A,idColumn:p.target.value}})},i.default.createElement("option",{value:""},"请选择列"),C.headers.map(p=>i.default.createElement("option",{key:p},p)))),i.default.createElement("label",{className:"check"},i.default.createElement("input",{type:"checkbox",checked:!!A.headerless,onChange:p=>w(U,{sheet:A.sheet,headerless:p.target.checked})}),"第一行也是数据"))),e!=="file"&&i.default.createElement("label",{className:"field-label"},"输入类型",i.default.createElement("select",{value:v,onChange:p=>d({kind:p.target.value})},Object.entries(rt).filter(([p])=>p!=="mol").map(([p,j])=>i.default.createElement("option",{key:p,value:p},j)))),y&&i.default.createElement("div",{className:"auto-net"},i.default.createElement("button",{type:"button",role:"switch","aria-checked":N,"aria-label":"自动联网",onClick:H},i.default.createElement("i",{"aria-hidden":"true"}),N?"自动联网":"仅本地"),i.default.createElement("span",null,N?e==="single"?"仅发送当前查询标识":"仅补全打开的单行详情":"不发起外部查询")),i.default.createElement("button",{className:"primary",disabled:g||!_,onClick:Se},g?i.default.createElement(ce,{className:"spin"}):i.default.createElement(ie,null),g?"正在核对…":e==="single"?"查询化合物":"开始核对"),e==="single"&&i.default.createElement(i.default.Fragment,null,i.default.createElement("span",{className:"field-label"},"快速体验"),i.default.createElement("div",{className:"examples"},["槲皮素","咖啡因","阿司匹林","红霉素","山奈酚","芦丁","布洛芬"].map(p=>i.default.createElement("button",{className:"pill"+(T===p?" on":""),key:p,onClick:()=>u(p)},p)))),e!=="single"&&i.default.createElement("p",{className:"hint"},"上限 10,000 行。用「名称 | CAS」交叉核对，保留竖线两边的空格。整表在本地处理。")),i.default.createElement("div",{className:"panel recent"},i.default.createElement("div",{className:"section-head"},i.default.createElement("h3",null,i.default.createElement(Ue,null),"最近查看"),s.length>0&&i.default.createElement("button",{className:"link muted",onClick:()=>n([])},"清空")),s.length?s.map(p=>i.default.createElement("button",{className:"recentItem",key:ee(p),onClick:()=>u(p.cid?"CID "+p.cid:p.key,$(p))},i.default.createElement("span",null,$(p)),i.default.createElement("small",null,p.cas||p.chembl||""),i.default.createElement(te,null))):i.default.createElement("p",{className:"hint"},"查询后可在这里切换分子。历史只保留在当前面板。")),i.default.createElement("div",{className:"leftnote"},i.default.createElement("button",{className:"link",onClick:c},i.default.createElement(Re,null),"数据与隐私"),i.default.createElement("span",null,"v",h.version),i.default.createElement("p",null,"本地收录 ",B(h.size)," 个分子")))}function tl({rows:e,open:a,info:t,cursor:d,setCursor:l}){let f=ql(e),{state:u="",q:s="",page:n=0}=d,x=["#287af4","#16ac99","#efaa3a","#e65e77","#8ca3c4","#9766dd"],g=dt.map((c,k)=>({key:c,label:Ea[c],n:f[c],color:x[k]})).filter(c=>c.n),h=e.map((c,k)=>[c,k]).filter(([c])=>(!u||u===c.status)&&(!s||[c.input,c.match?.zh,c.match?.name,c.match?.cid,c.match?.chembl].join(" ").toLowerCase().includes(s.toLowerCase())));return i.default.createElement("div",{className:"panel batch"},i.default.createElement("div",{className:"section-head"},i.default.createElement("h2",null,"逐行核对"),i.default.createElement("span",null,[t.file,t.sheet,t.idColumn].filter(Boolean).join(" · ")||"粘贴的名单")),i.default.createElement("div",{className:"batch-summary"},i.default.createElement(ht,{entries:g,count:e.length,center:"总行数",unit:"行",choose:c=>l({state:c})}),i.default.createElement("section",null,i.default.createElement("p",null,"唯一结构 ",i.default.createElement("b",null,f.unique)),i.default.createElement("p",null,"重复结构行 ",i.default.createElement("b",null,f.duplicates)),i.default.createElement("p",null,"需复核 ",i.default.createElement("b",null,e.length-f.confirmed-f.related)),i.default.createElement("small",null,"按已匹配的完整结构编号统计"))),i.default.createElement("div",{className:"filter-row"},i.default.createElement("label",{className:"search"},i.default.createElement(ie,null),i.default.createElement("input",{type:"search",placeholder:"搜索原始输入、名称、编号","aria-label":"搜索核对结果",value:s,onChange:c=>l({state:u,q:c.target.value})})),i.default.createElement("select",{"aria-label":"筛选判定",value:u,onChange:c=>l({state:c.target.value,q:s})},i.default.createElement("option",{value:""},"全部 ",e.length," 行"),g.map(c=>i.default.createElement("option",{value:c.key,key:c.key},c.label," ",c.n))),i.default.createElement("button",{className:"icon",title:"清空筛选",onClick:()=>l({})},i.default.createElement(He,null))),i.default.createElement("div",{className:"scroll-table"},i.default.createElement("table",{className:"batch-table"},i.default.createElement("thead",null,i.default.createElement("tr",null,i.default.createElement("th",null,"行"),i.default.createElement("th",null,"原始输入"),i.default.createElement("th",null,"判定"),i.default.createElement("th",null,"匹配结果"),i.default.createElement("th",null,"CAS 号"),i.default.createElement("th",null))),i.default.createElement("tbody",null,h.slice(n*12,n*12+12).map(([c,k])=>i.default.createElement("tr",{key:k,onClick:()=>a(k)},i.default.createElement("td",null,c.row),i.default.createElement("td",{title:c.input},i.default.createElement("button",{className:"link one"},c.input||"空行")),i.default.createElement("td",null,i.default.createElement(ia,{value:c.status,reason:c.reason})),i.default.createElement("td",null,c.match?i.default.createElement(i.default.Fragment,null,i.default.createElement("b",null,$(c.match)),i.default.createElement("small",null,c.match.cid?"CID "+c.match.cid:c.match.chembl)):c.candidates?.length?c.candidates.length+" 个候选":c.reason),i.default.createElement("td",null,c.match?.cas||"—"),i.default.createElement("td",null,i.default.createElement(te,{size:15}))))))),!h.length&&i.default.createElement("div",{className:"empty"},"筛选后无记录"),i.default.createElement(Oe,{page:n,set:c=>l({state:u,q:s,page:c}),total:h.length,size:12}),i.default.createElement("p",{className:"hint"},"点击一行查看身份与证据。Excel 保留完整原表顺序、所有复核项和已载入的活性，不受当前筛选影响。"))}function ql(e){return i.default.useMemo(()=>ko(e),[e])}var ol='data:image/svg+xml,<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 64 64">%0A<defs><linearGradient id="a" x1="0" y1="0" x2=".82" y2="1"><stop stop-color="%2342bbff"/><stop offset=".6" stop-color="%23287af2"/><stop offset="1" stop-color="%231652d3"/></linearGradient></defs>%0A<rect width="64" height="64" rx="18" fill="url(%23a)"/>%0A<g fill="none" stroke="white" stroke-width="3.6" stroke-linejoin="round" stroke-linecap="round"><path d="M12 20 28 11 44 20V38L28 47 12 38Z"/><path d="M19 24 28 19M37 25V34M19 34 27 39M44 38 52 48"/></g><circle cx="44" cy="20" r="5.3" fill="%238ffff2"/><circle cx="53" cy="49" r="4.2" fill="white"/></svg>%0A';var ll=`/* All rules stay inside the plugin surface. Container widths also cover split DSH windows. */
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
`;var rl=`@container cl (max-width:1120px) {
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
`;var Hl=ll+rl+Zo,Za=class extends o.default.Component{state={failed:!1};static getDerivedStateFromError(){return{failed:!0}}render(){return this.state.failed?o.default.createElement("div",{style:{padding:32}},"显示异常。",o.default.createElement("button",{onClick:()=>this.setState({failed:!1})},"重新打开 ChemLens")):this.props.children}},Ol={mode:"single",q:"槲皮素",kind:"auto",paste:"",file:null,preview:null,options:{}},Lt={rows:[],active:0,bulk:!1,info:{}},El=[["home","活性概览",Be],["properties","理化性质",_e],["evidence","实验记录",ya],["targets","靶点图谱",Ze],["proteins","已报道互作蛋白",Te]],Ra=e=>e?.length>54?e.slice(0,52)+"…":e;function zl({row:e,m:a,d:t,open:d,go:l,search:f,more:u,back:s,online:n,query:x,askAI:g}){let h=t?.structureData?.svg;return o.default.createElement(o.default.Fragment,null,o.default.createElement("div",{className:"hero"},o.default.createElement("button",{className:"molecule",disabled:!h,onClick:d,title:"放大结构与保存身份卡"},o.default.createElement("span",{className:"stamp"},"2D"),h?o.default.createElement(o.default.Fragment,null,o.default.createElement("img",{alt:$(a)+" 二维结构",src:_a(h)}),o.default.createElement("span",{className:"expand"},o.default.createElement(je,null))):t?o.default.createElement("span",{className:"hint"},t.problem||"未收录结构"):o.default.createElement(qa,null,"绘制结构")),o.default.createElement("div",{className:"summary"},o.default.createElement("div",{className:"headline"},o.default.createElement("h1",{title:$(a)},Ra($(a))),o.default.createElement(ia,{value:e.status,reason:e.reason}),a.form&&a.form!=="母体"&&o.default.createElement("span",{className:"tag"},a.form)),o.default.createElement("div",{className:"othername",title:a.zh?a.name:a.iupac},a.zh?a.name:a.iupac||a.name),o.default.createElement("div",{className:"metrics"},[["分子式",Ka(a.formula)],["分子量",B(a.mw)],["XLogP",B(a.logp)],["TPSA",B(a.tpsa)]].map(([c,k],y)=>o.default.createElement("div",{key:c,title:k},o.default.createElement("div",null,c,y===1?o.default.createElement("small",null," g/mol"):y===3?o.default.createElement("small",null," Å²"):null),o.default.createElement("b",null,k)))),o.default.createElement("div",{className:"ids"},[["CAS",a.cas],["CID",a.cid,a.cid&&da(a.cid)],["ChEMBL",a.chembl,a.chembl&&J("compound",a.chembl)]].map(([c,k,y])=>o.default.createElement("span",{key:c},o.default.createElement("small",null,c),o.default.createElement(D,{url:y},k||"—"),o.default.createElement(Qe,{value:k,label:c})))),o.default.createElement("div",{className:"tools"},o.default.createElement("button",{className:"btn tint",onClick:d},o.default.createElement(ba,null),"身份详情"),o.default.createElement(Qe,{value:a.smiles,text:"复制 SMILES"}),g&&o.default.createElement("button",{className:"link",onClick:g},o.default.createElement(wa,null),"对话")))),(t?.related?.length>0||a.parent)&&o.default.createElement("div",{className:"related"},o.default.createElement(Fe,null),o.default.createElement("span",null,"关联形态"),(t?.related||[]).map(c=>o.default.createElement("button",{key:ee(c),className:"link",onClick:()=>f(c.cid?"CID "+c.cid:c.key,$(c))},$(c)," ",o.default.createElement(ye,null))),o.default.createElement("small",null,"不同形态的活性分开统计")),e.reason?.includes("。")&&o.default.createElement("p",{className:"hint"},e.reason),u&&o.default.createElement("div",{className:"related"},o.default.createElement("button",{className:"link",onClick:s},o.default.createElement(ea,null),"重选候选")))}function Nl({row:e,choices:a,lookup:t}){return t.looking?o.default.createElement("div",{className:"panel problem search-progress"},o.default.createElement("div",{className:"headline"},o.default.createElement("h2",null,Ra(e.input))),o.default.createElement(qa,null,"本地未命中，正在核对公开数据库中的分子身份…"),o.default.createElement("button",{className:"link",onClick:()=>t.stop("identity")},"停止查询")):o.default.createElement("div",{className:"panel problem"},o.default.createElement("div",{className:"headline"},o.default.createElement("h2",null,Ra(e.input)||"空白行"),o.default.createElement(ia,{value:e.status})),o.default.createElement("p",null,e.reason),o.default.createElement(Fa,{lookup:t,ops:["identity"]}),e.computed&&o.default.createElement(o.default.Fragment,null,o.default.createElement("p",{className:"hint"},"本地计算 · 尚未完成数据库身份确认"),o.default.createElement("dl",{className:"details"},o.default.createElement(P,{label:"InChIKey",value:e.computed.key,copy:!0}),e.computed.smiles&&o.default.createElement(P,{label:"SMILES",value:e.computed.smiles,copy:!0}),e.computed.mw&&o.default.createElement(P,{label:"分子量",value:B(e.computed.mw)+" g/mol"}),o.default.createElement(P,{label:"cLogP",value:e.computed.logp}))),e.candidates.map((l,f)=>o.default.createElement("div",{className:"candidate",key:ee(l)+f},o.default.createElement("div",null,o.default.createElement("h3",null,$(l)),o.default.createElement("p",null,l.name," · ",Ka(l.formula)," · ",l.form||"数据库登记形式"),o.default.createElement("p",null,"CAS ",l.cas||"—","　CID ",l.cid||"—"),o.default.createElement("small",null,l.key)),e.status==="ambiguous"?o.default.createElement("button",{className:"btn",onClick:()=>a(l)},"选择此项 ",o.default.createElement(te,null)):o.default.createElement(D,{url:l.cid&&da(l.cid)},"查看来源"))),o.default.createElement("p",{className:"hint"},"只有明确匹配的分子才能关联活性。可尝试复制完整 InChIKey、英文名或 PubChem CID 再查。"))}function Gl({meta:e,online:a}){return o.default.createElement("div",{className:"help"},o.default.createElement("h3",null,"核对身份"),o.default.createElement("p",null,"名称、CAS、CID、ChEMBL、ChEBI、SMILES、InChI 与完整 InChIKey 都可查询。已知是 SMILES 时可手动指定，区分大小写。同一行输入“槲皮素 | 117-39-5”可检查名称和编号是否一致。"),o.default.createElement("h3",null,"查看实验"),o.default.createElement("p",null,"点击环形图、条形图或靶点进入明细。选择一个浓度指标可查看分布，点开任意记录核对测试形式、关系符、原始单位和文献。靶点与模型包含细胞系、物种和未核实对象。请勿把记录数当作活性强度。"),o.default.createElement("h3",null,"已报道互作蛋白"),o.default.createElement("p",null,"按完整结构标识核对 PDB 配体，列出 PDBe 记录的接触链和 UniProt 蛋白。ChEMBL 分列直接互作注释、Ki / Kd 亲和力测量及 IC₅₀ 抑制测量。细胞、复合物和归属不明确的实验保留在实验记录中。抑制测量本身不能证明直接结合。"),o.default.createElement("h3",null,"批量与导出"),o.default.createElement("p",null,"每行一个输入，或导入 CSV、TSV、XLSX、SDF 文件。文件上限 12 MiB、10,000 行。Excel 包含全部输入、已确认分子的已载入证据和来源。不导出未载入的在线分页。CSV 仅含身份核对。"),o.default.createElement("h3",null,"本地数据 · ",e.date),o.default.createElement("p",null,B(e.size)," 个分子，其中 ",B(e.zhCount)," 个有中文名。",e.activityMolecules," 个分子附带"," ",B(e.activitySize)," 条实验测量样本。未收录不表示无活性。"),o.default.createElement("h3",null,"数据与隐私"),o.default.createElement("p",null,"输入建议和结构解析在本地进行，文件与历史不写入浏览器存储。",a?"默认在提交查询或打开某一行详情后自动补全缺失信息。只向 PubChem、Wikidata、ChEBI、UniChem、ChEMBL、PDB 和 UniProt 发送当前名称或必要的标识，结构在本地转成 InChIKey。打开互作蛋白时自动补充结构和实验证据。保密项目请先关闭「自动联网」。点击“对话”会把标识放入 DSH 草稿，发送后适用模型服务的数据规则。":"此独立版不会联网查询。外部链接在浏览器中另行打开。如需联网补查请使用 DSH 插件版。"),o.default.createElement("p",null,"身份信息来自 ",o.default.createElement(D,{url:"https://pubchem.ncbi.nlm.nih.gov/"},"PubChem"),"、",o.default.createElement(D,{url:"https://www.ebi.ac.uk/chebi/"},"ChEBI 258")," 和"," ",o.default.createElement(D,{url:"https://www.ebi.ac.uk/unichem/"},"UniChem"),"。生物活性摘自"," ",o.default.createElement(D,{url:"https://www.ebi.ac.uk/chembl/"},"ChEMBL 37"),"，按"," ",o.default.createElement(D,{url:"https://creativecommons.org/licenses/by-sa/3.0/"},"CC BY-SA 3.0")," ","整理。结构与本地描述符由 RDKit.js 生成。"),!a&&o.default.createElement("button",{className:"btn",onClick:()=>Da(document.getElementById("cl-credits").textContent,"ChemLens-来源与许可.txt","text/plain;charset=utf-8")},o.default.createElement(be,null),"数据说明与许可"))}function dl({load:e,online:a,session:t,compose:d}){let[l,f]=(0,o.useState)(t.s||Ol),[u,s]=(0,o.useState)(t.book||Lt),[n,x]=(0,o.useState)(t.tab||"home"),[g,h]=(0,o.useState)(t.filter||{}),[c,k]=(0,o.useState)(null),[y,N]=(0,o.useState)(null),[H,K]=(0,o.useState)(t.history||[]),[E,T]=(0,o.useState)(t.cursor||{}),[v,V]=(0,o.useState)(null),[U,C]=(0,o.useState)(!1),[A,O]=(0,o.useState)(""),[q,G]=(0,o.useState)(""),[z,F]=(0,o.useState)(0),le=(0,o.useRef)(),pe=(0,o.useRef)(),fe=(0,o.useRef)(),ne=(0,o.useRef)(0),Ce=(0,o.useRef)(),{rows:S,active:w,bulk:Q,info:Se}=u,_=S[w],p=_?.match,j=p?.chembl,Z=y?.id===ee(p)&&y.cm===j?y:null,ue=Vo({online:a,session:t,row:_,active:w,busy:U,tab:n,meta:c,d:Z,setBook:s,notify:Ne}),{enabled:R,live:W,proteins:oe,data:re,page:Ee,extra:jl,reset:Ja,query:gt,running:il,looking:Qa,waiting:Ya}=ue,ze=re?.rows||[],ca=(b,M)=>le.current.ask(b,M),$a=b=>f(M=>({...M,...b}));function Ne(b){O(b),clearTimeout(pe.current),pe.current=setTimeout(()=>O(""),5800)}let pa=()=>V(null),It=()=>requestAnimationFrame(()=>{fe.current?.clientWidth<860?Ce.current?.scrollIntoView({block:"start"}):fe.current&&(fe.current.scrollTop=0)});(0,o.useEffect)(()=>{Object.assign(t,{s:l,book:u,tab:n,filter:g,live:W,history:H,cursor:E})},[l,u,n,g,W,H,E]),(0,o.useEffect)(()=>{let b=vo(e);le.current=b;let M=!0;return b.init().then(async Y=>{let Ge=u.rows.length?null:await b.ask("lookup",{rows:[{row:1,input:"槲皮素"}]});M&&(Ge&&s({...Lt,...Ge}),k(Y))}).catch(Y=>{M&&G(Y.message)}),()=>{M=!1,b.close(),clearTimeout(pe.current)}},[z]),(0,o.useEffect)(()=>{if(!p||!c)return;let b=!0;return ca("detail",{m:p}).then(M=>{b&&N({...M,id:ee(p),cm:p.chembl})}).catch(M=>{b&&(N({id:ee(p),cm:p.chembl,problem:M.message}),Ne(M.message))}),K(M=>[p,...M.filter(Y=>ee(Y)!==ee(p))].slice(0,5)),()=>{b=!1}},[p,c]);function Ta(b){Ja(),x("home"),h({}),pa(),s(M=>({...M,active:b})),It()}function Ct(b){Ja(),s(M=>({...M,rows:M.rows.map((Y,Ge)=>Ge===M.active?b:Y)})),h({}),x("home"),pa()}async function St(b=l.mode,M,Y=l.kind,Ge){let ot=++ne.current;C(!0),Ja(),O(""),pa();try{let Me;if(b==="file"){if(!l.file||!l.options.idColumn)throw Error("请选择一个输入文件及列。");Me=await ca("batch",{bytes:new Uint8Array(await l.file.arrayBuffer()),file:l.file.name,options:l.options})}else{let Ua=M??(b==="single"?l.q:l.paste);if(!Ua.trim()||Ua.length>4194304)throw Error("请输入需要核对的化合物，最多 4 MiB。");let pl=b==="single"?[Ua.trim()]:Ua.replace(/\r\n?/g,`
`).replace(/\n+$/,"").split(`
`);Me=await ca("lookup",{rows:pl.map((yt,ml)=>({row:ml+1,input:yt,kind:Y,issue:yt.trim()?"":"empty"}))}),Ge&&Me.rows[0].match&&(Me.rows[0].reason="已选择 "+Ge+" · "+Me.rows[0].reason)}if(ot!==ne.current)return;s({...Lt,...Me,bulk:b!=="single",active:b==="single"?0:-1}),T({}),x("home"),h({}),It()}catch(Me){ot===ne.current&&Ne(Me.message)}finally{ot===ne.current&&C(!1)}}function wt(b,M){$a({q:M||b,kind:"auto",mode:"single"}),St("single",b,"auto",M)}function et(b){h(b||{}),x("evidence")}function at(b){V({type:"record",r:b})}function fl(){V({type:"identity"})}async function bt(b,M){try{let Y=Z.structureData.svg;await ja(M?Xo(p,Y):Y,"ChemLens-"+(p.cid||p.key)+(M?"-身份卡":"-结构"),b)}catch(Y){Ne(Y.message)}}async function kt(b){pa();try{let M=await ca(b==="template"?"template":"report",{rows:S,live:W,proteins:oe,info:Se,format:b}),Y="ChemLens-"+(b==="template"?"模板":Q?"批量核对":p?.cid||"核对")+(b==="csv"?".csv":".xlsx");Da(M,Y,b==="csv"?"text/csv;charset=utf-8":"application/vnd.openxmlformats-officedocument.spreadsheetml.sheet"),Ne("已生成 "+Y)}catch(M){Ne(M.message)}}function nl(b){Ct({...la(_.row,_.input,_.kind,[b],"手动选择 · "+(b.cid?"CID "+b.cid:b.key)),before:_})}let tt=()=>V({type:"help"}),cl={help:"使用指南与数据来源",record:"实验与文献证据",identity:"化合物身份证",export:"导出结果"};return o.default.createElement("div",{className:"cl-app",ref:fe},o.default.createElement("style",null,Hl),o.default.createElement("main",{className:"cl-main"},o.default.createElement("header",{className:"cl-header"},o.default.createElement("div",{className:"brand"},o.default.createElement("img",{src:ol,alt:""}),o.default.createElement("strong",null,"化合物身份与活性助手"),o.default.createElement("span",null,"ChemLens")),o.default.createElement("div",{className:"tools"},o.default.createElement("button",{className:"privacy",title:"数据与隐私",onClick:tt,disabled:!c},o.default.createElement(Re,null),a?"数据来源":"离线版"),o.default.createElement("button",{className:"btn",onClick:()=>kt("template"),disabled:!c},o.default.createElement(Ia,null),"下载模板"),o.default.createElement("button",{className:"btn",disabled:!S.length||U,onClick:()=>V({type:"export"})},o.default.createElement(be,null),"导出结果",o.default.createElement(We,null)),o.default.createElement("button",{"aria-label":"帮助",title:"使用指南与数据来源",className:"icon",onClick:tt,disabled:!c},o.default.createElement(me,null)))),c?o.default.createElement("div",{className:"split"},o.default.createElement(al,{s:l,meta:c,patch:$a,run:St,search:wt,ask:ca,notify:Ne,busy:U,history:H,setHistory:K,help:tt,online:a,enabled:R,toggle:ue.toggle,mode:l.mode,switchMode:b=>$a({mode:b,kind:"auto"})}),o.default.createElement("div",{className:"right",ref:Ce},Q&&_&&o.default.createElement("div",{className:"batchnav"},o.default.createElement("button",{className:"link",onClick:()=>Ta(-1)},o.default.createElement(ea,null),"返回核对表"),o.default.createElement("span",null,"第 ",_.row," 行 · ",Ra(_.input)),o.default.createElement("button",{className:"icon",disabled:w<=0,onClick:()=>Ta(w-1),"aria-label":"上一条"},o.default.createElement(Xe,null)),o.default.createElement("button",{className:"icon",disabled:w>=S.length-1,onClick:()=>Ta(w+1),"aria-label":"下一条"},o.default.createElement(te,null))),Q&&!_?o.default.createElement(tl,{rows:S,info:Se,open:Ta,cursor:E,setCursor:T}):p?o.default.createElement(o.default.Fragment,null,o.default.createElement("section",{className:"panel top"},o.default.createElement("div",{className:"section-head"},o.default.createElement("h2",null,"化合物身份证"),o.default.createElement("div",{className:"tools"},R&&Pa(_)&&!Qa&&o.default.createElement("button",{className:"link",disabled:il("identity"),onClick:()=>gt("identity")},o.default.createElement(qe,null),"刷新身份"),o.default.createElement("button",{className:"link",disabled:!Z?.structureData?.svg,onClick:()=>bt("png",!0)},o.default.createElement(be,null),"保存身份卡"))),o.default.createElement(Fa,{lookup:ue,ops:["identity"]}),o.default.createElement(zl,{m:p,row:_,d:Z,open:fl,search:wt,online:a,more:_.before,back:()=>Ct(_.before),askAI:d?()=>d("/chemlens 请核对 "+(p.cid?"CID "+p.cid:p.key)+" 的身份，按实验类型和物种列出已收录的活性证据与文献来源，说明查询覆盖范围。"):null})),o.default.createElement("section",{className:"panel lower"},o.default.createElement("nav",{className:"viewtabs","aria-label":"分子详情"},El.map(([b,M,Y])=>o.default.createElement("button",{key:b,className:n===b?"on":"","aria-label":M,"aria-pressed":n===b,onClick:()=>{h({}),x(b)}},o.default.createElement(Y,null),b==="proteins"?o.default.createElement("span",null,o.default.createElement("span",{className:"long-label"},"已报道"),"互作蛋白"):M))),n!=="properties"&&n!=="proteins"&&o.default.createElement(o.default.Fragment,null,o.default.createElement("div",{className:"coverage"},o.default.createElement("div",null,o.default.createElement(De,null),o.default.createElement("span",null,Ee?"联网结果":re?"本地快照":Qa?"正在核对分子编号":Ya?"正在检索 ChEMBL":R?"ChEMBL":"本地记录",re?" · "+B(ze.length)+(ae(re.total)?" / "+B(re.total):"")+" 条测量":""),re?.partial&&o.default.createElement("span",{className:"tag"},"部分记录")),R&&j&&!p.disputed&&!Ya&&!Z?.blockEvidence&&re&&o.default.createElement("div",{className:"tools"},Ee&&Z?.activity&&o.default.createElement("button",{className:"link",onClick:()=>{ue.restore(),h({})}},"还原快照"),o.default.createElement("button",{className:"link",onClick:()=>gt("activity",Ee?.nextOffset||0)},o.default.createElement(we,null),Ee?.nextOffset?"再取 100 条":"刷新活性"))),o.default.createElement(Fa,{lookup:ue,ops:["activity"]})),Z?n==="properties"?o.default.createElement(Qo,{m:p,calc:Z.structureData}):Z.blockEvidence||p.disputed?o.default.createElement("div",{className:"empty"},o.default.createElement(de,null),o.default.createElement("h3",null,"结构或标识存在冲突"),o.default.createElement("p",null,"已暂停证据关联，请先核对身份。")):n==="proteins"?o.default.createElement(jo,{key:ee(p),m:p,lookup:ue,show:at}):!ze.length&&(Ya||Qa)?o.default.createElement("div",{className:"loading-rows","aria-hidden":"true"},o.default.createElement("i",null),o.default.createElement("i",null),o.default.createElement("i",null)):!ze.length&&ue.jobs.activity?.error?o.default.createElement("p",{className:"hint"},"本次未能取回测量记录，仍可查看理化性质与独立的蛋白结构来源。"):ze.length?o.default.createElement(o.default.Fragment,null,n==="home"?o.default.createElement(Ro,{rows:ze,go:et,show:at,choose:()=>x("targets")}):n==="evidence"?o.default.createElement(Yo,{rows:ze,filter:g,setFilter:h,show:at,go:et}):o.default.createElement($o,{key:j,rows:ze,m:p,go:et,source:(re.version||"ChEMBL")+" · "+re.date?.slice(0,10)+" · CC BY-SA 3.0"}),o.default.createElement("p",{className:"hint source-note"},o.default.createElement(Sa,null),[re.version||"ChEMBL",re.date?.slice(0,10),re.metadataPartial?"部分关联字段未取回":"",re.note||"图表仅统计已载入记录，数量不代表活性强度。"].filter(Boolean).join(" · "))):o.default.createElement("div",{className:"empty"},o.default.createElement(De,{size:28}),o.default.createElement("h3",null,j?Ee?"本次查询无测量记录":"当前本地记录未收录该分子的活性":"此形态尚未关联 ChEMBL 编号"),o.default.createElement("p",null,"未查到记录不能判定化合物无活性。",!a&&"可通过 DSH 插件版联网补查。"),j?o.default.createElement(D,{url:J("compound",j)},"在 ChEMBL 中查看"):p.cid?o.default.createElement(D,{url:da(p.cid)},"在 PubChem 中查看"):null):o.default.createElement(qa,null,"读取本地记录…"))):_?o.default.createElement(Nl,{row:_,choices:nl,lookup:ue}):null)):q?o.default.createElement("div",{className:"panel empty"},q,o.default.createElement("button",{className:"link",onClick:()=>{G(""),F(b=>b+1)}},"重新载入")):o.default.createElement(qa,null,"正在打开本地化合物索引…"),o.default.createElement("footer",{className:"cl-footer"},o.default.createElement(D,{url:"https://pubchem.ncbi.nlm.nih.gov/"},"PubChem"),o.default.createElement(D,{url:"https://www.ebi.ac.uk/chebi/"},"ChEBI 258"),o.default.createElement(D,{url:"https://www.ebi.ac.uk/unichem/"},"UniChem"),o.default.createElement(D,{url:"https://www.ebi.ac.uk/chembl/"},"ChEMBL 37"),o.default.createElement(D,{url:"https://creativecommons.org/licenses/by-sa/3.0/"},"CC BY-SA 3.0"),o.default.createElement("span",null,"RDKit.js"))),A&&o.default.createElement("div",{className:"toast",role:"status"},A,o.default.createElement("button",{onClick:()=>O(""),"aria-label":"关闭提示"},o.default.createElement(Pe,null))),v&&o.default.createElement(Wo,{title:cl[v.type],close:pa,wide:v.type==="identity"||v.type==="record"},v.type==="help"?o.default.createElement(Gl,{meta:c,online:a}):v.type==="identity"?o.default.createElement(Ko,{m:p,row:_,diagram:Z?.structureData?.svg,saveImage:bt}):v.type==="record"?o.default.createElement(_o,{r:v.r}):o.default.createElement(o.default.Fragment,null,o.default.createElement("p",null,"共 ",S.length," 行。保留原始输入、复核项和已载入的实验记录，页面筛选不影响导出。"),["xlsx","csv"].map(b=>o.default.createElement("button",{className:"export-row",key:b,onClick:()=>kt(b)},o.default.createElement(Ke,null),o.default.createElement("div",null,o.default.createElement("b",null,b==="xlsx"?"Excel 完整报告":"CSV 身份表"),o.default.createElement("small",null,b==="xlsx"?"八张工作表，含互作蛋白、实验明细与文献链接":"适合继续整理编号和核对结果")),o.default.createElement(be,null))))))}var sl={meta:{title:"化合物身份与活性助手",description:"核对名称、结构与编号，自动补充活性与已报道的互作蛋白，追溯原始实验和论文，支持批量导出 Excel。"}};var ul={meta:{title:"ChemLens · Compound identity & activity",description:"Resolve compounds, load bioactivity, explore reported protein interactions and export evidence with citations."}};var fa="chemlens",Xl=["slots","locale","layout","uiWorkspace"];function Kl(e){let a={};e.effect(()=>e.locale.register(fa,{zh:{panel:sl.meta.title},en:{panel:ul.meta.title}}),"ChemLens locale");let t=e.locale.bind(fa),d=l=>e.uiWorkspace.startSession(void 0,{prompt:l,whenDraftExists:"append"});e.slots.inject("main",()=>e.slots.register({name:"main",key:fa,locale:fa},()=>na.default.createElement(Za,null,na.default.createElement(dl,{load:__LOAD_CL__,online:!0,session:a,compose:d})))),e.slots.inject("sidebar.panellist",()=>e.slots.register({name:"sidebar.panellist",id:fa,locale:fa,order:20,label:()=>t("panel")},()=>na.default.createElement("svg",{width:"19",height:"19",viewBox:"0 0 24 24",fill:"none",stroke:"currentColor",strokeWidth:"1.8",strokeLinecap:"round",strokeLinejoin:"round"},na.default.createElement("path",{d:"M3 7 11 2 19 7V16L11 21 3 16Z M7 9 11 6 M15.5 9V14 M19 16 22 20"}),na.default.createElement("circle",{cx:"19",cy:"7",r:"1.4",fill:"currentColor"}))))}
;return module.exports},meta:()=>({})});
