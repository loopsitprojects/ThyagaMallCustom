(globalThis.TURBOPACK||(globalThis.TURBOPACK=[])).push(["object"==typeof document?document.currentScript:void 0,16015,(t,e,a)=>{},98547,(t,e,a)=>{var i=t.i(47167);t.r(16015);var r=t.r(71645),n=r&&"object"==typeof r&&"default"in r?r:{default:r},m=void 0!==i.default&&i.default.env&&!0,s=function(t){return"[object String]"===Object.prototype.toString.call(t)},d=function(){function t(t){var e=void 0===t?{}:t,a=e.name,i=void 0===a?"stylesheet":a,r=e.optimizeForSpeed,n=void 0===r?m:r;o(s(i),"`name` must be a string"),this._name=i,this._deletedRulePlaceholder="#"+i+"-deleted-rule____{}",o("boolean"==typeof n,"`optimizeForSpeed` must be a boolean"),this._optimizeForSpeed=n,this._serverSheet=void 0,this._tags=[],this._injected=!1,this._rulesCount=0;var d="u">typeof window&&document.querySelector('meta[property="csp-nonce"]');this._nonce=d?d.getAttribute("content"):null}var e,a=t.prototype;return a.setOptimizeForSpeed=function(t){o("boolean"==typeof t,"`setOptimizeForSpeed` accepts a boolean"),o(0===this._rulesCount,"optimizeForSpeed cannot be when rules have already been inserted"),this.flush(),this._optimizeForSpeed=t,this.inject()},a.isOptimizeForSpeed=function(){return this._optimizeForSpeed},a.inject=function(){var t=this;if(o(!this._injected,"sheet already injected"),this._injected=!0,"u">typeof window&&this._optimizeForSpeed){this._tags[0]=this.makeStyleTag(this._name),this._optimizeForSpeed="insertRule"in this.getSheet(),this._optimizeForSpeed||(m||console.warn("StyleSheet: optimizeForSpeed mode not supported falling back to standard mode."),this.flush(),this._injected=!0);return}this._serverSheet={cssRules:[],insertRule:function(e,a){return"number"==typeof a?t._serverSheet.cssRules[a]={cssText:e}:t._serverSheet.cssRules.push({cssText:e}),a},deleteRule:function(e){t._serverSheet.cssRules[e]=null}}},a.getSheetForTag=function(t){if(t.sheet)return t.sheet;for(var e=0;e<document.styleSheets.length;e++)if(document.styleSheets[e].ownerNode===t)return document.styleSheets[e]},a.getSheet=function(){return this.getSheetForTag(this._tags[this._tags.length-1])},a.insertRule=function(t,e){if(o(s(t),"`insertRule` accepts only strings"),"u"<typeof window)return"number"!=typeof e&&(e=this._serverSheet.cssRules.length),this._serverSheet.insertRule(t,e),this._rulesCount++;if(this._optimizeForSpeed){var a=this.getSheet();"number"!=typeof e&&(e=a.cssRules.length);try{a.insertRule(t,e)}catch(e){return m||console.warn("StyleSheet: illegal rule: \n\n"+t+"\n\nSee https://stackoverflow.com/q/20007992 for more info"),-1}}else{var i=this._tags[e];this._tags.push(this.makeStyleTag(this._name,t,i))}return this._rulesCount++},a.replaceRule=function(t,e){if(this._optimizeForSpeed||"u"<typeof window){var a="u">typeof window?this.getSheet():this._serverSheet;if(e.trim()||(e=this._deletedRulePlaceholder),!a.cssRules[t])return t;a.deleteRule(t);try{a.insertRule(e,t)}catch(i){m||console.warn("StyleSheet: illegal rule: \n\n"+e+"\n\nSee https://stackoverflow.com/q/20007992 for more info"),a.insertRule(this._deletedRulePlaceholder,t)}}else{var i=this._tags[t];o(i,"old rule at index `"+t+"` not found"),i.textContent=e}return t},a.deleteRule=function(t){if("u"<typeof window)return void this._serverSheet.deleteRule(t);if(this._optimizeForSpeed)this.replaceRule(t,"");else{var e=this._tags[t];o(e,"rule at index `"+t+"` not found"),e.parentNode.removeChild(e),this._tags[t]=null}},a.flush=function(){this._injected=!1,this._rulesCount=0,"u">typeof window?(this._tags.forEach(function(t){return t&&t.parentNode.removeChild(t)}),this._tags=[]):this._serverSheet.cssRules=[]},a.cssRules=function(){var t=this;return"u"<typeof window?this._serverSheet.cssRules:this._tags.reduce(function(e,a){return a?e=e.concat(Array.prototype.map.call(t.getSheetForTag(a).cssRules,function(e){return e.cssText===t._deletedRulePlaceholder?null:e})):e.push(null),e},[])},a.makeStyleTag=function(t,e,a){e&&o(s(e),"makeStyleTag accepts only strings as second parameter");var i=document.createElement("style");this._nonce&&i.setAttribute("nonce",this._nonce),i.type="text/css",i.setAttribute("data-"+t,""),e&&i.appendChild(document.createTextNode(e));var r=document.head||document.getElementsByTagName("head")[0];return a?r.insertBefore(i,a):r.appendChild(i),i},e=[{key:"length",get:function(){return this._rulesCount}}],function(t,e){for(var a=0;a<e.length;a++){var i=e[a];i.enumerable=i.enumerable||!1,i.configurable=!0,"value"in i&&(i.writable=!0),Object.defineProperty(t,i.key,i)}}(t.prototype,e),t}();function o(t,e){if(!t)throw Error("StyleSheet: "+e+".")}var p=function(t){for(var e=5381,a=t.length;a;)e=33*e^t.charCodeAt(--a);return e>>>0},l={};function c(t,e){if(!e)return"jsx-"+t;var a=String(e),i=t+a;return l[i]||(l[i]="jsx-"+p(t+"-"+a)),l[i]}function x(t,e){"u"<typeof window&&(e=e.replace(/\/style/gi,"\\/style"));var a=t+e;return l[a]||(l[a]=e.replace(/__jsx-style-dynamic-selector/g,t)),l[a]}var h=function(){function t(t){var e=void 0===t?{}:t,a=e.styleSheet,i=void 0===a?null:a,r=e.optimizeForSpeed,n=void 0!==r&&r;this._sheet=i||new d({name:"styled-jsx",optimizeForSpeed:n}),this._sheet.inject(),i&&"boolean"==typeof n&&(this._sheet.setOptimizeForSpeed(n),this._optimizeForSpeed=this._sheet.isOptimizeForSpeed()),this._fromServer=void 0,this._indices={},this._instancesCounts={}}var e=t.prototype;return e.add=function(t){var e=this;void 0===this._optimizeForSpeed&&(this._optimizeForSpeed=Array.isArray(t.children),this._sheet.setOptimizeForSpeed(this._optimizeForSpeed),this._optimizeForSpeed=this._sheet.isOptimizeForSpeed()),"u">typeof window&&!this._fromServer&&(this._fromServer=this.selectFromServer(),this._instancesCounts=Object.keys(this._fromServer).reduce(function(t,e){return t[e]=0,t},{}));var a=this.getIdAndRules(t),i=a.styleId,r=a.rules;if(i in this._instancesCounts){this._instancesCounts[i]+=1;return}var n=r.map(function(t){return e._sheet.insertRule(t)}).filter(function(t){return -1!==t});this._indices[i]=n,this._instancesCounts[i]=1},e.remove=function(t){var e=this,a=this.getIdAndRules(t).styleId;if(function(t,e){if(!t)throw Error("StyleSheetRegistry: "+e+".")}(a in this._instancesCounts,"styleId: `"+a+"` not found"),this._instancesCounts[a]-=1,this._instancesCounts[a]<1){var i=this._fromServer&&this._fromServer[a];i?(i.parentNode.removeChild(i),delete this._fromServer[a]):(this._indices[a].forEach(function(t){return e._sheet.deleteRule(t)}),delete this._indices[a]),delete this._instancesCounts[a]}},e.update=function(t,e){this.add(e),this.remove(t)},e.flush=function(){this._sheet.flush(),this._sheet.inject(),this._fromServer=void 0,this._indices={},this._instancesCounts={}},e.cssRules=function(){var t=this,e=this._fromServer?Object.keys(this._fromServer).map(function(e){return[e,t._fromServer[e]]}):[],a=this._sheet.cssRules();return e.concat(Object.keys(this._indices).map(function(e){return[e,t._indices[e].map(function(t){return a[t].cssText}).join(t._optimizeForSpeed?"":"\n")]}).filter(function(t){return!!t[1]}))},e.styles=function(t){var e,a;return e=this.cssRules(),void 0===(a=t)&&(a={}),e.map(function(t){var e=t[0],i=t[1];return n.default.createElement("style",{id:"__"+e,key:"__"+e,nonce:a.nonce?a.nonce:void 0,dangerouslySetInnerHTML:{__html:i}})})},e.getIdAndRules=function(t){var e=t.children,a=t.dynamic,i=t.id;if(a){var r=c(i,a);return{styleId:r,rules:Array.isArray(e)?e.map(function(t){return x(r,t)}):[x(r,e)]}}return{styleId:c(i),rules:Array.isArray(e)?e:[e]}},e.selectFromServer=function(){return Array.prototype.slice.call(document.querySelectorAll('[id^="__jsx-"]')).reduce(function(t,e){return t[e.id.slice(2)]=e,t},{})},t}(),b=r.createContext(null);function g(){return new h}function u(){return r.useContext(b)}b.displayName="StyleSheetContext";var f=n.default.useInsertionEffect||n.default.useLayoutEffect,y="u">typeof window?g():void 0;function w(t){var e=y||u();return e&&("u"<typeof window?e.add(t):f(function(){return e.add(t),function(){e.remove(t)}},[t.id,String(t.dynamic)])),null}w.dynamic=function(t){return t.map(function(t){return c(t[0],t[1])}).join(" ")},a.StyleRegistry=function(t){var e=t.registry,a=t.children,i=r.useContext(b),m=r.useState(function(){return i||e||g()})[0];return n.default.createElement(b.Provider,{value:m},a)},a.createStyleRegistry=g,a.style=w,a.useStyleRegistry=u},37902,(t,e,a)=>{e.exports=t.r(98547).style},84690,t=>{"use strict";var e=t.i(43476),a=t.i(71645),i=t.i(66595),r=t.i(51757),n=t.i(67363),m=t.i(63676),s=t.i(32781),d=t.i(72382),o=t.i(56420);let p={name:"file-text",size:24,node:[["path",{d:"M6 22a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h8a2.4 2.4 0 0 1 1.704.706l3.588 3.588A2.4 2.4 0 0 1 20 8v12a2 2 0 0 1-2 2z",key:"1oefj6"}],["path",{d:"M14 2v5a1 1 0 0 0 1 1h5",key:"wfsgrz"}],["path",{d:"M10 9H8",key:"b1mrlr"}],["path",{d:"M16 13H8",key:"t4e002"}],["path",{d:"M16 17H8",key:"z1uh3a"}]]};p.node;let l=(0,o.f)(p);var c=t.i(16973);let x="w-full px-3 py-2 border border-gray-300 rounded-lg text-xs focus:outline-hidden focus:border-[#36135d] bg-white";function h({onClose:t,onSaved:i}){let[r,n]=(0,a.useState)(null),[d,o]=(0,a.useState)(!1),[p,l]=(0,a.useState)(""),[b,g]=(0,a.useState)("1"),[u,f]=(0,a.useState)("1"),[y,w]=(0,a.useState)(!1),[j,v]=(0,a.useState)(null);(0,a.useEffect)(()=>{let t=!1;return c.k.getAdminOrderNumbers(localStorage.getItem("thyaga_admin_token")||"").then(e=>{t||(n(e.data),o(e.data.enabled),l(e.data.prefix),g(String(e.data.digits)),f(String(e.data.next_number)))}).catch(e=>{t||v(e instanceof Error?e.message:"Could not load the settings")}),()=>{t=!0}},[]);let N=async t=>{if(t.preventDefault(),r){w(!0),v(null);try{let t=Number(u),e=await c.k.updateAdminOrderNumbers(localStorage.getItem("thyaga_admin_token")||"",{enabled:d,prefix:p.trim(),digits:Number(b),...t!==r.next_number?{next_number:t}:{}});i(e.message)}catch(t){v(t instanceof Error?t.message:"Could not save the settings"),w(!1)}}},_=t=>`${p.trim().toUpperCase()}${String((Number(u)||1)+t).padStart(Number(b)||1,"0")}`;return(0,e.jsx)("div",{className:"fixed inset-0 z-50 bg-black/50 flex items-center justify-center p-4",children:(0,e.jsxs)("form",{onSubmit:N,role:"dialog","aria-modal":"true","aria-labelledby":"order-number-title",className:"bg-white rounded-2xl max-w-md w-full p-6 shadow-2xl space-y-4 text-xs",children:[(0,e.jsxs)("div",{className:"flex items-center justify-between",children:[(0,e.jsx)("h2",{id:"order-number-title",className:"text-base font-black text-gray-900",children:"Order numbers"}),(0,e.jsx)("button",{type:"button",onClick:t,"aria-label":"Close",className:"text-gray-400 hover:text-gray-600 cursor-pointer",children:(0,e.jsx)(m.X,{className:"w-5 h-5"})})]}),j&&(0,e.jsx)("div",{role:"alert",className:"bg-red-50 border border-red-200 text-red-700 p-3 rounded-xl font-semibold",children:j}),r?(0,e.jsxs)(e.Fragment,{children:[(0,e.jsxs)("label",{className:"flex items-center gap-2 font-bold text-gray-800 cursor-pointer",children:[(0,e.jsx)("input",{type:"checkbox",checked:d,onChange:t=>o(t.target.checked),className:"w-4 h-4 accent-[#36135d]"}),"Number new orders in sequence"]}),(0,e.jsxs)("fieldset",{disabled:!d,className:"space-y-3 disabled:opacity-50",children:[(0,e.jsxs)("div",{children:[(0,e.jsx)("label",{htmlFor:"order-next-number",className:"block font-semibold text-gray-700 mb-1",children:"Next order number"}),(0,e.jsx)("input",{id:"order-next-number",type:"number",required:!0,min:"1",max:"999999999",step:"1",value:u,onChange:t=>f(t.target.value),className:x})]}),(0,e.jsxs)("div",{className:"grid grid-cols-2 gap-3",children:[(0,e.jsxs)("div",{children:[(0,e.jsx)("label",{htmlFor:"order-prefix",className:"block font-semibold text-gray-700 mb-1",children:"Prefix (optional)"}),(0,e.jsx)("input",{id:"order-prefix",type:"text",maxLength:15,pattern:"[A-Za-z0-9\\-]*",title:"Letters, numbers and dashes",placeholder:"TM-",value:p,onChange:t=>l(t.target.value),className:`${x} uppercase placeholder:normal-case`})]}),(0,e.jsxs)("div",{children:[(0,e.jsx)("label",{htmlFor:"order-digits",className:"block font-semibold text-gray-700 mb-1",children:"Minimum digits"}),(0,e.jsx)("input",{id:"order-digits",type:"number",required:!0,min:"1",max:"10",step:"1",value:b,onChange:t=>g(t.target.value),className:x})]})]})]}),(0,e.jsxs)("p",{className:"bg-purple-50 border border-purple-100 rounded-xl p-3 text-gray-700",children:[d?(0,e.jsxs)(e.Fragment,{children:["New orders will be ",(0,e.jsx)("strong",{className:"font-mono",children:_(0)}),", ",(0,e.jsx)("strong",{className:"font-mono",children:_(1)}),", ",(0,e.jsx)("strong",{className:"font-mono",children:_(2)}),"…"]}):"Off: new orders get a random number such as THY-20261203-AB12CD34EF.",(0,e.jsx)("span",{className:"block mt-1 text-gray-500",children:"Existing orders keep their numbers."})]}),(0,e.jsxs)("div",{className:"flex justify-end gap-2",children:[(0,e.jsx)("button",{type:"button",onClick:t,className:"px-4 py-2 rounded-lg border border-gray-200 font-bold text-gray-600 cursor-pointer",children:"Cancel"}),(0,e.jsxs)("button",{type:"submit",disabled:y,className:"px-4 py-2 rounded-lg bg-[#36135d] hover:bg-[#4d1c83] text-white font-bold flex items-center gap-1.5 cursor-pointer disabled:opacity-50",children:[y&&(0,e.jsx)(s.f,{className:"w-3.5 h-3.5 animate-spin"})," Save"]})]})]}):!j&&(0,e.jsxs)("div",{className:"py-10 flex items-center justify-center gap-2 text-gray-400",children:[(0,e.jsx)(s.f,{className:"w-4 h-4 animate-spin"})," Loading..."]})]})})}var b=t.i(37902),g=t.i(77043);let u={name:"building-complex",size:24,node:[["path",{d:"M10 12h4",key:"a56b0p"}],["path",{d:"M10 8h4",key:"1sr2af"}],["path",{d:"M14 21v-3a2 2 0 0 0-4 0v3",key:"1rgiei"}],["path",{d:"M6 10H4a2 2 0 0 0-2 2v7a2 2 0 0 0 2 2h16a2 2 0 0 0 2-2V9a2 2 0 0 0-2-2h-2",key:"secmi2"}],["path",{d:"M6 21V5a2 2 0 0 1 2-2h8a2 2 0 0 1 2 2v16",key:"16ra0t"}]],aliases:["building-2"]};u.node;let f=(0,o.f)(u);var y=t.i(49882),w=t.i(20865),j=t.i(75387),v=t.i(13285),N=t.i(82022);function _({orderId:t,orderNumber:i,initialMerchantId:r,onClose:n}){let[d,o]=(0,a.useState)(!0),[p,l]=(0,a.useState)(null),[x,h]=(0,a.useState)([]),[u,z]=(0,a.useState)(0),[k,S]=(0,a.useState)(!1),[A,C]=(0,a.useState)("Within 24 hours"),[R,F]=(0,a.useState)("THYAGA OFFICE"),[O,E]=(0,a.useState)("JOY- 0710982629"),[T,D]=(0,a.useState)("No.2 Sulaiman Terrace, Colombo 5"),[P,I]=(0,a.useState)("");(0,a.useEffect)(()=>{(async()=>{let e=localStorage.getItem("thyaga_admin_token")||"";if(!e){l("Admin session expired. Please log in again."),o(!1);return}o(!0);try{let a=await c.k.getAdminOrderWaybills(e,t);if(a.success&&a.data){let t=a.data.waybills||[];h(t),void 0!==r&&z(Math.max(0,t.findIndex(t=>t.merchant.id===r))),a.data.waybills?.[0]&&(C(a.data.waybills[0].delivery_date||"Within 24 hours"),F(a.data.waybills[0].delivery_address||"THYAGA OFFICE"),E(a.data.waybills[0].dispatch_contact||"JOY- 0710982629"),D(a.data.waybills[0].store_address||"No.2 Sulaiman Terrace, Colombo 5")),a.data.order?.shipping_address&&I(`${a.data.order.shipping_address}, ${a.data.order.shipping_city||""}`.trim())}else l("Failed to generate waybills for this order.")}catch(t){l(t instanceof Error?t.message:"Failed to load waybills")}finally{o(!1)}})()},[t,r]);let L=async()=>{let e=window.open("","_blank");try{let a=k?null:x[u]?.merchant.id??0,i=await c.k.getAdminWaybillPrintPage(localStorage.getItem("thyaga_admin_token")||"",t,a,{delivery_date:A,delivery_address:R,dispatch_contact:O,store_address:T}),r=URL.createObjectURL(i);e&&(e.location.href=r),setTimeout(()=>URL.revokeObjectURL(r),6e4)}catch(t){e?.close(),l(t instanceof Error?t.message:"Could not open the printable waybill.")}},M=(0,a.useMemo)(()=>{if(k)return x;let t=x[u];return t?[t]:[]},[x,u,k]);return(0,e.jsxs)("div",{className:"jsx-3c3bf1466089c2f6 fixed inset-0 z-50 overflow-y-auto bg-black/60 backdrop-blur-xs flex items-center justify-center p-2 sm:p-4 waybill-modal-backdrop",children:[(0,e.jsxs)("div",{className:"jsx-3c3bf1466089c2f6 bg-gray-100 rounded-2xl max-w-4xl w-full max-h-[95vh] flex flex-col shadow-2xl overflow-hidden border border-gray-300 waybill-modal-shell",children:[(0,e.jsxs)("div",{className:"jsx-3c3bf1466089c2f6 no-print bg-white px-5 py-4 border-b border-gray-200 flex flex-wrap items-center justify-between gap-3",children:[(0,e.jsxs)("div",{className:"jsx-3c3bf1466089c2f6 flex items-center gap-2.5",children:[(0,e.jsx)("div",{className:"jsx-3c3bf1466089c2f6 w-8 h-8 rounded-xl bg-purple-100 text-[#36135d] flex items-center justify-center font-bold",children:(0,e.jsx)(f,{className:"w-4 h-4"})}),(0,e.jsxs)("div",{className:"jsx-3c3bf1466089c2f6",children:[(0,e.jsxs)("h2",{className:"jsx-3c3bf1466089c2f6 text-sm sm:text-base font-black text-gray-900 flex items-center gap-2",children:[(0,e.jsx)("span",{className:"jsx-3c3bf1466089c2f6",children:"Merchant Waybill Generator"}),(0,e.jsxs)("span",{className:"jsx-3c3bf1466089c2f6 text-xs bg-purple-100 text-[#36135d] px-2 py-0.5 rounded-full font-bold",children:["Order #",i]})]}),(0,e.jsx)("p",{className:"jsx-3c3bf1466089c2f6 text-[11px] text-gray-500",children:"Generate separate order collection forms for partner merchants"})]})]}),(0,e.jsxs)("div",{className:"jsx-3c3bf1466089c2f6 flex items-center gap-2",children:[(0,e.jsxs)("button",{onClick:()=>{window.print()},disabled:d||0===x.length,className:"jsx-3c3bf1466089c2f6 bg-[#36135d] hover:bg-[#4d1c83] text-white px-4 py-2 rounded-xl text-xs font-bold transition flex items-center gap-1.5 shadow-sm disabled:opacity-40 cursor-pointer",children:[(0,e.jsx)(g.f,{className:"w-3.5 h-3.5"}),(0,e.jsx)("span",{className:"jsx-3c3bf1466089c2f6",children:k?`Print All (${x.length})`:"Print Waybill"})]}),(0,e.jsx)("button",{onClick:n,className:"jsx-3c3bf1466089c2f6 text-gray-400 hover:text-gray-600 p-1.5 rounded-lg hover:bg-gray-100 transition",children:(0,e.jsx)(m.X,{className:"w-5 h-5"})})]})]}),!d&&x.length>0&&(0,e.jsxs)("div",{className:"jsx-3c3bf1466089c2f6 no-print bg-gray-50 px-5 py-2.5 border-b border-gray-200 flex flex-wrap items-center justify-between gap-2 text-xs",children:[(0,e.jsxs)("div",{className:"jsx-3c3bf1466089c2f6 flex items-center gap-1.5 flex-wrap",children:[(0,e.jsx)("span",{className:"jsx-3c3bf1466089c2f6 text-[11px] font-bold text-gray-500 uppercase mr-1",children:"Merchants:"}),x.map((t,a)=>{let i=!k&&u===a;return(0,e.jsxs)("button",{onClick:()=>{S(!1),z(a)},className:`jsx-3c3bf1466089c2f6 px-3 py-1.5 rounded-lg font-bold text-xs transition cursor-pointer flex items-center gap-1.5 ${i?"bg-[#36135d] text-white shadow-xs":"bg-white border border-gray-200 text-gray-700 hover:border-purple-300"}`,children:[(0,e.jsx)("span",{className:"jsx-3c3bf1466089c2f6",children:t.merchant.name}),(0,e.jsxs)("span",{className:`jsx-3c3bf1466089c2f6 text-[10px] px-1.5 py-0.2 rounded-full ${i?"bg-white/20 text-white":"bg-gray-100 text-gray-600"}`,children:[t.items.length," ",1===t.items.length?"item":"items"]})]},t.merchant.code||a)}),x.length>1&&(0,e.jsxs)("button",{onClick:()=>S(!0),className:`jsx-3c3bf1466089c2f6 px-3 py-1.5 rounded-lg font-bold text-xs transition cursor-pointer flex items-center gap-1 ${k?"bg-[#36135d] text-white shadow-xs":"bg-white border border-gray-200 text-gray-700 hover:border-purple-300"}`,children:[(0,e.jsx)(v.f,{className:"w-3 h-3"}),(0,e.jsxs)("span",{className:"jsx-3c3bf1466089c2f6",children:["All Merchants (",x.length,")"]})]})]}),(0,e.jsxs)("button",{type:"button",onClick:L,className:"jsx-3c3bf1466089c2f6 text-[#6d28d9] hover:text-[#5b21b6] font-bold text-[11px] flex items-center gap-1 ml-auto cursor-pointer",children:[(0,e.jsx)("span",{className:"jsx-3c3bf1466089c2f6",children:"Open in new tab"}),(0,e.jsx)(N.f,{className:"w-3 h-3"})]})]}),!d&&x.length>0&&(0,e.jsxs)("div",{className:"jsx-3c3bf1466089c2f6 no-print bg-purple-50/70 border-b border-purple-100 px-5 py-2.5 grid grid-cols-1 sm:grid-cols-3 gap-2.5 text-[11px]",children:[(0,e.jsxs)("div",{className:"jsx-3c3bf1466089c2f6",children:[(0,e.jsxs)("label",{className:"jsx-3c3bf1466089c2f6 block font-bold text-gray-700 mb-0.5 flex items-center gap-1",children:[(0,e.jsx)(y.f,{className:"w-3 h-3 text-[#36135d]"}),(0,e.jsx)("span",{className:"jsx-3c3bf1466089c2f6",children:"Delivery Date"})]}),(0,e.jsx)("div",{className:"jsx-3c3bf1466089c2f6 flex gap-1",children:(0,e.jsx)("input",{type:"text",value:A,onChange:t=>C(t.target.value),className:"jsx-3c3bf1466089c2f6 w-full bg-white border border-gray-300 rounded px-2 py-1 text-xs font-semibold focus:outline-hidden focus:border-[#36135d]"})})]}),(0,e.jsxs)("div",{className:"jsx-3c3bf1466089c2f6",children:[(0,e.jsxs)("label",{className:"jsx-3c3bf1466089c2f6 block font-bold text-gray-700 mb-0.5 flex items-center gap-1",children:[(0,e.jsx)(w.f,{className:"w-3 h-3 text-[#36135d]"}),(0,e.jsx)("span",{className:"jsx-3c3bf1466089c2f6",children:"Delivery Address"})]}),(0,e.jsxs)("div",{className:"jsx-3c3bf1466089c2f6 flex gap-1",children:[(0,e.jsx)("input",{type:"text",value:R,onChange:t=>F(t.target.value),className:"jsx-3c3bf1466089c2f6 w-full bg-white border border-gray-300 rounded px-2 py-1 text-xs font-semibold focus:outline-hidden focus:border-[#36135d]"}),P&&(0,e.jsx)("button",{type:"button",title:"Switch between THYAGA OFFICE and Customer Address",onClick:()=>F("THYAGA OFFICE"===R?P:"THYAGA OFFICE"),className:"jsx-3c3bf1466089c2f6 shrink-0 bg-white hover:bg-purple-100 text-purple-700 border border-purple-300 rounded px-1.5 py-1 text-[10px] font-bold",children:"Swap"})]})]}),(0,e.jsxs)("div",{className:"jsx-3c3bf1466089c2f6",children:[(0,e.jsxs)("label",{className:"jsx-3c3bf1466089c2f6 block font-bold text-gray-700 mb-0.5 flex items-center gap-1",children:[(0,e.jsx)(j.f,{className:"w-3 h-3 text-[#36135d]"}),(0,e.jsx)("span",{className:"jsx-3c3bf1466089c2f6",children:"Dispatch Contact"})]}),(0,e.jsx)("input",{type:"text",value:O,onChange:t=>E(t.target.value),className:"jsx-3c3bf1466089c2f6 w-full bg-white border border-gray-300 rounded px-2 py-1 text-xs font-semibold focus:outline-hidden focus:border-[#36135d]"})]})]}),(0,e.jsx)("div",{className:"jsx-3c3bf1466089c2f6 flex-1 overflow-y-auto p-4 sm:p-6 bg-gray-200/60 printable-waybill-content",children:d?(0,e.jsxs)("div",{className:"jsx-3c3bf1466089c2f6 p-16 flex flex-col items-center justify-center text-gray-400",children:[(0,e.jsx)(s.f,{className:"w-8 h-8 animate-spin text-[#36135d] mb-2"}),(0,e.jsx)("span",{className:"jsx-3c3bf1466089c2f6 text-xs font-semibold",children:"Generating merchant waybills..."})]}):p?(0,e.jsx)("div",{className:"jsx-3c3bf1466089c2f6 bg-red-50 border border-red-200 text-red-700 p-4 rounded-xl text-xs font-semibold text-center",children:p}):0===x.length?(0,e.jsx)("div",{className:"jsx-3c3bf1466089c2f6 p-16 text-center text-xs text-gray-400",children:"No items or merchants found for this order."}):(0,e.jsx)("div",{className:"jsx-3c3bf1466089c2f6 space-y-6",children:M.map((t,a)=>{let i=Math.max(2,10-t.items.length);return(0,e.jsxs)("div",{style:{minHeight:"900px"},className:"jsx-3c3bf1466089c2f6 waybill-paper-sheet bg-white max-w-[760px] mx-auto p-8 sm:p-12 rounded-sm shadow-md border border-gray-300 text-black font-mono select-text",children:[(0,e.jsxs)("div",{className:"jsx-3c3bf1466089c2f6 text-center mb-2",children:[(0,e.jsx)("div",{className:"jsx-3c3bf1466089c2f6 flex justify-center mb-1",children:(0,e.jsx)("img",{src:"/thyaga/logo.png",alt:"Thyaga Mall",onError:t=>{t.target.src="/logo.png"},className:"jsx-3c3bf1466089c2f6 h-12 w-auto object-contain mx-auto"})}),(0,e.jsx)("h1",{className:"jsx-3c3bf1466089c2f6 font-serif text-lg sm:text-xl font-bold tracking-[0.35em] text-gray-900 uppercase my-2",children:"O R D E R   F O R M"})]}),(0,e.jsx)("div",{className:"jsx-3c3bf1466089c2f6 border-b-2 border-black mb-4"}),(0,e.jsxs)("div",{className:"jsx-3c3bf1466089c2f6 grid grid-cols-2 gap-4 text-xs font-bold uppercase mb-4 leading-relaxed tracking-tight",children:[(0,e.jsxs)("div",{className:"jsx-3c3bf1466089c2f6 space-y-1",children:[(0,e.jsxs)("div",{className:"jsx-3c3bf1466089c2f6 flex justify-between sm:justify-start sm:gap-4",children:[(0,e.jsx)("span",{className:"jsx-3c3bf1466089c2f6 w-32 shrink-0",children:"ORDER NO"}),(0,e.jsx)("span",{className:"jsx-3c3bf1466089c2f6",children:t.order_no})]}),(0,e.jsxs)("div",{className:"jsx-3c3bf1466089c2f6 flex justify-between sm:justify-start sm:gap-4",children:[(0,e.jsx)("span",{className:"jsx-3c3bf1466089c2f6 w-32 shrink-0",children:"MERCHANT -"}),(0,e.jsx)("span",{className:"jsx-3c3bf1466089c2f6 font-black",children:t.merchant.name})]}),(0,e.jsxs)("div",{className:"jsx-3c3bf1466089c2f6 flex justify-between sm:justify-start sm:gap-4",children:[(0,e.jsx)("span",{className:"jsx-3c3bf1466089c2f6 w-32 shrink-0",children:"MERCHANT CODE"}),(0,e.jsx)("span",{className:"jsx-3c3bf1466089c2f6",children:t.merchant.code})]})]}),(0,e.jsxs)("div",{className:"jsx-3c3bf1466089c2f6 space-y-1",children:[(0,e.jsxs)("div",{className:"jsx-3c3bf1466089c2f6 flex justify-between sm:justify-start sm:gap-4",children:[(0,e.jsx)("span",{className:"jsx-3c3bf1466089c2f6 w-36 shrink-0",children:"DATE:"}),(0,e.jsx)("span",{className:"jsx-3c3bf1466089c2f6",children:t.date})]}),(0,e.jsxs)("div",{className:"jsx-3c3bf1466089c2f6 flex justify-between sm:justify-start sm:gap-4",children:[(0,e.jsx)("span",{className:"jsx-3c3bf1466089c2f6 w-36 shrink-0",children:"DELIVERY DATE"}),(0,e.jsx)("span",{className:"jsx-3c3bf1466089c2f6",children:A})]}),(0,e.jsxs)("div",{className:"jsx-3c3bf1466089c2f6 flex justify-between sm:justify-start sm:gap-4",children:[(0,e.jsx)("span",{className:"jsx-3c3bf1466089c2f6 w-36 shrink-0",children:"DELIVERY ADDRESS"}),(0,e.jsx)("span",{className:"jsx-3c3bf1466089c2f6 truncate",children:R})]})]})]}),(0,e.jsxs)("div",{className:"jsx-3c3bf1466089c2f6 border-2 border-black mb-6",children:[(0,e.jsxs)("table",{className:"jsx-3c3bf1466089c2f6 w-full text-xs border-collapse",children:[(0,e.jsx)("thead",{className:"jsx-3c3bf1466089c2f6",children:(0,e.jsxs)("tr",{className:"jsx-3c3bf1466089c2f6 border-b border-black font-bold uppercase text-black",children:[(0,e.jsx)("th",{className:"jsx-3c3bf1466089c2f6 p-2 text-left border-r border-black w-[55%]",children:"ITEM"}),(0,e.jsxs)("th",{className:"jsx-3c3bf1466089c2f6 p-2 text-center border-r border-black w-[12%]",children:["QTY",(0,e.jsx)("div",{className:"jsx-3c3bf1466089c2f6 text-[9px] -mt-1 tracking-tighter font-normal",children:"---"})]}),(0,e.jsxs)("th",{className:"jsx-3c3bf1466089c2f6 p-2 text-right border-r border-black w-[16%]",children:["PRICE",(0,e.jsx)("div",{className:"jsx-3c3bf1466089c2f6 text-[9px] -mt-1 tracking-tighter font-normal",children:"---"})]}),(0,e.jsxs)("th",{className:"jsx-3c3bf1466089c2f6 p-2 text-right w-[17%]",children:["TOTAL",(0,e.jsx)("div",{className:"jsx-3c3bf1466089c2f6 text-[9px] -mt-1 tracking-tighter font-normal",children:"---"})]})]})}),(0,e.jsxs)("tbody",{className:"jsx-3c3bf1466089c2f6",children:[t.items.map((t,a)=>(0,e.jsxs)("tr",{className:"jsx-3c3bf1466089c2f6 border-b border-gray-300",children:[(0,e.jsxs)("td",{className:"jsx-3c3bf1466089c2f6 p-2 border-r border-black font-semibold text-gray-900",children:[(0,e.jsx)("div",{className:"jsx-3c3bf1466089c2f6",children:t.product_name}),t.sku&&(0,e.jsxs)("div",{className:"jsx-3c3bf1466089c2f6 text-[10px] text-gray-500 font-normal",children:["SKU: ",t.sku]})]}),(0,e.jsx)("td",{className:"jsx-3c3bf1466089c2f6 p-2 border-r border-black text-center font-bold",children:t.quantity}),(0,e.jsx)("td",{className:"jsx-3c3bf1466089c2f6 p-2 border-r border-black text-right",children:Number(t.unit_price).toFixed(2)}),(0,e.jsx)("td",{className:"jsx-3c3bf1466089c2f6 p-2 text-right font-bold",children:Number(t.total_price).toFixed(2)})]},t.id||a)),Array.from({length:i}).map((t,a)=>(0,e.jsxs)("tr",{className:"jsx-3c3bf1466089c2f6 border-b border-gray-200 h-7",children:[(0,e.jsx)("td",{className:"jsx-3c3bf1466089c2f6 p-2 border-r border-black",children:" "}),(0,e.jsx)("td",{className:"jsx-3c3bf1466089c2f6 p-2 border-r border-black",children:" "}),(0,e.jsx)("td",{className:"jsx-3c3bf1466089c2f6 p-2 border-r border-black",children:" "}),(0,e.jsx)("td",{className:"jsx-3c3bf1466089c2f6 p-2",children:" "})]},`blank-${a}`))]})]}),(0,e.jsxs)("div",{className:"jsx-3c3bf1466089c2f6 grid grid-cols-2 border-t border-black text-xs",children:[(0,e.jsxs)("div",{className:"jsx-3c3bf1466089c2f6 p-3 border-r border-black flex flex-col justify-center space-y-4",children:[(0,e.jsxs)("div",{className:"jsx-3c3bf1466089c2f6 flex items-baseline gap-2 font-bold",children:[(0,e.jsx)("span",{className:"jsx-3c3bf1466089c2f6 shrink-0",children:t.pickup_label||"Pickup-"}),(0,e.jsx)("span",{className:"jsx-3c3bf1466089c2f6 flex-1 border-b border-black inline-block h-2"})]}),(0,e.jsxs)("div",{className:"jsx-3c3bf1466089c2f6 flex items-baseline gap-2 font-bold",children:[(0,e.jsx)("span",{className:"jsx-3c3bf1466089c2f6 shrink-0",children:t.delivery_label||"Delivery-"}),(0,e.jsx)("span",{className:"jsx-3c3bf1466089c2f6 flex-1 border-b border-black inline-block h-2"})]})]}),(0,e.jsxs)("div",{className:"jsx-3c3bf1466089c2f6 p-2.5 font-bold uppercase space-y-1",children:[(0,e.jsxs)("div",{className:"jsx-3c3bf1466089c2f6 flex justify-between",children:[(0,e.jsx)("span",{className:"jsx-3c3bf1466089c2f6",children:"SUBTOTAL"}),(0,e.jsx)("span",{className:"jsx-3c3bf1466089c2f6",children:Number(t.subtotal).toFixed(2)})]}),(0,e.jsxs)("div",{className:"jsx-3c3bf1466089c2f6 flex justify-between text-gray-700",children:[(0,e.jsx)("span",{className:"jsx-3c3bf1466089c2f6",children:"DELIVERY CHARGES"}),(0,e.jsx)("span",{className:"jsx-3c3bf1466089c2f6",children:t.delivery_charges>0?Number(t.delivery_charges).toFixed(2):"-"})]}),(0,e.jsxs)("div",{className:"jsx-3c3bf1466089c2f6 flex justify-between border-t border-black pt-1.5 font-black text-sm text-black",children:[(0,e.jsx)("span",{className:"jsx-3c3bf1466089c2f6",children:"GRAND TOTAL"}),(0,e.jsx)("span",{className:"jsx-3c3bf1466089c2f6",children:Number(t.grand_total).toFixed(2)})]})]})]})]}),(0,e.jsxs)("div",{className:"jsx-3c3bf1466089c2f6 flex justify-between items-center text-xs font-bold uppercase tracking-tight text-gray-900 pt-2",children:[(0,e.jsx)("div",{className:"jsx-3c3bf1466089c2f6",children:T}),(0,e.jsx)("div",{className:"jsx-3c3bf1466089c2f6",children:O})]})]},`${t.merchant.code}-${a}`)})})})]}),(0,e.jsx)(b.default,{id:"3c3bf1466089c2f6",children:"@media print{body{background:#fff!important;margin:0!important;padding:0!important}main{max-width:none!important;margin:0!important;padding:0!important}.no-print,.waybill-modal-backdrop>:not(.waybill-modal-shell),header,footer,nav,aside{display:none!important}.waybill-modal-backdrop{background:#fff!important;margin:0!important;padding:0!important;display:block!important;position:static!important;inset:auto!important;overflow:visible!important}.waybill-modal-shell{max-width:100%!important;max-height:none!important;box-shadow:none!important;background:#fff!important;border:none!important;border-radius:0!important;display:block!important;overflow:visible!important}.printable-waybill-content{background:#fff!important;margin:0!important;padding:0!important;display:block!important;overflow:visible!important}.waybill-paper-sheet{max-width:100%!important;min-height:0!important;box-shadow:none!important;page-break-after:always!important;break-after:page!important;break-inside:avoid!important;border:none!important;margin:0!important;padding:8mm 10mm!important}.waybill-paper-sheet:last-child{page-break-after:auto!important;break-after:auto!important}@page{size:A4 portrait;margin:10mm}}"})]})}let z={name:"hash",size:24,node:[["line",{x1:"4",x2:"20",y1:"9",y2:"9",key:"4lhtct"}],["line",{x1:"4",x2:"20",y1:"15",y2:"15",key:"vyu0kd"}],["line",{x1:"10",x2:"8",y1:"3",y2:"21",key:"1ggp8o"}],["line",{x1:"16",x2:"14",y1:"3",y2:"21",key:"weycgp"}]]};z.node;let k=(0,o.f)(z),S={name:"sticky-note",size:24,node:[["path",{d:"M21 9a2.4 2.4 0 0 0-.706-1.706l-3.588-3.588A2.4 2.4 0 0 0 15 3H5a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2z",key:"1dfntj"}],["path",{d:"M15 3v5a1 1 0 0 0 1 1h5",key:"6s6qgf"}]]};S.node;let A=(0,o.f)(S);var C=t.i(75183);function R({orderId:t,orderNumber:i,onClose:r}){let[d,o]=(0,a.useState)(null),[p,l]=(0,a.useState)(!0),[x,h]=(0,a.useState)(null),[u,f]=(0,a.useState)("a4"),[v,_]=(0,a.useState)(""),[z,S]=(0,a.useState)(""),[F,O]=(0,a.useState)(""),[E,T]=(0,a.useState)(""),[D,P]=(0,a.useState)(""),[I,L]=(0,a.useState)(""),[M,$]=(0,a.useState)(""),[H,U]=(0,a.useState)(!1);(0,a.useEffect)(()=>{let e=!1;return(async()=>{l(!0),h(null);try{let a=localStorage.getItem("thyaga_admin_token")||"",i=await c.k.getAdminOrderDeliveryNote(a,t);if(e)return;o(i.data),_(i.data.dispatch_date||""),S(i.data.courier_name||""),O(i.data.tracking_number||""),T(i.data.recipient.notes||""),P(i.data.sender.name||"Thyaga Mall"),L(i.data.sender.address||""),$(i.data.sender.phone||i.data.sender.dispatch_contact||"")}catch(t){e||h(t instanceof Error?t.message:"Failed to load parcel delivery note.")}finally{e||l(!1)}})(),()=>{e=!0}},[t]);let Y=async()=>{if(d&&!H){U(!0);try{let e=localStorage.getItem("thyaga_admin_token")||"",a=await c.k.getAdminDeliveryNotePrintPage(e,t,{dispatch_date:v,courier_name:z,tracking_number:F,delivery_notes:E,sender_name:D,sender_address:I,sender_phone:M,label_size:u}),i=URL.createObjectURL(a);window.open(i,"_blank","noopener,noreferrer"),setTimeout(()=>URL.revokeObjectURL(i),6e4)}catch(t){h(t instanceof Error?t.message:"Could not open printable parcel sticker.")}finally{U(!1)}}};return(0,e.jsxs)("div",{className:b.default.dynamic([["f02beb1531badd5c",["4x6"===u?`
                max-width: 100% !important;
                width: 100% !important;
                padding: 0 !important;
                border: none !important;
              `:`
                width: 105mm !important;
                max-width: 105mm !important;
                margin: 8mm auto 0 !important;
              `,"4x6"===u?".cut-hint { display: none !important; } @page { size: 100mm 150mm; margin: 2.5mm; }":"@page { size: A4 portrait; margin: 10mm; }"]]])+" fixed inset-0 z-50 overflow-y-auto bg-black/60 backdrop-blur-xs flex items-center justify-center p-2 sm:p-4 delivery-note-modal-backdrop",children:[(0,e.jsxs)("div",{className:b.default.dynamic([["f02beb1531badd5c",["4x6"===u?`
                max-width: 100% !important;
                width: 100% !important;
                padding: 0 !important;
                border: none !important;
              `:`
                width: 105mm !important;
                max-width: 105mm !important;
                margin: 8mm auto 0 !important;
              `,"4x6"===u?".cut-hint { display: none !important; } @page { size: 100mm 150mm; margin: 2.5mm; }":"@page { size: A4 portrait; margin: 10mm; }"]]])+" bg-gray-100 rounded-2xl max-w-4xl w-full max-h-[95vh] flex flex-col shadow-2xl overflow-hidden delivery-note-modal-shell",children:[(0,e.jsxs)("div",{className:b.default.dynamic([["f02beb1531badd5c",["4x6"===u?`
                max-width: 100% !important;
                width: 100% !important;
                padding: 0 !important;
                border: none !important;
              `:`
                width: 105mm !important;
                max-width: 105mm !important;
                margin: 8mm auto 0 !important;
              `,"4x6"===u?".cut-hint { display: none !important; } @page { size: 100mm 150mm; margin: 2.5mm; }":"@page { size: A4 portrait; margin: 10mm; }"]]])+" no-print bg-white px-5 py-4 border-b border-gray-200 flex flex-wrap items-center justify-between gap-3",children:[(0,e.jsxs)("div",{className:b.default.dynamic([["f02beb1531badd5c",["4x6"===u?`
                max-width: 100% !important;
                width: 100% !important;
                padding: 0 !important;
                border: none !important;
              `:`
                width: 105mm !important;
                max-width: 105mm !important;
                margin: 8mm auto 0 !important;
              `,"4x6"===u?".cut-hint { display: none !important; } @page { size: 100mm 150mm; margin: 2.5mm; }":"@page { size: A4 portrait; margin: 10mm; }"]]])+" flex items-center gap-2.5",children:[(0,e.jsx)("div",{className:b.default.dynamic([["f02beb1531badd5c",["4x6"===u?`
                max-width: 100% !important;
                width: 100% !important;
                padding: 0 !important;
                border: none !important;
              `:`
                width: 105mm !important;
                max-width: 105mm !important;
                margin: 8mm auto 0 !important;
              `,"4x6"===u?".cut-hint { display: none !important; } @page { size: 100mm 150mm; margin: 2.5mm; }":"@page { size: A4 portrait; margin: 10mm; }"]]])+" w-8 h-8 rounded-xl bg-emerald-100 text-emerald-700 flex items-center justify-center font-bold",children:(0,e.jsx)(n.f,{className:"w-4 h-4"})}),(0,e.jsxs)("div",{className:b.default.dynamic([["f02beb1531badd5c",["4x6"===u?`
                max-width: 100% !important;
                width: 100% !important;
                padding: 0 !important;
                border: none !important;
              `:`
                width: 105mm !important;
                max-width: 105mm !important;
                margin: 8mm auto 0 !important;
              `,"4x6"===u?".cut-hint { display: none !important; } @page { size: 100mm 150mm; margin: 2.5mm; }":"@page { size: A4 portrait; margin: 10mm; }"]]]),children:[(0,e.jsxs)("h2",{className:b.default.dynamic([["f02beb1531badd5c",["4x6"===u?`
                max-width: 100% !important;
                width: 100% !important;
                padding: 0 !important;
                border: none !important;
              `:`
                width: 105mm !important;
                max-width: 105mm !important;
                margin: 8mm auto 0 !important;
              `,"4x6"===u?".cut-hint { display: none !important; } @page { size: 100mm 150mm; margin: 2.5mm; }":"@page { size: A4 portrait; margin: 10mm; }"]]])+" text-sm sm:text-base font-black text-gray-900 flex items-center gap-2",children:[(0,e.jsx)("span",{className:b.default.dynamic([["f02beb1531badd5c",["4x6"===u?`
                max-width: 100% !important;
                width: 100% !important;
                padding: 0 !important;
                border: none !important;
              `:`
                width: 105mm !important;
                max-width: 105mm !important;
                margin: 8mm auto 0 !important;
              `,"4x6"===u?".cut-hint { display: none !important; } @page { size: 100mm 150mm; margin: 2.5mm; }":"@page { size: A4 portrait; margin: 10mm; }"]]]),children:"Parcel Delivery Sticker"}),(0,e.jsxs)("span",{className:b.default.dynamic([["f02beb1531badd5c",["4x6"===u?`
                max-width: 100% !important;
                width: 100% !important;
                padding: 0 !important;
                border: none !important;
              `:`
                width: 105mm !important;
                max-width: 105mm !important;
                margin: 8mm auto 0 !important;
              `,"4x6"===u?".cut-hint { display: none !important; } @page { size: 100mm 150mm; margin: 2.5mm; }":"@page { size: A4 portrait; margin: 10mm; }"]]])+" text-xs bg-emerald-100 text-emerald-800 px-2 py-0.5 rounded-full font-bold",children:["Order #",i]})]}),(0,e.jsx)("p",{className:b.default.dynamic([["f02beb1531badd5c",["4x6"===u?`
                max-width: 100% !important;
                width: 100% !important;
                padding: 0 !important;
                border: none !important;
              `:`
                width: 105mm !important;
                max-width: 105mm !important;
                margin: 8mm auto 0 !important;
              `,"4x6"===u?".cut-hint { display: none !important; } @page { size: 100mm 150mm; margin: 2.5mm; }":"@page { size: A4 portrait; margin: 10mm; }"]]])+" text-[11px] text-gray-500",children:"Shipping label to stick on the parcel with order, recipient, COD, and store return details"})]})]}),(0,e.jsxs)("div",{className:b.default.dynamic([["f02beb1531badd5c",["4x6"===u?`
                max-width: 100% !important;
                width: 100% !important;
                padding: 0 !important;
                border: none !important;
              `:`
                width: 105mm !important;
                max-width: 105mm !important;
                margin: 8mm auto 0 !important;
              `,"4x6"===u?".cut-hint { display: none !important; } @page { size: 100mm 150mm; margin: 2.5mm; }":"@page { size: A4 portrait; margin: 10mm; }"]]])+" flex flex-wrap items-center gap-2",children:[(0,e.jsxs)("div",{className:b.default.dynamic([["f02beb1531badd5c",["4x6"===u?`
                max-width: 100% !important;
                width: 100% !important;
                padding: 0 !important;
                border: none !important;
              `:`
                width: 105mm !important;
                max-width: 105mm !important;
                margin: 8mm auto 0 !important;
              `,"4x6"===u?".cut-hint { display: none !important; } @page { size: 100mm 150mm; margin: 2.5mm; }":"@page { size: A4 portrait; margin: 10mm; }"]]])+" inline-flex rounded-lg border border-gray-200 bg-gray-50 p-0.5 text-[11px] font-bold",children:[(0,e.jsx)("button",{type:"button",onClick:()=>f("a4"),className:b.default.dynamic([["f02beb1531badd5c",["4x6"===u?`
                max-width: 100% !important;
                width: 100% !important;
                padding: 0 !important;
                border: none !important;
              `:`
                width: 105mm !important;
                max-width: 105mm !important;
                margin: 8mm auto 0 !important;
              `,"4x6"===u?".cut-hint { display: none !important; } @page { size: 100mm 150mm; margin: 2.5mm; }":"@page { size: A4 portrait; margin: 10mm; }"]]])+" "+`px-2.5 py-1 rounded-md transition cursor-pointer ${"a4"===u?"bg-white text-[#36135d] shadow-xs":"text-gray-600 hover:text-gray-900"}`,children:"A4 Cut & Stick"}),(0,e.jsx)("button",{type:"button",onClick:()=>f("4x6"),className:b.default.dynamic([["f02beb1531badd5c",["4x6"===u?`
                max-width: 100% !important;
                width: 100% !important;
                padding: 0 !important;
                border: none !important;
              `:`
                width: 105mm !important;
                max-width: 105mm !important;
                margin: 8mm auto 0 !important;
              `,"4x6"===u?".cut-hint { display: none !important; } @page { size: 100mm 150mm; margin: 2.5mm; }":"@page { size: A4 portrait; margin: 10mm; }"]]])+" "+`px-2.5 py-1 rounded-md transition cursor-pointer ${"4x6"===u?"bg-white text-[#36135d] shadow-xs":"text-gray-600 hover:text-gray-900"}`,children:"4×6 Label"})]}),(0,e.jsxs)("button",{type:"button",onClick:Y,disabled:p||!d||H,className:b.default.dynamic([["f02beb1531badd5c",["4x6"===u?`
                max-width: 100% !important;
                width: 100% !important;
                padding: 0 !important;
                border: none !important;
              `:`
                width: 105mm !important;
                max-width: 105mm !important;
                margin: 8mm auto 0 !important;
              `,"4x6"===u?".cut-hint { display: none !important; } @page { size: 100mm 150mm; margin: 2.5mm; }":"@page { size: A4 portrait; margin: 10mm; }"]]])+" bg-white border border-gray-300 hover:border-[#36135d] text-gray-700 hover:text-[#36135d] px-3 py-2 rounded-xl text-xs font-bold transition flex items-center gap-1.5 disabled:opacity-40 cursor-pointer",children:[H?(0,e.jsx)(s.f,{className:"w-3.5 h-3.5 animate-spin"}):(0,e.jsx)(N.f,{className:"w-3.5 h-3.5"}),(0,e.jsx)("span",{className:b.default.dynamic([["f02beb1531badd5c",["4x6"===u?`
                max-width: 100% !important;
                width: 100% !important;
                padding: 0 !important;
                border: none !important;
              `:`
                width: 105mm !important;
                max-width: 105mm !important;
                margin: 8mm auto 0 !important;
              `,"4x6"===u?".cut-hint { display: none !important; } @page { size: 100mm 150mm; margin: 2.5mm; }":"@page { size: A4 portrait; margin: 10mm; }"]]]),children:"Open in new tab"})]}),(0,e.jsxs)("button",{type:"button",onClick:()=>{window.print()},disabled:p||!d,className:b.default.dynamic([["f02beb1531badd5c",["4x6"===u?`
                max-width: 100% !important;
                width: 100% !important;
                padding: 0 !important;
                border: none !important;
              `:`
                width: 105mm !important;
                max-width: 105mm !important;
                margin: 8mm auto 0 !important;
              `,"4x6"===u?".cut-hint { display: none !important; } @page { size: 100mm 150mm; margin: 2.5mm; }":"@page { size: A4 portrait; margin: 10mm; }"]]])+" bg-[#36135d] hover:bg-[#4d1c83] text-white px-4 py-2 rounded-xl text-xs font-bold transition flex items-center gap-1.5 shadow-sm disabled:opacity-40 cursor-pointer",children:[(0,e.jsx)(g.f,{className:"w-3.5 h-3.5"}),(0,e.jsx)("span",{className:b.default.dynamic([["f02beb1531badd5c",["4x6"===u?`
                max-width: 100% !important;
                width: 100% !important;
                padding: 0 !important;
                border: none !important;
              `:`
                width: 105mm !important;
                max-width: 105mm !important;
                margin: 8mm auto 0 !important;
              `,"4x6"===u?".cut-hint { display: none !important; } @page { size: 100mm 150mm; margin: 2.5mm; }":"@page { size: A4 portrait; margin: 10mm; }"]]]),children:"Print Sticker"})]}),(0,e.jsx)("button",{type:"button",onClick:r,"aria-label":"Close delivery note modal",className:b.default.dynamic([["f02beb1531badd5c",["4x6"===u?`
                max-width: 100% !important;
                width: 100% !important;
                padding: 0 !important;
                border: none !important;
              `:`
                width: 105mm !important;
                max-width: 105mm !important;
                margin: 8mm auto 0 !important;
              `,"4x6"===u?".cut-hint { display: none !important; } @page { size: 100mm 150mm; margin: 2.5mm; }":"@page { size: A4 portrait; margin: 10mm; }"]]])+" text-gray-400 hover:text-gray-600 p-1.5 rounded-lg hover:bg-gray-100 transition cursor-pointer",children:(0,e.jsx)(m.X,{className:"w-5 h-5"})})]})]}),!p&&d&&(0,e.jsxs)("div",{className:b.default.dynamic([["f02beb1531badd5c",["4x6"===u?`
                max-width: 100% !important;
                width: 100% !important;
                padding: 0 !important;
                border: none !important;
              `:`
                width: 105mm !important;
                max-width: 105mm !important;
                margin: 8mm auto 0 !important;
              `,"4x6"===u?".cut-hint { display: none !important; } @page { size: 100mm 150mm; margin: 2.5mm; }":"@page { size: A4 portrait; margin: 10mm; }"]]])+" no-print bg-emerald-50/70 border-b border-emerald-100 px-5 py-3 space-y-2.5 text-[11px]",children:[(0,e.jsxs)("div",{className:b.default.dynamic([["f02beb1531badd5c",["4x6"===u?`
                max-width: 100% !important;
                width: 100% !important;
                padding: 0 !important;
                border: none !important;
              `:`
                width: 105mm !important;
                max-width: 105mm !important;
                margin: 8mm auto 0 !important;
              `,"4x6"===u?".cut-hint { display: none !important; } @page { size: 100mm 150mm; margin: 2.5mm; }":"@page { size: A4 portrait; margin: 10mm; }"]]])+" grid grid-cols-1 sm:grid-cols-4 gap-2.5",children:[(0,e.jsxs)("div",{className:b.default.dynamic([["f02beb1531badd5c",["4x6"===u?`
                max-width: 100% !important;
                width: 100% !important;
                padding: 0 !important;
                border: none !important;
              `:`
                width: 105mm !important;
                max-width: 105mm !important;
                margin: 8mm auto 0 !important;
              `,"4x6"===u?".cut-hint { display: none !important; } @page { size: 100mm 150mm; margin: 2.5mm; }":"@page { size: A4 portrait; margin: 10mm; }"]]]),children:[(0,e.jsxs)("label",{className:b.default.dynamic([["f02beb1531badd5c",["4x6"===u?`
                max-width: 100% !important;
                width: 100% !important;
                padding: 0 !important;
                border: none !important;
              `:`
                width: 105mm !important;
                max-width: 105mm !important;
                margin: 8mm auto 0 !important;
              `,"4x6"===u?".cut-hint { display: none !important; } @page { size: 100mm 150mm; margin: 2.5mm; }":"@page { size: A4 portrait; margin: 10mm; }"]]])+" font-bold text-gray-700 mb-0.5 flex items-center gap-1",children:[(0,e.jsx)(y.f,{className:"w-3 h-3 text-emerald-700"}),(0,e.jsx)("span",{className:b.default.dynamic([["f02beb1531badd5c",["4x6"===u?`
                max-width: 100% !important;
                width: 100% !important;
                padding: 0 !important;
                border: none !important;
              `:`
                width: 105mm !important;
                max-width: 105mm !important;
                margin: 8mm auto 0 !important;
              `,"4x6"===u?".cut-hint { display: none !important; } @page { size: 100mm 150mm; margin: 2.5mm; }":"@page { size: A4 portrait; margin: 10mm; }"]]]),children:"Dispatch Date"})]}),(0,e.jsx)("input",{type:"text",value:v,onChange:t=>_(t.target.value),placeholder:"DD/MM/YYYY",className:b.default.dynamic([["f02beb1531badd5c",["4x6"===u?`
                max-width: 100% !important;
                width: 100% !important;
                padding: 0 !important;
                border: none !important;
              `:`
                width: 105mm !important;
                max-width: 105mm !important;
                margin: 8mm auto 0 !important;
              `,"4x6"===u?".cut-hint { display: none !important; } @page { size: 100mm 150mm; margin: 2.5mm; }":"@page { size: A4 portrait; margin: 10mm; }"]]])+" w-full bg-white border border-gray-300 rounded px-2 py-1 text-xs font-semibold focus:outline-hidden focus:border-[#36135d]"})]}),(0,e.jsxs)("div",{className:b.default.dynamic([["f02beb1531badd5c",["4x6"===u?`
                max-width: 100% !important;
                width: 100% !important;
                padding: 0 !important;
                border: none !important;
              `:`
                width: 105mm !important;
                max-width: 105mm !important;
                margin: 8mm auto 0 !important;
              `,"4x6"===u?".cut-hint { display: none !important; } @page { size: 100mm 150mm; margin: 2.5mm; }":"@page { size: A4 portrait; margin: 10mm; }"]]]),children:[(0,e.jsxs)("label",{className:b.default.dynamic([["f02beb1531badd5c",["4x6"===u?`
                max-width: 100% !important;
                width: 100% !important;
                padding: 0 !important;
                border: none !important;
              `:`
                width: 105mm !important;
                max-width: 105mm !important;
                margin: 8mm auto 0 !important;
              `,"4x6"===u?".cut-hint { display: none !important; } @page { size: 100mm 150mm; margin: 2.5mm; }":"@page { size: A4 portrait; margin: 10mm; }"]]])+" font-bold text-gray-700 mb-0.5 flex items-center gap-1",children:[(0,e.jsx)(n.f,{className:"w-3 h-3 text-emerald-700"}),(0,e.jsx)("span",{className:b.default.dynamic([["f02beb1531badd5c",["4x6"===u?`
                max-width: 100% !important;
                width: 100% !important;
                padding: 0 !important;
                border: none !important;
              `:`
                width: 105mm !important;
                max-width: 105mm !important;
                margin: 8mm auto 0 !important;
              `,"4x6"===u?".cut-hint { display: none !important; } @page { size: 100mm 150mm; margin: 2.5mm; }":"@page { size: A4 portrait; margin: 10mm; }"]]]),children:"Courier / Rider"})]}),(0,e.jsx)("input",{type:"text",value:z,onChange:t=>S(t.target.value),placeholder:"e.g. PromptXP",className:b.default.dynamic([["f02beb1531badd5c",["4x6"===u?`
                max-width: 100% !important;
                width: 100% !important;
                padding: 0 !important;
                border: none !important;
              `:`
                width: 105mm !important;
                max-width: 105mm !important;
                margin: 8mm auto 0 !important;
              `,"4x6"===u?".cut-hint { display: none !important; } @page { size: 100mm 150mm; margin: 2.5mm; }":"@page { size: A4 portrait; margin: 10mm; }"]]])+" w-full bg-white border border-gray-300 rounded px-2 py-1 text-xs font-semibold focus:outline-hidden focus:border-[#36135d]"})]}),(0,e.jsxs)("div",{className:b.default.dynamic([["f02beb1531badd5c",["4x6"===u?`
                max-width: 100% !important;
                width: 100% !important;
                padding: 0 !important;
                border: none !important;
              `:`
                width: 105mm !important;
                max-width: 105mm !important;
                margin: 8mm auto 0 !important;
              `,"4x6"===u?".cut-hint { display: none !important; } @page { size: 100mm 150mm; margin: 2.5mm; }":"@page { size: A4 portrait; margin: 10mm; }"]]]),children:[(0,e.jsxs)("label",{className:b.default.dynamic([["f02beb1531badd5c",["4x6"===u?`
                max-width: 100% !important;
                width: 100% !important;
                padding: 0 !important;
                border: none !important;
              `:`
                width: 105mm !important;
                max-width: 105mm !important;
                margin: 8mm auto 0 !important;
              `,"4x6"===u?".cut-hint { display: none !important; } @page { size: 100mm 150mm; margin: 2.5mm; }":"@page { size: A4 portrait; margin: 10mm; }"]]])+" font-bold text-gray-700 mb-0.5 flex items-center gap-1",children:[(0,e.jsx)(k,{className:"w-3 h-3 text-emerald-700"}),(0,e.jsx)("span",{className:b.default.dynamic([["f02beb1531badd5c",["4x6"===u?`
                max-width: 100% !important;
                width: 100% !important;
                padding: 0 !important;
                border: none !important;
              `:`
                width: 105mm !important;
                max-width: 105mm !important;
                margin: 8mm auto 0 !important;
              `,"4x6"===u?".cut-hint { display: none !important; } @page { size: 100mm 150mm; margin: 2.5mm; }":"@page { size: A4 portrait; margin: 10mm; }"]]]),children:"Tracking #"})]}),(0,e.jsx)("input",{type:"text",value:F,onChange:t=>O(t.target.value),placeholder:"Optional tracking ID",className:b.default.dynamic([["f02beb1531badd5c",["4x6"===u?`
                max-width: 100% !important;
                width: 100% !important;
                padding: 0 !important;
                border: none !important;
              `:`
                width: 105mm !important;
                max-width: 105mm !important;
                margin: 8mm auto 0 !important;
              `,"4x6"===u?".cut-hint { display: none !important; } @page { size: 100mm 150mm; margin: 2.5mm; }":"@page { size: A4 portrait; margin: 10mm; }"]]])+" w-full bg-white border border-gray-300 rounded px-2 py-1 text-xs font-semibold focus:outline-hidden focus:border-[#36135d]"})]}),(0,e.jsxs)("div",{className:b.default.dynamic([["f02beb1531badd5c",["4x6"===u?`
                max-width: 100% !important;
                width: 100% !important;
                padding: 0 !important;
                border: none !important;
              `:`
                width: 105mm !important;
                max-width: 105mm !important;
                margin: 8mm auto 0 !important;
              `,"4x6"===u?".cut-hint { display: none !important; } @page { size: 100mm 150mm; margin: 2.5mm; }":"@page { size: A4 portrait; margin: 10mm; }"]]]),children:[(0,e.jsxs)("label",{className:b.default.dynamic([["f02beb1531badd5c",["4x6"===u?`
                max-width: 100% !important;
                width: 100% !important;
                padding: 0 !important;
                border: none !important;
              `:`
                width: 105mm !important;
                max-width: 105mm !important;
                margin: 8mm auto 0 !important;
              `,"4x6"===u?".cut-hint { display: none !important; } @page { size: 100mm 150mm; margin: 2.5mm; }":"@page { size: A4 portrait; margin: 10mm; }"]]])+" font-bold text-gray-700 mb-0.5 flex items-center gap-1",children:[(0,e.jsx)(A,{className:"w-3 h-3 text-emerald-700"}),(0,e.jsx)("span",{className:b.default.dynamic([["f02beb1531badd5c",["4x6"===u?`
                max-width: 100% !important;
                width: 100% !important;
                padding: 0 !important;
                border: none !important;
              `:`
                width: 105mm !important;
                max-width: 105mm !important;
                margin: 8mm auto 0 !important;
              `,"4x6"===u?".cut-hint { display: none !important; } @page { size: 100mm 150mm; margin: 2.5mm; }":"@page { size: A4 portrait; margin: 10mm; }"]]]),children:"Delivery Note"})]}),(0,e.jsx)("input",{type:"text",value:E,onChange:t=>T(t.target.value),placeholder:"Landmark / instructions",className:b.default.dynamic([["f02beb1531badd5c",["4x6"===u?`
                max-width: 100% !important;
                width: 100% !important;
                padding: 0 !important;
                border: none !important;
              `:`
                width: 105mm !important;
                max-width: 105mm !important;
                margin: 8mm auto 0 !important;
              `,"4x6"===u?".cut-hint { display: none !important; } @page { size: 100mm 150mm; margin: 2.5mm; }":"@page { size: A4 portrait; margin: 10mm; }"]]])+" w-full bg-white border border-gray-300 rounded px-2 py-1 text-xs font-semibold focus:outline-hidden focus:border-[#36135d]"})]})]}),(0,e.jsxs)("div",{className:b.default.dynamic([["f02beb1531badd5c",["4x6"===u?`
                max-width: 100% !important;
                width: 100% !important;
                padding: 0 !important;
                border: none !important;
              `:`
                width: 105mm !important;
                max-width: 105mm !important;
                margin: 8mm auto 0 !important;
              `,"4x6"===u?".cut-hint { display: none !important; } @page { size: 100mm 150mm; margin: 2.5mm; }":"@page { size: A4 portrait; margin: 10mm; }"]]])+" grid grid-cols-1 sm:grid-cols-3 gap-2.5 pt-1 border-t border-emerald-200/60",children:[(0,e.jsxs)("div",{className:b.default.dynamic([["f02beb1531badd5c",["4x6"===u?`
                max-width: 100% !important;
                width: 100% !important;
                padding: 0 !important;
                border: none !important;
              `:`
                width: 105mm !important;
                max-width: 105mm !important;
                margin: 8mm auto 0 !important;
              `,"4x6"===u?".cut-hint { display: none !important; } @page { size: 100mm 150mm; margin: 2.5mm; }":"@page { size: A4 portrait; margin: 10mm; }"]]]),children:[(0,e.jsxs)("label",{className:b.default.dynamic([["f02beb1531badd5c",["4x6"===u?`
                max-width: 100% !important;
                width: 100% !important;
                padding: 0 !important;
                border: none !important;
              `:`
                width: 105mm !important;
                max-width: 105mm !important;
                margin: 8mm auto 0 !important;
              `,"4x6"===u?".cut-hint { display: none !important; } @page { size: 100mm 150mm; margin: 2.5mm; }":"@page { size: A4 portrait; margin: 10mm; }"]]])+" font-bold text-gray-700 mb-0.5 flex items-center gap-1",children:[(0,e.jsx)(C.f,{className:"w-3 h-3 text-emerald-700"}),(0,e.jsx)("span",{className:b.default.dynamic([["f02beb1531badd5c",["4x6"===u?`
                max-width: 100% !important;
                width: 100% !important;
                padding: 0 !important;
                border: none !important;
              `:`
                width: 105mm !important;
                max-width: 105mm !important;
                margin: 8mm auto 0 !important;
              `,"4x6"===u?".cut-hint { display: none !important; } @page { size: 100mm 150mm; margin: 2.5mm; }":"@page { size: A4 portrait; margin: 10mm; }"]]]),children:"From Store Name"})]}),(0,e.jsx)("input",{type:"text",value:D,onChange:t=>P(t.target.value),className:b.default.dynamic([["f02beb1531badd5c",["4x6"===u?`
                max-width: 100% !important;
                width: 100% !important;
                padding: 0 !important;
                border: none !important;
              `:`
                width: 105mm !important;
                max-width: 105mm !important;
                margin: 8mm auto 0 !important;
              `,"4x6"===u?".cut-hint { display: none !important; } @page { size: 100mm 150mm; margin: 2.5mm; }":"@page { size: A4 portrait; margin: 10mm; }"]]])+" w-full bg-white border border-gray-300 rounded px-2 py-1 text-xs font-semibold focus:outline-hidden focus:border-[#36135d]"})]}),(0,e.jsxs)("div",{className:b.default.dynamic([["f02beb1531badd5c",["4x6"===u?`
                max-width: 100% !important;
                width: 100% !important;
                padding: 0 !important;
                border: none !important;
              `:`
                width: 105mm !important;
                max-width: 105mm !important;
                margin: 8mm auto 0 !important;
              `,"4x6"===u?".cut-hint { display: none !important; } @page { size: 100mm 150mm; margin: 2.5mm; }":"@page { size: A4 portrait; margin: 10mm; }"]]]),children:[(0,e.jsxs)("label",{className:b.default.dynamic([["f02beb1531badd5c",["4x6"===u?`
                max-width: 100% !important;
                width: 100% !important;
                padding: 0 !important;
                border: none !important;
              `:`
                width: 105mm !important;
                max-width: 105mm !important;
                margin: 8mm auto 0 !important;
              `,"4x6"===u?".cut-hint { display: none !important; } @page { size: 100mm 150mm; margin: 2.5mm; }":"@page { size: A4 portrait; margin: 10mm; }"]]])+" font-bold text-gray-700 mb-0.5 flex items-center gap-1",children:[(0,e.jsx)(w.f,{className:"w-3 h-3 text-emerald-700"}),(0,e.jsx)("span",{className:b.default.dynamic([["f02beb1531badd5c",["4x6"===u?`
                max-width: 100% !important;
                width: 100% !important;
                padding: 0 !important;
                border: none !important;
              `:`
                width: 105mm !important;
                max-width: 105mm !important;
                margin: 8mm auto 0 !important;
              `,"4x6"===u?".cut-hint { display: none !important; } @page { size: 100mm 150mm; margin: 2.5mm; }":"@page { size: A4 portrait; margin: 10mm; }"]]]),children:"From Store Address"})]}),(0,e.jsx)("input",{type:"text",value:I,onChange:t=>L(t.target.value),className:b.default.dynamic([["f02beb1531badd5c",["4x6"===u?`
                max-width: 100% !important;
                width: 100% !important;
                padding: 0 !important;
                border: none !important;
              `:`
                width: 105mm !important;
                max-width: 105mm !important;
                margin: 8mm auto 0 !important;
              `,"4x6"===u?".cut-hint { display: none !important; } @page { size: 100mm 150mm; margin: 2.5mm; }":"@page { size: A4 portrait; margin: 10mm; }"]]])+" w-full bg-white border border-gray-300 rounded px-2 py-1 text-xs font-semibold focus:outline-hidden focus:border-[#36135d]"})]}),(0,e.jsxs)("div",{className:b.default.dynamic([["f02beb1531badd5c",["4x6"===u?`
                max-width: 100% !important;
                width: 100% !important;
                padding: 0 !important;
                border: none !important;
              `:`
                width: 105mm !important;
                max-width: 105mm !important;
                margin: 8mm auto 0 !important;
              `,"4x6"===u?".cut-hint { display: none !important; } @page { size: 100mm 150mm; margin: 2.5mm; }":"@page { size: A4 portrait; margin: 10mm; }"]]]),children:[(0,e.jsxs)("label",{className:b.default.dynamic([["f02beb1531badd5c",["4x6"===u?`
                max-width: 100% !important;
                width: 100% !important;
                padding: 0 !important;
                border: none !important;
              `:`
                width: 105mm !important;
                max-width: 105mm !important;
                margin: 8mm auto 0 !important;
              `,"4x6"===u?".cut-hint { display: none !important; } @page { size: 100mm 150mm; margin: 2.5mm; }":"@page { size: A4 portrait; margin: 10mm; }"]]])+" font-bold text-gray-700 mb-0.5 flex items-center gap-1",children:[(0,e.jsx)(j.f,{className:"w-3 h-3 text-emerald-700"}),(0,e.jsx)("span",{className:b.default.dynamic([["f02beb1531badd5c",["4x6"===u?`
                max-width: 100% !important;
                width: 100% !important;
                padding: 0 !important;
                border: none !important;
              `:`
                width: 105mm !important;
                max-width: 105mm !important;
                margin: 8mm auto 0 !important;
              `,"4x6"===u?".cut-hint { display: none !important; } @page { size: 100mm 150mm; margin: 2.5mm; }":"@page { size: A4 portrait; margin: 10mm; }"]]]),children:"From Contact #"})]}),(0,e.jsx)("input",{type:"text",value:M,onChange:t=>$(t.target.value),className:b.default.dynamic([["f02beb1531badd5c",["4x6"===u?`
                max-width: 100% !important;
                width: 100% !important;
                padding: 0 !important;
                border: none !important;
              `:`
                width: 105mm !important;
                max-width: 105mm !important;
                margin: 8mm auto 0 !important;
              `,"4x6"===u?".cut-hint { display: none !important; } @page { size: 100mm 150mm; margin: 2.5mm; }":"@page { size: A4 portrait; margin: 10mm; }"]]])+" w-full bg-white border border-gray-300 rounded px-2 py-1 text-xs font-semibold focus:outline-hidden focus:border-[#36135d]"})]})]})]}),(0,e.jsx)("div",{className:b.default.dynamic([["f02beb1531badd5c",["4x6"===u?`
                max-width: 100% !important;
                width: 100% !important;
                padding: 0 !important;
                border: none !important;
              `:`
                width: 105mm !important;
                max-width: 105mm !important;
                margin: 8mm auto 0 !important;
              `,"4x6"===u?".cut-hint { display: none !important; } @page { size: 100mm 150mm; margin: 2.5mm; }":"@page { size: A4 portrait; margin: 10mm; }"]]])+" flex-1 overflow-y-auto p-4 sm:p-6 bg-gray-200/70 printable-delivery-note-content",children:p?(0,e.jsxs)("div",{className:b.default.dynamic([["f02beb1531badd5c",["4x6"===u?`
                max-width: 100% !important;
                width: 100% !important;
                padding: 0 !important;
                border: none !important;
              `:`
                width: 105mm !important;
                max-width: 105mm !important;
                margin: 8mm auto 0 !important;
              `,"4x6"===u?".cut-hint { display: none !important; } @page { size: 100mm 150mm; margin: 2.5mm; }":"@page { size: A4 portrait; margin: 10mm; }"]]])+" p-16 flex flex-col items-center justify-center text-gray-400",children:[(0,e.jsx)(s.f,{className:"w-8 h-8 animate-spin text-[#36135d] mb-2"}),(0,e.jsx)("span",{className:b.default.dynamic([["f02beb1531badd5c",["4x6"===u?`
                max-width: 100% !important;
                width: 100% !important;
                padding: 0 !important;
                border: none !important;
              `:`
                width: 105mm !important;
                max-width: 105mm !important;
                margin: 8mm auto 0 !important;
              `,"4x6"===u?".cut-hint { display: none !important; } @page { size: 100mm 150mm; margin: 2.5mm; }":"@page { size: A4 portrait; margin: 10mm; }"]]])+" text-xs font-semibold",children:"Generating parcel delivery sticker..."})]}):x?(0,e.jsx)("div",{className:b.default.dynamic([["f02beb1531badd5c",["4x6"===u?`
                max-width: 100% !important;
                width: 100% !important;
                padding: 0 !important;
                border: none !important;
              `:`
                width: 105mm !important;
                max-width: 105mm !important;
                margin: 8mm auto 0 !important;
              `,"4x6"===u?".cut-hint { display: none !important; } @page { size: 100mm 150mm; margin: 2.5mm; }":"@page { size: A4 portrait; margin: 10mm; }"]]])+" bg-red-50 border border-red-200 text-red-700 p-4 rounded-xl text-xs font-semibold text-center",children:x}):d?(0,e.jsxs)("div",{className:b.default.dynamic([["f02beb1531badd5c",["4x6"===u?`
                max-width: 100% !important;
                width: 100% !important;
                padding: 0 !important;
                border: none !important;
              `:`
                width: 105mm !important;
                max-width: 105mm !important;
                margin: 8mm auto 0 !important;
              `,"4x6"===u?".cut-hint { display: none !important; } @page { size: 100mm 150mm; margin: 2.5mm; }":"@page { size: A4 portrait; margin: 10mm; }"]]])+" delivery-sticker-cut-frame max-w-[430px] mx-auto bg-white p-3.5 border border-dashed border-gray-400 rounded shadow-md text-black select-text",children:[(0,e.jsx)("div",{className:b.default.dynamic([["f02beb1531badd5c",["4x6"===u?`
                max-width: 100% !important;
                width: 100% !important;
                padding: 0 !important;
                border: none !important;
              `:`
                width: 105mm !important;
                max-width: 105mm !important;
                margin: 8mm auto 0 !important;
              `,"4x6"===u?".cut-hint { display: none !important; } @page { size: 100mm 150mm; margin: 2.5mm; }":"@page { size: A4 portrait; margin: 10mm; }"]]])+" cut-hint text-center text-[9px] font-bold tracking-widest uppercase text-gray-500 mb-2",children:"Parcel Delivery Sticker • Cut & Affix to Package"}),(0,e.jsxs)("div",{className:b.default.dynamic([["f02beb1531badd5c",["4x6"===u?`
                max-width: 100% !important;
                width: 100% !important;
                padding: 0 !important;
                border: none !important;
              `:`
                width: 105mm !important;
                max-width: 105mm !important;
                margin: 8mm auto 0 !important;
              `,"4x6"===u?".cut-hint { display: none !important; } @page { size: 100mm 150mm; margin: 2.5mm; }":"@page { size: A4 portrait; margin: 10mm; }"]]])+" border-2 border-black bg-white",children:[(0,e.jsxs)("div",{className:b.default.dynamic([["f02beb1531badd5c",["4x6"===u?`
                max-width: 100% !important;
                width: 100% !important;
                padding: 0 !important;
                border: none !important;
              `:`
                width: 105mm !important;
                max-width: 105mm !important;
                margin: 8mm auto 0 !important;
              `,"4x6"===u?".cut-hint { display: none !important; } @page { size: 100mm 150mm; margin: 2.5mm; }":"@page { size: A4 portrait; margin: 10mm; }"]]])+" flex items-center justify-between gap-3 px-3 py-2 border-b-2 border-black",children:[(0,e.jsx)("img",{src:"/thyaga/logo.png",alt:"Thyaga Mall",onError:t=>{t.target.src="/logo.png"},className:b.default.dynamic([["f02beb1531badd5c",["4x6"===u?`
                max-width: 100% !important;
                width: 100% !important;
                padding: 0 !important;
                border: none !important;
              `:`
                width: 105mm !important;
                max-width: 105mm !important;
                margin: 8mm auto 0 !important;
              `,"4x6"===u?".cut-hint { display: none !important; } @page { size: 100mm 150mm; margin: 2.5mm; }":"@page { size: A4 portrait; margin: 10mm; }"]]])+" h-7 w-auto object-contain"}),(0,e.jsxs)("div",{className:b.default.dynamic([["f02beb1531badd5c",["4x6"===u?`
                max-width: 100% !important;
                width: 100% !important;
                padding: 0 !important;
                border: none !important;
              `:`
                width: 105mm !important;
                max-width: 105mm !important;
                margin: 8mm auto 0 !important;
              `,"4x6"===u?".cut-hint { display: none !important; } @page { size: 100mm 150mm; margin: 2.5mm; }":"@page { size: A4 portrait; margin: 10mm; }"]]])+" text-right",children:[(0,e.jsx)("span",{className:b.default.dynamic([["f02beb1531badd5c",["4x6"===u?`
                max-width: 100% !important;
                width: 100% !important;
                padding: 0 !important;
                border: none !important;
              `:`
                width: 105mm !important;
                max-width: 105mm !important;
                margin: 8mm auto 0 !important;
              `,"4x6"===u?".cut-hint { display: none !important; } @page { size: 100mm 150mm; margin: 2.5mm; }":"@page { size: A4 portrait; margin: 10mm; }"]]])+" inline-block bg-black text-white text-[9px] font-extrabold tracking-widest uppercase px-2 py-0.5",children:"DELIVERY NOTE"}),(0,e.jsxs)("div",{className:b.default.dynamic([["f02beb1531badd5c",["4x6"===u?`
                max-width: 100% !important;
                width: 100% !important;
                padding: 0 !important;
                border: none !important;
              `:`
                width: 105mm !important;
                max-width: 105mm !important;
                margin: 8mm auto 0 !important;
              `,"4x6"===u?".cut-hint { display: none !important; } @page { size: 100mm 150mm; margin: 2.5mm; }":"@page { size: A4 portrait; margin: 10mm; }"]]])+" font-mono text-[10px] font-bold mt-0.5",children:["DATE: ",v||d.dispatch_date]})]})]}),(0,e.jsxs)("div",{className:b.default.dynamic([["f02beb1531badd5c",["4x6"===u?`
                max-width: 100% !important;
                width: 100% !important;
                padding: 0 !important;
                border: none !important;
              `:`
                width: 105mm !important;
                max-width: 105mm !important;
                margin: 8mm auto 0 !important;
              `,"4x6"===u?".cut-hint { display: none !important; } @page { size: 100mm 150mm; margin: 2.5mm; }":"@page { size: A4 portrait; margin: 10mm; }"]]])+" px-3 py-2 border-b-2 border-black bg-gray-50 flex items-center justify-between gap-2",children:[(0,e.jsxs)("div",{className:b.default.dynamic([["f02beb1531badd5c",["4x6"===u?`
                max-width: 100% !important;
                width: 100% !important;
                padding: 0 !important;
                border: none !important;
              `:`
                width: 105mm !important;
                max-width: 105mm !important;
                margin: 8mm auto 0 !important;
              `,"4x6"===u?".cut-hint { display: none !important; } @page { size: 100mm 150mm; margin: 2.5mm; }":"@page { size: A4 portrait; margin: 10mm; }"]]]),children:[(0,e.jsx)("div",{className:b.default.dynamic([["f02beb1531badd5c",["4x6"===u?`
                max-width: 100% !important;
                width: 100% !important;
                padding: 0 !important;
                border: none !important;
              `:`
                width: 105mm !important;
                max-width: 105mm !important;
                margin: 8mm auto 0 !important;
              `,"4x6"===u?".cut-hint { display: none !important; } @page { size: 100mm 150mm; margin: 2.5mm; }":"@page { size: A4 portrait; margin: 10mm; }"]]])+" text-[9px] font-extrabold uppercase tracking-wider text-gray-600",children:"Order Number"}),(0,e.jsx)("div",{className:b.default.dynamic([["f02beb1531badd5c",["4x6"===u?`
                max-width: 100% !important;
                width: 100% !important;
                padding: 0 !important;
                border: none !important;
              `:`
                width: 105mm !important;
                max-width: 105mm !important;
                margin: 8mm auto 0 !important;
              `,"4x6"===u?".cut-hint { display: none !important; } @page { size: 100mm 150mm; margin: 2.5mm; }":"@page { size: A4 portrait; margin: 10mm; }"]]])+" font-mono text-base font-black tracking-tight text-black",children:d.order_number})]}),(0,e.jsxs)("div",{className:b.default.dynamic([["f02beb1531badd5c",["4x6"===u?`
                max-width: 100% !important;
                width: 100% !important;
                padding: 0 !important;
                border: none !important;
              `:`
                width: 105mm !important;
                max-width: 105mm !important;
                margin: 8mm auto 0 !important;
              `,"4x6"===u?".cut-hint { display: none !important; } @page { size: 100mm 150mm; margin: 2.5mm; }":"@page { size: A4 portrait; margin: 10mm; }"]]])+" text-right font-mono text-[10px] font-bold",children:[(0,e.jsx)("div",{className:b.default.dynamic([["f02beb1531badd5c",["4x6"===u?`
                max-width: 100% !important;
                width: 100% !important;
                padding: 0 !important;
                border: none !important;
              `:`
                width: 105mm !important;
                max-width: 105mm !important;
                margin: 8mm auto 0 !important;
              `,"4x6"===u?".cut-hint { display: none !important; } @page { size: 100mm 150mm; margin: 2.5mm; }":"@page { size: A4 portrait; margin: 10mm; }"]]]),children:d.delivery_note_number}),(0,e.jsxs)("div",{className:b.default.dynamic([["f02beb1531badd5c",["4x6"===u?`
                max-width: 100% !important;
                width: 100% !important;
                padding: 0 !important;
                border: none !important;
              `:`
                width: 105mm !important;
                max-width: 105mm !important;
                margin: 8mm auto 0 !important;
              `,"4x6"===u?".cut-hint { display: none !important; } @page { size: 100mm 150mm; margin: 2.5mm; }":"@page { size: A4 portrait; margin: 10mm; }"]]]),children:[d.total_quantity," ",1===d.total_quantity?"ITEM":"ITEMS"]})]})]}),(z.trim()||F.trim())&&(0,e.jsxs)("div",{className:b.default.dynamic([["f02beb1531badd5c",["4x6"===u?`
                max-width: 100% !important;
                width: 100% !important;
                padding: 0 !important;
                border: none !important;
              `:`
                width: 105mm !important;
                max-width: 105mm !important;
                margin: 8mm auto 0 !important;
              `,"4x6"===u?".cut-hint { display: none !important; } @page { size: 100mm 150mm; margin: 2.5mm; }":"@page { size: A4 portrait; margin: 10mm; }"]]])+" px-3 py-1.5 border-b border-black flex items-center justify-between font-mono text-[10px] font-bold uppercase",children:[(0,e.jsx)("span",{className:b.default.dynamic([["f02beb1531badd5c",["4x6"===u?`
                max-width: 100% !important;
                width: 100% !important;
                padding: 0 !important;
                border: none !important;
              `:`
                width: 105mm !important;
                max-width: 105mm !important;
                margin: 8mm auto 0 !important;
              `,"4x6"===u?".cut-hint { display: none !important; } @page { size: 100mm 150mm; margin: 2.5mm; }":"@page { size: A4 portrait; margin: 10mm; }"]]]),children:z.trim()?`COURIER: ${z}`:"DISPATCH PARCEL"}),F.trim()&&(0,e.jsxs)("span",{className:b.default.dynamic([["f02beb1531badd5c",["4x6"===u?`
                max-width: 100% !important;
                width: 100% !important;
                padding: 0 !important;
                border: none !important;
              `:`
                width: 105mm !important;
                max-width: 105mm !important;
                margin: 8mm auto 0 !important;
              `,"4x6"===u?".cut-hint { display: none !important; } @page { size: 100mm 150mm; margin: 2.5mm; }":"@page { size: A4 portrait; margin: 10mm; }"]]]),children:["TRK: ",F]})]}),(0,e.jsxs)("div",{className:b.default.dynamic([["f02beb1531badd5c",["4x6"===u?`
                max-width: 100% !important;
                width: 100% !important;
                padding: 0 !important;
                border: none !important;
              `:`
                width: 105mm !important;
                max-width: 105mm !important;
                margin: 8mm auto 0 !important;
              `,"4x6"===u?".cut-hint { display: none !important; } @page { size: 100mm 150mm; margin: 2.5mm; }":"@page { size: A4 portrait; margin: 10mm; }"]]])+" px-3 py-3 border-b-2 border-black",children:[(0,e.jsx)("div",{className:b.default.dynamic([["f02beb1531badd5c",["4x6"===u?`
                max-width: 100% !important;
                width: 100% !important;
                padding: 0 !important;
                border: none !important;
              `:`
                width: 105mm !important;
                max-width: 105mm !important;
                margin: 8mm auto 0 !important;
              `,"4x6"===u?".cut-hint { display: none !important; } @page { size: 100mm 150mm; margin: 2.5mm; }":"@page { size: A4 portrait; margin: 10mm; }"]]])+" inline-block text-[9px] font-black uppercase tracking-widest border-b border-black pb-0.5 mb-1.5",children:"Deliver To (Customer Shipping Details)"}),(0,e.jsx)("div",{className:b.default.dynamic([["f02beb1531badd5c",["4x6"===u?`
                max-width: 100% !important;
                width: 100% !important;
                padding: 0 !important;
                border: none !important;
              `:`
                width: 105mm !important;
                max-width: 105mm !important;
                margin: 8mm auto 0 !important;
              `,"4x6"===u?".cut-hint { display: none !important; } @page { size: 100mm 150mm; margin: 2.5mm; }":"@page { size: A4 portrait; margin: 10mm; }"]]])+" text-[15px] font-black leading-tight text-black mb-1",children:d.recipient.name}),(0,e.jsx)("div",{className:b.default.dynamic([["f02beb1531badd5c",["4x6"===u?`
                max-width: 100% !important;
                width: 100% !important;
                padding: 0 !important;
                border: none !important;
              `:`
                width: 105mm !important;
                max-width: 105mm !important;
                margin: 8mm auto 0 !important;
              `,"4x6"===u?".cut-hint { display: none !important; } @page { size: 100mm 150mm; margin: 2.5mm; }":"@page { size: A4 portrait; margin: 10mm; }"]]])+" text-xs font-semibold leading-snug text-gray-900",children:d.recipient.address}),(0,e.jsxs)("div",{className:b.default.dynamic([["f02beb1531badd5c",["4x6"===u?`
                max-width: 100% !important;
                width: 100% !important;
                padding: 0 !important;
                border: none !important;
              `:`
                width: 105mm !important;
                max-width: 105mm !important;
                margin: 8mm auto 0 !important;
              `,"4x6"===u?".cut-hint { display: none !important; } @page { size: 100mm 150mm; margin: 2.5mm; }":"@page { size: A4 portrait; margin: 10mm; }"]]])+" text-xs font-extrabold uppercase mt-0.5",children:[d.recipient.city,d.recipient.postal_code?` - ${d.recipient.postal_code}`:""]}),(0,e.jsxs)("div",{className:b.default.dynamic([["f02beb1531badd5c",["4x6"===u?`
                max-width: 100% !important;
                width: 100% !important;
                padding: 0 !important;
                border: none !important;
              `:`
                width: 105mm !important;
                max-width: 105mm !important;
                margin: 8mm auto 0 !important;
              `,"4x6"===u?".cut-hint { display: none !important; } @page { size: 100mm 150mm; margin: 2.5mm; }":"@page { size: A4 portrait; margin: 10mm; }"]]])+" mt-2 inline-block border border-black bg-gray-50 px-2 py-0.5 font-mono text-xs font-black tracking-wide",children:["TEL: ",d.recipient.phone]}),E.trim()&&(0,e.jsxs)("div",{className:b.default.dynamic([["f02beb1531badd5c",["4x6"===u?`
                max-width: 100% !important;
                width: 100% !important;
                padding: 0 !important;
                border: none !important;
              `:`
                width: 105mm !important;
                max-width: 105mm !important;
                margin: 8mm auto 0 !important;
              `,"4x6"===u?".cut-hint { display: none !important; } @page { size: 100mm 150mm; margin: 2.5mm; }":"@page { size: A4 portrait; margin: 10mm; }"]]])+" mt-2 pt-1.5 border-t border-dashed border-gray-400 text-[10.5px]",children:[(0,e.jsx)("strong",{className:b.default.dynamic([["f02beb1531badd5c",["4x6"===u?`
                max-width: 100% !important;
                width: 100% !important;
                padding: 0 !important;
                border: none !important;
              `:`
                width: 105mm !important;
                max-width: 105mm !important;
                margin: 8mm auto 0 !important;
              `,"4x6"===u?".cut-hint { display: none !important; } @page { size: 100mm 150mm; margin: 2.5mm; }":"@page { size: A4 portrait; margin: 10mm; }"]]]),children:"Note:"})," ",E]})]}),(0,e.jsx)("div",{className:b.default.dynamic([["f02beb1531badd5c",["4x6"===u?`
                max-width: 100% !important;
                width: 100% !important;
                padding: 0 !important;
                border: none !important;
              `:`
                width: 105mm !important;
                max-width: 105mm !important;
                margin: 8mm auto 0 !important;
              `,"4x6"===u?".cut-hint { display: none !important; } @page { size: 100mm 150mm; margin: 2.5mm; }":"@page { size: A4 portrait; margin: 10mm; }"]]])+" "+`px-3 py-2 border-b-2 border-black font-mono text-xs font-black uppercase flex items-center justify-between ${d.totals.is_paid?"bg-gray-100 text-black":"bg-black text-white"}`,children:d.totals.is_paid?(0,e.jsxs)(e.Fragment,{children:[(0,e.jsx)("span",{className:b.default.dynamic([["f02beb1531badd5c",["4x6"===u?`
                max-width: 100% !important;
                width: 100% !important;
                padding: 0 !important;
                border: none !important;
              `:`
                width: 105mm !important;
                max-width: 105mm !important;
                margin: 8mm auto 0 !important;
              `,"4x6"===u?".cut-hint { display: none !important; } @page { size: 100mm 150mm; margin: 2.5mm; }":"@page { size: A4 portrait; margin: 10mm; }"]]]),children:"PREPAID ORDER"}),(0,e.jsx)("span",{className:b.default.dynamic([["f02beb1531badd5c",["4x6"===u?`
                max-width: 100% !important;
                width: 100% !important;
                padding: 0 !important;
                border: none !important;
              `:`
                width: 105mm !important;
                max-width: 105mm !important;
                margin: 8mm auto 0 !important;
              `,"4x6"===u?".cut-hint { display: none !important; } @page { size: 100mm 150mm; margin: 2.5mm; }":"@page { size: A4 portrait; margin: 10mm; }"]]]),children:"DO NOT COLLECT CASH"})]}):(0,e.jsxs)(e.Fragment,{children:[(0,e.jsx)("span",{className:b.default.dynamic([["f02beb1531badd5c",["4x6"===u?`
                max-width: 100% !important;
                width: 100% !important;
                padding: 0 !important;
                border: none !important;
              `:`
                width: 105mm !important;
                max-width: 105mm !important;
                margin: 8mm auto 0 !important;
              `,"4x6"===u?".cut-hint { display: none !important; } @page { size: 100mm 150mm; margin: 2.5mm; }":"@page { size: A4 portrait; margin: 10mm; }"]]]),children:"COD • COLLECT CASH"}),(0,e.jsxs)("span",{className:b.default.dynamic([["f02beb1531badd5c",["4x6"===u?`
                max-width: 100% !important;
                width: 100% !important;
                padding: 0 !important;
                border: none !important;
              `:`
                width: 105mm !important;
                max-width: 105mm !important;
                margin: 8mm auto 0 !important;
              `,"4x6"===u?".cut-hint { display: none !important; } @page { size: 100mm 150mm; margin: 2.5mm; }":"@page { size: A4 portrait; margin: 10mm; }"]]]),children:["RS. ",Number(d.totals.amount_to_collect).toFixed(2)]})]})}),(0,e.jsxs)("div",{className:b.default.dynamic([["f02beb1531badd5c",["4x6"===u?`
                max-width: 100% !important;
                width: 100% !important;
                padding: 0 !important;
                border: none !important;
              `:`
                width: 105mm !important;
                max-width: 105mm !important;
                margin: 8mm auto 0 !important;
              `,"4x6"===u?".cut-hint { display: none !important; } @page { size: 100mm 150mm; margin: 2.5mm; }":"@page { size: A4 portrait; margin: 10mm; }"]]])+" px-3 py-2 border-b-2 border-black text-[11px]",children:[(0,e.jsxs)("div",{className:b.default.dynamic([["f02beb1531badd5c",["4x6"===u?`
                max-width: 100% !important;
                width: 100% !important;
                padding: 0 !important;
                border: none !important;
              `:`
                width: 105mm !important;
                max-width: 105mm !important;
                margin: 8mm auto 0 !important;
              `,"4x6"===u?".cut-hint { display: none !important; } @page { size: 100mm 150mm; margin: 2.5mm; }":"@page { size: A4 portrait; margin: 10mm; }"]]])+" flex justify-between text-[9px] font-extrabold uppercase tracking-wider text-gray-600 mb-1",children:[(0,e.jsx)("span",{className:b.default.dynamic([["f02beb1531badd5c",["4x6"===u?`
                max-width: 100% !important;
                width: 100% !important;
                padding: 0 !important;
                border: none !important;
              `:`
                width: 105mm !important;
                max-width: 105mm !important;
                margin: 8mm auto 0 !important;
              `,"4x6"===u?".cut-hint { display: none !important; } @page { size: 100mm 150mm; margin: 2.5mm; }":"@page { size: A4 portrait; margin: 10mm; }"]]]),children:"Parcel Contents"}),(0,e.jsxs)("span",{className:b.default.dynamic([["f02beb1531badd5c",["4x6"===u?`
                max-width: 100% !important;
                width: 100% !important;
                padding: 0 !important;
                border: none !important;
              `:`
                width: 105mm !important;
                max-width: 105mm !important;
                margin: 8mm auto 0 !important;
              `,"4x6"===u?".cut-hint { display: none !important; } @page { size: 100mm 150mm; margin: 2.5mm; }":"@page { size: A4 portrait; margin: 10mm; }"]]]),children:["Total: Rs. ",Number(d.totals.total).toFixed(2)]})]}),(0,e.jsx)("ul",{className:b.default.dynamic([["f02beb1531badd5c",["4x6"===u?`
                max-width: 100% !important;
                width: 100% !important;
                padding: 0 !important;
                border: none !important;
              `:`
                width: 105mm !important;
                max-width: 105mm !important;
                margin: 8mm auto 0 !important;
              `,"4x6"===u?".cut-hint { display: none !important; } @page { size: 100mm 150mm; margin: 2.5mm; }":"@page { size: A4 portrait; margin: 10mm; }"]]])+" font-mono text-[10px] space-y-0.5",children:d.items.map((t,a)=>(0,e.jsxs)("li",{className:b.default.dynamic([["f02beb1531badd5c",["4x6"===u?`
                max-width: 100% !important;
                width: 100% !important;
                padding: 0 !important;
                border: none !important;
              `:`
                width: 105mm !important;
                max-width: 105mm !important;
                margin: 8mm auto 0 !important;
              `,"4x6"===u?".cut-hint { display: none !important; } @page { size: 100mm 150mm; margin: 2.5mm; }":"@page { size: A4 portrait; margin: 10mm; }"]]]),children:[t.quantity,"x ",t.product_name,t.sku?` [${t.sku}]`:""]},t.id||a))})]}),(0,e.jsxs)("div",{className:b.default.dynamic([["f02beb1531badd5c",["4x6"===u?`
                max-width: 100% !important;
                width: 100% !important;
                padding: 0 !important;
                border: none !important;
              `:`
                width: 105mm !important;
                max-width: 105mm !important;
                margin: 8mm auto 0 !important;
              `,"4x6"===u?".cut-hint { display: none !important; } @page { size: 100mm 150mm; margin: 2.5mm; }":"@page { size: A4 portrait; margin: 10mm; }"]]])+" px-3 py-2 border-b border-black bg-gray-50 text-[10.5px] leading-snug",children:[(0,e.jsx)("div",{className:b.default.dynamic([["f02beb1531badd5c",["4x6"===u?`
                max-width: 100% !important;
                width: 100% !important;
                padding: 0 !important;
                border: none !important;
              `:`
                width: 105mm !important;
                max-width: 105mm !important;
                margin: 8mm auto 0 !important;
              `,"4x6"===u?".cut-hint { display: none !important; } @page { size: 100mm 150mm; margin: 2.5mm; }":"@page { size: A4 portrait; margin: 10mm; }"]]])+" inline-block text-[9px] font-black uppercase tracking-widest border-b border-black pb-0.5 mb-1",children:"From (Store Return Address)"}),(0,e.jsx)("div",{className:b.default.dynamic([["f02beb1531badd5c",["4x6"===u?`
                max-width: 100% !important;
                width: 100% !important;
                padding: 0 !important;
                border: none !important;
              `:`
                width: 105mm !important;
                max-width: 105mm !important;
                margin: 8mm auto 0 !important;
              `,"4x6"===u?".cut-hint { display: none !important; } @page { size: 100mm 150mm; margin: 2.5mm; }":"@page { size: A4 portrait; margin: 10mm; }"]]])+" font-extrabold uppercase",children:D}),(0,e.jsx)("div",{className:b.default.dynamic([["f02beb1531badd5c",["4x6"===u?`
                max-width: 100% !important;
                width: 100% !important;
                padding: 0 !important;
                border: none !important;
              `:`
                width: 105mm !important;
                max-width: 105mm !important;
                margin: 8mm auto 0 !important;
              `,"4x6"===u?".cut-hint { display: none !important; } @page { size: 100mm 150mm; margin: 2.5mm; }":"@page { size: A4 portrait; margin: 10mm; }"]]]),children:I}),(0,e.jsxs)("div",{className:b.default.dynamic([["f02beb1531badd5c",["4x6"===u?`
                max-width: 100% !important;
                width: 100% !important;
                padding: 0 !important;
                border: none !important;
              `:`
                width: 105mm !important;
                max-width: 105mm !important;
                margin: 8mm auto 0 !important;
              `,"4x6"===u?".cut-hint { display: none !important; } @page { size: 100mm 150mm; margin: 2.5mm; }":"@page { size: A4 portrait; margin: 10mm; }"]]]),children:[(0,e.jsx)("strong",{className:b.default.dynamic([["f02beb1531badd5c",["4x6"===u?`
                max-width: 100% !important;
                width: 100% !important;
                padding: 0 !important;
                border: none !important;
              `:`
                width: 105mm !important;
                max-width: 105mm !important;
                margin: 8mm auto 0 !important;
              `,"4x6"===u?".cut-hint { display: none !important; } @page { size: 100mm 150mm; margin: 2.5mm; }":"@page { size: A4 portrait; margin: 10mm; }"]]]),children:"Contact:"})," ",M]})]}),(0,e.jsxs)("div",{className:b.default.dynamic([["f02beb1531badd5c",["4x6"===u?`
                max-width: 100% !important;
                width: 100% !important;
                padding: 0 !important;
                border: none !important;
              `:`
                width: 105mm !important;
                max-width: 105mm !important;
                margin: 8mm auto 0 !important;
              `,"4x6"===u?".cut-hint { display: none !important; } @page { size: 100mm 150mm; margin: 2.5mm; }":"@page { size: A4 portrait; margin: 10mm; }"]]])+" px-3 py-1.5 flex justify-between items-center font-mono text-[9px] font-bold",children:[(0,e.jsx)("span",{className:b.default.dynamic([["f02beb1531badd5c",["4x6"===u?`
                max-width: 100% !important;
                width: 100% !important;
                padding: 0 !important;
                border: none !important;
              `:`
                width: 105mm !important;
                max-width: 105mm !important;
                margin: 8mm auto 0 !important;
              `,"4x6"===u?".cut-hint { display: none !important; } @page { size: 100mm 150mm; margin: 2.5mm; }":"@page { size: A4 portrait; margin: 10mm; }"]]]),children:"HANDLE WITH CARE"}),(0,e.jsx)("span",{className:b.default.dynamic([["f02beb1531badd5c",["4x6"===u?`
                max-width: 100% !important;
                width: 100% !important;
                padding: 0 !important;
                border: none !important;
              `:`
                width: 105mm !important;
                max-width: 105mm !important;
                margin: 8mm auto 0 !important;
              `,"4x6"===u?".cut-hint { display: none !important; } @page { size: 100mm 150mm; margin: 2.5mm; }":"@page { size: A4 portrait; margin: 10mm; }"]]]),children:"RCV SIGN: __________________"})]})]})]}):null})]}),(0,e.jsx)(b.default,{id:"f02beb1531badd5c",dynamic:["4x6"===u?`
                max-width: 100% !important;
                width: 100% !important;
                padding: 0 !important;
                border: none !important;
              `:`
                width: 105mm !important;
                max-width: 105mm !important;
                margin: 8mm auto 0 !important;
              `,"4x6"===u?".cut-hint { display: none !important; } @page { size: 100mm 150mm; margin: 2.5mm; }":"@page { size: A4 portrait; margin: 10mm; }"],children:`@media print{body{background:#fff!important;margin:0!important;padding:0!important}.no-print,.delivery-note-modal-backdrop>:not(.delivery-note-modal-shell),header,footer,nav,aside{display:none!important}.delivery-note-modal-backdrop{background:#fff!important;padding:0!important;position:static!important}.delivery-note-modal-shell{max-width:100%!important;max-height:none!important;box-shadow:none!important;background:#fff!important;border-radius:0!important}.printable-delivery-note-content{background:#fff!important;margin:0!important;padding:0!important;display:block!important;overflow:visible!important}.delivery-sticker-cut-frame{${"4x6"===u?`
                max-width: 100% !important;
                width: 100% !important;
                padding: 0 !important;
                border: none !important;
              `:`
                width: 105mm !important;
                max-width: 105mm !important;
                margin: 8mm auto 0 !important;
              `};box-shadow:none!important}}`})]})}let F=[{value:"pending",label:"Pending",accentClass:"accent-amber-600 focus:ring-amber-500",headerClass:"text-amber-700"},{value:"processing",label:"Processing",accentClass:"accent-purple-700 focus:ring-purple-600",headerClass:"text-purple-700"},{value:"shipped",label:"Shipped",accentClass:"accent-blue-600 focus:ring-blue-500",headerClass:"text-blue-700"},{value:"delivered",label:"Delivered",accentClass:"accent-emerald-600 focus:ring-emerald-500",headerClass:"text-emerald-700"},{value:"cancelled",label:"Cancelled",accentClass:"accent-red-600 focus:ring-red-500",headerClass:"text-red-700"}];t.s(["default",0,function(){let t,[o,p]=(0,a.useState)([]),[x,b]=(0,a.useState)({current_page:1,last_page:1,total:0}),[g,u]=(0,a.useState)(""),[f,y]=(0,a.useState)(""),[w,j]=(0,a.useState)(!0),[v,N]=(0,a.useState)(null),[z,k]=(0,a.useState)(null),[S,A]=(0,a.useState)(null),[C,O]=(0,a.useState)(!1),[E,T]=(0,a.useState)(!1),[D,P]=(0,a.useState)({}),[I,L]=(0,a.useState)(null),[M,$]=(0,a.useState)(null),H=(t=new Map,v?.items?.forEach(e=>{let a=e.product?.merchant,i=a?.id??null,r=t.get(i)??{id:i,name:a?.name??"Thyaga In-House / Direct",items:[]};r.items.push(`${e.product_name} \xd7${e.quantity}`),t.set(i,r)}),Array.from(t.values())),U=async(t=1,e=f)=>{let a=localStorage.getItem("thyaga_admin_token")||"";if(a){j(!0);try{let i=await c.k.getAdminOrders(a,{page:t,status:g||void 0,search:e||void 0});i.success&&(p(i.data),b(i.pagination))}catch{}finally{j(!1)}}};(0,a.useEffect)(()=>{let t=new URLSearchParams(window.location.search).get("search");if(t&&!f){y(t),U(1,t),window.history.replaceState(null,"",window.location.pathname);return}U(1)},[g]);let Y=t=>{$(null),L(t),setTimeout(()=>L(null),3e3)},q=async t=>{if(!v)return;let e=localStorage.getItem("thyaga_admin_token")||"";if(e){T(!0);try{let a=await c.k.updateAdminOrderStatus(e,v.id,t);a.success&&(N(t=>t?{...t,order_status:a.data.order_status}:a.data),p(t=>t.map(t=>t.id===v.id?{...t,order_status:a.data.order_status}:t)),Y(`Order #${v.order_number} status changed to ${t.toUpperCase()}`),g&&g!==t&&U(x.current_page))}catch{$("Could not update order status. Please try again.")}finally{T(!1)}}},G=async(t,e)=>{if(t.order_status===e||D[t.id])return;let a=localStorage.getItem("thyaga_admin_token")||"";if(!a)return;let i=t.order_status;P(e=>({...e,[t.id]:!0})),p(a=>a.map(a=>a.id===t.id?{...a,order_status:e}:a)),v?.id===t.id&&N(t=>t?{...t,order_status:e}:null);try{let i=await c.k.updateAdminOrderStatus(a,t.id,e);if(i.success){let e=i.data.order_status;p(a=>a.map(a=>a.id===t.id?{...a,order_status:e}:a)),v?.id===t.id&&N(t=>t?{...t,order_status:e}:null),Y(`Order #${t.order_number} updated to ${e.toUpperCase()}`),g&&g!==e&&U(x.current_page)}else throw Error("Failed to update status")}catch{p(e=>e.map(e=>e.id===t.id?{...e,order_status:i}:e)),v?.id===t.id&&N(t=>t?{...t,order_status:i}:null),$(`Could not update Order #${t.order_number} status.`)}finally{P(e=>{let a={...e};return delete a[t.id],a})}};return(0,e.jsxs)("div",{className:"space-y-6",children:[(0,e.jsxs)("div",{className:`space-y-6 ${S||z?"print:hidden":""}`,children:[(0,e.jsxs)("div",{className:"bg-white rounded-2xl border border-gray-200/80 p-6 shadow-xs flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4",children:[(0,e.jsxs)("div",{children:[(0,e.jsx)("h1",{className:"text-xl sm:text-2xl font-black text-gray-900",children:"Order Fulfillment"}),(0,e.jsx)("p",{className:"text-xs text-gray-500",children:"Track and dispatch customer orders across Sri Lanka"})]}),(0,e.jsx)("button",{type:"button",onClick:()=>O(!0),className:"px-4 py-2 rounded-lg border border-purple-200 bg-purple-50 hover:bg-[#36135d] hover:text-white text-[#36135d] text-xs font-bold transition cursor-pointer",children:"Order numbers"})]}),I&&(0,e.jsxs)("div",{className:"p-3 bg-emerald-50 border border-emerald-200 text-emerald-800 text-xs rounded-xl font-semibold flex items-center gap-2",children:[(0,e.jsx)(r.f,{className:"w-4 h-4 text-emerald-600"}),(0,e.jsx)("span",{children:I})]}),M&&(0,e.jsxs)("div",{className:"p-3 bg-red-50 border border-red-200 text-red-800 text-xs rounded-xl font-semibold flex items-center justify-between gap-2",children:[(0,e.jsx)("span",{children:M}),(0,e.jsx)("button",{type:"button",onClick:()=>$(null),className:"text-red-500 hover:text-red-700 cursor-pointer",children:(0,e.jsx)(m.X,{className:"w-4 h-4"})})]}),(0,e.jsxs)("div",{className:"bg-white p-4 rounded-xl border border-gray-200/80 shadow-xs flex flex-wrap items-center justify-between gap-4",children:[(0,e.jsxs)("form",{onSubmit:t=>{t.preventDefault(),U(1)},className:"flex-1 max-w-md flex gap-2",children:[(0,e.jsx)("input",{type:"text",placeholder:"Search by order number or customer name...",value:f,onChange:t=>y(t.target.value),className:"flex-1 px-3 py-2 text-xs border border-gray-300 rounded-lg focus:outline-hidden focus:border-[#36135d]"}),(0,e.jsx)("button",{type:"submit",className:"bg-gray-100 hover:bg-[#36135d] hover:text-white px-3 py-2 rounded-lg text-xs font-bold transition cursor-pointer",children:(0,e.jsx)(i.f,{className:"w-3.5 h-3.5"})})]}),(0,e.jsxs)("div",{className:"flex items-center gap-2",children:[(0,e.jsx)("span",{className:"text-xs text-gray-500",children:"Status:"}),(0,e.jsxs)("select",{value:g,onChange:t=>u(t.target.value),className:"bg-gray-50 border border-gray-200 text-xs rounded-lg px-3 py-2 focus:outline-hidden",children:[(0,e.jsx)("option",{value:"",children:"All Orders"}),(0,e.jsx)("option",{value:"pending",children:"Pending"}),(0,e.jsx)("option",{value:"processing",children:"Processing"}),(0,e.jsx)("option",{value:"shipped",children:"Shipped"}),(0,e.jsx)("option",{value:"delivered",children:"Delivered"}),(0,e.jsx)("option",{value:"cancelled",children:"Cancelled"})]})]})]}),(0,e.jsx)("div",{className:"bg-white rounded-2xl border border-gray-200/80 shadow-xs overflow-hidden",children:(0,e.jsx)("div",{className:"overflow-x-auto",children:w?(0,e.jsxs)("div",{className:"p-16 flex flex-col items-center justify-center text-gray-400",children:[(0,e.jsx)(s.f,{className:"w-8 h-8 animate-spin text-[#36135d] mb-2"}),(0,e.jsx)("span",{className:"text-xs font-semibold",children:"Loading orders..."})]}):0===o.length?(0,e.jsx)("div",{className:"p-16 text-center text-xs text-gray-400",children:"No orders found."}):(0,e.jsxs)("table",{className:"w-full text-left text-xs",children:[(0,e.jsx)("thead",{className:"bg-gray-50 text-gray-500 font-bold uppercase text-[10px] border-b border-gray-100",children:(0,e.jsxs)("tr",{children:[(0,e.jsx)("th",{className:"p-3",children:"Order Number"}),(0,e.jsx)("th",{className:"p-3",children:"Customer"}),(0,e.jsx)("th",{className:"p-3",children:"Destination"}),(0,e.jsx)("th",{className:"p-3",children:"Total Amount"}),(0,e.jsx)("th",{className:"p-3",children:"Payment"}),(0,e.jsx)("th",{className:"p-3",children:"Status"}),F.map(t=>(0,e.jsx)("th",{className:`px-2 py-3 text-center whitespace-nowrap ${t.headerClass}`,children:t.label},t.value)),(0,e.jsx)("th",{className:"p-3 text-right",children:"Actions"})]})}),(0,e.jsx)("tbody",{className:"divide-y divide-gray-100",children:o.map(t=>{let a=!!D[t.id];return(0,e.jsxs)("tr",{className:"hover:bg-gray-50/50 transition",children:[(0,e.jsx)("td",{className:"p-3 font-bold text-[#36135d] whitespace-nowrap",children:t.order_number}),(0,e.jsxs)("td",{className:"p-3",children:[(0,e.jsx)("div",{className:"font-semibold text-gray-900",children:t.customer_name}),(0,e.jsx)("div",{className:"text-[10px] text-gray-400",children:t.customer_phone})]}),(0,e.jsx)("td",{className:"p-3 text-gray-600",children:"pickup"===t.delivery_method?(0,e.jsx)("span",{className:"inline-block rounded-full bg-emerald-100 px-2 py-0.5 text-[10px] font-bold uppercase text-emerald-800 whitespace-nowrap",children:"Store Pickup"}):t.shipping_city}),(0,e.jsxs)("td",{className:"p-3 font-black text-gray-900 whitespace-nowrap",children:["Rs. ",Number(t.total).toLocaleString()]}),(0,e.jsx)("td",{className:"p-3 uppercase font-semibold text-gray-600",children:t.payment_method}),(0,e.jsx)("td",{className:"p-3",children:(0,e.jsxs)("div",{className:"flex items-center gap-1.5",children:[(0,e.jsx)("span",{className:`px-2 py-0.5 rounded-full text-[10px] font-black uppercase whitespace-nowrap ${"delivered"===t.order_status?"bg-emerald-100 text-emerald-800":"shipped"===t.order_status?"bg-blue-100 text-blue-800":"processing"===t.order_status?"bg-purple-100 text-purple-800":"cancelled"===t.order_status?"bg-red-100 text-red-800":"bg-amber-100 text-amber-800"}`,children:t.order_status}),a&&(0,e.jsx)(s.f,{className:"w-3 h-3 animate-spin text-[#36135d] shrink-0"})]})}),F.map(i=>{let r=t.order_status===i.value;return(0,e.jsx)("td",{className:"px-2 py-3 text-center",children:(0,e.jsx)("input",{type:"checkbox",checked:r,disabled:a,onChange:()=>G(t,i.value),"aria-label":`Set order ${t.order_number} status to ${i.label}`,title:`Mark as ${i.label}`,className:`w-4 h-4 rounded border-gray-300 cursor-pointer disabled:opacity-50 disabled:cursor-wait ${i.accentClass}`})},i.value)}),(0,e.jsx)("td",{className:"p-3 text-right",children:(0,e.jsxs)("div",{className:"flex items-center justify-end gap-1.5",children:[(0,e.jsxs)("button",{onClick:()=>k({id:t.id,order_number:t.order_number}),className:"bg-purple-50 hover:bg-[#36135d] hover:text-white text-[#36135d] px-2.5 py-1.5 rounded-lg font-bold text-xs transition cursor-pointer flex items-center gap-1 border border-purple-200",title:"Generate Merchant Waybill",children:[(0,e.jsx)(l,{className:"w-3.5 h-3.5"}),(0,e.jsx)("span",{children:"Waybill"})]}),"pickup"!==t.delivery_method&&(0,e.jsxs)("button",{type:"button",onClick:()=>A({id:t.id,order_number:t.order_number}),className:"bg-emerald-50 hover:bg-emerald-700 hover:text-white text-emerald-700 px-2.5 py-1.5 rounded-lg font-bold text-xs transition cursor-pointer flex items-center gap-1 border border-emerald-200 whitespace-nowrap",title:"Generate Customer Delivery Note",children:[(0,e.jsx)(n.f,{className:"w-3.5 h-3.5"}),(0,e.jsx)("span",{children:"Delivery Note"})]}),(0,e.jsxs)("button",{onClick:()=>N(t),className:"bg-gray-100 hover:bg-gray-800 hover:text-white text-gray-700 px-2.5 py-1.5 rounded-lg font-bold text-xs transition cursor-pointer flex items-center gap-1",children:[(0,e.jsx)(d.f,{className:"w-3.5 h-3.5"}),(0,e.jsx)("span",{children:"Manage"})]})]})})]},t.id)})})]})})}),x.last_page>1&&(0,e.jsxs)("div",{className:"bg-white p-3 rounded-xl border border-gray-100 flex items-center justify-between text-xs text-gray-600",children:[(0,e.jsxs)("span",{children:["Page ",x.current_page," of ",x.last_page," (",x.total," total orders)"]}),(0,e.jsxs)("div",{className:"flex gap-2",children:[(0,e.jsx)("button",{disabled:x.current_page<=1,onClick:()=>U(x.current_page-1),className:"px-3 py-1 rounded border border-gray-200 disabled:opacity-40 hover:bg-gray-50 cursor-pointer",children:"Previous"}),(0,e.jsx)("button",{disabled:x.current_page>=x.last_page,onClick:()=>U(x.current_page+1),className:"px-3 py-1 rounded border border-gray-200 disabled:opacity-40 hover:bg-gray-50 cursor-pointer",children:"Next"})]})]}),v&&(0,e.jsx)("div",{className:"fixed inset-0 z-50 overflow-y-auto bg-black/50 backdrop-blur-xs flex items-center justify-center p-4",children:(0,e.jsxs)("div",{className:"bg-white rounded-2xl max-w-lg w-full max-h-[92vh] overflow-y-auto p-6 shadow-2xl space-y-4",children:[(0,e.jsxs)("div",{className:"flex items-center justify-between border-b border-gray-100 pb-3",children:[(0,e.jsxs)("div",{children:[(0,e.jsxs)("h3",{className:"text-base font-black text-gray-900",children:["Order Details: ",v.order_number]}),(0,e.jsxs)("span",{className:"text-[11px] text-gray-400",children:["Placed on ",new Date(v.created_at).toLocaleString()]})]}),(0,e.jsx)("button",{onClick:()=>N(null),className:"text-gray-400 hover:text-gray-600",children:(0,e.jsx)(m.X,{className:"w-5 h-5"})})]}),(0,e.jsxs)("div",{className:"space-y-4 text-xs",children:[(0,e.jsxs)("div",{className:"bg-gray-50 p-3.5 rounded-xl space-y-1 text-gray-700",children:[(0,e.jsxs)("div",{children:[(0,e.jsx)("strong",{children:"Customer:"})," ",v.customer_name]}),(0,e.jsxs)("div",{children:[(0,e.jsx)("strong",{children:"Email:"})," ",v.customer_email]}),(0,e.jsxs)("div",{children:[(0,e.jsx)("strong",{children:"Phone:"})," ",v.customer_phone]}),(0,e.jsxs)("div",{children:[(0,e.jsx)("strong",{children:"pickup"===v.delivery_method?"Store Pickup at:":"Shipping Address:"})," ",v.shipping_address,", ",v.shipping_city]}),v.notes&&(0,e.jsxs)("div",{children:[(0,e.jsx)("strong",{children:"Notes:"})," ",v.notes]})]}),(0,e.jsxs)("div",{children:[(0,e.jsxs)("h4",{className:"font-bold text-gray-900 uppercase text-[10px] tracking-wider mb-2",children:["Purchased Items (",v.items?.length||0,")"]}),(0,e.jsx)("div",{className:"space-y-2 max-h-40 overflow-y-auto pr-1",children:v.items?.map(t=>(0,e.jsxs)("div",{className:"flex justify-between items-center p-2 border border-gray-100 rounded-lg",children:[(0,e.jsxs)("div",{children:[(0,e.jsx)("div",{className:"font-bold text-gray-800",children:t.product_name}),(0,e.jsxs)("span",{className:"text-gray-400",children:["Qty: ",t.quantity," × Rs. ",Number(t.unit_price).toLocaleString()]})]}),(0,e.jsxs)("span",{className:"font-bold text-gray-900",children:["Rs. ",Number(t.total_price).toLocaleString()]})]},t.id||t.product_id))})]}),(0,e.jsxs)("div",{className:"pt-2 border-t border-gray-100 space-y-1 text-gray-600",children:[(0,e.jsxs)("div",{className:"flex justify-between",children:[(0,e.jsx)("span",{children:"Subtotal:"}),(0,e.jsxs)("span",{children:["Rs. ",Number(v.subtotal).toLocaleString()]})]}),Number(v.discount)>0&&(0,e.jsxs)("div",{className:"flex justify-between text-emerald-700 font-semibold",children:[(0,e.jsx)("span",{children:"Voucher Discount:"}),(0,e.jsxs)("span",{children:["- Rs. ",Number(v.discount).toLocaleString()]})]}),(0,e.jsxs)("div",{className:"flex justify-between",children:[(0,e.jsx)("span",{children:"pickup"===v.delivery_method?"Store Pickup:":"Delivery Fee:"}),(0,e.jsxs)("span",{children:["Rs. ",Number(v.shipping_fee).toLocaleString()]})]}),(0,e.jsxs)("div",{className:"flex justify-between text-sm font-black text-gray-900 pt-1 border-t border-gray-100",children:[(0,e.jsx)("span",{children:"Total Payable:"}),(0,e.jsxs)("span",{className:"text-[#36135d]",children:["Rs. ",Number(v.total).toLocaleString()]})]})]}),(0,e.jsxs)("div",{className:"pt-3 border-t border-gray-100",children:[(0,e.jsx)("label",{className:"block font-bold text-gray-800 mb-1.5",children:"Update Order Fulfillment Status:"}),(0,e.jsxs)("div",{className:"flex items-center gap-2",children:[(0,e.jsxs)("select",{disabled:E,value:v.order_status,onChange:t=>q(t.target.value),className:"flex-1 bg-purple-50 border border-purple-200 text-xs font-bold text-[#36135d] rounded-lg px-3 py-2 focus:outline-hidden",children:[(0,e.jsx)("option",{value:"pending",children:"Pending (Awaiting Confirmation)"}),(0,e.jsx)("option",{value:"processing",children:"Processing (Packing / Ready)"}),(0,e.jsx)("option",{value:"shipped",children:"Shipped (Handed to Courier)"}),(0,e.jsx)("option",{value:"delivered",children:"Delivered (Successfully Received)"}),(0,e.jsx)("option",{value:"cancelled",children:"Cancelled"})]}),E&&(0,e.jsx)(s.f,{className:"w-4 h-4 animate-spin text-[#36135d]"})]})]}),"pickup"!==v.delivery_method&&(0,e.jsxs)("div",{className:"pt-3 border-t border-gray-100 flex items-center justify-between gap-3",children:[(0,e.jsxs)("div",{children:[(0,e.jsx)("h4",{className:"font-bold text-gray-900 uppercase text-[10px] tracking-wider",children:"Customer Delivery Note"}),(0,e.jsx)("p",{className:"text-[11px] text-gray-400",children:"Printable dispatch slip with recipient address & COD summary"})]}),(0,e.jsxs)("button",{type:"button",onClick:()=>A({id:v.id,order_number:v.order_number}),className:"shrink-0 bg-emerald-50 hover:bg-emerald-700 hover:text-white text-emerald-700 px-3 py-1.5 rounded-lg font-bold transition cursor-pointer flex items-center gap-1 border border-emerald-200",children:[(0,e.jsx)(n.f,{className:"w-3.5 h-3.5"}),(0,e.jsx)("span",{children:"Delivery Note"})]})]}),(0,e.jsxs)("div",{className:"pt-3 border-t border-gray-100 space-y-2",children:[(0,e.jsxs)("h4",{className:"font-bold text-gray-900 uppercase text-[10px] tracking-wider",children:["Waybills by Merchant (",H.length,")"]}),H.map(t=>(0,e.jsxs)("div",{className:"flex items-center justify-between gap-3 p-2 border border-gray-100 rounded-lg",children:[(0,e.jsxs)("div",{className:"min-w-0",children:[(0,e.jsx)("div",{className:"font-bold text-gray-800 truncate",children:t.name}),(0,e.jsx)("div",{className:"text-gray-400 truncate",title:t.items.join(", "),children:t.items.join(", ")})]}),(0,e.jsxs)("button",{type:"button",onClick:()=>k({id:v.id,order_number:v.order_number,merchantId:t.id}),className:"shrink-0 bg-purple-50 hover:bg-[#36135d] hover:text-white text-[#36135d] px-2.5 py-1.5 rounded-lg font-bold transition cursor-pointer flex items-center gap-1 border border-purple-200",children:[(0,e.jsx)(l,{className:"w-3.5 h-3.5"}),(0,e.jsx)("span",{children:"Waybill"})]})]},t.id??"direct"))]})]})]})}),C&&(0,e.jsx)(h,{onClose:()=>O(!1),onSaved:t=>{O(!1),Y(t)}})]}),z&&(0,e.jsx)(_,{orderId:z.id,orderNumber:z.order_number,initialMerchantId:z.merchantId,onClose:()=>k(null)}),S&&(0,e.jsx)(R,{orderId:S.id,orderNumber:S.order_number,onClose:()=>A(null)})]})}],84690)}]);