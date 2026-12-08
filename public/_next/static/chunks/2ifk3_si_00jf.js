(globalThis.TURBOPACK||(globalThis.TURBOPACK=[])).push(["object"==typeof document?document.currentScript:void 0,16015,(t,e,a)=>{},98547,(t,e,a)=>{var r=t.i(47167);t.r(16015);var i=t.r(71645),n=i&&"object"==typeof i&&"default"in i?i:{default:i},m=void 0!==r.default&&r.default.env&&!0,d=function(t){return"[object String]"===Object.prototype.toString.call(t)},s=function(){function t(t){var e=void 0===t?{}:t,a=e.name,r=void 0===a?"stylesheet":a,i=e.optimizeForSpeed,n=void 0===i?m:i;o(d(r),"`name` must be a string"),this._name=r,this._deletedRulePlaceholder="#"+r+"-deleted-rule____{}",o("boolean"==typeof n,"`optimizeForSpeed` must be a boolean"),this._optimizeForSpeed=n,this._serverSheet=void 0,this._tags=[],this._injected=!1,this._rulesCount=0;var s="u">typeof window&&document.querySelector('meta[property="csp-nonce"]');this._nonce=s?s.getAttribute("content"):null}var e,a=t.prototype;return a.setOptimizeForSpeed=function(t){o("boolean"==typeof t,"`setOptimizeForSpeed` accepts a boolean"),o(0===this._rulesCount,"optimizeForSpeed cannot be when rules have already been inserted"),this.flush(),this._optimizeForSpeed=t,this.inject()},a.isOptimizeForSpeed=function(){return this._optimizeForSpeed},a.inject=function(){var t=this;if(o(!this._injected,"sheet already injected"),this._injected=!0,"u">typeof window&&this._optimizeForSpeed){this._tags[0]=this.makeStyleTag(this._name),this._optimizeForSpeed="insertRule"in this.getSheet(),this._optimizeForSpeed||(m||console.warn("StyleSheet: optimizeForSpeed mode not supported falling back to standard mode."),this.flush(),this._injected=!0);return}this._serverSheet={cssRules:[],insertRule:function(e,a){return"number"==typeof a?t._serverSheet.cssRules[a]={cssText:e}:t._serverSheet.cssRules.push({cssText:e}),a},deleteRule:function(e){t._serverSheet.cssRules[e]=null}}},a.getSheetForTag=function(t){if(t.sheet)return t.sheet;for(var e=0;e<document.styleSheets.length;e++)if(document.styleSheets[e].ownerNode===t)return document.styleSheets[e]},a.getSheet=function(){return this.getSheetForTag(this._tags[this._tags.length-1])},a.insertRule=function(t,e){if(o(d(t),"`insertRule` accepts only strings"),"u"<typeof window)return"number"!=typeof e&&(e=this._serverSheet.cssRules.length),this._serverSheet.insertRule(t,e),this._rulesCount++;if(this._optimizeForSpeed){var a=this.getSheet();"number"!=typeof e&&(e=a.cssRules.length);try{a.insertRule(t,e)}catch(e){return m||console.warn("StyleSheet: illegal rule: \n\n"+t+"\n\nSee https://stackoverflow.com/q/20007992 for more info"),-1}}else{var r=this._tags[e];this._tags.push(this.makeStyleTag(this._name,t,r))}return this._rulesCount++},a.replaceRule=function(t,e){if(this._optimizeForSpeed||"u"<typeof window){var a="u">typeof window?this.getSheet():this._serverSheet;if(e.trim()||(e=this._deletedRulePlaceholder),!a.cssRules[t])return t;a.deleteRule(t);try{a.insertRule(e,t)}catch(r){m||console.warn("StyleSheet: illegal rule: \n\n"+e+"\n\nSee https://stackoverflow.com/q/20007992 for more info"),a.insertRule(this._deletedRulePlaceholder,t)}}else{var r=this._tags[t];o(r,"old rule at index `"+t+"` not found"),r.textContent=e}return t},a.deleteRule=function(t){if("u"<typeof window)return void this._serverSheet.deleteRule(t);if(this._optimizeForSpeed)this.replaceRule(t,"");else{var e=this._tags[t];o(e,"rule at index `"+t+"` not found"),e.parentNode.removeChild(e),this._tags[t]=null}},a.flush=function(){this._injected=!1,this._rulesCount=0,"u">typeof window?(this._tags.forEach(function(t){return t&&t.parentNode.removeChild(t)}),this._tags=[]):this._serverSheet.cssRules=[]},a.cssRules=function(){var t=this;return"u"<typeof window?this._serverSheet.cssRules:this._tags.reduce(function(e,a){return a?e=e.concat(Array.prototype.map.call(t.getSheetForTag(a).cssRules,function(e){return e.cssText===t._deletedRulePlaceholder?null:e})):e.push(null),e},[])},a.makeStyleTag=function(t,e,a){e&&o(d(e),"makeStyleTag accepts only strings as second parameter");var r=document.createElement("style");this._nonce&&r.setAttribute("nonce",this._nonce),r.type="text/css",r.setAttribute("data-"+t,""),e&&r.appendChild(document.createTextNode(e));var i=document.head||document.getElementsByTagName("head")[0];return a?i.insertBefore(r,a):i.appendChild(r),r},e=[{key:"length",get:function(){return this._rulesCount}}],function(t,e){for(var a=0;a<e.length;a++){var r=e[a];r.enumerable=r.enumerable||!1,r.configurable=!0,"value"in r&&(r.writable=!0),Object.defineProperty(t,r.key,r)}}(t.prototype,e),t}();function o(t,e){if(!t)throw Error("StyleSheet: "+e+".")}var l=function(t){for(var e=5381,a=t.length;a;)e=33*e^t.charCodeAt(--a);return e>>>0},p={};function c(t,e){if(!e)return"jsx-"+t;var a=String(e),r=t+a;return p[r]||(p[r]="jsx-"+l(t+"-"+a)),p[r]}function x(t,e){"u"<typeof window&&(e=e.replace(/\/style/gi,"\\/style"));var a=t+e;return p[a]||(p[a]=e.replace(/__jsx-style-dynamic-selector/g,t)),p[a]}var h=function(){function t(t){var e=void 0===t?{}:t,a=e.styleSheet,r=void 0===a?null:a,i=e.optimizeForSpeed,n=void 0!==i&&i;this._sheet=r||new s({name:"styled-jsx",optimizeForSpeed:n}),this._sheet.inject(),r&&"boolean"==typeof n&&(this._sheet.setOptimizeForSpeed(n),this._optimizeForSpeed=this._sheet.isOptimizeForSpeed()),this._fromServer=void 0,this._indices={},this._instancesCounts={}}var e=t.prototype;return e.add=function(t){var e=this;void 0===this._optimizeForSpeed&&(this._optimizeForSpeed=Array.isArray(t.children),this._sheet.setOptimizeForSpeed(this._optimizeForSpeed),this._optimizeForSpeed=this._sheet.isOptimizeForSpeed()),"u">typeof window&&!this._fromServer&&(this._fromServer=this.selectFromServer(),this._instancesCounts=Object.keys(this._fromServer).reduce(function(t,e){return t[e]=0,t},{}));var a=this.getIdAndRules(t),r=a.styleId,i=a.rules;if(r in this._instancesCounts){this._instancesCounts[r]+=1;return}var n=i.map(function(t){return e._sheet.insertRule(t)}).filter(function(t){return -1!==t});this._indices[r]=n,this._instancesCounts[r]=1},e.remove=function(t){var e=this,a=this.getIdAndRules(t).styleId;if(function(t,e){if(!t)throw Error("StyleSheetRegistry: "+e+".")}(a in this._instancesCounts,"styleId: `"+a+"` not found"),this._instancesCounts[a]-=1,this._instancesCounts[a]<1){var r=this._fromServer&&this._fromServer[a];r?(r.parentNode.removeChild(r),delete this._fromServer[a]):(this._indices[a].forEach(function(t){return e._sheet.deleteRule(t)}),delete this._indices[a]),delete this._instancesCounts[a]}},e.update=function(t,e){this.add(e),this.remove(t)},e.flush=function(){this._sheet.flush(),this._sheet.inject(),this._fromServer=void 0,this._indices={},this._instancesCounts={}},e.cssRules=function(){var t=this,e=this._fromServer?Object.keys(this._fromServer).map(function(e){return[e,t._fromServer[e]]}):[],a=this._sheet.cssRules();return e.concat(Object.keys(this._indices).map(function(e){return[e,t._indices[e].map(function(t){return a[t].cssText}).join(t._optimizeForSpeed?"":"\n")]}).filter(function(t){return!!t[1]}))},e.styles=function(t){var e,a;return e=this.cssRules(),void 0===(a=t)&&(a={}),e.map(function(t){var e=t[0],r=t[1];return n.default.createElement("style",{id:"__"+e,key:"__"+e,nonce:a.nonce?a.nonce:void 0,dangerouslySetInnerHTML:{__html:r}})})},e.getIdAndRules=function(t){var e=t.children,a=t.dynamic,r=t.id;if(a){var i=c(r,a);return{styleId:i,rules:Array.isArray(e)?e.map(function(t){return x(i,t)}):[x(i,e)]}}return{styleId:c(r),rules:Array.isArray(e)?e:[e]}},e.selectFromServer=function(){return Array.prototype.slice.call(document.querySelectorAll('[id^="__jsx-"]')).reduce(function(t,e){return t[e.id.slice(2)]=e,t},{})},t}(),b=i.createContext(null);function u(){return new h}function g(){return i.useContext(b)}b.displayName="StyleSheetContext";var f=n.default.useInsertionEffect||n.default.useLayoutEffect,y="u">typeof window?u():void 0;function w(t){var e=y||g();return e&&("u"<typeof window?e.add(t):f(function(){return e.add(t),function(){e.remove(t)}},[t.id,String(t.dynamic)])),null}w.dynamic=function(t){return t.map(function(t){return c(t[0],t[1])}).join(" ")},a.StyleRegistry=function(t){var e=t.registry,a=t.children,r=i.useContext(b),m=i.useState(function(){return r||e||u()})[0];return n.default.createElement(b.Provider,{value:m},a)},a.createStyleRegistry=u,a.style=w,a.useStyleRegistry=g},37902,(t,e,a)=>{e.exports=t.r(98547).style},84690,t=>{"use strict";var e=t.i(43476),a=t.i(71645),r=t.i(66595),i=t.i(51757),n=t.i(67363),m=t.i(63676),d=t.i(32781),s=t.i(72382),o=t.i(56420);let l={name:"file-text",size:24,node:[["path",{d:"M6 22a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h8a2.4 2.4 0 0 1 1.704.706l3.588 3.588A2.4 2.4 0 0 1 20 8v12a2 2 0 0 1-2 2z",key:"1oefj6"}],["path",{d:"M14 2v5a1 1 0 0 0 1 1h5",key:"wfsgrz"}],["path",{d:"M10 9H8",key:"b1mrlr"}],["path",{d:"M16 13H8",key:"t4e002"}],["path",{d:"M16 17H8",key:"z1uh3a"}]]};l.node;let p=(0,o.f)(l);var c=t.i(30274),x=t.i(96315),h=t.i(59659),b=t.i(53138),u=t.i(16973);let g="w-full px-3 py-2 border border-gray-300 rounded-lg text-xs focus:outline-hidden focus:border-[#36135d] bg-white";function f({onClose:t,onSaved:r}){let[i,n]=(0,a.useState)(null),[s,o]=(0,a.useState)(!1),[l,p]=(0,a.useState)(""),[c,x]=(0,a.useState)("1"),[h,b]=(0,a.useState)("1"),[y,w]=(0,a.useState)(!1),[j,N]=(0,a.useState)(null);(0,a.useEffect)(()=>{let t=!1;return u.k.getAdminOrderNumbers(localStorage.getItem("thyaga_admin_token")||"").then(e=>{t||(n(e.data),o(e.data.enabled),p(e.data.prefix),x(String(e.data.digits)),b(String(e.data.next_number)))}).catch(e=>{t||N(e instanceof Error?e.message:"Could not load the settings")}),()=>{t=!0}},[]);let v=async t=>{if(t.preventDefault(),i){w(!0),N(null);try{let t=Number(h),e=await u.k.updateAdminOrderNumbers(localStorage.getItem("thyaga_admin_token")||"",{enabled:s,prefix:l.trim(),digits:Number(c),...t!==i.next_number?{next_number:t}:{}});r(e.message)}catch(t){N(t instanceof Error?t.message:"Could not save the settings"),w(!1)}}},k=t=>`${l.trim().toUpperCase()}${String((Number(h)||1)+t).padStart(Number(c)||1,"0")}`;return(0,e.jsx)("div",{className:"fixed inset-0 z-50 bg-black/50 flex items-center justify-center p-4",children:(0,e.jsxs)("form",{onSubmit:v,role:"dialog","aria-modal":"true","aria-labelledby":"order-number-title",className:"bg-white rounded-2xl max-w-md w-full p-6 shadow-2xl space-y-4 text-xs",children:[(0,e.jsxs)("div",{className:"flex items-center justify-between",children:[(0,e.jsx)("h2",{id:"order-number-title",className:"text-base font-black text-gray-900",children:"Order numbers"}),(0,e.jsx)("button",{type:"button",onClick:t,"aria-label":"Close",className:"text-gray-400 hover:text-gray-600 cursor-pointer",children:(0,e.jsx)(m.X,{className:"w-5 h-5"})})]}),j&&(0,e.jsx)("div",{role:"alert",className:"bg-red-50 border border-red-200 text-red-700 p-3 rounded-xl font-semibold",children:j}),i?(0,e.jsxs)(e.Fragment,{children:[(0,e.jsxs)("label",{className:"flex items-center gap-2 font-bold text-gray-800 cursor-pointer",children:[(0,e.jsx)("input",{type:"checkbox",checked:s,onChange:t=>o(t.target.checked),className:"w-4 h-4 accent-[#36135d]"}),"Number new orders in sequence"]}),(0,e.jsxs)("fieldset",{disabled:!s,className:"space-y-3 disabled:opacity-50",children:[(0,e.jsxs)("div",{children:[(0,e.jsx)("label",{htmlFor:"order-next-number",className:"block font-semibold text-gray-700 mb-1",children:"Next order number"}),(0,e.jsx)("input",{id:"order-next-number",type:"number",required:!0,min:"1",max:"999999999",step:"1",value:h,onChange:t=>b(t.target.value),className:g})]}),(0,e.jsxs)("div",{className:"grid grid-cols-2 gap-3",children:[(0,e.jsxs)("div",{children:[(0,e.jsx)("label",{htmlFor:"order-prefix",className:"block font-semibold text-gray-700 mb-1",children:"Prefix (optional)"}),(0,e.jsx)("input",{id:"order-prefix",type:"text",maxLength:15,pattern:"[A-Za-z0-9\\-]*",title:"Letters, numbers and dashes",placeholder:"THY-",value:l,onChange:t=>p(t.target.value),className:`${g} uppercase placeholder:normal-case`})]}),(0,e.jsxs)("div",{children:[(0,e.jsx)("label",{htmlFor:"order-digits",className:"block font-semibold text-gray-700 mb-1",children:"Minimum digits"}),(0,e.jsx)("input",{id:"order-digits",type:"number",required:!0,min:"1",max:"10",step:"1",value:c,onChange:t=>x(t.target.value),className:g})]})]})]}),(0,e.jsxs)("p",{className:"bg-purple-50 border border-purple-100 rounded-xl p-3 text-gray-700",children:[s?(0,e.jsxs)(e.Fragment,{children:["New orders will be ",(0,e.jsx)("strong",{className:"font-mono",children:k(0)}),", ",(0,e.jsx)("strong",{className:"font-mono",children:k(1)}),", ",(0,e.jsx)("strong",{className:"font-mono",children:k(2)}),"…"]}):"Off: new orders get a random number such as THY-20261203-AB12CD34EF.",(0,e.jsx)("span",{className:"block mt-1 text-gray-500",children:"Existing orders keep their numbers."})]}),(0,e.jsxs)("div",{className:"flex justify-end gap-2",children:[(0,e.jsx)("button",{type:"button",onClick:t,className:"px-4 py-2 rounded-lg border border-gray-200 font-bold text-gray-600 cursor-pointer",children:"Cancel"}),(0,e.jsxs)("button",{type:"submit",disabled:y,className:"px-4 py-2 rounded-lg bg-[#36135d] hover:bg-[#4d1c83] text-white font-bold flex items-center gap-1.5 cursor-pointer disabled:opacity-50",children:[y&&(0,e.jsx)(d.f,{className:"w-3.5 h-3.5 animate-spin"})," Save"]})]})]}):!j&&(0,e.jsxs)("div",{className:"py-10 flex items-center justify-center gap-2 text-gray-400",children:[(0,e.jsx)(d.f,{className:"w-4 h-4 animate-spin"})," Loading..."]})]})})}var y=t.i(37902),w=t.i(77043);let j={name:"building-complex",size:24,node:[["path",{d:"M10 12h4",key:"a56b0p"}],["path",{d:"M10 8h4",key:"1sr2af"}],["path",{d:"M14 21v-3a2 2 0 0 0-4 0v3",key:"1rgiei"}],["path",{d:"M6 10H4a2 2 0 0 0-2 2v7a2 2 0 0 0 2 2h16a2 2 0 0 0 2-2V9a2 2 0 0 0-2-2h-2",key:"secmi2"}],["path",{d:"M6 21V5a2 2 0 0 1 2-2h8a2 2 0 0 1 2 2v16",key:"16ra0t"}]],aliases:["building-2"]};j.node;let N=(0,o.f)(j);var v=t.i(49882),k=t.i(20865),_=t.i(75387),S=t.i(13285),z=t.i(82022);function A({orderId:t,orderNumber:r,initialMerchantId:i,onOpenSend:n,onClose:s}){let[o,l]=(0,a.useState)(!0),[p,x]=(0,a.useState)(null),[h,b]=(0,a.useState)([]),[g,f]=(0,a.useState)(0),[j,C]=(0,a.useState)(!1),[R,F]=(0,a.useState)("Within 24 hours"),[E,O]=(0,a.useState)("THYAGA OFFICE"),[T,D]=(0,a.useState)("JOY- 0710982629"),[P,I]=(0,a.useState)("No.2 Sulaiman Terrace, Colombo 5"),[L,M]=(0,a.useState)("");(0,a.useEffect)(()=>{(async()=>{let e=localStorage.getItem("thyaga_admin_token")||"";if(!e){x("Admin session expired. Please log in again."),l(!1);return}l(!0);try{let a=await u.k.getAdminOrderWaybills(e,t);if(a.success&&a.data){let t=a.data.waybills||[];b(t),void 0!==i&&f(Math.max(0,t.findIndex(t=>t.merchant.id===i))),a.data.waybills?.[0]&&(F(a.data.waybills[0].delivery_date||"Within 24 hours"),O(a.data.waybills[0].delivery_address||"THYAGA OFFICE"),D(a.data.waybills[0].dispatch_contact||"JOY- 0710982629"),I(a.data.waybills[0].store_address||"No.2 Sulaiman Terrace, Colombo 5")),a.data.order?.shipping_address&&M(`${a.data.order.shipping_address}, ${a.data.order.shipping_city||""}`.trim())}else x("Failed to generate waybills for this order.")}catch(t){x(t instanceof Error?t.message:"Failed to load waybills")}finally{l(!1)}})()},[t,i]);let $=async()=>{let e=window.open("","_blank");try{let a=j?null:h[g]?.merchant.id??0,r=await u.k.getAdminWaybillPrintPage(localStorage.getItem("thyaga_admin_token")||"",t,a,{delivery_date:R,delivery_address:E,dispatch_contact:T,store_address:P}),i=URL.createObjectURL(r);e&&(e.location.href=i),setTimeout(()=>URL.revokeObjectURL(i),6e4)}catch(t){e?.close(),x(t instanceof Error?t.message:"Could not open the printable waybill.")}},H=(0,a.useMemo)(()=>{if(j)return h;let t=h[g];return t?[t]:[]},[h,g,j]);return(0,e.jsxs)("div",{className:"jsx-30bec0addd633955 fixed inset-0 z-50 overflow-y-auto bg-black/60 backdrop-blur-xs flex items-center justify-center p-2 sm:p-4 waybill-modal-backdrop",children:[(0,e.jsxs)("div",{className:"jsx-30bec0addd633955 bg-gray-100 rounded-2xl max-w-4xl w-full max-h-[95vh] flex flex-col shadow-2xl overflow-hidden border border-gray-300 waybill-modal-shell",children:[(0,e.jsxs)("div",{className:"jsx-30bec0addd633955 no-print bg-white px-5 py-4 border-b border-gray-200 flex flex-wrap items-center justify-between gap-3",children:[(0,e.jsxs)("div",{className:"jsx-30bec0addd633955 flex items-center gap-2.5",children:[(0,e.jsx)("div",{className:"jsx-30bec0addd633955 w-8 h-8 rounded-xl bg-purple-100 text-[#36135d] flex items-center justify-center font-bold",children:(0,e.jsx)(N,{className:"w-4 h-4"})}),(0,e.jsxs)("div",{className:"jsx-30bec0addd633955",children:[(0,e.jsxs)("h2",{className:"jsx-30bec0addd633955 text-sm sm:text-base font-black text-gray-900 flex items-center gap-2",children:[(0,e.jsx)("span",{className:"jsx-30bec0addd633955",children:"Merchant Waybill Generator"}),(0,e.jsxs)("span",{className:"jsx-30bec0addd633955 text-xs bg-purple-100 text-[#36135d] px-2 py-0.5 rounded-full font-bold",children:["Order #",r]})]}),(0,e.jsx)("p",{className:"jsx-30bec0addd633955 text-[11px] text-gray-500",children:"Generate separate order collection forms for partner merchants"})]})]}),(0,e.jsxs)("div",{className:"jsx-30bec0addd633955 flex items-center gap-2",children:[n&&(0,e.jsxs)("button",{type:"button",onClick:n,disabled:o||0===h.length,className:"jsx-30bec0addd633955 bg-indigo-50 hover:bg-indigo-600 hover:text-white text-indigo-700 border border-indigo-200 px-3.5 py-2 rounded-xl text-xs font-bold transition flex items-center gap-1.5 disabled:opacity-40 cursor-pointer",children:[(0,e.jsx)(c.f,{className:"w-3.5 h-3.5"}),(0,e.jsx)("span",{className:"jsx-30bec0addd633955",children:"Send Waybill"})]}),(0,e.jsxs)("button",{onClick:()=>{window.print()},disabled:o||0===h.length,className:"jsx-30bec0addd633955 bg-[#36135d] hover:bg-[#4d1c83] text-white px-4 py-2 rounded-xl text-xs font-bold transition flex items-center gap-1.5 shadow-sm disabled:opacity-40 cursor-pointer",children:[(0,e.jsx)(w.f,{className:"w-3.5 h-3.5"}),(0,e.jsx)("span",{className:"jsx-30bec0addd633955",children:j?`Print All (${h.length})`:"Print Waybill"})]}),(0,e.jsx)("button",{onClick:s,className:"jsx-30bec0addd633955 text-gray-400 hover:text-gray-600 p-1.5 rounded-lg hover:bg-gray-100 transition",children:(0,e.jsx)(m.X,{className:"w-5 h-5"})})]})]}),!o&&h.length>0&&(0,e.jsxs)("div",{className:"jsx-30bec0addd633955 no-print bg-gray-50 px-5 py-2.5 border-b border-gray-200 flex flex-wrap items-center justify-between gap-2 text-xs",children:[(0,e.jsxs)("div",{className:"jsx-30bec0addd633955 flex items-center gap-1.5 flex-wrap",children:[(0,e.jsx)("span",{className:"jsx-30bec0addd633955 text-[11px] font-bold text-gray-500 uppercase mr-1",children:"Merchants:"}),h.map((t,a)=>{let r=!j&&g===a;return(0,e.jsxs)("button",{onClick:()=>{C(!1),f(a)},className:`jsx-30bec0addd633955 px-3 py-1.5 rounded-lg font-bold text-xs transition cursor-pointer flex items-center gap-1.5 ${r?"bg-[#36135d] text-white shadow-xs":"bg-white border border-gray-200 text-gray-700 hover:border-purple-300"}`,children:[(0,e.jsx)("span",{className:"jsx-30bec0addd633955",children:t.merchant.name}),(0,e.jsxs)("span",{className:`jsx-30bec0addd633955 text-[10px] px-1.5 py-0.2 rounded-full ${r?"bg-white/20 text-white":"bg-gray-100 text-gray-600"}`,children:[t.items.length," ",1===t.items.length?"item":"items"]})]},t.merchant.code||a)}),h.length>1&&(0,e.jsxs)("button",{onClick:()=>C(!0),className:`jsx-30bec0addd633955 px-3 py-1.5 rounded-lg font-bold text-xs transition cursor-pointer flex items-center gap-1 ${j?"bg-[#36135d] text-white shadow-xs":"bg-white border border-gray-200 text-gray-700 hover:border-purple-300"}`,children:[(0,e.jsx)(S.f,{className:"w-3 h-3"}),(0,e.jsxs)("span",{className:"jsx-30bec0addd633955",children:["All Merchants (",h.length,")"]})]})]}),(0,e.jsxs)("button",{type:"button",onClick:$,className:"jsx-30bec0addd633955 text-[#6d28d9] hover:text-[#5b21b6] font-bold text-[11px] flex items-center gap-1 ml-auto cursor-pointer",children:[(0,e.jsx)("span",{className:"jsx-30bec0addd633955",children:"Open in new tab"}),(0,e.jsx)(z.f,{className:"w-3 h-3"})]})]}),!o&&h.length>0&&(0,e.jsxs)("div",{className:"jsx-30bec0addd633955 no-print bg-purple-50/70 border-b border-purple-100 px-5 py-2.5 grid grid-cols-1 sm:grid-cols-3 gap-2.5 text-[11px]",children:[(0,e.jsxs)("div",{className:"jsx-30bec0addd633955",children:[(0,e.jsxs)("label",{className:"jsx-30bec0addd633955 block font-bold text-gray-700 mb-0.5 flex items-center gap-1",children:[(0,e.jsx)(v.f,{className:"w-3 h-3 text-[#36135d]"}),(0,e.jsx)("span",{className:"jsx-30bec0addd633955",children:"Delivery Date"})]}),(0,e.jsx)("div",{className:"jsx-30bec0addd633955 flex gap-1",children:(0,e.jsx)("input",{type:"text",value:R,onChange:t=>F(t.target.value),className:"jsx-30bec0addd633955 w-full bg-white border border-gray-300 rounded px-2 py-1 text-xs font-semibold focus:outline-hidden focus:border-[#36135d]"})})]}),(0,e.jsxs)("div",{className:"jsx-30bec0addd633955",children:[(0,e.jsxs)("label",{className:"jsx-30bec0addd633955 block font-bold text-gray-700 mb-0.5 flex items-center gap-1",children:[(0,e.jsx)(k.f,{className:"w-3 h-3 text-[#36135d]"}),(0,e.jsx)("span",{className:"jsx-30bec0addd633955",children:"Delivery Address"})]}),(0,e.jsxs)("div",{className:"jsx-30bec0addd633955 flex gap-1",children:[(0,e.jsx)("input",{type:"text",value:E,onChange:t=>O(t.target.value),className:"jsx-30bec0addd633955 w-full bg-white border border-gray-300 rounded px-2 py-1 text-xs font-semibold focus:outline-hidden focus:border-[#36135d]"}),L&&(0,e.jsx)("button",{type:"button",title:"Switch between THYAGA OFFICE and Customer Address",onClick:()=>O("THYAGA OFFICE"===E?L:"THYAGA OFFICE"),className:"jsx-30bec0addd633955 shrink-0 bg-white hover:bg-purple-100 text-purple-700 border border-purple-300 rounded px-1.5 py-1 text-[10px] font-bold",children:"Swap"})]})]}),(0,e.jsxs)("div",{className:"jsx-30bec0addd633955",children:[(0,e.jsxs)("label",{className:"jsx-30bec0addd633955 block font-bold text-gray-700 mb-0.5 flex items-center gap-1",children:[(0,e.jsx)(_.f,{className:"w-3 h-3 text-[#36135d]"}),(0,e.jsx)("span",{className:"jsx-30bec0addd633955",children:"Dispatch Contact"})]}),(0,e.jsx)("input",{type:"text",value:T,onChange:t=>D(t.target.value),className:"jsx-30bec0addd633955 w-full bg-white border border-gray-300 rounded px-2 py-1 text-xs font-semibold focus:outline-hidden focus:border-[#36135d]"})]})]}),(0,e.jsx)("div",{className:"jsx-30bec0addd633955 flex-1 overflow-y-auto p-4 sm:p-6 bg-gray-200/60 printable-waybill-content",children:o?(0,e.jsxs)("div",{className:"jsx-30bec0addd633955 p-16 flex flex-col items-center justify-center text-gray-400",children:[(0,e.jsx)(d.f,{className:"w-8 h-8 animate-spin text-[#36135d] mb-2"}),(0,e.jsx)("span",{className:"jsx-30bec0addd633955 text-xs font-semibold",children:"Generating merchant waybills..."})]}):p?(0,e.jsx)("div",{className:"jsx-30bec0addd633955 bg-red-50 border border-red-200 text-red-700 p-4 rounded-xl text-xs font-semibold text-center",children:p}):0===h.length?(0,e.jsx)("div",{className:"jsx-30bec0addd633955 p-16 text-center text-xs text-gray-400",children:"No items or merchants found for this order."}):(0,e.jsx)("div",{className:"jsx-30bec0addd633955 space-y-6",children:H.map((t,a)=>{let r=Math.max(2,10-t.items.length);return(0,e.jsxs)("div",{style:{minHeight:"900px"},className:"jsx-30bec0addd633955 waybill-paper-sheet bg-white max-w-[760px] mx-auto p-8 sm:p-12 rounded-sm shadow-md border border-gray-300 text-black font-mono select-text",children:[(0,e.jsxs)("div",{className:"jsx-30bec0addd633955 text-center mb-2",children:[(0,e.jsx)("div",{className:"jsx-30bec0addd633955 flex justify-center mb-1",children:(0,e.jsx)("img",{src:"/thyaga/logo.png",alt:"Thyaga Mall",onError:t=>{t.target.src="/logo.png"},className:"jsx-30bec0addd633955 h-12 w-auto object-contain mx-auto"})}),(0,e.jsx)("h1",{className:"jsx-30bec0addd633955 font-serif text-lg sm:text-xl font-bold tracking-[0.35em] text-gray-900 uppercase my-2",children:"O R D E R   F O R M"})]}),(0,e.jsx)("div",{className:"jsx-30bec0addd633955 border-b-2 border-black mb-4"}),(0,e.jsxs)("div",{className:"jsx-30bec0addd633955 grid grid-cols-2 gap-4 text-xs font-bold uppercase mb-4 leading-relaxed tracking-tight",children:[(0,e.jsxs)("div",{className:"jsx-30bec0addd633955 space-y-1",children:[(0,e.jsxs)("div",{className:"jsx-30bec0addd633955 flex justify-between sm:justify-start sm:gap-4",children:[(0,e.jsx)("span",{className:"jsx-30bec0addd633955 w-32 shrink-0",children:"ORDER NO"}),(0,e.jsx)("span",{className:"jsx-30bec0addd633955",children:t.order_no})]}),(0,e.jsxs)("div",{className:"jsx-30bec0addd633955 flex justify-between sm:justify-start sm:gap-4",children:[(0,e.jsx)("span",{className:"jsx-30bec0addd633955 w-32 shrink-0",children:"MERCHANT -"}),(0,e.jsx)("span",{className:"jsx-30bec0addd633955 font-black",children:t.merchant.name})]}),(0,e.jsxs)("div",{className:"jsx-30bec0addd633955 flex justify-between sm:justify-start sm:gap-4",children:[(0,e.jsx)("span",{className:"jsx-30bec0addd633955 w-32 shrink-0",children:"MERCHANT CODE"}),(0,e.jsx)("span",{className:"jsx-30bec0addd633955",children:t.merchant.code})]})]}),(0,e.jsxs)("div",{className:"jsx-30bec0addd633955 space-y-1",children:[(0,e.jsxs)("div",{className:"jsx-30bec0addd633955 flex justify-between sm:justify-start sm:gap-4",children:[(0,e.jsx)("span",{className:"jsx-30bec0addd633955 w-36 shrink-0",children:"DATE:"}),(0,e.jsx)("span",{className:"jsx-30bec0addd633955",children:t.date})]}),(0,e.jsxs)("div",{className:"jsx-30bec0addd633955 flex justify-between sm:justify-start sm:gap-4",children:[(0,e.jsx)("span",{className:"jsx-30bec0addd633955 w-36 shrink-0",children:"DELIVERY DATE"}),(0,e.jsx)("span",{className:"jsx-30bec0addd633955",children:R})]}),(0,e.jsxs)("div",{className:"jsx-30bec0addd633955 flex justify-between sm:justify-start sm:gap-4",children:[(0,e.jsx)("span",{className:"jsx-30bec0addd633955 w-36 shrink-0",children:"DELIVERY ADDRESS"}),(0,e.jsx)("span",{className:"jsx-30bec0addd633955 truncate",children:E})]})]})]}),(0,e.jsxs)("div",{className:"jsx-30bec0addd633955 border-2 border-black mb-6",children:[(0,e.jsxs)("table",{className:"jsx-30bec0addd633955 w-full text-xs border-collapse",children:[(0,e.jsx)("thead",{className:"jsx-30bec0addd633955",children:(0,e.jsxs)("tr",{className:"jsx-30bec0addd633955 border-b border-black font-bold uppercase text-black",children:[(0,e.jsx)("th",{className:"jsx-30bec0addd633955 p-2 text-left border-r border-black w-[55%]",children:"ITEM"}),(0,e.jsxs)("th",{className:"jsx-30bec0addd633955 p-2 text-center border-r border-black w-[12%]",children:["QTY",(0,e.jsx)("div",{className:"jsx-30bec0addd633955 text-[9px] -mt-1 tracking-tighter font-normal",children:"---"})]}),(0,e.jsxs)("th",{className:"jsx-30bec0addd633955 p-2 text-right border-r border-black w-[16%]",children:["PRICE",(0,e.jsx)("div",{className:"jsx-30bec0addd633955 text-[9px] -mt-1 tracking-tighter font-normal",children:"---"})]}),(0,e.jsxs)("th",{className:"jsx-30bec0addd633955 p-2 text-right w-[17%]",children:["TOTAL",(0,e.jsx)("div",{className:"jsx-30bec0addd633955 text-[9px] -mt-1 tracking-tighter font-normal",children:"---"})]})]})}),(0,e.jsxs)("tbody",{className:"jsx-30bec0addd633955",children:[t.items.map((t,a)=>(0,e.jsxs)("tr",{className:"jsx-30bec0addd633955 border-b border-gray-300",children:[(0,e.jsxs)("td",{className:"jsx-30bec0addd633955 p-2 border-r border-black font-semibold text-gray-900",children:[(0,e.jsx)("div",{className:"jsx-30bec0addd633955",children:t.product_name}),t.sku&&(0,e.jsxs)("div",{className:"jsx-30bec0addd633955 text-[10px] text-gray-500 font-normal",children:["SKU: ",t.sku]})]}),(0,e.jsx)("td",{className:"jsx-30bec0addd633955 p-2 border-r border-black text-center font-bold",children:t.quantity}),(0,e.jsx)("td",{className:"jsx-30bec0addd633955 p-2 border-r border-black text-right",children:Number(t.unit_price).toFixed(2)}),(0,e.jsx)("td",{className:"jsx-30bec0addd633955 p-2 text-right font-bold",children:Number(t.total_price).toFixed(2)})]},t.id||a)),Array.from({length:r}).map((t,a)=>(0,e.jsxs)("tr",{className:"jsx-30bec0addd633955 border-b border-gray-200 h-7",children:[(0,e.jsx)("td",{className:"jsx-30bec0addd633955 p-2 border-r border-black",children:" "}),(0,e.jsx)("td",{className:"jsx-30bec0addd633955 p-2 border-r border-black",children:" "}),(0,e.jsx)("td",{className:"jsx-30bec0addd633955 p-2 border-r border-black",children:" "}),(0,e.jsx)("td",{className:"jsx-30bec0addd633955 p-2",children:" "})]},`blank-${a}`))]})]}),(0,e.jsxs)("div",{className:"jsx-30bec0addd633955 grid grid-cols-2 border-t border-black text-xs",children:[(0,e.jsxs)("div",{className:"jsx-30bec0addd633955 p-3 border-r border-black flex flex-col justify-center space-y-4",children:[(0,e.jsxs)("div",{className:"jsx-30bec0addd633955 flex items-baseline gap-2 font-bold",children:[(0,e.jsx)("span",{className:"jsx-30bec0addd633955 shrink-0",children:t.pickup_label||"Pickup-"}),(0,e.jsx)("span",{className:"jsx-30bec0addd633955 flex-1 border-b border-black inline-block h-2"})]}),(0,e.jsxs)("div",{className:"jsx-30bec0addd633955 flex items-baseline gap-2 font-bold",children:[(0,e.jsx)("span",{className:"jsx-30bec0addd633955 shrink-0",children:t.delivery_label||"Delivery-"}),(0,e.jsx)("span",{className:"jsx-30bec0addd633955 flex-1 border-b border-black inline-block h-2"})]})]}),(0,e.jsxs)("div",{className:"jsx-30bec0addd633955 p-2.5 font-bold uppercase space-y-1",children:[(0,e.jsxs)("div",{className:"jsx-30bec0addd633955 flex justify-between",children:[(0,e.jsx)("span",{className:"jsx-30bec0addd633955",children:"SUBTOTAL"}),(0,e.jsx)("span",{className:"jsx-30bec0addd633955",children:Number(t.subtotal).toFixed(2)})]}),(0,e.jsxs)("div",{className:"jsx-30bec0addd633955 flex justify-between text-gray-700",children:[(0,e.jsx)("span",{className:"jsx-30bec0addd633955",children:"DELIVERY CHARGES"}),(0,e.jsx)("span",{className:"jsx-30bec0addd633955",children:t.delivery_charges>0?Number(t.delivery_charges).toFixed(2):"-"})]}),(0,e.jsxs)("div",{className:"jsx-30bec0addd633955 flex justify-between border-t border-black pt-1.5 font-black text-sm text-black",children:[(0,e.jsx)("span",{className:"jsx-30bec0addd633955",children:"GRAND TOTAL"}),(0,e.jsx)("span",{className:"jsx-30bec0addd633955",children:Number(t.grand_total).toFixed(2)})]})]})]})]}),(0,e.jsxs)("div",{className:"jsx-30bec0addd633955 flex justify-between items-center text-xs font-bold uppercase tracking-tight text-gray-900 pt-2",children:[(0,e.jsx)("div",{className:"jsx-30bec0addd633955",children:P}),(0,e.jsx)("div",{className:"jsx-30bec0addd633955",children:T})]})]},`${t.merchant.code}-${a}`)})})})]}),(0,e.jsx)(y.default,{id:"30bec0addd633955",children:"@media print{body{background:#fff!important;margin:0!important;padding:0!important}main{max-width:none!important;margin:0!important;padding:0!important}.no-print,.waybill-modal-backdrop>:not(.waybill-modal-shell),header,footer,nav,aside{display:none!important}.waybill-modal-backdrop{background:#fff!important;margin:0!important;padding:0!important;display:block!important;position:static!important;inset:auto!important;overflow:visible!important}.waybill-modal-shell{max-width:100%!important;max-height:none!important;box-shadow:none!important;background:#fff!important;border:none!important;border-radius:0!important;display:block!important;overflow:visible!important}.printable-waybill-content{background:#fff!important;margin:0!important;padding:0!important;display:block!important;overflow:visible!important}.waybill-paper-sheet{max-width:100%!important;min-height:0!important;box-shadow:none!important;page-break-after:always!important;break-after:page!important;break-inside:avoid!important;border:none!important;margin:0!important;padding:14mm 12mm!important}.waybill-paper-sheet:last-child{page-break-after:auto!important;break-after:auto!important}@page{size:A4 portrait;margin:0}}"})]})}let C={name:"hash",size:24,node:[["line",{x1:"4",x2:"20",y1:"9",y2:"9",key:"4lhtct"}],["line",{x1:"4",x2:"20",y1:"15",y2:"15",key:"vyu0kd"}],["line",{x1:"10",x2:"8",y1:"3",y2:"21",key:"1ggp8o"}],["line",{x1:"16",x2:"14",y1:"3",y2:"21",key:"weycgp"}]]};C.node;let R=(0,o.f)(C),F={name:"sticky-note",size:24,node:[["path",{d:"M21 9a2.4 2.4 0 0 0-.706-1.706l-3.588-3.588A2.4 2.4 0 0 0 15 3H5a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2z",key:"1dfntj"}],["path",{d:"M15 3v5a1 1 0 0 0 1 1h5",key:"6s6qgf"}]]};F.node;let E=(0,o.f)(F);var O=t.i(75183);function T({orderId:t,orderNumber:r,onClose:i}){let[s,o]=(0,a.useState)(null),[l,p]=(0,a.useState)(!0),[c,x]=(0,a.useState)(null),[h,b]=(0,a.useState)("a4"),[g,f]=(0,a.useState)(""),[j,N]=(0,a.useState)(""),[S,A]=(0,a.useState)(""),[C,F]=(0,a.useState)(""),[D,P]=(0,a.useState)(""),[I,L]=(0,a.useState)(""),[M,$]=(0,a.useState)(""),[H,U]=(0,a.useState)(!1);(0,a.useEffect)(()=>{let e=!1;return(async()=>{p(!0),x(null);try{let a=localStorage.getItem("thyaga_admin_token")||"",r=await u.k.getAdminOrderDeliveryNote(a,t);if(e)return;o(r.data),f(r.data.dispatch_date||""),N(r.data.courier_name||""),A(r.data.tracking_number||""),F(r.data.recipient.notes||""),P(r.data.sender.name||"Thyaga Mall"),L(r.data.sender.address||""),$(r.data.sender.phone||r.data.sender.dispatch_contact||"")}catch(t){e||x(t instanceof Error?t.message:"Failed to load parcel delivery note.")}finally{e||p(!1)}})(),()=>{e=!0}},[t]);let q=async()=>{if(s&&!H){U(!0);try{let e=localStorage.getItem("thyaga_admin_token")||"",a=await u.k.getAdminDeliveryNotePrintPage(e,t,{dispatch_date:g,courier_name:j,tracking_number:S,delivery_notes:C,sender_name:D,sender_address:I,sender_phone:M,label_size:h}),r=URL.createObjectURL(a);window.open(r,"_blank","noopener,noreferrer"),setTimeout(()=>URL.revokeObjectURL(r),6e4)}catch(t){x(t instanceof Error?t.message:"Could not open printable parcel sticker.")}finally{U(!1)}}};return(0,e.jsxs)("div",{className:y.default.dynamic([["f02beb1531badd5c",["4x6"===h?`
                max-width: 100% !important;
                width: 100% !important;
                padding: 0 !important;
                border: none !important;
              `:`
                width: 105mm !important;
                max-width: 105mm !important;
                margin: 8mm auto 0 !important;
              `,"4x6"===h?".cut-hint { display: none !important; } @page { size: 100mm 150mm; margin: 2.5mm; }":"@page { size: A4 portrait; margin: 10mm; }"]]])+" fixed inset-0 z-50 overflow-y-auto bg-black/60 backdrop-blur-xs flex items-center justify-center p-2 sm:p-4 delivery-note-modal-backdrop",children:[(0,e.jsxs)("div",{className:y.default.dynamic([["f02beb1531badd5c",["4x6"===h?`
                max-width: 100% !important;
                width: 100% !important;
                padding: 0 !important;
                border: none !important;
              `:`
                width: 105mm !important;
                max-width: 105mm !important;
                margin: 8mm auto 0 !important;
              `,"4x6"===h?".cut-hint { display: none !important; } @page { size: 100mm 150mm; margin: 2.5mm; }":"@page { size: A4 portrait; margin: 10mm; }"]]])+" bg-gray-100 rounded-2xl max-w-4xl w-full max-h-[95vh] flex flex-col shadow-2xl overflow-hidden delivery-note-modal-shell",children:[(0,e.jsxs)("div",{className:y.default.dynamic([["f02beb1531badd5c",["4x6"===h?`
                max-width: 100% !important;
                width: 100% !important;
                padding: 0 !important;
                border: none !important;
              `:`
                width: 105mm !important;
                max-width: 105mm !important;
                margin: 8mm auto 0 !important;
              `,"4x6"===h?".cut-hint { display: none !important; } @page { size: 100mm 150mm; margin: 2.5mm; }":"@page { size: A4 portrait; margin: 10mm; }"]]])+" no-print bg-white px-5 py-4 border-b border-gray-200 flex flex-wrap items-center justify-between gap-3",children:[(0,e.jsxs)("div",{className:y.default.dynamic([["f02beb1531badd5c",["4x6"===h?`
                max-width: 100% !important;
                width: 100% !important;
                padding: 0 !important;
                border: none !important;
              `:`
                width: 105mm !important;
                max-width: 105mm !important;
                margin: 8mm auto 0 !important;
              `,"4x6"===h?".cut-hint { display: none !important; } @page { size: 100mm 150mm; margin: 2.5mm; }":"@page { size: A4 portrait; margin: 10mm; }"]]])+" flex items-center gap-2.5",children:[(0,e.jsx)("div",{className:y.default.dynamic([["f02beb1531badd5c",["4x6"===h?`
                max-width: 100% !important;
                width: 100% !important;
                padding: 0 !important;
                border: none !important;
              `:`
                width: 105mm !important;
                max-width: 105mm !important;
                margin: 8mm auto 0 !important;
              `,"4x6"===h?".cut-hint { display: none !important; } @page { size: 100mm 150mm; margin: 2.5mm; }":"@page { size: A4 portrait; margin: 10mm; }"]]])+" w-8 h-8 rounded-xl bg-emerald-100 text-emerald-700 flex items-center justify-center font-bold",children:(0,e.jsx)(n.f,{className:"w-4 h-4"})}),(0,e.jsxs)("div",{className:y.default.dynamic([["f02beb1531badd5c",["4x6"===h?`
                max-width: 100% !important;
                width: 100% !important;
                padding: 0 !important;
                border: none !important;
              `:`
                width: 105mm !important;
                max-width: 105mm !important;
                margin: 8mm auto 0 !important;
              `,"4x6"===h?".cut-hint { display: none !important; } @page { size: 100mm 150mm; margin: 2.5mm; }":"@page { size: A4 portrait; margin: 10mm; }"]]]),children:[(0,e.jsxs)("h2",{className:y.default.dynamic([["f02beb1531badd5c",["4x6"===h?`
                max-width: 100% !important;
                width: 100% !important;
                padding: 0 !important;
                border: none !important;
              `:`
                width: 105mm !important;
                max-width: 105mm !important;
                margin: 8mm auto 0 !important;
              `,"4x6"===h?".cut-hint { display: none !important; } @page { size: 100mm 150mm; margin: 2.5mm; }":"@page { size: A4 portrait; margin: 10mm; }"]]])+" text-sm sm:text-base font-black text-gray-900 flex items-center gap-2",children:[(0,e.jsx)("span",{className:y.default.dynamic([["f02beb1531badd5c",["4x6"===h?`
                max-width: 100% !important;
                width: 100% !important;
                padding: 0 !important;
                border: none !important;
              `:`
                width: 105mm !important;
                max-width: 105mm !important;
                margin: 8mm auto 0 !important;
              `,"4x6"===h?".cut-hint { display: none !important; } @page { size: 100mm 150mm; margin: 2.5mm; }":"@page { size: A4 portrait; margin: 10mm; }"]]]),children:"Parcel Delivery Sticker"}),(0,e.jsxs)("span",{className:y.default.dynamic([["f02beb1531badd5c",["4x6"===h?`
                max-width: 100% !important;
                width: 100% !important;
                padding: 0 !important;
                border: none !important;
              `:`
                width: 105mm !important;
                max-width: 105mm !important;
                margin: 8mm auto 0 !important;
              `,"4x6"===h?".cut-hint { display: none !important; } @page { size: 100mm 150mm; margin: 2.5mm; }":"@page { size: A4 portrait; margin: 10mm; }"]]])+" text-xs bg-emerald-100 text-emerald-800 px-2 py-0.5 rounded-full font-bold",children:["Order #",r]})]}),(0,e.jsx)("p",{className:y.default.dynamic([["f02beb1531badd5c",["4x6"===h?`
                max-width: 100% !important;
                width: 100% !important;
                padding: 0 !important;
                border: none !important;
              `:`
                width: 105mm !important;
                max-width: 105mm !important;
                margin: 8mm auto 0 !important;
              `,"4x6"===h?".cut-hint { display: none !important; } @page { size: 100mm 150mm; margin: 2.5mm; }":"@page { size: A4 portrait; margin: 10mm; }"]]])+" text-[11px] text-gray-500",children:"Shipping label to stick on the parcel with order, recipient, COD, and store return details"})]})]}),(0,e.jsxs)("div",{className:y.default.dynamic([["f02beb1531badd5c",["4x6"===h?`
                max-width: 100% !important;
                width: 100% !important;
                padding: 0 !important;
                border: none !important;
              `:`
                width: 105mm !important;
                max-width: 105mm !important;
                margin: 8mm auto 0 !important;
              `,"4x6"===h?".cut-hint { display: none !important; } @page { size: 100mm 150mm; margin: 2.5mm; }":"@page { size: A4 portrait; margin: 10mm; }"]]])+" flex flex-wrap items-center gap-2",children:[(0,e.jsxs)("div",{className:y.default.dynamic([["f02beb1531badd5c",["4x6"===h?`
                max-width: 100% !important;
                width: 100% !important;
                padding: 0 !important;
                border: none !important;
              `:`
                width: 105mm !important;
                max-width: 105mm !important;
                margin: 8mm auto 0 !important;
              `,"4x6"===h?".cut-hint { display: none !important; } @page { size: 100mm 150mm; margin: 2.5mm; }":"@page { size: A4 portrait; margin: 10mm; }"]]])+" inline-flex rounded-lg border border-gray-200 bg-gray-50 p-0.5 text-[11px] font-bold",children:[(0,e.jsx)("button",{type:"button",onClick:()=>b("a4"),className:y.default.dynamic([["f02beb1531badd5c",["4x6"===h?`
                max-width: 100% !important;
                width: 100% !important;
                padding: 0 !important;
                border: none !important;
              `:`
                width: 105mm !important;
                max-width: 105mm !important;
                margin: 8mm auto 0 !important;
              `,"4x6"===h?".cut-hint { display: none !important; } @page { size: 100mm 150mm; margin: 2.5mm; }":"@page { size: A4 portrait; margin: 10mm; }"]]])+" "+`px-2.5 py-1 rounded-md transition cursor-pointer ${"a4"===h?"bg-white text-[#36135d] shadow-xs":"text-gray-600 hover:text-gray-900"}`,children:"A4 Cut & Stick"}),(0,e.jsx)("button",{type:"button",onClick:()=>b("4x6"),className:y.default.dynamic([["f02beb1531badd5c",["4x6"===h?`
                max-width: 100% !important;
                width: 100% !important;
                padding: 0 !important;
                border: none !important;
              `:`
                width: 105mm !important;
                max-width: 105mm !important;
                margin: 8mm auto 0 !important;
              `,"4x6"===h?".cut-hint { display: none !important; } @page { size: 100mm 150mm; margin: 2.5mm; }":"@page { size: A4 portrait; margin: 10mm; }"]]])+" "+`px-2.5 py-1 rounded-md transition cursor-pointer ${"4x6"===h?"bg-white text-[#36135d] shadow-xs":"text-gray-600 hover:text-gray-900"}`,children:"4×6 Label"})]}),(0,e.jsxs)("button",{type:"button",onClick:q,disabled:l||!s||H,className:y.default.dynamic([["f02beb1531badd5c",["4x6"===h?`
                max-width: 100% !important;
                width: 100% !important;
                padding: 0 !important;
                border: none !important;
              `:`
                width: 105mm !important;
                max-width: 105mm !important;
                margin: 8mm auto 0 !important;
              `,"4x6"===h?".cut-hint { display: none !important; } @page { size: 100mm 150mm; margin: 2.5mm; }":"@page { size: A4 portrait; margin: 10mm; }"]]])+" bg-white border border-gray-300 hover:border-[#36135d] text-gray-700 hover:text-[#36135d] px-3 py-2 rounded-xl text-xs font-bold transition flex items-center gap-1.5 disabled:opacity-40 cursor-pointer",children:[H?(0,e.jsx)(d.f,{className:"w-3.5 h-3.5 animate-spin"}):(0,e.jsx)(z.f,{className:"w-3.5 h-3.5"}),(0,e.jsx)("span",{className:y.default.dynamic([["f02beb1531badd5c",["4x6"===h?`
                max-width: 100% !important;
                width: 100% !important;
                padding: 0 !important;
                border: none !important;
              `:`
                width: 105mm !important;
                max-width: 105mm !important;
                margin: 8mm auto 0 !important;
              `,"4x6"===h?".cut-hint { display: none !important; } @page { size: 100mm 150mm; margin: 2.5mm; }":"@page { size: A4 portrait; margin: 10mm; }"]]]),children:"Open in new tab"})]}),(0,e.jsxs)("button",{type:"button",onClick:()=>{window.print()},disabled:l||!s,className:y.default.dynamic([["f02beb1531badd5c",["4x6"===h?`
                max-width: 100% !important;
                width: 100% !important;
                padding: 0 !important;
                border: none !important;
              `:`
                width: 105mm !important;
                max-width: 105mm !important;
                margin: 8mm auto 0 !important;
              `,"4x6"===h?".cut-hint { display: none !important; } @page { size: 100mm 150mm; margin: 2.5mm; }":"@page { size: A4 portrait; margin: 10mm; }"]]])+" bg-[#36135d] hover:bg-[#4d1c83] text-white px-4 py-2 rounded-xl text-xs font-bold transition flex items-center gap-1.5 shadow-sm disabled:opacity-40 cursor-pointer",children:[(0,e.jsx)(w.f,{className:"w-3.5 h-3.5"}),(0,e.jsx)("span",{className:y.default.dynamic([["f02beb1531badd5c",["4x6"===h?`
                max-width: 100% !important;
                width: 100% !important;
                padding: 0 !important;
                border: none !important;
              `:`
                width: 105mm !important;
                max-width: 105mm !important;
                margin: 8mm auto 0 !important;
              `,"4x6"===h?".cut-hint { display: none !important; } @page { size: 100mm 150mm; margin: 2.5mm; }":"@page { size: A4 portrait; margin: 10mm; }"]]]),children:"Print Sticker"})]}),(0,e.jsx)("button",{type:"button",onClick:i,"aria-label":"Close delivery note modal",className:y.default.dynamic([["f02beb1531badd5c",["4x6"===h?`
                max-width: 100% !important;
                width: 100% !important;
                padding: 0 !important;
                border: none !important;
              `:`
                width: 105mm !important;
                max-width: 105mm !important;
                margin: 8mm auto 0 !important;
              `,"4x6"===h?".cut-hint { display: none !important; } @page { size: 100mm 150mm; margin: 2.5mm; }":"@page { size: A4 portrait; margin: 10mm; }"]]])+" text-gray-400 hover:text-gray-600 p-1.5 rounded-lg hover:bg-gray-100 transition cursor-pointer",children:(0,e.jsx)(m.X,{className:"w-5 h-5"})})]})]}),!l&&s&&(0,e.jsxs)("div",{className:y.default.dynamic([["f02beb1531badd5c",["4x6"===h?`
                max-width: 100% !important;
                width: 100% !important;
                padding: 0 !important;
                border: none !important;
              `:`
                width: 105mm !important;
                max-width: 105mm !important;
                margin: 8mm auto 0 !important;
              `,"4x6"===h?".cut-hint { display: none !important; } @page { size: 100mm 150mm; margin: 2.5mm; }":"@page { size: A4 portrait; margin: 10mm; }"]]])+" no-print bg-emerald-50/70 border-b border-emerald-100 px-5 py-3 space-y-2.5 text-[11px]",children:[(0,e.jsxs)("div",{className:y.default.dynamic([["f02beb1531badd5c",["4x6"===h?`
                max-width: 100% !important;
                width: 100% !important;
                padding: 0 !important;
                border: none !important;
              `:`
                width: 105mm !important;
                max-width: 105mm !important;
                margin: 8mm auto 0 !important;
              `,"4x6"===h?".cut-hint { display: none !important; } @page { size: 100mm 150mm; margin: 2.5mm; }":"@page { size: A4 portrait; margin: 10mm; }"]]])+" grid grid-cols-1 sm:grid-cols-4 gap-2.5",children:[(0,e.jsxs)("div",{className:y.default.dynamic([["f02beb1531badd5c",["4x6"===h?`
                max-width: 100% !important;
                width: 100% !important;
                padding: 0 !important;
                border: none !important;
              `:`
                width: 105mm !important;
                max-width: 105mm !important;
                margin: 8mm auto 0 !important;
              `,"4x6"===h?".cut-hint { display: none !important; } @page { size: 100mm 150mm; margin: 2.5mm; }":"@page { size: A4 portrait; margin: 10mm; }"]]]),children:[(0,e.jsxs)("label",{className:y.default.dynamic([["f02beb1531badd5c",["4x6"===h?`
                max-width: 100% !important;
                width: 100% !important;
                padding: 0 !important;
                border: none !important;
              `:`
                width: 105mm !important;
                max-width: 105mm !important;
                margin: 8mm auto 0 !important;
              `,"4x6"===h?".cut-hint { display: none !important; } @page { size: 100mm 150mm; margin: 2.5mm; }":"@page { size: A4 portrait; margin: 10mm; }"]]])+" font-bold text-gray-700 mb-0.5 flex items-center gap-1",children:[(0,e.jsx)(v.f,{className:"w-3 h-3 text-emerald-700"}),(0,e.jsx)("span",{className:y.default.dynamic([["f02beb1531badd5c",["4x6"===h?`
                max-width: 100% !important;
                width: 100% !important;
                padding: 0 !important;
                border: none !important;
              `:`
                width: 105mm !important;
                max-width: 105mm !important;
                margin: 8mm auto 0 !important;
              `,"4x6"===h?".cut-hint { display: none !important; } @page { size: 100mm 150mm; margin: 2.5mm; }":"@page { size: A4 portrait; margin: 10mm; }"]]]),children:"Dispatch Date"})]}),(0,e.jsx)("input",{type:"text",value:g,onChange:t=>f(t.target.value),placeholder:"DD/MM/YYYY",className:y.default.dynamic([["f02beb1531badd5c",["4x6"===h?`
                max-width: 100% !important;
                width: 100% !important;
                padding: 0 !important;
                border: none !important;
              `:`
                width: 105mm !important;
                max-width: 105mm !important;
                margin: 8mm auto 0 !important;
              `,"4x6"===h?".cut-hint { display: none !important; } @page { size: 100mm 150mm; margin: 2.5mm; }":"@page { size: A4 portrait; margin: 10mm; }"]]])+" w-full bg-white border border-gray-300 rounded px-2 py-1 text-xs font-semibold focus:outline-hidden focus:border-[#36135d]"})]}),(0,e.jsxs)("div",{className:y.default.dynamic([["f02beb1531badd5c",["4x6"===h?`
                max-width: 100% !important;
                width: 100% !important;
                padding: 0 !important;
                border: none !important;
              `:`
                width: 105mm !important;
                max-width: 105mm !important;
                margin: 8mm auto 0 !important;
              `,"4x6"===h?".cut-hint { display: none !important; } @page { size: 100mm 150mm; margin: 2.5mm; }":"@page { size: A4 portrait; margin: 10mm; }"]]]),children:[(0,e.jsxs)("label",{className:y.default.dynamic([["f02beb1531badd5c",["4x6"===h?`
                max-width: 100% !important;
                width: 100% !important;
                padding: 0 !important;
                border: none !important;
              `:`
                width: 105mm !important;
                max-width: 105mm !important;
                margin: 8mm auto 0 !important;
              `,"4x6"===h?".cut-hint { display: none !important; } @page { size: 100mm 150mm; margin: 2.5mm; }":"@page { size: A4 portrait; margin: 10mm; }"]]])+" font-bold text-gray-700 mb-0.5 flex items-center gap-1",children:[(0,e.jsx)(n.f,{className:"w-3 h-3 text-emerald-700"}),(0,e.jsx)("span",{className:y.default.dynamic([["f02beb1531badd5c",["4x6"===h?`
                max-width: 100% !important;
                width: 100% !important;
                padding: 0 !important;
                border: none !important;
              `:`
                width: 105mm !important;
                max-width: 105mm !important;
                margin: 8mm auto 0 !important;
              `,"4x6"===h?".cut-hint { display: none !important; } @page { size: 100mm 150mm; margin: 2.5mm; }":"@page { size: A4 portrait; margin: 10mm; }"]]]),children:"Courier / Rider"})]}),(0,e.jsx)("input",{type:"text",value:j,onChange:t=>N(t.target.value),placeholder:"e.g. PromptXP",className:y.default.dynamic([["f02beb1531badd5c",["4x6"===h?`
                max-width: 100% !important;
                width: 100% !important;
                padding: 0 !important;
                border: none !important;
              `:`
                width: 105mm !important;
                max-width: 105mm !important;
                margin: 8mm auto 0 !important;
              `,"4x6"===h?".cut-hint { display: none !important; } @page { size: 100mm 150mm; margin: 2.5mm; }":"@page { size: A4 portrait; margin: 10mm; }"]]])+" w-full bg-white border border-gray-300 rounded px-2 py-1 text-xs font-semibold focus:outline-hidden focus:border-[#36135d]"})]}),(0,e.jsxs)("div",{className:y.default.dynamic([["f02beb1531badd5c",["4x6"===h?`
                max-width: 100% !important;
                width: 100% !important;
                padding: 0 !important;
                border: none !important;
              `:`
                width: 105mm !important;
                max-width: 105mm !important;
                margin: 8mm auto 0 !important;
              `,"4x6"===h?".cut-hint { display: none !important; } @page { size: 100mm 150mm; margin: 2.5mm; }":"@page { size: A4 portrait; margin: 10mm; }"]]]),children:[(0,e.jsxs)("label",{className:y.default.dynamic([["f02beb1531badd5c",["4x6"===h?`
                max-width: 100% !important;
                width: 100% !important;
                padding: 0 !important;
                border: none !important;
              `:`
                width: 105mm !important;
                max-width: 105mm !important;
                margin: 8mm auto 0 !important;
              `,"4x6"===h?".cut-hint { display: none !important; } @page { size: 100mm 150mm; margin: 2.5mm; }":"@page { size: A4 portrait; margin: 10mm; }"]]])+" font-bold text-gray-700 mb-0.5 flex items-center gap-1",children:[(0,e.jsx)(R,{className:"w-3 h-3 text-emerald-700"}),(0,e.jsx)("span",{className:y.default.dynamic([["f02beb1531badd5c",["4x6"===h?`
                max-width: 100% !important;
                width: 100% !important;
                padding: 0 !important;
                border: none !important;
              `:`
                width: 105mm !important;
                max-width: 105mm !important;
                margin: 8mm auto 0 !important;
              `,"4x6"===h?".cut-hint { display: none !important; } @page { size: 100mm 150mm; margin: 2.5mm; }":"@page { size: A4 portrait; margin: 10mm; }"]]]),children:"Tracking #"})]}),(0,e.jsx)("input",{type:"text",value:S,onChange:t=>A(t.target.value),placeholder:"Optional tracking ID",className:y.default.dynamic([["f02beb1531badd5c",["4x6"===h?`
                max-width: 100% !important;
                width: 100% !important;
                padding: 0 !important;
                border: none !important;
              `:`
                width: 105mm !important;
                max-width: 105mm !important;
                margin: 8mm auto 0 !important;
              `,"4x6"===h?".cut-hint { display: none !important; } @page { size: 100mm 150mm; margin: 2.5mm; }":"@page { size: A4 portrait; margin: 10mm; }"]]])+" w-full bg-white border border-gray-300 rounded px-2 py-1 text-xs font-semibold focus:outline-hidden focus:border-[#36135d]"})]}),(0,e.jsxs)("div",{className:y.default.dynamic([["f02beb1531badd5c",["4x6"===h?`
                max-width: 100% !important;
                width: 100% !important;
                padding: 0 !important;
                border: none !important;
              `:`
                width: 105mm !important;
                max-width: 105mm !important;
                margin: 8mm auto 0 !important;
              `,"4x6"===h?".cut-hint { display: none !important; } @page { size: 100mm 150mm; margin: 2.5mm; }":"@page { size: A4 portrait; margin: 10mm; }"]]]),children:[(0,e.jsxs)("label",{className:y.default.dynamic([["f02beb1531badd5c",["4x6"===h?`
                max-width: 100% !important;
                width: 100% !important;
                padding: 0 !important;
                border: none !important;
              `:`
                width: 105mm !important;
                max-width: 105mm !important;
                margin: 8mm auto 0 !important;
              `,"4x6"===h?".cut-hint { display: none !important; } @page { size: 100mm 150mm; margin: 2.5mm; }":"@page { size: A4 portrait; margin: 10mm; }"]]])+" font-bold text-gray-700 mb-0.5 flex items-center gap-1",children:[(0,e.jsx)(E,{className:"w-3 h-3 text-emerald-700"}),(0,e.jsx)("span",{className:y.default.dynamic([["f02beb1531badd5c",["4x6"===h?`
                max-width: 100% !important;
                width: 100% !important;
                padding: 0 !important;
                border: none !important;
              `:`
                width: 105mm !important;
                max-width: 105mm !important;
                margin: 8mm auto 0 !important;
              `,"4x6"===h?".cut-hint { display: none !important; } @page { size: 100mm 150mm; margin: 2.5mm; }":"@page { size: A4 portrait; margin: 10mm; }"]]]),children:"Delivery Note"})]}),(0,e.jsx)("input",{type:"text",value:C,onChange:t=>F(t.target.value),placeholder:"Landmark / instructions",className:y.default.dynamic([["f02beb1531badd5c",["4x6"===h?`
                max-width: 100% !important;
                width: 100% !important;
                padding: 0 !important;
                border: none !important;
              `:`
                width: 105mm !important;
                max-width: 105mm !important;
                margin: 8mm auto 0 !important;
              `,"4x6"===h?".cut-hint { display: none !important; } @page { size: 100mm 150mm; margin: 2.5mm; }":"@page { size: A4 portrait; margin: 10mm; }"]]])+" w-full bg-white border border-gray-300 rounded px-2 py-1 text-xs font-semibold focus:outline-hidden focus:border-[#36135d]"})]})]}),(0,e.jsxs)("div",{className:y.default.dynamic([["f02beb1531badd5c",["4x6"===h?`
                max-width: 100% !important;
                width: 100% !important;
                padding: 0 !important;
                border: none !important;
              `:`
                width: 105mm !important;
                max-width: 105mm !important;
                margin: 8mm auto 0 !important;
              `,"4x6"===h?".cut-hint { display: none !important; } @page { size: 100mm 150mm; margin: 2.5mm; }":"@page { size: A4 portrait; margin: 10mm; }"]]])+" grid grid-cols-1 sm:grid-cols-3 gap-2.5 pt-1 border-t border-emerald-200/60",children:[(0,e.jsxs)("div",{className:y.default.dynamic([["f02beb1531badd5c",["4x6"===h?`
                max-width: 100% !important;
                width: 100% !important;
                padding: 0 !important;
                border: none !important;
              `:`
                width: 105mm !important;
                max-width: 105mm !important;
                margin: 8mm auto 0 !important;
              `,"4x6"===h?".cut-hint { display: none !important; } @page { size: 100mm 150mm; margin: 2.5mm; }":"@page { size: A4 portrait; margin: 10mm; }"]]]),children:[(0,e.jsxs)("label",{className:y.default.dynamic([["f02beb1531badd5c",["4x6"===h?`
                max-width: 100% !important;
                width: 100% !important;
                padding: 0 !important;
                border: none !important;
              `:`
                width: 105mm !important;
                max-width: 105mm !important;
                margin: 8mm auto 0 !important;
              `,"4x6"===h?".cut-hint { display: none !important; } @page { size: 100mm 150mm; margin: 2.5mm; }":"@page { size: A4 portrait; margin: 10mm; }"]]])+" font-bold text-gray-700 mb-0.5 flex items-center gap-1",children:[(0,e.jsx)(O.f,{className:"w-3 h-3 text-emerald-700"}),(0,e.jsx)("span",{className:y.default.dynamic([["f02beb1531badd5c",["4x6"===h?`
                max-width: 100% !important;
                width: 100% !important;
                padding: 0 !important;
                border: none !important;
              `:`
                width: 105mm !important;
                max-width: 105mm !important;
                margin: 8mm auto 0 !important;
              `,"4x6"===h?".cut-hint { display: none !important; } @page { size: 100mm 150mm; margin: 2.5mm; }":"@page { size: A4 portrait; margin: 10mm; }"]]]),children:"From Store Name"})]}),(0,e.jsx)("input",{type:"text",value:D,onChange:t=>P(t.target.value),className:y.default.dynamic([["f02beb1531badd5c",["4x6"===h?`
                max-width: 100% !important;
                width: 100% !important;
                padding: 0 !important;
                border: none !important;
              `:`
                width: 105mm !important;
                max-width: 105mm !important;
                margin: 8mm auto 0 !important;
              `,"4x6"===h?".cut-hint { display: none !important; } @page { size: 100mm 150mm; margin: 2.5mm; }":"@page { size: A4 portrait; margin: 10mm; }"]]])+" w-full bg-white border border-gray-300 rounded px-2 py-1 text-xs font-semibold focus:outline-hidden focus:border-[#36135d]"})]}),(0,e.jsxs)("div",{className:y.default.dynamic([["f02beb1531badd5c",["4x6"===h?`
                max-width: 100% !important;
                width: 100% !important;
                padding: 0 !important;
                border: none !important;
              `:`
                width: 105mm !important;
                max-width: 105mm !important;
                margin: 8mm auto 0 !important;
              `,"4x6"===h?".cut-hint { display: none !important; } @page { size: 100mm 150mm; margin: 2.5mm; }":"@page { size: A4 portrait; margin: 10mm; }"]]]),children:[(0,e.jsxs)("label",{className:y.default.dynamic([["f02beb1531badd5c",["4x6"===h?`
                max-width: 100% !important;
                width: 100% !important;
                padding: 0 !important;
                border: none !important;
              `:`
                width: 105mm !important;
                max-width: 105mm !important;
                margin: 8mm auto 0 !important;
              `,"4x6"===h?".cut-hint { display: none !important; } @page { size: 100mm 150mm; margin: 2.5mm; }":"@page { size: A4 portrait; margin: 10mm; }"]]])+" font-bold text-gray-700 mb-0.5 flex items-center gap-1",children:[(0,e.jsx)(k.f,{className:"w-3 h-3 text-emerald-700"}),(0,e.jsx)("span",{className:y.default.dynamic([["f02beb1531badd5c",["4x6"===h?`
                max-width: 100% !important;
                width: 100% !important;
                padding: 0 !important;
                border: none !important;
              `:`
                width: 105mm !important;
                max-width: 105mm !important;
                margin: 8mm auto 0 !important;
              `,"4x6"===h?".cut-hint { display: none !important; } @page { size: 100mm 150mm; margin: 2.5mm; }":"@page { size: A4 portrait; margin: 10mm; }"]]]),children:"From Store Address"})]}),(0,e.jsx)("input",{type:"text",value:I,onChange:t=>L(t.target.value),className:y.default.dynamic([["f02beb1531badd5c",["4x6"===h?`
                max-width: 100% !important;
                width: 100% !important;
                padding: 0 !important;
                border: none !important;
              `:`
                width: 105mm !important;
                max-width: 105mm !important;
                margin: 8mm auto 0 !important;
              `,"4x6"===h?".cut-hint { display: none !important; } @page { size: 100mm 150mm; margin: 2.5mm; }":"@page { size: A4 portrait; margin: 10mm; }"]]])+" w-full bg-white border border-gray-300 rounded px-2 py-1 text-xs font-semibold focus:outline-hidden focus:border-[#36135d]"})]}),(0,e.jsxs)("div",{className:y.default.dynamic([["f02beb1531badd5c",["4x6"===h?`
                max-width: 100% !important;
                width: 100% !important;
                padding: 0 !important;
                border: none !important;
              `:`
                width: 105mm !important;
                max-width: 105mm !important;
                margin: 8mm auto 0 !important;
              `,"4x6"===h?".cut-hint { display: none !important; } @page { size: 100mm 150mm; margin: 2.5mm; }":"@page { size: A4 portrait; margin: 10mm; }"]]]),children:[(0,e.jsxs)("label",{className:y.default.dynamic([["f02beb1531badd5c",["4x6"===h?`
                max-width: 100% !important;
                width: 100% !important;
                padding: 0 !important;
                border: none !important;
              `:`
                width: 105mm !important;
                max-width: 105mm !important;
                margin: 8mm auto 0 !important;
              `,"4x6"===h?".cut-hint { display: none !important; } @page { size: 100mm 150mm; margin: 2.5mm; }":"@page { size: A4 portrait; margin: 10mm; }"]]])+" font-bold text-gray-700 mb-0.5 flex items-center gap-1",children:[(0,e.jsx)(_.f,{className:"w-3 h-3 text-emerald-700"}),(0,e.jsx)("span",{className:y.default.dynamic([["f02beb1531badd5c",["4x6"===h?`
                max-width: 100% !important;
                width: 100% !important;
                padding: 0 !important;
                border: none !important;
              `:`
                width: 105mm !important;
                max-width: 105mm !important;
                margin: 8mm auto 0 !important;
              `,"4x6"===h?".cut-hint { display: none !important; } @page { size: 100mm 150mm; margin: 2.5mm; }":"@page { size: A4 portrait; margin: 10mm; }"]]]),children:"From Contact #"})]}),(0,e.jsx)("input",{type:"text",value:M,onChange:t=>$(t.target.value),className:y.default.dynamic([["f02beb1531badd5c",["4x6"===h?`
                max-width: 100% !important;
                width: 100% !important;
                padding: 0 !important;
                border: none !important;
              `:`
                width: 105mm !important;
                max-width: 105mm !important;
                margin: 8mm auto 0 !important;
              `,"4x6"===h?".cut-hint { display: none !important; } @page { size: 100mm 150mm; margin: 2.5mm; }":"@page { size: A4 portrait; margin: 10mm; }"]]])+" w-full bg-white border border-gray-300 rounded px-2 py-1 text-xs font-semibold focus:outline-hidden focus:border-[#36135d]"})]})]})]}),(0,e.jsx)("div",{className:y.default.dynamic([["f02beb1531badd5c",["4x6"===h?`
                max-width: 100% !important;
                width: 100% !important;
                padding: 0 !important;
                border: none !important;
              `:`
                width: 105mm !important;
                max-width: 105mm !important;
                margin: 8mm auto 0 !important;
              `,"4x6"===h?".cut-hint { display: none !important; } @page { size: 100mm 150mm; margin: 2.5mm; }":"@page { size: A4 portrait; margin: 10mm; }"]]])+" flex-1 overflow-y-auto p-4 sm:p-6 bg-gray-200/70 printable-delivery-note-content",children:l?(0,e.jsxs)("div",{className:y.default.dynamic([["f02beb1531badd5c",["4x6"===h?`
                max-width: 100% !important;
                width: 100% !important;
                padding: 0 !important;
                border: none !important;
              `:`
                width: 105mm !important;
                max-width: 105mm !important;
                margin: 8mm auto 0 !important;
              `,"4x6"===h?".cut-hint { display: none !important; } @page { size: 100mm 150mm; margin: 2.5mm; }":"@page { size: A4 portrait; margin: 10mm; }"]]])+" p-16 flex flex-col items-center justify-center text-gray-400",children:[(0,e.jsx)(d.f,{className:"w-8 h-8 animate-spin text-[#36135d] mb-2"}),(0,e.jsx)("span",{className:y.default.dynamic([["f02beb1531badd5c",["4x6"===h?`
                max-width: 100% !important;
                width: 100% !important;
                padding: 0 !important;
                border: none !important;
              `:`
                width: 105mm !important;
                max-width: 105mm !important;
                margin: 8mm auto 0 !important;
              `,"4x6"===h?".cut-hint { display: none !important; } @page { size: 100mm 150mm; margin: 2.5mm; }":"@page { size: A4 portrait; margin: 10mm; }"]]])+" text-xs font-semibold",children:"Generating parcel delivery sticker..."})]}):c?(0,e.jsx)("div",{className:y.default.dynamic([["f02beb1531badd5c",["4x6"===h?`
                max-width: 100% !important;
                width: 100% !important;
                padding: 0 !important;
                border: none !important;
              `:`
                width: 105mm !important;
                max-width: 105mm !important;
                margin: 8mm auto 0 !important;
              `,"4x6"===h?".cut-hint { display: none !important; } @page { size: 100mm 150mm; margin: 2.5mm; }":"@page { size: A4 portrait; margin: 10mm; }"]]])+" bg-red-50 border border-red-200 text-red-700 p-4 rounded-xl text-xs font-semibold text-center",children:c}):s?(0,e.jsxs)("div",{className:y.default.dynamic([["f02beb1531badd5c",["4x6"===h?`
                max-width: 100% !important;
                width: 100% !important;
                padding: 0 !important;
                border: none !important;
              `:`
                width: 105mm !important;
                max-width: 105mm !important;
                margin: 8mm auto 0 !important;
              `,"4x6"===h?".cut-hint { display: none !important; } @page { size: 100mm 150mm; margin: 2.5mm; }":"@page { size: A4 portrait; margin: 10mm; }"]]])+" delivery-sticker-cut-frame max-w-[430px] mx-auto bg-white p-3.5 border border-dashed border-gray-400 rounded shadow-md text-black select-text",children:[(0,e.jsx)("div",{className:y.default.dynamic([["f02beb1531badd5c",["4x6"===h?`
                max-width: 100% !important;
                width: 100% !important;
                padding: 0 !important;
                border: none !important;
              `:`
                width: 105mm !important;
                max-width: 105mm !important;
                margin: 8mm auto 0 !important;
              `,"4x6"===h?".cut-hint { display: none !important; } @page { size: 100mm 150mm; margin: 2.5mm; }":"@page { size: A4 portrait; margin: 10mm; }"]]])+" cut-hint text-center text-[9px] font-bold tracking-widest uppercase text-gray-500 mb-2",children:"Parcel Delivery Sticker • Cut & Affix to Package"}),(0,e.jsxs)("div",{className:y.default.dynamic([["f02beb1531badd5c",["4x6"===h?`
                max-width: 100% !important;
                width: 100% !important;
                padding: 0 !important;
                border: none !important;
              `:`
                width: 105mm !important;
                max-width: 105mm !important;
                margin: 8mm auto 0 !important;
              `,"4x6"===h?".cut-hint { display: none !important; } @page { size: 100mm 150mm; margin: 2.5mm; }":"@page { size: A4 portrait; margin: 10mm; }"]]])+" border-2 border-black bg-white",children:[(0,e.jsxs)("div",{className:y.default.dynamic([["f02beb1531badd5c",["4x6"===h?`
                max-width: 100% !important;
                width: 100% !important;
                padding: 0 !important;
                border: none !important;
              `:`
                width: 105mm !important;
                max-width: 105mm !important;
                margin: 8mm auto 0 !important;
              `,"4x6"===h?".cut-hint { display: none !important; } @page { size: 100mm 150mm; margin: 2.5mm; }":"@page { size: A4 portrait; margin: 10mm; }"]]])+" flex items-center justify-between gap-3 px-3 py-2 border-b-2 border-black",children:[(0,e.jsx)("img",{src:"/thyaga/logo.png",alt:"Thyaga Mall",onError:t=>{t.target.src="/logo.png"},className:y.default.dynamic([["f02beb1531badd5c",["4x6"===h?`
                max-width: 100% !important;
                width: 100% !important;
                padding: 0 !important;
                border: none !important;
              `:`
                width: 105mm !important;
                max-width: 105mm !important;
                margin: 8mm auto 0 !important;
              `,"4x6"===h?".cut-hint { display: none !important; } @page { size: 100mm 150mm; margin: 2.5mm; }":"@page { size: A4 portrait; margin: 10mm; }"]]])+" h-7 w-auto object-contain"}),(0,e.jsxs)("div",{className:y.default.dynamic([["f02beb1531badd5c",["4x6"===h?`
                max-width: 100% !important;
                width: 100% !important;
                padding: 0 !important;
                border: none !important;
              `:`
                width: 105mm !important;
                max-width: 105mm !important;
                margin: 8mm auto 0 !important;
              `,"4x6"===h?".cut-hint { display: none !important; } @page { size: 100mm 150mm; margin: 2.5mm; }":"@page { size: A4 portrait; margin: 10mm; }"]]])+" text-right",children:[(0,e.jsx)("span",{className:y.default.dynamic([["f02beb1531badd5c",["4x6"===h?`
                max-width: 100% !important;
                width: 100% !important;
                padding: 0 !important;
                border: none !important;
              `:`
                width: 105mm !important;
                max-width: 105mm !important;
                margin: 8mm auto 0 !important;
              `,"4x6"===h?".cut-hint { display: none !important; } @page { size: 100mm 150mm; margin: 2.5mm; }":"@page { size: A4 portrait; margin: 10mm; }"]]])+" inline-block bg-black text-white text-[9px] font-extrabold tracking-widest uppercase px-2 py-0.5",children:"DELIVERY NOTE"}),(0,e.jsxs)("div",{className:y.default.dynamic([["f02beb1531badd5c",["4x6"===h?`
                max-width: 100% !important;
                width: 100% !important;
                padding: 0 !important;
                border: none !important;
              `:`
                width: 105mm !important;
                max-width: 105mm !important;
                margin: 8mm auto 0 !important;
              `,"4x6"===h?".cut-hint { display: none !important; } @page { size: 100mm 150mm; margin: 2.5mm; }":"@page { size: A4 portrait; margin: 10mm; }"]]])+" font-mono text-[10px] font-bold mt-0.5",children:["DATE: ",g||s.dispatch_date]})]})]}),(0,e.jsxs)("div",{className:y.default.dynamic([["f02beb1531badd5c",["4x6"===h?`
                max-width: 100% !important;
                width: 100% !important;
                padding: 0 !important;
                border: none !important;
              `:`
                width: 105mm !important;
                max-width: 105mm !important;
                margin: 8mm auto 0 !important;
              `,"4x6"===h?".cut-hint { display: none !important; } @page { size: 100mm 150mm; margin: 2.5mm; }":"@page { size: A4 portrait; margin: 10mm; }"]]])+" px-3 py-2 border-b-2 border-black bg-gray-50 flex items-center justify-between gap-2",children:[(0,e.jsxs)("div",{className:y.default.dynamic([["f02beb1531badd5c",["4x6"===h?`
                max-width: 100% !important;
                width: 100% !important;
                padding: 0 !important;
                border: none !important;
              `:`
                width: 105mm !important;
                max-width: 105mm !important;
                margin: 8mm auto 0 !important;
              `,"4x6"===h?".cut-hint { display: none !important; } @page { size: 100mm 150mm; margin: 2.5mm; }":"@page { size: A4 portrait; margin: 10mm; }"]]]),children:[(0,e.jsx)("div",{className:y.default.dynamic([["f02beb1531badd5c",["4x6"===h?`
                max-width: 100% !important;
                width: 100% !important;
                padding: 0 !important;
                border: none !important;
              `:`
                width: 105mm !important;
                max-width: 105mm !important;
                margin: 8mm auto 0 !important;
              `,"4x6"===h?".cut-hint { display: none !important; } @page { size: 100mm 150mm; margin: 2.5mm; }":"@page { size: A4 portrait; margin: 10mm; }"]]])+" text-[9px] font-extrabold uppercase tracking-wider text-gray-600",children:"Order Number"}),(0,e.jsx)("div",{className:y.default.dynamic([["f02beb1531badd5c",["4x6"===h?`
                max-width: 100% !important;
                width: 100% !important;
                padding: 0 !important;
                border: none !important;
              `:`
                width: 105mm !important;
                max-width: 105mm !important;
                margin: 8mm auto 0 !important;
              `,"4x6"===h?".cut-hint { display: none !important; } @page { size: 100mm 150mm; margin: 2.5mm; }":"@page { size: A4 portrait; margin: 10mm; }"]]])+" font-mono text-base font-black tracking-tight text-black",children:s.order_number})]}),(0,e.jsxs)("div",{className:y.default.dynamic([["f02beb1531badd5c",["4x6"===h?`
                max-width: 100% !important;
                width: 100% !important;
                padding: 0 !important;
                border: none !important;
              `:`
                width: 105mm !important;
                max-width: 105mm !important;
                margin: 8mm auto 0 !important;
              `,"4x6"===h?".cut-hint { display: none !important; } @page { size: 100mm 150mm; margin: 2.5mm; }":"@page { size: A4 portrait; margin: 10mm; }"]]])+" text-right font-mono text-[10px] font-bold",children:[(0,e.jsx)("div",{className:y.default.dynamic([["f02beb1531badd5c",["4x6"===h?`
                max-width: 100% !important;
                width: 100% !important;
                padding: 0 !important;
                border: none !important;
              `:`
                width: 105mm !important;
                max-width: 105mm !important;
                margin: 8mm auto 0 !important;
              `,"4x6"===h?".cut-hint { display: none !important; } @page { size: 100mm 150mm; margin: 2.5mm; }":"@page { size: A4 portrait; margin: 10mm; }"]]]),children:s.delivery_note_number}),(0,e.jsxs)("div",{className:y.default.dynamic([["f02beb1531badd5c",["4x6"===h?`
                max-width: 100% !important;
                width: 100% !important;
                padding: 0 !important;
                border: none !important;
              `:`
                width: 105mm !important;
                max-width: 105mm !important;
                margin: 8mm auto 0 !important;
              `,"4x6"===h?".cut-hint { display: none !important; } @page { size: 100mm 150mm; margin: 2.5mm; }":"@page { size: A4 portrait; margin: 10mm; }"]]]),children:[s.total_quantity," ",1===s.total_quantity?"ITEM":"ITEMS"]})]})]}),(j.trim()||S.trim())&&(0,e.jsxs)("div",{className:y.default.dynamic([["f02beb1531badd5c",["4x6"===h?`
                max-width: 100% !important;
                width: 100% !important;
                padding: 0 !important;
                border: none !important;
              `:`
                width: 105mm !important;
                max-width: 105mm !important;
                margin: 8mm auto 0 !important;
              `,"4x6"===h?".cut-hint { display: none !important; } @page { size: 100mm 150mm; margin: 2.5mm; }":"@page { size: A4 portrait; margin: 10mm; }"]]])+" px-3 py-1.5 border-b border-black flex items-center justify-between font-mono text-[10px] font-bold uppercase",children:[(0,e.jsx)("span",{className:y.default.dynamic([["f02beb1531badd5c",["4x6"===h?`
                max-width: 100% !important;
                width: 100% !important;
                padding: 0 !important;
                border: none !important;
              `:`
                width: 105mm !important;
                max-width: 105mm !important;
                margin: 8mm auto 0 !important;
              `,"4x6"===h?".cut-hint { display: none !important; } @page { size: 100mm 150mm; margin: 2.5mm; }":"@page { size: A4 portrait; margin: 10mm; }"]]]),children:j.trim()?`COURIER: ${j}`:"DISPATCH PARCEL"}),S.trim()&&(0,e.jsxs)("span",{className:y.default.dynamic([["f02beb1531badd5c",["4x6"===h?`
                max-width: 100% !important;
                width: 100% !important;
                padding: 0 !important;
                border: none !important;
              `:`
                width: 105mm !important;
                max-width: 105mm !important;
                margin: 8mm auto 0 !important;
              `,"4x6"===h?".cut-hint { display: none !important; } @page { size: 100mm 150mm; margin: 2.5mm; }":"@page { size: A4 portrait; margin: 10mm; }"]]]),children:["TRK: ",S]})]}),(0,e.jsxs)("div",{className:y.default.dynamic([["f02beb1531badd5c",["4x6"===h?`
                max-width: 100% !important;
                width: 100% !important;
                padding: 0 !important;
                border: none !important;
              `:`
                width: 105mm !important;
                max-width: 105mm !important;
                margin: 8mm auto 0 !important;
              `,"4x6"===h?".cut-hint { display: none !important; } @page { size: 100mm 150mm; margin: 2.5mm; }":"@page { size: A4 portrait; margin: 10mm; }"]]])+" px-3 py-3 border-b-2 border-black",children:[(0,e.jsx)("div",{className:y.default.dynamic([["f02beb1531badd5c",["4x6"===h?`
                max-width: 100% !important;
                width: 100% !important;
                padding: 0 !important;
                border: none !important;
              `:`
                width: 105mm !important;
                max-width: 105mm !important;
                margin: 8mm auto 0 !important;
              `,"4x6"===h?".cut-hint { display: none !important; } @page { size: 100mm 150mm; margin: 2.5mm; }":"@page { size: A4 portrait; margin: 10mm; }"]]])+" inline-block text-[9px] font-black uppercase tracking-widest border-b border-black pb-0.5 mb-1.5",children:"Deliver To (Customer Shipping Details)"}),(0,e.jsx)("div",{className:y.default.dynamic([["f02beb1531badd5c",["4x6"===h?`
                max-width: 100% !important;
                width: 100% !important;
                padding: 0 !important;
                border: none !important;
              `:`
                width: 105mm !important;
                max-width: 105mm !important;
                margin: 8mm auto 0 !important;
              `,"4x6"===h?".cut-hint { display: none !important; } @page { size: 100mm 150mm; margin: 2.5mm; }":"@page { size: A4 portrait; margin: 10mm; }"]]])+" text-[15px] font-black leading-tight text-black mb-1",children:s.recipient.name}),(0,e.jsx)("div",{className:y.default.dynamic([["f02beb1531badd5c",["4x6"===h?`
                max-width: 100% !important;
                width: 100% !important;
                padding: 0 !important;
                border: none !important;
              `:`
                width: 105mm !important;
                max-width: 105mm !important;
                margin: 8mm auto 0 !important;
              `,"4x6"===h?".cut-hint { display: none !important; } @page { size: 100mm 150mm; margin: 2.5mm; }":"@page { size: A4 portrait; margin: 10mm; }"]]])+" text-xs font-semibold leading-snug text-gray-900",children:s.recipient.address}),(0,e.jsxs)("div",{className:y.default.dynamic([["f02beb1531badd5c",["4x6"===h?`
                max-width: 100% !important;
                width: 100% !important;
                padding: 0 !important;
                border: none !important;
              `:`
                width: 105mm !important;
                max-width: 105mm !important;
                margin: 8mm auto 0 !important;
              `,"4x6"===h?".cut-hint { display: none !important; } @page { size: 100mm 150mm; margin: 2.5mm; }":"@page { size: A4 portrait; margin: 10mm; }"]]])+" text-xs font-extrabold uppercase mt-0.5",children:[s.recipient.city,s.recipient.postal_code?` - ${s.recipient.postal_code}`:""]}),(0,e.jsxs)("div",{className:y.default.dynamic([["f02beb1531badd5c",["4x6"===h?`
                max-width: 100% !important;
                width: 100% !important;
                padding: 0 !important;
                border: none !important;
              `:`
                width: 105mm !important;
                max-width: 105mm !important;
                margin: 8mm auto 0 !important;
              `,"4x6"===h?".cut-hint { display: none !important; } @page { size: 100mm 150mm; margin: 2.5mm; }":"@page { size: A4 portrait; margin: 10mm; }"]]])+" mt-2 inline-block border border-black bg-gray-50 px-2 py-0.5 font-mono text-xs font-black tracking-wide",children:["TEL: ",s.recipient.phone]}),C.trim()&&(0,e.jsxs)("div",{className:y.default.dynamic([["f02beb1531badd5c",["4x6"===h?`
                max-width: 100% !important;
                width: 100% !important;
                padding: 0 !important;
                border: none !important;
              `:`
                width: 105mm !important;
                max-width: 105mm !important;
                margin: 8mm auto 0 !important;
              `,"4x6"===h?".cut-hint { display: none !important; } @page { size: 100mm 150mm; margin: 2.5mm; }":"@page { size: A4 portrait; margin: 10mm; }"]]])+" mt-2 pt-1.5 border-t border-dashed border-gray-400 text-[10.5px]",children:[(0,e.jsx)("strong",{className:y.default.dynamic([["f02beb1531badd5c",["4x6"===h?`
                max-width: 100% !important;
                width: 100% !important;
                padding: 0 !important;
                border: none !important;
              `:`
                width: 105mm !important;
                max-width: 105mm !important;
                margin: 8mm auto 0 !important;
              `,"4x6"===h?".cut-hint { display: none !important; } @page { size: 100mm 150mm; margin: 2.5mm; }":"@page { size: A4 portrait; margin: 10mm; }"]]]),children:"Note:"})," ",C]})]}),(0,e.jsx)("div",{className:y.default.dynamic([["f02beb1531badd5c",["4x6"===h?`
                max-width: 100% !important;
                width: 100% !important;
                padding: 0 !important;
                border: none !important;
              `:`
                width: 105mm !important;
                max-width: 105mm !important;
                margin: 8mm auto 0 !important;
              `,"4x6"===h?".cut-hint { display: none !important; } @page { size: 100mm 150mm; margin: 2.5mm; }":"@page { size: A4 portrait; margin: 10mm; }"]]])+" "+`px-3 py-2 border-b-2 border-black font-mono text-xs font-black uppercase flex items-center justify-between ${s.totals.is_paid?"bg-gray-100 text-black":"bg-black text-white"}`,children:s.totals.is_paid?(0,e.jsxs)(e.Fragment,{children:[(0,e.jsx)("span",{className:y.default.dynamic([["f02beb1531badd5c",["4x6"===h?`
                max-width: 100% !important;
                width: 100% !important;
                padding: 0 !important;
                border: none !important;
              `:`
                width: 105mm !important;
                max-width: 105mm !important;
                margin: 8mm auto 0 !important;
              `,"4x6"===h?".cut-hint { display: none !important; } @page { size: 100mm 150mm; margin: 2.5mm; }":"@page { size: A4 portrait; margin: 10mm; }"]]]),children:"PREPAID ORDER"}),(0,e.jsx)("span",{className:y.default.dynamic([["f02beb1531badd5c",["4x6"===h?`
                max-width: 100% !important;
                width: 100% !important;
                padding: 0 !important;
                border: none !important;
              `:`
                width: 105mm !important;
                max-width: 105mm !important;
                margin: 8mm auto 0 !important;
              `,"4x6"===h?".cut-hint { display: none !important; } @page { size: 100mm 150mm; margin: 2.5mm; }":"@page { size: A4 portrait; margin: 10mm; }"]]]),children:"DO NOT COLLECT CASH"})]}):(0,e.jsxs)(e.Fragment,{children:[(0,e.jsx)("span",{className:y.default.dynamic([["f02beb1531badd5c",["4x6"===h?`
                max-width: 100% !important;
                width: 100% !important;
                padding: 0 !important;
                border: none !important;
              `:`
                width: 105mm !important;
                max-width: 105mm !important;
                margin: 8mm auto 0 !important;
              `,"4x6"===h?".cut-hint { display: none !important; } @page { size: 100mm 150mm; margin: 2.5mm; }":"@page { size: A4 portrait; margin: 10mm; }"]]]),children:"COD • COLLECT CASH"}),(0,e.jsxs)("span",{className:y.default.dynamic([["f02beb1531badd5c",["4x6"===h?`
                max-width: 100% !important;
                width: 100% !important;
                padding: 0 !important;
                border: none !important;
              `:`
                width: 105mm !important;
                max-width: 105mm !important;
                margin: 8mm auto 0 !important;
              `,"4x6"===h?".cut-hint { display: none !important; } @page { size: 100mm 150mm; margin: 2.5mm; }":"@page { size: A4 portrait; margin: 10mm; }"]]]),children:["RS. ",Number(s.totals.amount_to_collect).toFixed(2)]})]})}),(0,e.jsxs)("div",{className:y.default.dynamic([["f02beb1531badd5c",["4x6"===h?`
                max-width: 100% !important;
                width: 100% !important;
                padding: 0 !important;
                border: none !important;
              `:`
                width: 105mm !important;
                max-width: 105mm !important;
                margin: 8mm auto 0 !important;
              `,"4x6"===h?".cut-hint { display: none !important; } @page { size: 100mm 150mm; margin: 2.5mm; }":"@page { size: A4 portrait; margin: 10mm; }"]]])+" px-3 py-2 border-b-2 border-black text-[11px]",children:[(0,e.jsxs)("div",{className:y.default.dynamic([["f02beb1531badd5c",["4x6"===h?`
                max-width: 100% !important;
                width: 100% !important;
                padding: 0 !important;
                border: none !important;
              `:`
                width: 105mm !important;
                max-width: 105mm !important;
                margin: 8mm auto 0 !important;
              `,"4x6"===h?".cut-hint { display: none !important; } @page { size: 100mm 150mm; margin: 2.5mm; }":"@page { size: A4 portrait; margin: 10mm; }"]]])+" flex justify-between text-[9px] font-extrabold uppercase tracking-wider text-gray-600 mb-1",children:[(0,e.jsx)("span",{className:y.default.dynamic([["f02beb1531badd5c",["4x6"===h?`
                max-width: 100% !important;
                width: 100% !important;
                padding: 0 !important;
                border: none !important;
              `:`
                width: 105mm !important;
                max-width: 105mm !important;
                margin: 8mm auto 0 !important;
              `,"4x6"===h?".cut-hint { display: none !important; } @page { size: 100mm 150mm; margin: 2.5mm; }":"@page { size: A4 portrait; margin: 10mm; }"]]]),children:"Parcel Contents"}),(0,e.jsxs)("span",{className:y.default.dynamic([["f02beb1531badd5c",["4x6"===h?`
                max-width: 100% !important;
                width: 100% !important;
                padding: 0 !important;
                border: none !important;
              `:`
                width: 105mm !important;
                max-width: 105mm !important;
                margin: 8mm auto 0 !important;
              `,"4x6"===h?".cut-hint { display: none !important; } @page { size: 100mm 150mm; margin: 2.5mm; }":"@page { size: A4 portrait; margin: 10mm; }"]]]),children:["Total: Rs. ",Number(s.totals.total).toFixed(2)]})]}),(0,e.jsx)("ul",{className:y.default.dynamic([["f02beb1531badd5c",["4x6"===h?`
                max-width: 100% !important;
                width: 100% !important;
                padding: 0 !important;
                border: none !important;
              `:`
                width: 105mm !important;
                max-width: 105mm !important;
                margin: 8mm auto 0 !important;
              `,"4x6"===h?".cut-hint { display: none !important; } @page { size: 100mm 150mm; margin: 2.5mm; }":"@page { size: A4 portrait; margin: 10mm; }"]]])+" font-mono text-[10px] space-y-0.5",children:s.items.map((t,a)=>(0,e.jsxs)("li",{className:y.default.dynamic([["f02beb1531badd5c",["4x6"===h?`
                max-width: 100% !important;
                width: 100% !important;
                padding: 0 !important;
                border: none !important;
              `:`
                width: 105mm !important;
                max-width: 105mm !important;
                margin: 8mm auto 0 !important;
              `,"4x6"===h?".cut-hint { display: none !important; } @page { size: 100mm 150mm; margin: 2.5mm; }":"@page { size: A4 portrait; margin: 10mm; }"]]]),children:[t.quantity,"x ",t.product_name,t.sku?` [${t.sku}]`:""]},t.id||a))})]}),(0,e.jsxs)("div",{className:y.default.dynamic([["f02beb1531badd5c",["4x6"===h?`
                max-width: 100% !important;
                width: 100% !important;
                padding: 0 !important;
                border: none !important;
              `:`
                width: 105mm !important;
                max-width: 105mm !important;
                margin: 8mm auto 0 !important;
              `,"4x6"===h?".cut-hint { display: none !important; } @page { size: 100mm 150mm; margin: 2.5mm; }":"@page { size: A4 portrait; margin: 10mm; }"]]])+" px-3 py-2 border-b border-black bg-gray-50 text-[10.5px] leading-snug",children:[(0,e.jsx)("div",{className:y.default.dynamic([["f02beb1531badd5c",["4x6"===h?`
                max-width: 100% !important;
                width: 100% !important;
                padding: 0 !important;
                border: none !important;
              `:`
                width: 105mm !important;
                max-width: 105mm !important;
                margin: 8mm auto 0 !important;
              `,"4x6"===h?".cut-hint { display: none !important; } @page { size: 100mm 150mm; margin: 2.5mm; }":"@page { size: A4 portrait; margin: 10mm; }"]]])+" inline-block text-[9px] font-black uppercase tracking-widest border-b border-black pb-0.5 mb-1",children:"From (Store Return Address)"}),(0,e.jsx)("div",{className:y.default.dynamic([["f02beb1531badd5c",["4x6"===h?`
                max-width: 100% !important;
                width: 100% !important;
                padding: 0 !important;
                border: none !important;
              `:`
                width: 105mm !important;
                max-width: 105mm !important;
                margin: 8mm auto 0 !important;
              `,"4x6"===h?".cut-hint { display: none !important; } @page { size: 100mm 150mm; margin: 2.5mm; }":"@page { size: A4 portrait; margin: 10mm; }"]]])+" font-extrabold uppercase",children:D}),(0,e.jsx)("div",{className:y.default.dynamic([["f02beb1531badd5c",["4x6"===h?`
                max-width: 100% !important;
                width: 100% !important;
                padding: 0 !important;
                border: none !important;
              `:`
                width: 105mm !important;
                max-width: 105mm !important;
                margin: 8mm auto 0 !important;
              `,"4x6"===h?".cut-hint { display: none !important; } @page { size: 100mm 150mm; margin: 2.5mm; }":"@page { size: A4 portrait; margin: 10mm; }"]]]),children:I}),(0,e.jsxs)("div",{className:y.default.dynamic([["f02beb1531badd5c",["4x6"===h?`
                max-width: 100% !important;
                width: 100% !important;
                padding: 0 !important;
                border: none !important;
              `:`
                width: 105mm !important;
                max-width: 105mm !important;
                margin: 8mm auto 0 !important;
              `,"4x6"===h?".cut-hint { display: none !important; } @page { size: 100mm 150mm; margin: 2.5mm; }":"@page { size: A4 portrait; margin: 10mm; }"]]]),children:[(0,e.jsx)("strong",{className:y.default.dynamic([["f02beb1531badd5c",["4x6"===h?`
                max-width: 100% !important;
                width: 100% !important;
                padding: 0 !important;
                border: none !important;
              `:`
                width: 105mm !important;
                max-width: 105mm !important;
                margin: 8mm auto 0 !important;
              `,"4x6"===h?".cut-hint { display: none !important; } @page { size: 100mm 150mm; margin: 2.5mm; }":"@page { size: A4 portrait; margin: 10mm; }"]]]),children:"Contact:"})," ",M]})]}),(0,e.jsxs)("div",{className:y.default.dynamic([["f02beb1531badd5c",["4x6"===h?`
                max-width: 100% !important;
                width: 100% !important;
                padding: 0 !important;
                border: none !important;
              `:`
                width: 105mm !important;
                max-width: 105mm !important;
                margin: 8mm auto 0 !important;
              `,"4x6"===h?".cut-hint { display: none !important; } @page { size: 100mm 150mm; margin: 2.5mm; }":"@page { size: A4 portrait; margin: 10mm; }"]]])+" px-3 py-1.5 flex justify-between items-center font-mono text-[9px] font-bold",children:[(0,e.jsx)("span",{className:y.default.dynamic([["f02beb1531badd5c",["4x6"===h?`
                max-width: 100% !important;
                width: 100% !important;
                padding: 0 !important;
                border: none !important;
              `:`
                width: 105mm !important;
                max-width: 105mm !important;
                margin: 8mm auto 0 !important;
              `,"4x6"===h?".cut-hint { display: none !important; } @page { size: 100mm 150mm; margin: 2.5mm; }":"@page { size: A4 portrait; margin: 10mm; }"]]]),children:"HANDLE WITH CARE"}),(0,e.jsx)("span",{className:y.default.dynamic([["f02beb1531badd5c",["4x6"===h?`
                max-width: 100% !important;
                width: 100% !important;
                padding: 0 !important;
                border: none !important;
              `:`
                width: 105mm !important;
                max-width: 105mm !important;
                margin: 8mm auto 0 !important;
              `,"4x6"===h?".cut-hint { display: none !important; } @page { size: 100mm 150mm; margin: 2.5mm; }":"@page { size: A4 portrait; margin: 10mm; }"]]]),children:"RCV SIGN: __________________"})]})]})]}):null})]}),(0,e.jsx)(y.default,{id:"f02beb1531badd5c",dynamic:["4x6"===h?`
                max-width: 100% !important;
                width: 100% !important;
                padding: 0 !important;
                border: none !important;
              `:`
                width: 105mm !important;
                max-width: 105mm !important;
                margin: 8mm auto 0 !important;
              `,"4x6"===h?".cut-hint { display: none !important; } @page { size: 100mm 150mm; margin: 2.5mm; }":"@page { size: A4 portrait; margin: 10mm; }"],children:`@media print{body{background:#fff!important;margin:0!important;padding:0!important}.no-print,.delivery-note-modal-backdrop>:not(.delivery-note-modal-shell),header,footer,nav,aside{display:none!important}.delivery-note-modal-backdrop{background:#fff!important;padding:0!important;position:static!important}.delivery-note-modal-shell{max-width:100%!important;max-height:none!important;box-shadow:none!important;background:#fff!important;border-radius:0!important}.printable-delivery-note-content{background:#fff!important;margin:0!important;padding:0!important;display:block!important;overflow:visible!important}.delivery-sticker-cut-frame{${"4x6"===h?`
                max-width: 100% !important;
                width: 100% !important;
                padding: 0 !important;
                border: none !important;
              `:`
                width: 105mm !important;
                max-width: 105mm !important;
                margin: 8mm auto 0 !important;
              `};box-shadow:none!important}}`})]})}let D=[{value:"pending",label:"Pending",accentClass:"accent-amber-600 focus:ring-amber-500",headerClass:"text-amber-700"},{value:"processing",label:"Processing",accentClass:"accent-purple-700 focus:ring-purple-600",headerClass:"text-purple-700"},{value:"shipped",label:"Shipped",accentClass:"accent-blue-600 focus:ring-blue-500",headerClass:"text-blue-700"},{value:"delivered",label:"Delivered",accentClass:"accent-emerald-600 focus:ring-emerald-500",headerClass:"text-emerald-700"},{value:"cancelled",label:"Cancelled",accentClass:"accent-red-600 focus:ring-red-500",headerClass:"text-red-700"}];function P(t){let e=new Map,a=t?.merchant_dispatches??[];return t?.items?.forEach(t=>{let r=t.product?.merchant,i=r?.id??null,n=null!==i?String(i):"direct",m=t.product?.cost_price,d=null!=m&&""!==m?Number(m):null,s=null===d||Number.isNaN(d)?null:d,o=null!==s?s*t.quantity:null,l=e.get(n);if(!l){let t=a.find(t=>(t.merchant_id??null)===i)??null;l={key:n,id:i,name:r?.name??"Thyaga In-House / Direct",code:r?.code??null,email:r?.email??"",items:[],itemSummary:[],totalUnits:0,costTotal:0,hasAllCosts:!0,dispatch:t},e.set(n,l)}l.items.push({productName:t.product_name,quantity:t.quantity,sku:t.product?.sku??null,unitCost:s,lineCostTotal:o}),l.itemSummary.push(`${t.product_name} \xd7${t.quantity}`),l.totalUnits+=t.quantity,null===o?l.hasAllCosts=!1:l.costTotal+=o}),Array.from(e.values())}function I({groups:t,selectedMerchantKeys:a,merchantEmails:r,sendingMerchants:n,dispatchError:m,dispatchFeedback:s,onToggleMerchant:o,onChangeEmail:l,onOpenWaybill:h,onSend:b}){return(0,e.jsxs)("div",{className:"space-y-2.5 text-xs",children:[(0,e.jsxs)("div",{className:"flex items-center justify-between gap-2",children:[(0,e.jsxs)("div",{children:[(0,e.jsxs)("h4",{className:"font-bold text-gray-900 uppercase text-[10px] tracking-wider",children:["Merchant-Wise Separation & Dispatch (",t.length,")"]}),(0,e.jsx)("p",{className:"text-[11px] text-gray-500",children:"Tick merchants below to email separated items & cost prices."})]}),a.length>0&&(0,e.jsxs)("span",{className:"shrink-0 text-[10px] font-bold bg-purple-100 text-[#36135d] px-2 py-0.5 rounded-full",children:[a.length," ticked"]})]}),t.map(t=>{let n=a.includes(t.key),m=r[t.key]??"";return(0,e.jsxs)("div",{className:`p-3 rounded-xl border transition space-y-2.5 ${n?"border-[#36135d]/40 bg-purple-50/40":"border-gray-200 bg-white"}`,children:[(0,e.jsxs)("div",{className:"flex items-start justify-between gap-2",children:[(0,e.jsxs)("label",{className:"flex items-start gap-2.5 cursor-pointer min-w-0 flex-1",children:[(0,e.jsx)("input",{type:"checkbox",checked:n,onChange:()=>o(t.key),"aria-label":`Select ${t.name} to send order`,className:"mt-0.5 w-4 h-4 rounded border-gray-300 text-[#36135d] focus:ring-[#36135d] cursor-pointer shrink-0"}),(0,e.jsx)("div",{className:"min-w-0",children:(0,e.jsxs)("div",{className:"flex items-center flex-wrap gap-1.5",children:[(0,e.jsx)("span",{className:"font-bold text-gray-900 text-xs",children:t.name}),t.code&&(0,e.jsx)("span",{className:"text-[10px] font-semibold text-gray-500 bg-gray-100 px-1.5 py-0.5 rounded",children:t.code}),t.dispatch?(0,e.jsxs)("span",{className:"inline-flex items-center gap-1 text-[10px] font-bold bg-emerald-50 text-emerald-700 border border-emerald-200 px-1.5 py-0.5 rounded-full",title:`Sent to ${t.dispatch.recipient_email}`,children:[(0,e.jsx)(i.f,{className:"w-3 h-3"}),"Sent · ",new Date(t.dispatch.sent_at).toLocaleDateString()]}):(0,e.jsx)("span",{className:"text-[10px] font-bold bg-amber-50 text-amber-700 border border-amber-200 px-1.5 py-0.5 rounded-full",children:"Not Sent"})]})})]}),(0,e.jsxs)("button",{type:"button",onClick:()=>h(t.id),className:"shrink-0 bg-purple-50 hover:bg-[#36135d] hover:text-white text-[#36135d] px-2.5 py-1.5 rounded-lg font-bold transition cursor-pointer flex items-center gap-1 border border-purple-200 text-[11px]",children:[(0,e.jsx)(p,{className:"w-3.5 h-3.5"}),(0,e.jsx)("span",{children:"Waybill"})]})]}),(0,e.jsxs)("div",{className:"bg-white rounded-lg border border-gray-100 divide-y divide-gray-100",children:[t.items.map((t,a)=>(0,e.jsxs)("div",{className:"px-2.5 py-1.5 flex items-center justify-between gap-2 text-[11px]",children:[(0,e.jsxs)("div",{className:"min-w-0",children:[(0,e.jsx)("span",{className:"font-semibold text-gray-800",children:t.productName}),t.sku&&(0,e.jsxs)("span",{className:"ml-1.5 text-[10px] text-gray-400",children:["(",t.sku,")"]}),(0,e.jsxs)("span",{className:"ml-1.5 font-bold text-[#36135d]",children:["×",t.quantity]})]}),(0,e.jsx)("div",{className:"shrink-0 text-right font-mono text-[11px]",children:null!==t.lineCostTotal&&null!==t.unitCost?(0,e.jsxs)("span",{className:"text-gray-700 font-semibold",children:["Rs. ",t.unitCost.toLocaleString("en-LK",{minimumFractionDigits:2})," ="," ",(0,e.jsxs)("span",{className:"text-[#36135d] font-bold",children:["Rs. ",t.lineCostTotal.toLocaleString("en-LK",{minimumFractionDigits:2})]})]}):(0,e.jsx)("span",{className:"text-amber-600 font-sans font-semibold",children:"Cost N/A"})})]},a)),(0,e.jsxs)("div",{className:"px-2.5 py-1.5 bg-gray-50 flex items-center justify-between text-[11px] font-bold",children:[(0,e.jsxs)("span",{className:"text-gray-600",children:[t.totalUnits," ",1===t.totalUnits?"unit":"units",!t.hasAllCosts&&(0,e.jsx)("span",{className:"ml-1.5 font-normal text-amber-600",children:"(some costs missing)"})]}),(0,e.jsxs)("span",{className:"text-[#36135d]",children:["Cost Subtotal: Rs. ",t.costTotal.toLocaleString("en-LK",{minimumFractionDigits:2})]})]})]}),(0,e.jsxs)("div",{className:"flex items-center gap-2",children:[(0,e.jsxs)("div",{className:"relative flex-1",children:[(0,e.jsx)(x.f,{className:"w-3.5 h-3.5 text-gray-400 absolute left-2.5 top-1/2 -translate-y-1/2"}),(0,e.jsx)("input",{type:"email",value:m,onChange:e=>l(t.key,e.target.value),placeholder:"Enter merchant email...",className:"w-full pl-8 pr-2.5 py-1.5 text-[11px] bg-white border border-gray-200 rounded-lg focus:outline-none focus:border-[#36135d]"})]}),t.dispatch&&(0,e.jsxs)("span",{className:"text-[10px] text-gray-500 shrink-0 max-w-[140px] truncate",title:`Last sent to ${t.dispatch.recipient_email}`,children:["To: ",t.dispatch.recipient_email]})]})]},t.key)}),m&&(0,e.jsx)("div",{className:"text-[11px] font-semibold text-red-700 bg-red-50 border border-red-200 rounded-lg px-3 py-2",children:m}),s&&(0,e.jsx)("div",{className:"text-[11px] font-semibold text-emerald-700 bg-emerald-50 border border-emerald-200 rounded-lg px-3 py-2",children:s}),(0,e.jsx)("div",{className:"flex justify-end pt-1",children:(0,e.jsxs)("button",{type:"button",disabled:0===a.length||n,onClick:b,className:"bg-[#36135d] hover:bg-[#4c1c82] disabled:bg-gray-200 disabled:text-gray-400 text-white px-4 py-2 rounded-lg font-bold text-xs transition cursor-pointer disabled:cursor-not-allowed flex items-center gap-1.5 shadow-sm",children:[n?(0,e.jsx)(d.f,{className:"w-3.5 h-3.5 animate-spin"}):(0,e.jsx)(c.f,{className:"w-3.5 h-3.5"}),(0,e.jsx)("span",{children:n?"Sending...":a.length>0?`Send to Ticked Merchant${a.length>1?`s (${a.length})`:""}`:"Tick Merchants to Send"})]})})]})}t.s(["default",0,function(){let[t,o]=(0,a.useState)([]),[l,x]=(0,a.useState)({current_page:1,last_page:1,total:0}),[g,y]=(0,a.useState)(""),[w,j]=(0,a.useState)(""),[N,v]=(0,a.useState)(!0),[k,_]=(0,a.useState)(null),[S,z]=(0,a.useState)(null),[C,R]=(0,a.useState)(null),[F,E]=(0,a.useState)(null),[O,L]=(0,a.useState)(!1),[M,$]=(0,a.useState)(!1),[H,U]=(0,a.useState)({}),[q,Y]=(0,a.useState)([]),[W,G]=(0,a.useState)("processing"),[K,V]=(0,a.useState)(!1),[X,B]=(0,a.useState)(!1),[J,Q]=(0,a.useState)(null),[Z,tt]=(0,a.useState)(!1),[te,ta]=(0,a.useState)([]),[tr,ti]=(0,a.useState)({}),[tn,tm]=(0,a.useState)(!1),[td,ts]=(0,a.useState)(null),[to,tl]=(0,a.useState)(null),[tp,tc]=(0,a.useState)(null),[tx,th]=(0,a.useState)(null),tb=P(k),tu=t=>{ts(null),tl(null);let e=P(t);ta(e.filter(t=>!t.dispatch).map(t=>t.key));let a={};e.forEach(t=>{a[t.key]=t.dispatch?.recipient_email||t.email||""}),ti(a)},tg=t=>{_(null),z(t),tu(t)},tf=t=>{tl(null),ta(e=>e.includes(t)?e.filter(e=>e!==t):[...e,t])},ty=async t=>{if(!t||0===te.length)return;let e=localStorage.getItem("thyaga_admin_token")||"";if(!e)return;let a=P(t).find(t=>te.includes(t.key)&&!(tr[t.key]||t.email||"").trim());if(a)return void tl(`Please enter a valid email address for ${a.name}.`);let r={};te.forEach(t=>{let e=(tr[t]||"").trim();e&&(r[t]=e)}),tm(!0),tl(null),ts(null);try{let a=await u.k.sendAdminOrderToMerchants(e,t.id,{merchant_keys:te,emails:r});if(a.success){let e=a.data.merchant_dispatches;_(a=>a&&a.id===t.id?{...a,merchant_dispatches:e}:a),z(a=>a&&a.id===t.id?{...a,merchant_dispatches:e}:a),o(a=>a.map(a=>a.id===t.id?{...a,merchant_dispatches:e}:a)),ta([]),ts(a.message),tj(a.message)}}catch(e){let t=e instanceof Error?e.message:"Failed to send order to selected merchants.";tl(t)}finally{tm(!1)}},tw=async(t=1,e=w)=>{let a=localStorage.getItem("thyaga_admin_token")||"";if(a){v(!0);try{let r=await u.k.getAdminOrders(a,{page:t,status:g||void 0,search:e||void 0});r.success&&(o(r.data),x(r.pagination),Y([]))}catch{}finally{v(!1)}}};(0,a.useEffect)(()=>{let t=localStorage.getItem("thyaga_admin_token");if(!t)return;let e=localStorage.getItem("thyaga_admin_user");if(e)try{let t=JSON.parse(e);B(t?.role==="super_admin")}catch{}let a=!1;return u.k.getAdminMe(t).then(t=>{!a&&t.success&&t.admin&&B("super_admin"===t.admin.role)}).catch(()=>{}),()=>{a=!0}},[]),(0,a.useEffect)(()=>{let t=new URLSearchParams(window.location.search).get("search");if(t&&!w){j(t),tw(1,t),window.history.replaceState(null,"",window.location.pathname);return}tw(1)},[g]);let tj=t=>{th(null),tc(t),setTimeout(()=>tc(null),3e3)},tN=async t=>{if(!k)return;let e=localStorage.getItem("thyaga_admin_token")||"";if(e){$(!0);try{let a=await u.k.updateAdminOrderStatus(e,k.id,t);a.success&&(_(t=>t?{...t,order_status:a.data.order_status}:a.data),o(t=>t.map(t=>t.id===k.id?{...t,order_status:a.data.order_status}:t)),tj(`Order #${k.order_number} status changed to ${t.toUpperCase()}`),g&&g!==t&&tw(l.current_page))}catch{th("Could not update order status. Please try again.")}finally{$(!1)}}},tv=async(t,e)=>{if(t.order_status===e||H[t.id])return;let a=localStorage.getItem("thyaga_admin_token")||"";if(!a)return;let r=t.order_status;U(e=>({...e,[t.id]:!0})),o(a=>a.map(a=>a.id===t.id?{...a,order_status:e}:a)),k?.id===t.id&&_(t=>t?{...t,order_status:e}:null);try{let r=await u.k.updateAdminOrderStatus(a,t.id,e);if(r.success){let e=r.data.order_status;o(a=>a.map(a=>a.id===t.id?{...a,order_status:e}:a)),k?.id===t.id&&_(t=>t?{...t,order_status:e}:null),tj(`Order #${t.order_number} updated to ${e.toUpperCase()}`),g&&g!==e&&tw(l.current_page)}else throw Error("Failed to update status")}catch{o(e=>e.map(e=>e.id===t.id?{...e,order_status:r}:e)),k?.id===t.id&&_(t=>t?{...t,order_status:r}:null),th(`Could not update Order #${t.order_number} status.`)}finally{U(e=>{let a={...e};return delete a[t.id],a})}},tk=t.length>0&&t.every(t=>q.includes(t.id)),t_=async()=>{if(0===q.length||K)return;let t=localStorage.getItem("thyaga_admin_token")||"";if(t){V(!0),th(null);try{let e=await u.k.bulkUpdateAdminOrderStatus(t,q,W);if(e.success){let t=new Set(e.data.order_ids),a=e.data.order_status;o(e=>e.map(e=>t.has(e.id)?{...e,order_status:a}:e)),k&&t.has(k.id)&&_(t=>t?{...t,order_status:a}:null),Y([]),tj(e.message),g&&g!==a&&tw(l.current_page)}else th("Could not apply bulk status update. Please try again.")}catch(t){th(t instanceof Error?t.message:"Could not apply bulk status update. Please try again.")}finally{V(!1)}}},tS=async()=>{if(!J||Z||!X)return;let e=localStorage.getItem("thyaga_admin_token")||"";if(!e)return;tt(!0),th(null);let a=J.id,r=t.length-1;try{let t=await u.k.deleteAdminOrder(e,a);t.success?(o(t=>t.filter(t=>t.id!==a)),Y(t=>t.filter(t=>t!==a)),x(t=>({...t,total:Math.max(0,t.total-1)})),k?.id===a&&_(null),S?.id===a&&z(null),Q(null),tj(t.message),0===r&&l.current_page>1&&tw(l.current_page-1)):th("Could not delete the order. Please try again.")}catch(t){th(t instanceof Error?t.message:"Failed to delete the order.")}finally{tt(!1)}};return(0,e.jsxs)("div",{className:"space-y-6",children:[(0,e.jsxs)("div",{className:`space-y-6 ${F||C?"print:hidden":""}`,children:[(0,e.jsxs)("div",{className:"bg-white rounded-2xl border border-gray-200/80 p-6 shadow-xs flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4",children:[(0,e.jsxs)("div",{children:[(0,e.jsx)("h1",{className:"text-xl sm:text-2xl font-black text-gray-900",children:"Order Fulfillment"}),(0,e.jsx)("p",{className:"text-xs text-gray-500",children:"Track and dispatch customer orders across Sri Lanka"})]}),(0,e.jsx)("button",{type:"button",onClick:()=>L(!0),className:"px-4 py-2 rounded-lg border border-purple-200 bg-purple-50 hover:bg-[#36135d] hover:text-white text-[#36135d] text-xs font-bold transition cursor-pointer",children:"Order numbers"})]}),tp&&(0,e.jsxs)("div",{className:"p-3 bg-emerald-50 border border-emerald-200 text-emerald-800 text-xs rounded-xl font-semibold flex items-center gap-2",children:[(0,e.jsx)(i.f,{className:"w-4 h-4 text-emerald-600"}),(0,e.jsx)("span",{children:tp})]}),tx&&(0,e.jsxs)("div",{className:"p-3 bg-red-50 border border-red-200 text-red-800 text-xs rounded-xl font-semibold flex items-center justify-between gap-2",children:[(0,e.jsx)("span",{children:tx}),(0,e.jsx)("button",{type:"button",onClick:()=>th(null),className:"text-red-500 hover:text-red-700 cursor-pointer",children:(0,e.jsx)(m.X,{className:"w-4 h-4"})})]}),(0,e.jsxs)("div",{className:"bg-white p-4 rounded-xl border border-gray-200/80 shadow-xs flex flex-wrap items-center justify-between gap-4",children:[(0,e.jsxs)("form",{onSubmit:t=>{t.preventDefault(),tw(1)},className:"flex-1 max-w-md flex gap-2",children:[(0,e.jsx)("input",{type:"text",placeholder:"Search by order number or customer name...",value:w,onChange:t=>j(t.target.value),className:"flex-1 px-3 py-2 text-xs border border-gray-300 rounded-lg focus:outline-hidden focus:border-[#36135d]"}),(0,e.jsx)("button",{type:"submit",className:"bg-gray-100 hover:bg-[#36135d] hover:text-white px-3 py-2 rounded-lg text-xs font-bold transition cursor-pointer",children:(0,e.jsx)(r.f,{className:"w-3.5 h-3.5"})})]}),(0,e.jsxs)("div",{className:"flex items-center gap-2",children:[(0,e.jsx)("span",{className:"text-xs text-gray-500",children:"Status:"}),(0,e.jsxs)("select",{value:g,onChange:t=>y(t.target.value),className:"bg-gray-50 border border-gray-200 text-xs rounded-lg px-3 py-2 focus:outline-hidden",children:[(0,e.jsx)("option",{value:"",children:"All Orders"}),(0,e.jsx)("option",{value:"pending",children:"Pending"}),(0,e.jsx)("option",{value:"processing",children:"Processing"}),(0,e.jsx)("option",{value:"shipped",children:"Shipped"}),(0,e.jsx)("option",{value:"delivered",children:"Delivered"}),(0,e.jsx)("option",{value:"cancelled",children:"Cancelled"})]})]})]}),q.length>0&&(0,e.jsxs)("div",{className:"bg-purple-50 border border-purple-200 rounded-xl px-4 py-3 flex flex-wrap items-center justify-between gap-3 shadow-xs",children:[(0,e.jsxs)("div",{className:"flex items-center gap-3 text-xs",children:[(0,e.jsxs)("span",{className:"inline-flex items-center gap-1.5 font-bold text-[#36135d]",children:[(0,e.jsx)(i.f,{className:"w-4 h-4"}),(0,e.jsxs)("span",{children:[q.length," order",1===q.length?"":"s"," selected"]})]}),(0,e.jsx)("button",{type:"button",onClick:()=>Y([]),disabled:K,className:"text-gray-500 hover:text-gray-800 underline font-medium cursor-pointer disabled:opacity-50",children:"Clear selection"})]}),(0,e.jsxs)("div",{className:"flex flex-wrap items-center gap-2",children:[(0,e.jsx)("label",{htmlFor:"bulk-order-status",className:"text-xs font-semibold text-gray-700",children:"Set status to:"}),(0,e.jsx)("select",{id:"bulk-order-status",value:W,onChange:t=>G(t.target.value),disabled:K,className:"bg-white border border-purple-200 text-xs font-semibold text-gray-800 rounded-lg px-3 py-1.5 focus:outline-hidden focus:border-[#36135d]",children:D.map(t=>(0,e.jsx)("option",{value:t.value,children:t.label},t.value))}),(0,e.jsxs)("button",{type:"button",onClick:t_,disabled:K,className:"bg-[#36135d] hover:bg-[#4c1c82] disabled:opacity-60 text-white px-4 py-1.5 rounded-lg text-xs font-bold transition cursor-pointer disabled:cursor-not-allowed flex items-center gap-1.5 shadow-xs",children:[K&&(0,e.jsx)(d.f,{className:"w-3.5 h-3.5 animate-spin"}),(0,e.jsx)("span",{children:K?"Applying...":"Apply Status"})]})]})]}),(0,e.jsx)("div",{className:"bg-white rounded-2xl border border-gray-200/80 shadow-xs overflow-hidden",children:(0,e.jsx)("div",{className:"overflow-x-auto",children:N?(0,e.jsxs)("div",{className:"p-16 flex flex-col items-center justify-center text-gray-400",children:[(0,e.jsx)(d.f,{className:"w-8 h-8 animate-spin text-[#36135d] mb-2"}),(0,e.jsx)("span",{className:"text-xs font-semibold",children:"Loading orders..."})]}):0===t.length?(0,e.jsx)("div",{className:"p-16 text-center text-xs text-gray-400",children:"No orders found."}):(0,e.jsxs)("table",{className:"w-full text-left text-xs",children:[(0,e.jsx)("thead",{className:"bg-gray-50 text-gray-500 font-bold uppercase text-[10px] border-b border-gray-100",children:(0,e.jsxs)("tr",{children:[(0,e.jsx)("th",{className:"p-3 w-10 text-center",children:(0,e.jsx)("input",{type:"checkbox",checked:tk,onChange:()=>{Y(tk?[]:t.map(t=>t.id))},"aria-label":"Select all orders on this page",title:"Select all on this page",className:"w-4 h-4 rounded border-gray-300 text-[#36135d] accent-[#36135d] cursor-pointer"})}),(0,e.jsx)("th",{className:"p-3",children:"Order Number"}),(0,e.jsx)("th",{className:"p-3",children:"Customer"}),(0,e.jsx)("th",{className:"p-3",children:"Destination"}),(0,e.jsx)("th",{className:"p-3",children:"Total Amount"}),(0,e.jsx)("th",{className:"p-3",children:"Payment"}),(0,e.jsx)("th",{className:"p-3",children:"Status"}),D.map(t=>(0,e.jsx)("th",{className:`px-2 py-3 text-center whitespace-nowrap ${t.headerClass}`,children:t.label},t.value)),(0,e.jsx)("th",{className:"p-3 text-right",children:"Actions"})]})}),(0,e.jsx)("tbody",{className:"divide-y divide-gray-100",children:t.map(t=>{let a=!!H[t.id],r=q.includes(t.id);return(0,e.jsxs)("tr",{className:`transition ${r?"bg-purple-50/50 hover:bg-purple-50/70":"hover:bg-gray-50/50"}`,children:[(0,e.jsx)("td",{className:"p-3 text-center",children:(0,e.jsx)("input",{type:"checkbox",checked:r,disabled:K,onChange:()=>{var e;return e=t.id,void Y(t=>t.includes(e)?t.filter(t=>t!==e):[...t,e])},"aria-label":`Select order ${t.order_number}`,className:"w-4 h-4 rounded border-gray-300 text-[#36135d] accent-[#36135d] cursor-pointer disabled:opacity-50"})}),(0,e.jsx)("td",{className:"p-3 font-bold text-[#36135d] whitespace-nowrap",children:t.order_number}),(0,e.jsxs)("td",{className:"p-3",children:[(0,e.jsx)("div",{className:"font-semibold text-gray-900",children:t.customer_name}),(0,e.jsx)("div",{className:"text-[10px] text-gray-400",children:t.customer_phone})]}),(0,e.jsx)("td",{className:"p-3 text-gray-600",children:"pickup"===t.delivery_method?(0,e.jsx)("span",{className:"inline-block rounded-full bg-emerald-100 px-2 py-0.5 text-[10px] font-bold uppercase text-emerald-800 whitespace-nowrap",children:"Store Pickup"}):t.shipping_city}),(0,e.jsxs)("td",{className:"p-3 font-black text-gray-900 whitespace-nowrap",children:["Rs. ",Number(t.total).toLocaleString()]}),(0,e.jsx)("td",{className:"p-3 uppercase font-semibold text-gray-600",children:t.payment_method}),(0,e.jsx)("td",{className:"p-3",children:(0,e.jsxs)("div",{className:"flex items-center gap-1.5",children:[(0,e.jsx)("span",{className:`px-2 py-0.5 rounded-full text-[10px] font-black uppercase whitespace-nowrap ${"delivered"===t.order_status?"bg-emerald-100 text-emerald-800":"shipped"===t.order_status?"bg-blue-100 text-blue-800":"processing"===t.order_status?"bg-purple-100 text-purple-800":"cancelled"===t.order_status?"bg-red-100 text-red-800":"bg-amber-100 text-amber-800"}`,children:t.order_status}),a&&(0,e.jsx)(d.f,{className:"w-3 h-3 animate-spin text-[#36135d] shrink-0"})]})}),D.map(r=>{let i=t.order_status===r.value;return(0,e.jsx)("td",{className:"px-2 py-3 text-center",children:(0,e.jsx)("input",{type:"checkbox",checked:i,disabled:a,onChange:()=>tv(t,r.value),"aria-label":`Set order ${t.order_number} status to ${r.label}`,title:`Mark as ${r.label}`,className:`w-4 h-4 rounded border-gray-300 cursor-pointer disabled:opacity-50 disabled:cursor-wait ${r.accentClass}`})},r.value)}),(0,e.jsx)("td",{className:"p-3 text-right",children:(0,e.jsxs)("div",{className:"flex items-center justify-end gap-1.5",children:[(0,e.jsxs)("button",{onClick:()=>R({id:t.id,order_number:t.order_number}),className:"bg-purple-50 hover:bg-[#36135d] hover:text-white text-[#36135d] px-2.5 py-1.5 rounded-lg font-bold text-xs transition cursor-pointer flex items-center gap-1 border border-purple-200 whitespace-nowrap",title:"Generate Merchant Waybill",children:[(0,e.jsx)(p,{className:"w-3.5 h-3.5"}),(0,e.jsx)("span",{children:"Waybill"})]}),(()=>{let a=P(t);if(0===a.length)return null;let r=a.filter(t=>!!t.dispatch).length,i=r===a.length;return(0,e.jsxs)("button",{type:"button",onClick:()=>tg(t),className:`px-2.5 py-1.5 rounded-lg font-bold text-xs transition cursor-pointer flex items-center gap-1 border whitespace-nowrap ${i?"bg-emerald-50 hover:bg-emerald-700 hover:text-white text-emerald-700 border-emerald-200":"bg-indigo-50 hover:bg-indigo-700 hover:text-white text-indigo-700 border-indigo-200"}`,title:`Send separated waybill / order to merchant (${r} of ${a.length} sent)`,children:[(0,e.jsx)(c.f,{className:"w-3.5 h-3.5"}),(0,e.jsx)("span",{children:"Send Waybill"}),(0,e.jsxs)("span",{className:`px-1.5 py-0.5 rounded-full text-[9px] font-bold leading-none ${i?"bg-emerald-100 text-emerald-800":r>0?"bg-amber-100 text-amber-800":"bg-white/90 text-indigo-800"}`,children:[r,"/",a.length]})]})})(),"pickup"!==t.delivery_method&&(0,e.jsxs)("button",{type:"button",onClick:()=>E({id:t.id,order_number:t.order_number}),className:"bg-emerald-50 hover:bg-emerald-700 hover:text-white text-emerald-700 px-2.5 py-1.5 rounded-lg font-bold text-xs transition cursor-pointer flex items-center gap-1 border border-emerald-200 whitespace-nowrap",title:"Generate Customer Delivery Note",children:[(0,e.jsx)(n.f,{className:"w-3.5 h-3.5"}),(0,e.jsx)("span",{children:"Delivery Note"})]}),(0,e.jsxs)("button",{onClick:()=>{z(null),_(t),tu(t)},className:"bg-gray-100 hover:bg-gray-800 hover:text-white text-gray-700 px-2.5 py-1.5 rounded-lg font-bold text-xs transition cursor-pointer flex items-center gap-1",children:[(0,e.jsx)(s.f,{className:"w-3.5 h-3.5"}),(0,e.jsx)("span",{children:"Manage"})]}),X&&(0,e.jsx)("button",{type:"button",onClick:()=>Q(t),className:"bg-rose-50 hover:bg-rose-600 hover:text-white text-rose-600 px-2 py-1.5 rounded-lg font-bold text-xs transition cursor-pointer flex items-center gap-1 border border-rose-200",title:"Delete order and restore product stock (Super Admin only)","aria-label":`Delete order ${t.order_number}`,children:(0,e.jsx)(h.f,{className:"w-3.5 h-3.5"})})]})})]},t.id)})})]})})}),l.last_page>1&&(0,e.jsxs)("div",{className:"bg-white p-3 rounded-xl border border-gray-100 flex items-center justify-between text-xs text-gray-600",children:[(0,e.jsxs)("span",{children:["Page ",l.current_page," of ",l.last_page," (",l.total," total orders)"]}),(0,e.jsxs)("div",{className:"flex gap-2",children:[(0,e.jsx)("button",{disabled:l.current_page<=1,onClick:()=>tw(l.current_page-1),className:"px-3 py-1 rounded border border-gray-200 disabled:opacity-40 hover:bg-gray-50 cursor-pointer",children:"Previous"}),(0,e.jsx)("button",{disabled:l.current_page>=l.last_page,onClick:()=>tw(l.current_page+1),className:"px-3 py-1 rounded border border-gray-200 disabled:opacity-40 hover:bg-gray-50 cursor-pointer",children:"Next"})]})]}),k&&(0,e.jsx)("div",{className:"fixed inset-0 z-50 overflow-y-auto bg-black/50 backdrop-blur-xs flex items-center justify-center p-4",children:(0,e.jsxs)("div",{className:"bg-white rounded-2xl max-w-lg w-full max-h-[92vh] overflow-y-auto p-6 shadow-2xl space-y-4",children:[(0,e.jsxs)("div",{className:"flex items-center justify-between border-b border-gray-100 pb-3",children:[(0,e.jsxs)("div",{children:[(0,e.jsxs)("h3",{className:"text-base font-black text-gray-900",children:["Order Details: ",k.order_number]}),(0,e.jsxs)("span",{className:"text-[11px] text-gray-400",children:["Placed on ",new Date(k.created_at).toLocaleString()]})]}),(0,e.jsx)("button",{onClick:()=>_(null),className:"text-gray-400 hover:text-gray-600",children:(0,e.jsx)(m.X,{className:"w-5 h-5"})})]}),(0,e.jsxs)("div",{className:"space-y-4 text-xs",children:[(0,e.jsxs)("div",{className:"bg-gray-50 p-3.5 rounded-xl space-y-1 text-gray-700",children:[(0,e.jsxs)("div",{children:[(0,e.jsx)("strong",{children:"Customer:"})," ",k.customer_name]}),(0,e.jsxs)("div",{children:[(0,e.jsx)("strong",{children:"Email:"})," ",k.customer_email]}),(0,e.jsxs)("div",{children:[(0,e.jsx)("strong",{children:"Phone:"})," ",k.customer_phone]}),(0,e.jsxs)("div",{children:[(0,e.jsx)("strong",{children:"pickup"===k.delivery_method?"Store Pickup at:":"Shipping Address:"})," ",k.shipping_address,", ",k.shipping_city]}),k.notes&&(0,e.jsxs)("div",{children:[(0,e.jsx)("strong",{children:"Notes:"})," ",k.notes]})]}),(0,e.jsxs)("div",{children:[(0,e.jsxs)("h4",{className:"font-bold text-gray-900 uppercase text-[10px] tracking-wider mb-2",children:["Purchased Items (",k.items?.length||0,")"]}),(0,e.jsx)("div",{className:"space-y-2 max-h-40 overflow-y-auto pr-1",children:k.items?.map(t=>(0,e.jsxs)("div",{className:"flex justify-between items-center p-2 border border-gray-100 rounded-lg",children:[(0,e.jsxs)("div",{children:[(0,e.jsx)("div",{className:"font-bold text-gray-800",children:t.product_name}),(0,e.jsxs)("span",{className:"text-gray-400",children:["Qty: ",t.quantity," × Rs. ",Number(t.unit_price).toLocaleString()]})]}),(0,e.jsxs)("span",{className:"font-bold text-gray-900",children:["Rs. ",Number(t.total_price).toLocaleString()]})]},t.id||t.product_id))})]}),(0,e.jsxs)("div",{className:"pt-2 border-t border-gray-100 space-y-1 text-gray-600",children:[(0,e.jsxs)("div",{className:"flex justify-between",children:[(0,e.jsx)("span",{children:"Subtotal:"}),(0,e.jsxs)("span",{children:["Rs. ",Number(k.subtotal).toLocaleString()]})]}),Number(k.discount)>0&&(0,e.jsxs)("div",{className:"flex justify-between text-emerald-700 font-semibold",children:[(0,e.jsx)("span",{children:"Voucher Discount:"}),(0,e.jsxs)("span",{children:["- Rs. ",Number(k.discount).toLocaleString()]})]}),(0,e.jsxs)("div",{className:"flex justify-between",children:[(0,e.jsx)("span",{children:"pickup"===k.delivery_method?"Store Pickup:":"Delivery Fee:"}),(0,e.jsxs)("span",{children:["Rs. ",Number(k.shipping_fee).toLocaleString()]})]}),(0,e.jsxs)("div",{className:"flex justify-between text-sm font-black text-gray-900 pt-1 border-t border-gray-100",children:[(0,e.jsx)("span",{children:"Total Payable:"}),(0,e.jsxs)("span",{className:"text-[#36135d]",children:["Rs. ",Number(k.total).toLocaleString()]})]})]}),(0,e.jsxs)("div",{className:"pt-3 border-t border-gray-100",children:[(0,e.jsx)("label",{className:"block font-bold text-gray-800 mb-1.5",children:"Update Order Fulfillment Status:"}),(0,e.jsxs)("div",{className:"flex items-center gap-2",children:[(0,e.jsxs)("select",{disabled:M,value:k.order_status,onChange:t=>tN(t.target.value),className:"flex-1 bg-purple-50 border border-purple-200 text-xs font-bold text-[#36135d] rounded-lg px-3 py-2 focus:outline-hidden",children:[(0,e.jsx)("option",{value:"pending",children:"Pending (Awaiting Confirmation)"}),(0,e.jsx)("option",{value:"processing",children:"Processing (Packing / Ready)"}),(0,e.jsx)("option",{value:"shipped",children:"Shipped (Handed to Courier)"}),(0,e.jsx)("option",{value:"delivered",children:"Delivered (Successfully Received)"}),(0,e.jsx)("option",{value:"cancelled",children:"Cancelled"})]}),M&&(0,e.jsx)(d.f,{className:"w-4 h-4 animate-spin text-[#36135d]"})]})]}),"pickup"!==k.delivery_method&&(0,e.jsxs)("div",{className:"pt-3 border-t border-gray-100 flex items-center justify-between gap-3",children:[(0,e.jsxs)("div",{children:[(0,e.jsx)("h4",{className:"font-bold text-gray-900 uppercase text-[10px] tracking-wider",children:"Customer Delivery Note"}),(0,e.jsx)("p",{className:"text-[11px] text-gray-400",children:"Printable dispatch slip with recipient address & COD summary"})]}),(0,e.jsxs)("button",{type:"button",onClick:()=>E({id:k.id,order_number:k.order_number}),className:"shrink-0 bg-emerald-50 hover:bg-emerald-700 hover:text-white text-emerald-700 px-3 py-1.5 rounded-lg font-bold transition cursor-pointer flex items-center gap-1 border border-emerald-200",children:[(0,e.jsx)(n.f,{className:"w-3.5 h-3.5"}),(0,e.jsx)("span",{children:"Delivery Note"})]})]}),(0,e.jsx)("div",{className:"pt-3 border-t border-gray-100",children:(0,e.jsx)(I,{order:k,groups:tb,selectedMerchantKeys:te,merchantEmails:tr,sendingMerchants:tn,dispatchError:to,dispatchFeedback:td,onToggleMerchant:tf,onChangeEmail:(t,e)=>{tl(null),ti(a=>({...a,[t]:e}))},onOpenWaybill:t=>R({id:k.id,order_number:k.order_number,merchantId:t}),onSend:()=>ty(k)})}),X&&(0,e.jsxs)("div",{className:"pt-3 border-t border-gray-100 flex items-center justify-between gap-3",children:[(0,e.jsx)("span",{className:"text-[11px] text-gray-400",children:"Super Admin: Permanently remove order & restore stock"}),(0,e.jsxs)("button",{type:"button",onClick:()=>Q(k),className:"shrink-0 bg-rose-50 hover:bg-rose-600 hover:text-white text-rose-700 px-3 py-1.5 rounded-lg font-bold transition cursor-pointer flex items-center gap-1.5 border border-rose-200",children:[(0,e.jsx)(h.f,{className:"w-3.5 h-3.5"}),(0,e.jsx)("span",{children:"Delete Order"})]})]})]})]})}),S&&(0,e.jsx)("div",{className:"fixed inset-0 z-50 overflow-y-auto bg-black/50 backdrop-blur-xs flex items-center justify-center p-4",children:(0,e.jsxs)("div",{className:"bg-white rounded-2xl max-w-lg w-full max-h-[92vh] overflow-y-auto p-6 shadow-2xl space-y-4",children:[(0,e.jsxs)("div",{className:"flex items-center justify-between border-b border-gray-100 pb-3",children:[(0,e.jsxs)("div",{children:[(0,e.jsxs)("h3",{className:"text-base font-black text-gray-900",children:["Send Waybill to Merchant: ",S.order_number]}),(0,e.jsxs)("span",{className:"text-[11px] text-gray-400",children:[S.customer_name," • ",new Date(S.created_at).toLocaleString()]})]}),(0,e.jsx)("button",{type:"button",onClick:()=>z(null),className:"text-gray-400 hover:text-gray-600 cursor-pointer",children:(0,e.jsx)(m.X,{className:"w-5 h-5"})})]}),(0,e.jsx)(I,{order:S,groups:P(S),selectedMerchantKeys:te,merchantEmails:tr,sendingMerchants:tn,dispatchError:to,dispatchFeedback:td,onToggleMerchant:tf,onChangeEmail:(t,e)=>{tl(null),ti(a=>({...a,[t]:e}))},onOpenWaybill:t=>R({id:S.id,order_number:S.order_number,merchantId:t}),onSend:()=>ty(S)})]})}),O&&(0,e.jsx)(f,{onClose:()=>L(!1),onSaved:t=>{L(!1),tj(t)}})]}),C&&(0,e.jsx)(A,{orderId:C.id,orderNumber:C.order_number,initialMerchantId:C.merchantId,onOpenSend:()=>{let e=t.find(t=>t.id===C.id)||(k?.id===C.id?k:null)||(S?.id===C.id?S:null);R(null),e&&tg(e)},onClose:()=>R(null)}),F&&(0,e.jsx)(T,{orderId:F.id,orderNumber:F.order_number,onClose:()=>E(null)}),J&&(0,e.jsx)("div",{className:"fixed inset-0 z-[60] overflow-y-auto bg-black/55 backdrop-blur-xs flex items-center justify-center p-4",children:(0,e.jsxs)("div",{className:"bg-white rounded-2xl max-w-md w-full p-6 shadow-2xl space-y-4",children:[(0,e.jsxs)("div",{className:"flex items-start gap-3",children:[(0,e.jsx)("div",{className:"w-10 h-10 rounded-xl bg-rose-100 text-rose-600 flex items-center justify-center shrink-0",children:(0,e.jsx)(b.f,{className:"w-5 h-5"})}),(0,e.jsxs)("div",{className:"min-w-0 flex-1",children:[(0,e.jsxs)("h3",{className:"text-base font-black text-gray-900",children:["Delete Order #",J.order_number,"?"]}),(0,e.jsxs)("p",{className:"text-xs text-gray-500 mt-0.5",children:["Customer: ",J.customer_name," • Rs. ",Number(J.total).toLocaleString()]})]}),(0,e.jsx)("button",{type:"button",disabled:Z,onClick:()=>Q(null),className:"text-gray-400 hover:text-gray-600 cursor-pointer disabled:opacity-40",children:(0,e.jsx)(m.X,{className:"w-5 h-5"})})]}),(0,e.jsxs)("div",{className:"bg-amber-50 border border-amber-200 rounded-xl p-3 text-xs text-amber-900 leading-relaxed",children:[(0,e.jsx)("strong",{children:"Stock will be restored:"})," ","All ordered item quantities (",J.items?.reduce((t,e)=>t+Number(e.quantity||0),0)||0," ","unit(s)) will be added back to their product stock automatically. This cannot be undone."]}),(0,e.jsxs)("div",{className:"flex items-center justify-end gap-2 pt-1",children:[(0,e.jsx)("button",{type:"button",disabled:Z,onClick:()=>Q(null),className:"px-4 py-2 rounded-lg border border-gray-200 text-xs font-bold text-gray-700 hover:bg-gray-50 transition cursor-pointer disabled:opacity-50",children:"Cancel"}),(0,e.jsxs)("button",{type:"button",disabled:Z,onClick:tS,className:"bg-rose-600 hover:bg-rose-700 disabled:opacity-60 text-white px-4 py-2 rounded-lg text-xs font-bold transition cursor-pointer disabled:cursor-not-allowed flex items-center gap-1.5 shadow-sm",children:[Z?(0,e.jsx)(d.f,{className:"w-3.5 h-3.5 animate-spin"}):(0,e.jsx)(h.f,{className:"w-3.5 h-3.5"}),(0,e.jsx)("span",{children:Z?"Deleting...":"Delete & Restore Stock"})]})]})]})})]})}],84690)}]);