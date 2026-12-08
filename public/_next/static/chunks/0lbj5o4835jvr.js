(globalThis.TURBOPACK||(globalThis.TURBOPACK=[])).push(["object"==typeof document?document.currentScript:void 0,16015,(e,t,a)=>{},98547,(e,t,a)=>{var r=e.i(47167);e.r(16015);var i=e.r(71645),n=i&&"object"==typeof i&&"default"in i?i:{default:i},m=void 0!==r.default&&r.default.env&&!0,d=function(e){return"[object String]"===Object.prototype.toString.call(e)},s=function(){function e(e){var t=void 0===e?{}:e,a=t.name,r=void 0===a?"stylesheet":a,i=t.optimizeForSpeed,n=void 0===i?m:i;o(d(r),"`name` must be a string"),this._name=r,this._deletedRulePlaceholder="#"+r+"-deleted-rule____{}",o("boolean"==typeof n,"`optimizeForSpeed` must be a boolean"),this._optimizeForSpeed=n,this._serverSheet=void 0,this._tags=[],this._injected=!1,this._rulesCount=0;var s="u">typeof window&&document.querySelector('meta[property="csp-nonce"]');this._nonce=s?s.getAttribute("content"):null}var t,a=e.prototype;return a.setOptimizeForSpeed=function(e){o("boolean"==typeof e,"`setOptimizeForSpeed` accepts a boolean"),o(0===this._rulesCount,"optimizeForSpeed cannot be when rules have already been inserted"),this.flush(),this._optimizeForSpeed=e,this.inject()},a.isOptimizeForSpeed=function(){return this._optimizeForSpeed},a.inject=function(){var e=this;if(o(!this._injected,"sheet already injected"),this._injected=!0,"u">typeof window&&this._optimizeForSpeed){this._tags[0]=this.makeStyleTag(this._name),this._optimizeForSpeed="insertRule"in this.getSheet(),this._optimizeForSpeed||(m||console.warn("StyleSheet: optimizeForSpeed mode not supported falling back to standard mode."),this.flush(),this._injected=!0);return}this._serverSheet={cssRules:[],insertRule:function(t,a){return"number"==typeof a?e._serverSheet.cssRules[a]={cssText:t}:e._serverSheet.cssRules.push({cssText:t}),a},deleteRule:function(t){e._serverSheet.cssRules[t]=null}}},a.getSheetForTag=function(e){if(e.sheet)return e.sheet;for(var t=0;t<document.styleSheets.length;t++)if(document.styleSheets[t].ownerNode===e)return document.styleSheets[t]},a.getSheet=function(){return this.getSheetForTag(this._tags[this._tags.length-1])},a.insertRule=function(e,t){if(o(d(e),"`insertRule` accepts only strings"),"u"<typeof window)return"number"!=typeof t&&(t=this._serverSheet.cssRules.length),this._serverSheet.insertRule(e,t),this._rulesCount++;if(this._optimizeForSpeed){var a=this.getSheet();"number"!=typeof t&&(t=a.cssRules.length);try{a.insertRule(e,t)}catch(t){return m||console.warn("StyleSheet: illegal rule: \n\n"+e+"\n\nSee https://stackoverflow.com/q/20007992 for more info"),-1}}else{var r=this._tags[t];this._tags.push(this.makeStyleTag(this._name,e,r))}return this._rulesCount++},a.replaceRule=function(e,t){if(this._optimizeForSpeed||"u"<typeof window){var a="u">typeof window?this.getSheet():this._serverSheet;if(t.trim()||(t=this._deletedRulePlaceholder),!a.cssRules[e])return e;a.deleteRule(e);try{a.insertRule(t,e)}catch(r){m||console.warn("StyleSheet: illegal rule: \n\n"+t+"\n\nSee https://stackoverflow.com/q/20007992 for more info"),a.insertRule(this._deletedRulePlaceholder,e)}}else{var r=this._tags[e];o(r,"old rule at index `"+e+"` not found"),r.textContent=t}return e},a.deleteRule=function(e){if("u"<typeof window)return void this._serverSheet.deleteRule(e);if(this._optimizeForSpeed)this.replaceRule(e,"");else{var t=this._tags[e];o(t,"rule at index `"+e+"` not found"),t.parentNode.removeChild(t),this._tags[e]=null}},a.flush=function(){this._injected=!1,this._rulesCount=0,"u">typeof window?(this._tags.forEach(function(e){return e&&e.parentNode.removeChild(e)}),this._tags=[]):this._serverSheet.cssRules=[]},a.cssRules=function(){var e=this;return"u"<typeof window?this._serverSheet.cssRules:this._tags.reduce(function(t,a){return a?t=t.concat(Array.prototype.map.call(e.getSheetForTag(a).cssRules,function(t){return t.cssText===e._deletedRulePlaceholder?null:t})):t.push(null),t},[])},a.makeStyleTag=function(e,t,a){t&&o(d(t),"makeStyleTag accepts only strings as second parameter");var r=document.createElement("style");this._nonce&&r.setAttribute("nonce",this._nonce),r.type="text/css",r.setAttribute("data-"+e,""),t&&r.appendChild(document.createTextNode(t));var i=document.head||document.getElementsByTagName("head")[0];return a?i.insertBefore(r,a):i.appendChild(r),r},t=[{key:"length",get:function(){return this._rulesCount}}],function(e,t){for(var a=0;a<t.length;a++){var r=t[a];r.enumerable=r.enumerable||!1,r.configurable=!0,"value"in r&&(r.writable=!0),Object.defineProperty(e,r.key,r)}}(e.prototype,t),e}();function o(e,t){if(!e)throw Error("StyleSheet: "+t+".")}var l=function(e){for(var t=5381,a=e.length;a;)t=33*t^e.charCodeAt(--a);return t>>>0},p={};function c(e,t){if(!t)return"jsx-"+e;var a=String(t),r=e+a;return p[r]||(p[r]="jsx-"+l(e+"-"+a)),p[r]}function x(e,t){"u"<typeof window&&(t=t.replace(/\/style/gi,"\\/style"));var a=e+t;return p[a]||(p[a]=t.replace(/__jsx-style-dynamic-selector/g,e)),p[a]}var h=function(){function e(e){var t=void 0===e?{}:e,a=t.styleSheet,r=void 0===a?null:a,i=t.optimizeForSpeed,n=void 0!==i&&i;this._sheet=r||new s({name:"styled-jsx",optimizeForSpeed:n}),this._sheet.inject(),r&&"boolean"==typeof n&&(this._sheet.setOptimizeForSpeed(n),this._optimizeForSpeed=this._sheet.isOptimizeForSpeed()),this._fromServer=void 0,this._indices={},this._instancesCounts={}}var t=e.prototype;return t.add=function(e){var t=this;void 0===this._optimizeForSpeed&&(this._optimizeForSpeed=Array.isArray(e.children),this._sheet.setOptimizeForSpeed(this._optimizeForSpeed),this._optimizeForSpeed=this._sheet.isOptimizeForSpeed()),"u">typeof window&&!this._fromServer&&(this._fromServer=this.selectFromServer(),this._instancesCounts=Object.keys(this._fromServer).reduce(function(e,t){return e[t]=0,e},{}));var a=this.getIdAndRules(e),r=a.styleId,i=a.rules;if(r in this._instancesCounts){this._instancesCounts[r]+=1;return}var n=i.map(function(e){return t._sheet.insertRule(e)}).filter(function(e){return -1!==e});this._indices[r]=n,this._instancesCounts[r]=1},t.remove=function(e){var t=this,a=this.getIdAndRules(e).styleId;if(function(e,t){if(!e)throw Error("StyleSheetRegistry: "+t+".")}(a in this._instancesCounts,"styleId: `"+a+"` not found"),this._instancesCounts[a]-=1,this._instancesCounts[a]<1){var r=this._fromServer&&this._fromServer[a];r?(r.parentNode.removeChild(r),delete this._fromServer[a]):(this._indices[a].forEach(function(e){return t._sheet.deleteRule(e)}),delete this._indices[a]),delete this._instancesCounts[a]}},t.update=function(e,t){this.add(t),this.remove(e)},t.flush=function(){this._sheet.flush(),this._sheet.inject(),this._fromServer=void 0,this._indices={},this._instancesCounts={}},t.cssRules=function(){var e=this,t=this._fromServer?Object.keys(this._fromServer).map(function(t){return[t,e._fromServer[t]]}):[],a=this._sheet.cssRules();return t.concat(Object.keys(this._indices).map(function(t){return[t,e._indices[t].map(function(e){return a[e].cssText}).join(e._optimizeForSpeed?"":"\n")]}).filter(function(e){return!!e[1]}))},t.styles=function(e){var t,a;return t=this.cssRules(),void 0===(a=e)&&(a={}),t.map(function(e){var t=e[0],r=e[1];return n.default.createElement("style",{id:"__"+t,key:"__"+t,nonce:a.nonce?a.nonce:void 0,dangerouslySetInnerHTML:{__html:r}})})},t.getIdAndRules=function(e){var t=e.children,a=e.dynamic,r=e.id;if(a){var i=c(r,a);return{styleId:i,rules:Array.isArray(t)?t.map(function(e){return x(i,e)}):[x(i,t)]}}return{styleId:c(r),rules:Array.isArray(t)?t:[t]}},t.selectFromServer=function(){return Array.prototype.slice.call(document.querySelectorAll('[id^="__jsx-"]')).reduce(function(e,t){return e[t.id.slice(2)]=t,e},{})},e}(),u=i.createContext(null);function b(){return new h}function g(){return i.useContext(u)}u.displayName="StyleSheetContext";var f=n.default.useInsertionEffect||n.default.useLayoutEffect,y="u">typeof window?b():void 0;function w(e){var t=y||g();return t&&("u"<typeof window?t.add(e):f(function(){return t.add(e),function(){t.remove(e)}},[e.id,String(e.dynamic)])),null}w.dynamic=function(e){return e.map(function(e){return c(e[0],e[1])}).join(" ")},a.StyleRegistry=function(e){var t=e.registry,a=e.children,r=i.useContext(u),m=i.useState(function(){return r||t||b()})[0];return n.default.createElement(u.Provider,{value:m},a)},a.createStyleRegistry=b,a.style=w,a.useStyleRegistry=g},37902,(e,t,a)=>{t.exports=e.r(98547).style},84690,e=>{"use strict";var t=e.i(43476),a=e.i(71645),r=e.i(66595),i=e.i(51757),n=e.i(67363),m=e.i(63676),d=e.i(32781),s=e.i(72382),o=e.i(56420);let l={name:"file-text",size:24,node:[["path",{d:"M6 22a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h8a2.4 2.4 0 0 1 1.704.706l3.588 3.588A2.4 2.4 0 0 1 20 8v12a2 2 0 0 1-2 2z",key:"1oefj6"}],["path",{d:"M14 2v5a1 1 0 0 0 1 1h5",key:"wfsgrz"}],["path",{d:"M10 9H8",key:"b1mrlr"}],["path",{d:"M16 13H8",key:"t4e002"}],["path",{d:"M16 17H8",key:"z1uh3a"}]]};l.node;let p=(0,o.f)(l);var c=e.i(30274),x=e.i(96315),h=e.i(59659),u=e.i(53138),b=e.i(95925),g=e.i(57657),f=e.i(16973),y=e.i(81546);let w="w-full px-3 py-2 border border-gray-300 rounded-lg text-xs focus:outline-hidden focus:border-[#36135d] bg-white";function j({onClose:e,onSaved:r}){let[i,n]=(0,a.useState)(null),[s,o]=(0,a.useState)(!1),[l,p]=(0,a.useState)(""),[c,x]=(0,a.useState)("1"),[h,u]=(0,a.useState)("1"),[b,g]=(0,a.useState)(!1),[y,v]=(0,a.useState)(null);(0,a.useEffect)(()=>{let e=!1;return f.k.getAdminOrderNumbers(localStorage.getItem("thyaga_admin_token")||"").then(t=>{e||(n(t.data),o(t.data.enabled),p(t.data.prefix),x(String(t.data.digits)),u(String(t.data.next_number)))}).catch(t=>{e||v(t instanceof Error?t.message:"Could not load the settings")}),()=>{e=!0}},[]);let N=async e=>{if(e.preventDefault(),i){g(!0),v(null);try{let e=Number(h),t=await f.k.updateAdminOrderNumbers(localStorage.getItem("thyaga_admin_token")||"",{enabled:s,prefix:l.trim(),digits:Number(c),...e!==i.next_number?{next_number:e}:{}});r(t.message)}catch(e){v(e instanceof Error?e.message:"Could not save the settings"),g(!1)}}},_=e=>`${l.trim().toUpperCase()}${String((Number(h)||1)+e).padStart(Number(c)||1,"0")}`;return(0,t.jsx)("div",{className:"fixed inset-0 z-50 bg-black/50 flex items-center justify-center p-4",children:(0,t.jsxs)("form",{onSubmit:N,role:"dialog","aria-modal":"true","aria-labelledby":"order-number-title",className:"bg-white rounded-2xl max-w-md w-full p-6 shadow-2xl space-y-4 text-xs",children:[(0,t.jsxs)("div",{className:"flex items-center justify-between",children:[(0,t.jsx)("h2",{id:"order-number-title",className:"text-base font-black text-gray-900",children:"Order numbers"}),(0,t.jsx)("button",{type:"button",onClick:e,"aria-label":"Close",className:"text-gray-400 hover:text-gray-600 cursor-pointer",children:(0,t.jsx)(m.X,{className:"w-5 h-5"})})]}),y&&(0,t.jsx)("div",{role:"alert",className:"bg-red-50 border border-red-200 text-red-700 p-3 rounded-xl font-semibold",children:y}),i?(0,t.jsxs)(t.Fragment,{children:[(0,t.jsxs)("label",{className:"flex items-center gap-2 font-bold text-gray-800 cursor-pointer",children:[(0,t.jsx)("input",{type:"checkbox",checked:s,onChange:e=>o(e.target.checked),className:"w-4 h-4 accent-[#36135d]"}),"Number new orders in sequence"]}),(0,t.jsxs)("fieldset",{disabled:!s,className:"space-y-3 disabled:opacity-50",children:[(0,t.jsxs)("div",{children:[(0,t.jsx)("label",{htmlFor:"order-next-number",className:"block font-semibold text-gray-700 mb-1",children:"Next order number"}),(0,t.jsx)("input",{id:"order-next-number",type:"number",required:!0,min:"1",max:"999999999",step:"1",value:h,onChange:e=>u(e.target.value),className:w})]}),(0,t.jsxs)("div",{className:"grid grid-cols-2 gap-3",children:[(0,t.jsxs)("div",{children:[(0,t.jsx)("label",{htmlFor:"order-prefix",className:"block font-semibold text-gray-700 mb-1",children:"Prefix (optional)"}),(0,t.jsx)("input",{id:"order-prefix",type:"text",maxLength:15,pattern:"[A-Za-z0-9\\-]*",title:"Letters, numbers and dashes",placeholder:"THY-",value:l,onChange:e=>p(e.target.value),className:`${w} uppercase placeholder:normal-case`})]}),(0,t.jsxs)("div",{children:[(0,t.jsx)("label",{htmlFor:"order-digits",className:"block font-semibold text-gray-700 mb-1",children:"Minimum digits"}),(0,t.jsx)("input",{id:"order-digits",type:"number",required:!0,min:"1",max:"10",step:"1",value:c,onChange:e=>x(e.target.value),className:w})]})]})]}),(0,t.jsxs)("p",{className:"bg-purple-50 border border-purple-100 rounded-xl p-3 text-gray-700",children:[s?(0,t.jsxs)(t.Fragment,{children:["New orders will be ",(0,t.jsx)("strong",{className:"font-mono",children:_(0)}),", ",(0,t.jsx)("strong",{className:"font-mono",children:_(1)}),", ",(0,t.jsx)("strong",{className:"font-mono",children:_(2)}),"…"]}):"Off: new orders get a random number such as THY-20261203-AB12CD34EF.",(0,t.jsx)("span",{className:"block mt-1 text-gray-500",children:"Existing orders keep their numbers."})]}),(0,t.jsxs)("div",{className:"flex justify-end gap-2",children:[(0,t.jsx)("button",{type:"button",onClick:e,className:"px-4 py-2 rounded-lg border border-gray-200 font-bold text-gray-600 cursor-pointer",children:"Cancel"}),(0,t.jsxs)("button",{type:"submit",disabled:b,className:"px-4 py-2 rounded-lg bg-[#36135d] hover:bg-[#4d1c83] text-white font-bold flex items-center gap-1.5 cursor-pointer disabled:opacity-50",children:[b&&(0,t.jsx)(d.f,{className:"w-3.5 h-3.5 animate-spin"})," Save"]})]})]}):!y&&(0,t.jsxs)("div",{className:"py-10 flex items-center justify-center gap-2 text-gray-400",children:[(0,t.jsx)(d.f,{className:"w-4 h-4 animate-spin"})," Loading..."]})]})})}var v=e.i(37902),N=e.i(77043);let _={name:"building-complex",size:24,node:[["path",{d:"M10 12h4",key:"a56b0p"}],["path",{d:"M10 8h4",key:"1sr2af"}],["path",{d:"M14 21v-3a2 2 0 0 0-4 0v3",key:"1rgiei"}],["path",{d:"M6 10H4a2 2 0 0 0-2 2v7a2 2 0 0 0 2 2h16a2 2 0 0 0 2-2V9a2 2 0 0 0-2-2h-2",key:"secmi2"}],["path",{d:"M6 21V5a2 2 0 0 1 2-2h8a2 2 0 0 1 2 2v16",key:"16ra0t"}]],aliases:["building-2"]};_.node;let k=(0,o.f)(_);var S=e.i(49882),z=e.i(20865),C=e.i(75387),A=e.i(13285),R=e.i(82022);function O({orderId:e,orderNumber:r,initialMerchantId:i,onOpenSend:n,onClose:s}){let[o,l]=(0,a.useState)(!0),[p,x]=(0,a.useState)(null),[h,u]=(0,a.useState)([]),[b,g]=(0,a.useState)(0),[y,w]=(0,a.useState)(!1),[j,_]=(0,a.useState)("Within 24 hours"),[T,E]=(0,a.useState)("THYAGA OFFICE"),[F,D]=(0,a.useState)("JOY- 0710982629"),[P,I]=(0,a.useState)("No.2 Sulaiman Terrace, Colombo 5"),[L,$]=(0,a.useState)("");(0,a.useEffect)(()=>{(async()=>{let t=localStorage.getItem("thyaga_admin_token")||"";if(!t){x("Admin session expired. Please log in again."),l(!1);return}l(!0);try{let a=await f.k.getAdminOrderWaybills(t,e);if(a.success&&a.data){let e=a.data.waybills||[];u(e),void 0!==i&&g(Math.max(0,e.findIndex(e=>e.merchant.id===i))),a.data.waybills?.[0]&&(_(a.data.waybills[0].delivery_date||"Within 24 hours"),E(a.data.waybills[0].delivery_address||"THYAGA OFFICE"),D(a.data.waybills[0].dispatch_contact||"JOY- 0710982629"),I(a.data.waybills[0].store_address||"No.2 Sulaiman Terrace, Colombo 5")),a.data.order?.shipping_address&&$(`${a.data.order.shipping_address}, ${a.data.order.shipping_city||""}`.trim())}else x("Failed to generate waybills for this order.")}catch(e){x(e instanceof Error?e.message:"Failed to load waybills")}finally{l(!1)}})()},[e,i]);let M=async()=>{let t=window.open("","_blank");try{let a=y?null:h[b]?.merchant.id??0,r=await f.k.getAdminWaybillPrintPage(localStorage.getItem("thyaga_admin_token")||"",e,a,{delivery_date:j,delivery_address:T,dispatch_contact:F,store_address:P}),i=URL.createObjectURL(r);t&&(t.location.href=i),setTimeout(()=>URL.revokeObjectURL(i),6e4)}catch(e){t?.close(),x(e instanceof Error?e.message:"Could not open the printable waybill.")}},H=(0,a.useMemo)(()=>{if(y)return h;let e=h[b];return e?[e]:[]},[h,b,y]);return(0,t.jsxs)("div",{className:"jsx-30bec0addd633955 fixed inset-0 z-50 overflow-y-auto bg-black/60 backdrop-blur-xs flex items-center justify-center p-2 sm:p-4 waybill-modal-backdrop",children:[(0,t.jsxs)("div",{className:"jsx-30bec0addd633955 bg-gray-100 rounded-2xl max-w-4xl w-full max-h-[95vh] flex flex-col shadow-2xl overflow-hidden border border-gray-300 waybill-modal-shell",children:[(0,t.jsxs)("div",{className:"jsx-30bec0addd633955 no-print bg-white px-5 py-4 border-b border-gray-200 flex flex-wrap items-center justify-between gap-3",children:[(0,t.jsxs)("div",{className:"jsx-30bec0addd633955 flex items-center gap-2.5",children:[(0,t.jsx)("div",{className:"jsx-30bec0addd633955 w-8 h-8 rounded-xl bg-purple-100 text-[#36135d] flex items-center justify-center font-bold",children:(0,t.jsx)(k,{className:"w-4 h-4"})}),(0,t.jsxs)("div",{className:"jsx-30bec0addd633955",children:[(0,t.jsxs)("h2",{className:"jsx-30bec0addd633955 text-sm sm:text-base font-black text-gray-900 flex items-center gap-2",children:[(0,t.jsx)("span",{className:"jsx-30bec0addd633955",children:"Merchant Waybill Generator"}),(0,t.jsxs)("span",{className:"jsx-30bec0addd633955 text-xs bg-purple-100 text-[#36135d] px-2 py-0.5 rounded-full font-bold",children:["Order #",r]})]}),(0,t.jsx)("p",{className:"jsx-30bec0addd633955 text-[11px] text-gray-500",children:"Generate separate order collection forms for partner merchants"})]})]}),(0,t.jsxs)("div",{className:"jsx-30bec0addd633955 flex items-center gap-2",children:[n&&(0,t.jsxs)("button",{type:"button",onClick:n,disabled:o||0===h.length,className:"jsx-30bec0addd633955 bg-indigo-50 hover:bg-indigo-600 hover:text-white text-indigo-700 border border-indigo-200 px-3.5 py-2 rounded-xl text-xs font-bold transition flex items-center gap-1.5 disabled:opacity-40 cursor-pointer",children:[(0,t.jsx)(c.f,{className:"w-3.5 h-3.5"}),(0,t.jsx)("span",{className:"jsx-30bec0addd633955",children:"Send Waybill"})]}),(0,t.jsxs)("button",{onClick:()=>{window.print()},disabled:o||0===h.length,className:"jsx-30bec0addd633955 bg-[#36135d] hover:bg-[#4d1c83] text-white px-4 py-2 rounded-xl text-xs font-bold transition flex items-center gap-1.5 shadow-sm disabled:opacity-40 cursor-pointer",children:[(0,t.jsx)(N.f,{className:"w-3.5 h-3.5"}),(0,t.jsx)("span",{className:"jsx-30bec0addd633955",children:y?`Print All (${h.length})`:"Print Waybill"})]}),(0,t.jsx)("button",{onClick:s,className:"jsx-30bec0addd633955 text-gray-400 hover:text-gray-600 p-1.5 rounded-lg hover:bg-gray-100 transition",children:(0,t.jsx)(m.X,{className:"w-5 h-5"})})]})]}),!o&&h.length>0&&(0,t.jsxs)("div",{className:"jsx-30bec0addd633955 no-print bg-gray-50 px-5 py-2.5 border-b border-gray-200 flex flex-wrap items-center justify-between gap-2 text-xs",children:[(0,t.jsxs)("div",{className:"jsx-30bec0addd633955 flex items-center gap-1.5 flex-wrap",children:[(0,t.jsx)("span",{className:"jsx-30bec0addd633955 text-[11px] font-bold text-gray-500 uppercase mr-1",children:"Merchants:"}),h.map((e,a)=>{let r=!y&&b===a;return(0,t.jsxs)("button",{onClick:()=>{w(!1),g(a)},className:`jsx-30bec0addd633955 px-3 py-1.5 rounded-lg font-bold text-xs transition cursor-pointer flex items-center gap-1.5 ${r?"bg-[#36135d] text-white shadow-xs":"bg-white border border-gray-200 text-gray-700 hover:border-purple-300"}`,children:[(0,t.jsx)("span",{className:"jsx-30bec0addd633955",children:e.merchant.name}),(0,t.jsxs)("span",{className:`jsx-30bec0addd633955 text-[10px] px-1.5 py-0.2 rounded-full ${r?"bg-white/20 text-white":"bg-gray-100 text-gray-600"}`,children:[e.items.length," ",1===e.items.length?"item":"items"]})]},e.merchant.code||a)}),h.length>1&&(0,t.jsxs)("button",{onClick:()=>w(!0),className:`jsx-30bec0addd633955 px-3 py-1.5 rounded-lg font-bold text-xs transition cursor-pointer flex items-center gap-1 ${y?"bg-[#36135d] text-white shadow-xs":"bg-white border border-gray-200 text-gray-700 hover:border-purple-300"}`,children:[(0,t.jsx)(A.f,{className:"w-3 h-3"}),(0,t.jsxs)("span",{className:"jsx-30bec0addd633955",children:["All Merchants (",h.length,")"]})]})]}),(0,t.jsxs)("button",{type:"button",onClick:M,className:"jsx-30bec0addd633955 text-[#6d28d9] hover:text-[#5b21b6] font-bold text-[11px] flex items-center gap-1 ml-auto cursor-pointer",children:[(0,t.jsx)("span",{className:"jsx-30bec0addd633955",children:"Open in new tab"}),(0,t.jsx)(R.f,{className:"w-3 h-3"})]})]}),!o&&h.length>0&&(0,t.jsxs)("div",{className:"jsx-30bec0addd633955 no-print bg-purple-50/70 border-b border-purple-100 px-5 py-2.5 grid grid-cols-1 sm:grid-cols-3 gap-2.5 text-[11px]",children:[(0,t.jsxs)("div",{className:"jsx-30bec0addd633955",children:[(0,t.jsxs)("label",{className:"jsx-30bec0addd633955 block font-bold text-gray-700 mb-0.5 flex items-center gap-1",children:[(0,t.jsx)(S.f,{className:"w-3 h-3 text-[#36135d]"}),(0,t.jsx)("span",{className:"jsx-30bec0addd633955",children:"Delivery Date"})]}),(0,t.jsx)("div",{className:"jsx-30bec0addd633955 flex gap-1",children:(0,t.jsx)("input",{type:"text",value:j,onChange:e=>_(e.target.value),className:"jsx-30bec0addd633955 w-full bg-white border border-gray-300 rounded px-2 py-1 text-xs font-semibold focus:outline-hidden focus:border-[#36135d]"})})]}),(0,t.jsxs)("div",{className:"jsx-30bec0addd633955",children:[(0,t.jsxs)("label",{className:"jsx-30bec0addd633955 block font-bold text-gray-700 mb-0.5 flex items-center gap-1",children:[(0,t.jsx)(z.f,{className:"w-3 h-3 text-[#36135d]"}),(0,t.jsx)("span",{className:"jsx-30bec0addd633955",children:"Delivery Address"})]}),(0,t.jsxs)("div",{className:"jsx-30bec0addd633955 flex gap-1",children:[(0,t.jsx)("input",{type:"text",value:T,onChange:e=>E(e.target.value),className:"jsx-30bec0addd633955 w-full bg-white border border-gray-300 rounded px-2 py-1 text-xs font-semibold focus:outline-hidden focus:border-[#36135d]"}),L&&(0,t.jsx)("button",{type:"button",title:"Switch between THYAGA OFFICE and Customer Address",onClick:()=>E("THYAGA OFFICE"===T?L:"THYAGA OFFICE"),className:"jsx-30bec0addd633955 shrink-0 bg-white hover:bg-purple-100 text-purple-700 border border-purple-300 rounded px-1.5 py-1 text-[10px] font-bold",children:"Swap"})]})]}),(0,t.jsxs)("div",{className:"jsx-30bec0addd633955",children:[(0,t.jsxs)("label",{className:"jsx-30bec0addd633955 block font-bold text-gray-700 mb-0.5 flex items-center gap-1",children:[(0,t.jsx)(C.f,{className:"w-3 h-3 text-[#36135d]"}),(0,t.jsx)("span",{className:"jsx-30bec0addd633955",children:"Dispatch Contact"})]}),(0,t.jsx)("input",{type:"text",value:F,onChange:e=>D(e.target.value),className:"jsx-30bec0addd633955 w-full bg-white border border-gray-300 rounded px-2 py-1 text-xs font-semibold focus:outline-hidden focus:border-[#36135d]"})]})]}),(0,t.jsx)("div",{className:"jsx-30bec0addd633955 flex-1 overflow-y-auto p-4 sm:p-6 bg-gray-200/60 printable-waybill-content",children:o?(0,t.jsxs)("div",{className:"jsx-30bec0addd633955 p-16 flex flex-col items-center justify-center text-gray-400",children:[(0,t.jsx)(d.f,{className:"w-8 h-8 animate-spin text-[#36135d] mb-2"}),(0,t.jsx)("span",{className:"jsx-30bec0addd633955 text-xs font-semibold",children:"Generating merchant waybills..."})]}):p?(0,t.jsx)("div",{className:"jsx-30bec0addd633955 bg-red-50 border border-red-200 text-red-700 p-4 rounded-xl text-xs font-semibold text-center",children:p}):0===h.length?(0,t.jsx)("div",{className:"jsx-30bec0addd633955 p-16 text-center text-xs text-gray-400",children:"No items or merchants found for this order."}):(0,t.jsx)("div",{className:"jsx-30bec0addd633955 space-y-6",children:H.map((e,a)=>{let r=Math.max(2,10-e.items.length);return(0,t.jsxs)("div",{style:{minHeight:"900px"},className:"jsx-30bec0addd633955 waybill-paper-sheet bg-white max-w-[760px] mx-auto p-8 sm:p-12 rounded-sm shadow-md border border-gray-300 text-black font-mono select-text",children:[(0,t.jsxs)("div",{className:"jsx-30bec0addd633955 text-center mb-2",children:[(0,t.jsx)("div",{className:"jsx-30bec0addd633955 flex justify-center mb-1",children:(0,t.jsx)("img",{src:"/thyaga/logo.png",alt:"Thyaga Mall",onError:e=>{e.target.src="/logo.png"},className:"jsx-30bec0addd633955 h-12 w-auto object-contain mx-auto"})}),(0,t.jsx)("h1",{className:"jsx-30bec0addd633955 font-serif text-lg sm:text-xl font-bold tracking-[0.35em] text-gray-900 uppercase my-2",children:"O R D E R   F O R M"})]}),(0,t.jsx)("div",{className:"jsx-30bec0addd633955 border-b-2 border-black mb-4"}),(0,t.jsxs)("div",{className:"jsx-30bec0addd633955 grid grid-cols-2 gap-4 text-xs font-bold uppercase mb-4 leading-relaxed tracking-tight",children:[(0,t.jsxs)("div",{className:"jsx-30bec0addd633955 space-y-1",children:[(0,t.jsxs)("div",{className:"jsx-30bec0addd633955 flex justify-between sm:justify-start sm:gap-4",children:[(0,t.jsx)("span",{className:"jsx-30bec0addd633955 w-32 shrink-0",children:"ORDER NO"}),(0,t.jsx)("span",{className:"jsx-30bec0addd633955",children:e.order_no})]}),(0,t.jsxs)("div",{className:"jsx-30bec0addd633955 flex justify-between sm:justify-start sm:gap-4",children:[(0,t.jsx)("span",{className:"jsx-30bec0addd633955 w-32 shrink-0",children:"MERCHANT -"}),(0,t.jsx)("span",{className:"jsx-30bec0addd633955 font-black",children:e.merchant.name})]}),(0,t.jsxs)("div",{className:"jsx-30bec0addd633955 flex justify-between sm:justify-start sm:gap-4",children:[(0,t.jsx)("span",{className:"jsx-30bec0addd633955 w-32 shrink-0",children:"MERCHANT CODE"}),(0,t.jsx)("span",{className:"jsx-30bec0addd633955",children:e.merchant.code})]})]}),(0,t.jsxs)("div",{className:"jsx-30bec0addd633955 space-y-1",children:[(0,t.jsxs)("div",{className:"jsx-30bec0addd633955 flex justify-between sm:justify-start sm:gap-4",children:[(0,t.jsx)("span",{className:"jsx-30bec0addd633955 w-36 shrink-0",children:"DATE:"}),(0,t.jsx)("span",{className:"jsx-30bec0addd633955",children:e.date})]}),(0,t.jsxs)("div",{className:"jsx-30bec0addd633955 flex justify-between sm:justify-start sm:gap-4",children:[(0,t.jsx)("span",{className:"jsx-30bec0addd633955 w-36 shrink-0",children:"DELIVERY DATE"}),(0,t.jsx)("span",{className:"jsx-30bec0addd633955",children:j})]}),(0,t.jsxs)("div",{className:"jsx-30bec0addd633955 flex justify-between sm:justify-start sm:gap-4",children:[(0,t.jsx)("span",{className:"jsx-30bec0addd633955 w-36 shrink-0",children:"DELIVERY ADDRESS"}),(0,t.jsx)("span",{className:"jsx-30bec0addd633955 truncate",children:T})]})]})]}),(0,t.jsxs)("div",{className:"jsx-30bec0addd633955 border-2 border-black mb-6",children:[(0,t.jsxs)("table",{className:"jsx-30bec0addd633955 w-full text-xs border-collapse",children:[(0,t.jsx)("thead",{className:"jsx-30bec0addd633955",children:(0,t.jsxs)("tr",{className:"jsx-30bec0addd633955 border-b border-black font-bold uppercase text-black",children:[(0,t.jsx)("th",{className:"jsx-30bec0addd633955 p-2 text-left border-r border-black w-[55%]",children:"ITEM"}),(0,t.jsxs)("th",{className:"jsx-30bec0addd633955 p-2 text-center border-r border-black w-[12%]",children:["QTY",(0,t.jsx)("div",{className:"jsx-30bec0addd633955 text-[9px] -mt-1 tracking-tighter font-normal",children:"---"})]}),(0,t.jsxs)("th",{className:"jsx-30bec0addd633955 p-2 text-right border-r border-black w-[16%]",children:["PRICE",(0,t.jsx)("div",{className:"jsx-30bec0addd633955 text-[9px] -mt-1 tracking-tighter font-normal",children:"---"})]}),(0,t.jsxs)("th",{className:"jsx-30bec0addd633955 p-2 text-right w-[17%]",children:["TOTAL",(0,t.jsx)("div",{className:"jsx-30bec0addd633955 text-[9px] -mt-1 tracking-tighter font-normal",children:"---"})]})]})}),(0,t.jsxs)("tbody",{className:"jsx-30bec0addd633955",children:[e.items.map((e,a)=>(0,t.jsxs)("tr",{className:"jsx-30bec0addd633955 border-b border-gray-300",children:[(0,t.jsxs)("td",{className:"jsx-30bec0addd633955 p-2 border-r border-black font-semibold text-gray-900",children:[(0,t.jsx)("div",{className:"jsx-30bec0addd633955",children:e.product_name}),e.sku&&(0,t.jsxs)("div",{className:"jsx-30bec0addd633955 text-[10px] text-gray-500 font-normal",children:["SKU: ",e.sku]})]}),(0,t.jsx)("td",{className:"jsx-30bec0addd633955 p-2 border-r border-black text-center font-bold",children:e.quantity}),(0,t.jsx)("td",{className:"jsx-30bec0addd633955 p-2 border-r border-black text-right",children:Number(e.unit_price).toFixed(2)}),(0,t.jsx)("td",{className:"jsx-30bec0addd633955 p-2 text-right font-bold",children:Number(e.total_price).toFixed(2)})]},e.id||a)),Array.from({length:r}).map((e,a)=>(0,t.jsxs)("tr",{className:"jsx-30bec0addd633955 border-b border-gray-200 h-7",children:[(0,t.jsx)("td",{className:"jsx-30bec0addd633955 p-2 border-r border-black",children:" "}),(0,t.jsx)("td",{className:"jsx-30bec0addd633955 p-2 border-r border-black",children:" "}),(0,t.jsx)("td",{className:"jsx-30bec0addd633955 p-2 border-r border-black",children:" "}),(0,t.jsx)("td",{className:"jsx-30bec0addd633955 p-2",children:" "})]},`blank-${a}`))]})]}),(0,t.jsxs)("div",{className:"jsx-30bec0addd633955 grid grid-cols-2 border-t border-black text-xs",children:[(0,t.jsxs)("div",{className:"jsx-30bec0addd633955 p-3 border-r border-black flex flex-col justify-center space-y-4",children:[(0,t.jsxs)("div",{className:"jsx-30bec0addd633955 flex items-baseline gap-2 font-bold",children:[(0,t.jsx)("span",{className:"jsx-30bec0addd633955 shrink-0",children:e.pickup_label||"Pickup-"}),(0,t.jsx)("span",{className:"jsx-30bec0addd633955 flex-1 border-b border-black inline-block h-2"})]}),(0,t.jsxs)("div",{className:"jsx-30bec0addd633955 flex items-baseline gap-2 font-bold",children:[(0,t.jsx)("span",{className:"jsx-30bec0addd633955 shrink-0",children:e.delivery_label||"Delivery-"}),(0,t.jsx)("span",{className:"jsx-30bec0addd633955 flex-1 border-b border-black inline-block h-2"})]})]}),(0,t.jsxs)("div",{className:"jsx-30bec0addd633955 p-2.5 font-bold uppercase space-y-1",children:[(0,t.jsxs)("div",{className:"jsx-30bec0addd633955 flex justify-between",children:[(0,t.jsx)("span",{className:"jsx-30bec0addd633955",children:"SUBTOTAL"}),(0,t.jsx)("span",{className:"jsx-30bec0addd633955",children:Number(e.subtotal).toFixed(2)})]}),(0,t.jsxs)("div",{className:"jsx-30bec0addd633955 flex justify-between text-gray-700",children:[(0,t.jsx)("span",{className:"jsx-30bec0addd633955",children:"DELIVERY CHARGES"}),(0,t.jsx)("span",{className:"jsx-30bec0addd633955",children:e.delivery_charges>0?Number(e.delivery_charges).toFixed(2):"-"})]}),(0,t.jsxs)("div",{className:"jsx-30bec0addd633955 flex justify-between border-t border-black pt-1.5 font-black text-sm text-black",children:[(0,t.jsx)("span",{className:"jsx-30bec0addd633955",children:"GRAND TOTAL"}),(0,t.jsx)("span",{className:"jsx-30bec0addd633955",children:Number(e.grand_total).toFixed(2)})]})]})]})]}),(0,t.jsxs)("div",{className:"jsx-30bec0addd633955 flex justify-between items-center text-xs font-bold uppercase tracking-tight text-gray-900 pt-2",children:[(0,t.jsx)("div",{className:"jsx-30bec0addd633955",children:P}),(0,t.jsx)("div",{className:"jsx-30bec0addd633955",children:F})]})]},`${e.merchant.code}-${a}`)})})})]}),(0,t.jsx)(v.default,{id:"30bec0addd633955",children:"@media print{body{background:#fff!important;margin:0!important;padding:0!important}main{max-width:none!important;margin:0!important;padding:0!important}.no-print,.waybill-modal-backdrop>:not(.waybill-modal-shell),header,footer,nav,aside{display:none!important}.waybill-modal-backdrop{background:#fff!important;margin:0!important;padding:0!important;display:block!important;position:static!important;inset:auto!important;overflow:visible!important}.waybill-modal-shell{max-width:100%!important;max-height:none!important;box-shadow:none!important;background:#fff!important;border:none!important;border-radius:0!important;display:block!important;overflow:visible!important}.printable-waybill-content{background:#fff!important;margin:0!important;padding:0!important;display:block!important;overflow:visible!important}.waybill-paper-sheet{max-width:100%!important;min-height:0!important;box-shadow:none!important;page-break-after:always!important;break-after:page!important;break-inside:avoid!important;border:none!important;margin:0!important;padding:14mm 12mm!important}.waybill-paper-sheet:last-child{page-break-after:auto!important;break-after:auto!important}@page{size:A4 portrait;margin:0}}"})]})}let T={name:"hash",size:24,node:[["line",{x1:"4",x2:"20",y1:"9",y2:"9",key:"4lhtct"}],["line",{x1:"4",x2:"20",y1:"15",y2:"15",key:"vyu0kd"}],["line",{x1:"10",x2:"8",y1:"3",y2:"21",key:"1ggp8o"}],["line",{x1:"16",x2:"14",y1:"3",y2:"21",key:"weycgp"}]]};T.node;let E=(0,o.f)(T),F={name:"sticky-note",size:24,node:[["path",{d:"M21 9a2.4 2.4 0 0 0-.706-1.706l-3.588-3.588A2.4 2.4 0 0 0 15 3H5a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2z",key:"1dfntj"}],["path",{d:"M15 3v5a1 1 0 0 0 1 1h5",key:"6s6qgf"}]]};F.node;let D=(0,o.f)(F);var P=e.i(75183);function I({orderId:e,orderNumber:r,onClose:i}){let[s,o]=(0,a.useState)(null),[l,p]=(0,a.useState)(!0),[c,x]=(0,a.useState)(null),[h,u]=(0,a.useState)("a4"),[b,g]=(0,a.useState)(""),[y,w]=(0,a.useState)(""),[j,_]=(0,a.useState)(""),[k,A]=(0,a.useState)(""),[O,T]=(0,a.useState)(""),[F,L]=(0,a.useState)(""),[$,M]=(0,a.useState)(""),[H,U]=(0,a.useState)(!1);(0,a.useEffect)(()=>{let t=!1;return(async()=>{p(!0),x(null);try{let a=localStorage.getItem("thyaga_admin_token")||"",r=await f.k.getAdminOrderDeliveryNote(a,e);if(t)return;o(r.data),g(r.data.dispatch_date||""),w(r.data.courier_name||""),_(r.data.tracking_number||""),A(r.data.recipient.notes||""),T(r.data.sender.name||"Thyaga Mall"),L(r.data.sender.address||""),M(r.data.sender.phone||r.data.sender.dispatch_contact||"")}catch(e){t||x(e instanceof Error?e.message:"Failed to load parcel delivery note.")}finally{t||p(!1)}})(),()=>{t=!0}},[e]);let q=async()=>{if(s&&!H){U(!0);try{let t=localStorage.getItem("thyaga_admin_token")||"",a=await f.k.getAdminDeliveryNotePrintPage(t,e,{dispatch_date:b,courier_name:y,tracking_number:j,delivery_notes:k,sender_name:O,sender_address:F,sender_phone:$,label_size:h}),r=URL.createObjectURL(a);window.open(r,"_blank","noopener,noreferrer"),setTimeout(()=>URL.revokeObjectURL(r),6e4)}catch(e){x(e instanceof Error?e.message:"Could not open printable parcel sticker.")}finally{U(!1)}}};return(0,t.jsxs)("div",{className:v.default.dynamic([["f02beb1531badd5c",["4x6"===h?`
                max-width: 100% !important;
                width: 100% !important;
                padding: 0 !important;
                border: none !important;
              `:`
                width: 105mm !important;
                max-width: 105mm !important;
                margin: 8mm auto 0 !important;
              `,"4x6"===h?".cut-hint { display: none !important; } @page { size: 100mm 150mm; margin: 2.5mm; }":"@page { size: A4 portrait; margin: 10mm; }"]]])+" fixed inset-0 z-50 overflow-y-auto bg-black/60 backdrop-blur-xs flex items-center justify-center p-2 sm:p-4 delivery-note-modal-backdrop",children:[(0,t.jsxs)("div",{className:v.default.dynamic([["f02beb1531badd5c",["4x6"===h?`
                max-width: 100% !important;
                width: 100% !important;
                padding: 0 !important;
                border: none !important;
              `:`
                width: 105mm !important;
                max-width: 105mm !important;
                margin: 8mm auto 0 !important;
              `,"4x6"===h?".cut-hint { display: none !important; } @page { size: 100mm 150mm; margin: 2.5mm; }":"@page { size: A4 portrait; margin: 10mm; }"]]])+" bg-gray-100 rounded-2xl max-w-4xl w-full max-h-[95vh] flex flex-col shadow-2xl overflow-hidden delivery-note-modal-shell",children:[(0,t.jsxs)("div",{className:v.default.dynamic([["f02beb1531badd5c",["4x6"===h?`
                max-width: 100% !important;
                width: 100% !important;
                padding: 0 !important;
                border: none !important;
              `:`
                width: 105mm !important;
                max-width: 105mm !important;
                margin: 8mm auto 0 !important;
              `,"4x6"===h?".cut-hint { display: none !important; } @page { size: 100mm 150mm; margin: 2.5mm; }":"@page { size: A4 portrait; margin: 10mm; }"]]])+" no-print bg-white px-5 py-4 border-b border-gray-200 flex flex-wrap items-center justify-between gap-3",children:[(0,t.jsxs)("div",{className:v.default.dynamic([["f02beb1531badd5c",["4x6"===h?`
                max-width: 100% !important;
                width: 100% !important;
                padding: 0 !important;
                border: none !important;
              `:`
                width: 105mm !important;
                max-width: 105mm !important;
                margin: 8mm auto 0 !important;
              `,"4x6"===h?".cut-hint { display: none !important; } @page { size: 100mm 150mm; margin: 2.5mm; }":"@page { size: A4 portrait; margin: 10mm; }"]]])+" flex items-center gap-2.5",children:[(0,t.jsx)("div",{className:v.default.dynamic([["f02beb1531badd5c",["4x6"===h?`
                max-width: 100% !important;
                width: 100% !important;
                padding: 0 !important;
                border: none !important;
              `:`
                width: 105mm !important;
                max-width: 105mm !important;
                margin: 8mm auto 0 !important;
              `,"4x6"===h?".cut-hint { display: none !important; } @page { size: 100mm 150mm; margin: 2.5mm; }":"@page { size: A4 portrait; margin: 10mm; }"]]])+" w-8 h-8 rounded-xl bg-emerald-100 text-emerald-700 flex items-center justify-center font-bold",children:(0,t.jsx)(n.f,{className:"w-4 h-4"})}),(0,t.jsxs)("div",{className:v.default.dynamic([["f02beb1531badd5c",["4x6"===h?`
                max-width: 100% !important;
                width: 100% !important;
                padding: 0 !important;
                border: none !important;
              `:`
                width: 105mm !important;
                max-width: 105mm !important;
                margin: 8mm auto 0 !important;
              `,"4x6"===h?".cut-hint { display: none !important; } @page { size: 100mm 150mm; margin: 2.5mm; }":"@page { size: A4 portrait; margin: 10mm; }"]]]),children:[(0,t.jsxs)("h2",{className:v.default.dynamic([["f02beb1531badd5c",["4x6"===h?`
                max-width: 100% !important;
                width: 100% !important;
                padding: 0 !important;
                border: none !important;
              `:`
                width: 105mm !important;
                max-width: 105mm !important;
                margin: 8mm auto 0 !important;
              `,"4x6"===h?".cut-hint { display: none !important; } @page { size: 100mm 150mm; margin: 2.5mm; }":"@page { size: A4 portrait; margin: 10mm; }"]]])+" text-sm sm:text-base font-black text-gray-900 flex items-center gap-2",children:[(0,t.jsx)("span",{className:v.default.dynamic([["f02beb1531badd5c",["4x6"===h?`
                max-width: 100% !important;
                width: 100% !important;
                padding: 0 !important;
                border: none !important;
              `:`
                width: 105mm !important;
                max-width: 105mm !important;
                margin: 8mm auto 0 !important;
              `,"4x6"===h?".cut-hint { display: none !important; } @page { size: 100mm 150mm; margin: 2.5mm; }":"@page { size: A4 portrait; margin: 10mm; }"]]]),children:"Parcel Delivery Sticker"}),(0,t.jsxs)("span",{className:v.default.dynamic([["f02beb1531badd5c",["4x6"===h?`
                max-width: 100% !important;
                width: 100% !important;
                padding: 0 !important;
                border: none !important;
              `:`
                width: 105mm !important;
                max-width: 105mm !important;
                margin: 8mm auto 0 !important;
              `,"4x6"===h?".cut-hint { display: none !important; } @page { size: 100mm 150mm; margin: 2.5mm; }":"@page { size: A4 portrait; margin: 10mm; }"]]])+" text-xs bg-emerald-100 text-emerald-800 px-2 py-0.5 rounded-full font-bold",children:["Order #",r]})]}),(0,t.jsx)("p",{className:v.default.dynamic([["f02beb1531badd5c",["4x6"===h?`
                max-width: 100% !important;
                width: 100% !important;
                padding: 0 !important;
                border: none !important;
              `:`
                width: 105mm !important;
                max-width: 105mm !important;
                margin: 8mm auto 0 !important;
              `,"4x6"===h?".cut-hint { display: none !important; } @page { size: 100mm 150mm; margin: 2.5mm; }":"@page { size: A4 portrait; margin: 10mm; }"]]])+" text-[11px] text-gray-500",children:"Shipping label to stick on the parcel with order, recipient, COD, and store return details"})]})]}),(0,t.jsxs)("div",{className:v.default.dynamic([["f02beb1531badd5c",["4x6"===h?`
                max-width: 100% !important;
                width: 100% !important;
                padding: 0 !important;
                border: none !important;
              `:`
                width: 105mm !important;
                max-width: 105mm !important;
                margin: 8mm auto 0 !important;
              `,"4x6"===h?".cut-hint { display: none !important; } @page { size: 100mm 150mm; margin: 2.5mm; }":"@page { size: A4 portrait; margin: 10mm; }"]]])+" flex flex-wrap items-center gap-2",children:[(0,t.jsxs)("div",{className:v.default.dynamic([["f02beb1531badd5c",["4x6"===h?`
                max-width: 100% !important;
                width: 100% !important;
                padding: 0 !important;
                border: none !important;
              `:`
                width: 105mm !important;
                max-width: 105mm !important;
                margin: 8mm auto 0 !important;
              `,"4x6"===h?".cut-hint { display: none !important; } @page { size: 100mm 150mm; margin: 2.5mm; }":"@page { size: A4 portrait; margin: 10mm; }"]]])+" inline-flex rounded-lg border border-gray-200 bg-gray-50 p-0.5 text-[11px] font-bold",children:[(0,t.jsx)("button",{type:"button",onClick:()=>u("a4"),className:v.default.dynamic([["f02beb1531badd5c",["4x6"===h?`
                max-width: 100% !important;
                width: 100% !important;
                padding: 0 !important;
                border: none !important;
              `:`
                width: 105mm !important;
                max-width: 105mm !important;
                margin: 8mm auto 0 !important;
              `,"4x6"===h?".cut-hint { display: none !important; } @page { size: 100mm 150mm; margin: 2.5mm; }":"@page { size: A4 portrait; margin: 10mm; }"]]])+" "+`px-2.5 py-1 rounded-md transition cursor-pointer ${"a4"===h?"bg-white text-[#36135d] shadow-xs":"text-gray-600 hover:text-gray-900"}`,children:"A4 Cut & Stick"}),(0,t.jsx)("button",{type:"button",onClick:()=>u("4x6"),className:v.default.dynamic([["f02beb1531badd5c",["4x6"===h?`
                max-width: 100% !important;
                width: 100% !important;
                padding: 0 !important;
                border: none !important;
              `:`
                width: 105mm !important;
                max-width: 105mm !important;
                margin: 8mm auto 0 !important;
              `,"4x6"===h?".cut-hint { display: none !important; } @page { size: 100mm 150mm; margin: 2.5mm; }":"@page { size: A4 portrait; margin: 10mm; }"]]])+" "+`px-2.5 py-1 rounded-md transition cursor-pointer ${"4x6"===h?"bg-white text-[#36135d] shadow-xs":"text-gray-600 hover:text-gray-900"}`,children:"4×6 Label"})]}),(0,t.jsxs)("button",{type:"button",onClick:q,disabled:l||!s||H,className:v.default.dynamic([["f02beb1531badd5c",["4x6"===h?`
                max-width: 100% !important;
                width: 100% !important;
                padding: 0 !important;
                border: none !important;
              `:`
                width: 105mm !important;
                max-width: 105mm !important;
                margin: 8mm auto 0 !important;
              `,"4x6"===h?".cut-hint { display: none !important; } @page { size: 100mm 150mm; margin: 2.5mm; }":"@page { size: A4 portrait; margin: 10mm; }"]]])+" bg-white border border-gray-300 hover:border-[#36135d] text-gray-700 hover:text-[#36135d] px-3 py-2 rounded-xl text-xs font-bold transition flex items-center gap-1.5 disabled:opacity-40 cursor-pointer",children:[H?(0,t.jsx)(d.f,{className:"w-3.5 h-3.5 animate-spin"}):(0,t.jsx)(R.f,{className:"w-3.5 h-3.5"}),(0,t.jsx)("span",{className:v.default.dynamic([["f02beb1531badd5c",["4x6"===h?`
                max-width: 100% !important;
                width: 100% !important;
                padding: 0 !important;
                border: none !important;
              `:`
                width: 105mm !important;
                max-width: 105mm !important;
                margin: 8mm auto 0 !important;
              `,"4x6"===h?".cut-hint { display: none !important; } @page { size: 100mm 150mm; margin: 2.5mm; }":"@page { size: A4 portrait; margin: 10mm; }"]]]),children:"Open in new tab"})]}),(0,t.jsxs)("button",{type:"button",onClick:()=>{window.print()},disabled:l||!s,className:v.default.dynamic([["f02beb1531badd5c",["4x6"===h?`
                max-width: 100% !important;
                width: 100% !important;
                padding: 0 !important;
                border: none !important;
              `:`
                width: 105mm !important;
                max-width: 105mm !important;
                margin: 8mm auto 0 !important;
              `,"4x6"===h?".cut-hint { display: none !important; } @page { size: 100mm 150mm; margin: 2.5mm; }":"@page { size: A4 portrait; margin: 10mm; }"]]])+" bg-[#36135d] hover:bg-[#4d1c83] text-white px-4 py-2 rounded-xl text-xs font-bold transition flex items-center gap-1.5 shadow-sm disabled:opacity-40 cursor-pointer",children:[(0,t.jsx)(N.f,{className:"w-3.5 h-3.5"}),(0,t.jsx)("span",{className:v.default.dynamic([["f02beb1531badd5c",["4x6"===h?`
                max-width: 100% !important;
                width: 100% !important;
                padding: 0 !important;
                border: none !important;
              `:`
                width: 105mm !important;
                max-width: 105mm !important;
                margin: 8mm auto 0 !important;
              `,"4x6"===h?".cut-hint { display: none !important; } @page { size: 100mm 150mm; margin: 2.5mm; }":"@page { size: A4 portrait; margin: 10mm; }"]]]),children:"Print Sticker"})]}),(0,t.jsx)("button",{type:"button",onClick:i,"aria-label":"Close delivery note modal",className:v.default.dynamic([["f02beb1531badd5c",["4x6"===h?`
                max-width: 100% !important;
                width: 100% !important;
                padding: 0 !important;
                border: none !important;
              `:`
                width: 105mm !important;
                max-width: 105mm !important;
                margin: 8mm auto 0 !important;
              `,"4x6"===h?".cut-hint { display: none !important; } @page { size: 100mm 150mm; margin: 2.5mm; }":"@page { size: A4 portrait; margin: 10mm; }"]]])+" text-gray-400 hover:text-gray-600 p-1.5 rounded-lg hover:bg-gray-100 transition cursor-pointer",children:(0,t.jsx)(m.X,{className:"w-5 h-5"})})]})]}),!l&&s&&(0,t.jsxs)("div",{className:v.default.dynamic([["f02beb1531badd5c",["4x6"===h?`
                max-width: 100% !important;
                width: 100% !important;
                padding: 0 !important;
                border: none !important;
              `:`
                width: 105mm !important;
                max-width: 105mm !important;
                margin: 8mm auto 0 !important;
              `,"4x6"===h?".cut-hint { display: none !important; } @page { size: 100mm 150mm; margin: 2.5mm; }":"@page { size: A4 portrait; margin: 10mm; }"]]])+" no-print bg-emerald-50/70 border-b border-emerald-100 px-5 py-3 space-y-2.5 text-[11px]",children:[(0,t.jsxs)("div",{className:v.default.dynamic([["f02beb1531badd5c",["4x6"===h?`
                max-width: 100% !important;
                width: 100% !important;
                padding: 0 !important;
                border: none !important;
              `:`
                width: 105mm !important;
                max-width: 105mm !important;
                margin: 8mm auto 0 !important;
              `,"4x6"===h?".cut-hint { display: none !important; } @page { size: 100mm 150mm; margin: 2.5mm; }":"@page { size: A4 portrait; margin: 10mm; }"]]])+" grid grid-cols-1 sm:grid-cols-4 gap-2.5",children:[(0,t.jsxs)("div",{className:v.default.dynamic([["f02beb1531badd5c",["4x6"===h?`
                max-width: 100% !important;
                width: 100% !important;
                padding: 0 !important;
                border: none !important;
              `:`
                width: 105mm !important;
                max-width: 105mm !important;
                margin: 8mm auto 0 !important;
              `,"4x6"===h?".cut-hint { display: none !important; } @page { size: 100mm 150mm; margin: 2.5mm; }":"@page { size: A4 portrait; margin: 10mm; }"]]]),children:[(0,t.jsxs)("label",{className:v.default.dynamic([["f02beb1531badd5c",["4x6"===h?`
                max-width: 100% !important;
                width: 100% !important;
                padding: 0 !important;
                border: none !important;
              `:`
                width: 105mm !important;
                max-width: 105mm !important;
                margin: 8mm auto 0 !important;
              `,"4x6"===h?".cut-hint { display: none !important; } @page { size: 100mm 150mm; margin: 2.5mm; }":"@page { size: A4 portrait; margin: 10mm; }"]]])+" font-bold text-gray-700 mb-0.5 flex items-center gap-1",children:[(0,t.jsx)(S.f,{className:"w-3 h-3 text-emerald-700"}),(0,t.jsx)("span",{className:v.default.dynamic([["f02beb1531badd5c",["4x6"===h?`
                max-width: 100% !important;
                width: 100% !important;
                padding: 0 !important;
                border: none !important;
              `:`
                width: 105mm !important;
                max-width: 105mm !important;
                margin: 8mm auto 0 !important;
              `,"4x6"===h?".cut-hint { display: none !important; } @page { size: 100mm 150mm; margin: 2.5mm; }":"@page { size: A4 portrait; margin: 10mm; }"]]]),children:"Dispatch Date"})]}),(0,t.jsx)("input",{type:"text",value:b,onChange:e=>g(e.target.value),placeholder:"DD/MM/YYYY",className:v.default.dynamic([["f02beb1531badd5c",["4x6"===h?`
                max-width: 100% !important;
                width: 100% !important;
                padding: 0 !important;
                border: none !important;
              `:`
                width: 105mm !important;
                max-width: 105mm !important;
                margin: 8mm auto 0 !important;
              `,"4x6"===h?".cut-hint { display: none !important; } @page { size: 100mm 150mm; margin: 2.5mm; }":"@page { size: A4 portrait; margin: 10mm; }"]]])+" w-full bg-white border border-gray-300 rounded px-2 py-1 text-xs font-semibold focus:outline-hidden focus:border-[#36135d]"})]}),(0,t.jsxs)("div",{className:v.default.dynamic([["f02beb1531badd5c",["4x6"===h?`
                max-width: 100% !important;
                width: 100% !important;
                padding: 0 !important;
                border: none !important;
              `:`
                width: 105mm !important;
                max-width: 105mm !important;
                margin: 8mm auto 0 !important;
              `,"4x6"===h?".cut-hint { display: none !important; } @page { size: 100mm 150mm; margin: 2.5mm; }":"@page { size: A4 portrait; margin: 10mm; }"]]]),children:[(0,t.jsxs)("label",{className:v.default.dynamic([["f02beb1531badd5c",["4x6"===h?`
                max-width: 100% !important;
                width: 100% !important;
                padding: 0 !important;
                border: none !important;
              `:`
                width: 105mm !important;
                max-width: 105mm !important;
                margin: 8mm auto 0 !important;
              `,"4x6"===h?".cut-hint { display: none !important; } @page { size: 100mm 150mm; margin: 2.5mm; }":"@page { size: A4 portrait; margin: 10mm; }"]]])+" font-bold text-gray-700 mb-0.5 flex items-center gap-1",children:[(0,t.jsx)(n.f,{className:"w-3 h-3 text-emerald-700"}),(0,t.jsx)("span",{className:v.default.dynamic([["f02beb1531badd5c",["4x6"===h?`
                max-width: 100% !important;
                width: 100% !important;
                padding: 0 !important;
                border: none !important;
              `:`
                width: 105mm !important;
                max-width: 105mm !important;
                margin: 8mm auto 0 !important;
              `,"4x6"===h?".cut-hint { display: none !important; } @page { size: 100mm 150mm; margin: 2.5mm; }":"@page { size: A4 portrait; margin: 10mm; }"]]]),children:"Courier / Rider"})]}),(0,t.jsx)("input",{type:"text",value:y,onChange:e=>w(e.target.value),placeholder:"e.g. PromptXP",className:v.default.dynamic([["f02beb1531badd5c",["4x6"===h?`
                max-width: 100% !important;
                width: 100% !important;
                padding: 0 !important;
                border: none !important;
              `:`
                width: 105mm !important;
                max-width: 105mm !important;
                margin: 8mm auto 0 !important;
              `,"4x6"===h?".cut-hint { display: none !important; } @page { size: 100mm 150mm; margin: 2.5mm; }":"@page { size: A4 portrait; margin: 10mm; }"]]])+" w-full bg-white border border-gray-300 rounded px-2 py-1 text-xs font-semibold focus:outline-hidden focus:border-[#36135d]"})]}),(0,t.jsxs)("div",{className:v.default.dynamic([["f02beb1531badd5c",["4x6"===h?`
                max-width: 100% !important;
                width: 100% !important;
                padding: 0 !important;
                border: none !important;
              `:`
                width: 105mm !important;
                max-width: 105mm !important;
                margin: 8mm auto 0 !important;
              `,"4x6"===h?".cut-hint { display: none !important; } @page { size: 100mm 150mm; margin: 2.5mm; }":"@page { size: A4 portrait; margin: 10mm; }"]]]),children:[(0,t.jsxs)("label",{className:v.default.dynamic([["f02beb1531badd5c",["4x6"===h?`
                max-width: 100% !important;
                width: 100% !important;
                padding: 0 !important;
                border: none !important;
              `:`
                width: 105mm !important;
                max-width: 105mm !important;
                margin: 8mm auto 0 !important;
              `,"4x6"===h?".cut-hint { display: none !important; } @page { size: 100mm 150mm; margin: 2.5mm; }":"@page { size: A4 portrait; margin: 10mm; }"]]])+" font-bold text-gray-700 mb-0.5 flex items-center gap-1",children:[(0,t.jsx)(E,{className:"w-3 h-3 text-emerald-700"}),(0,t.jsx)("span",{className:v.default.dynamic([["f02beb1531badd5c",["4x6"===h?`
                max-width: 100% !important;
                width: 100% !important;
                padding: 0 !important;
                border: none !important;
              `:`
                width: 105mm !important;
                max-width: 105mm !important;
                margin: 8mm auto 0 !important;
              `,"4x6"===h?".cut-hint { display: none !important; } @page { size: 100mm 150mm; margin: 2.5mm; }":"@page { size: A4 portrait; margin: 10mm; }"]]]),children:"Tracking #"})]}),(0,t.jsx)("input",{type:"text",value:j,onChange:e=>_(e.target.value),placeholder:"Optional tracking ID",className:v.default.dynamic([["f02beb1531badd5c",["4x6"===h?`
                max-width: 100% !important;
                width: 100% !important;
                padding: 0 !important;
                border: none !important;
              `:`
                width: 105mm !important;
                max-width: 105mm !important;
                margin: 8mm auto 0 !important;
              `,"4x6"===h?".cut-hint { display: none !important; } @page { size: 100mm 150mm; margin: 2.5mm; }":"@page { size: A4 portrait; margin: 10mm; }"]]])+" w-full bg-white border border-gray-300 rounded px-2 py-1 text-xs font-semibold focus:outline-hidden focus:border-[#36135d]"})]}),(0,t.jsxs)("div",{className:v.default.dynamic([["f02beb1531badd5c",["4x6"===h?`
                max-width: 100% !important;
                width: 100% !important;
                padding: 0 !important;
                border: none !important;
              `:`
                width: 105mm !important;
                max-width: 105mm !important;
                margin: 8mm auto 0 !important;
              `,"4x6"===h?".cut-hint { display: none !important; } @page { size: 100mm 150mm; margin: 2.5mm; }":"@page { size: A4 portrait; margin: 10mm; }"]]]),children:[(0,t.jsxs)("label",{className:v.default.dynamic([["f02beb1531badd5c",["4x6"===h?`
                max-width: 100% !important;
                width: 100% !important;
                padding: 0 !important;
                border: none !important;
              `:`
                width: 105mm !important;
                max-width: 105mm !important;
                margin: 8mm auto 0 !important;
              `,"4x6"===h?".cut-hint { display: none !important; } @page { size: 100mm 150mm; margin: 2.5mm; }":"@page { size: A4 portrait; margin: 10mm; }"]]])+" font-bold text-gray-700 mb-0.5 flex items-center gap-1",children:[(0,t.jsx)(D,{className:"w-3 h-3 text-emerald-700"}),(0,t.jsx)("span",{className:v.default.dynamic([["f02beb1531badd5c",["4x6"===h?`
                max-width: 100% !important;
                width: 100% !important;
                padding: 0 !important;
                border: none !important;
              `:`
                width: 105mm !important;
                max-width: 105mm !important;
                margin: 8mm auto 0 !important;
              `,"4x6"===h?".cut-hint { display: none !important; } @page { size: 100mm 150mm; margin: 2.5mm; }":"@page { size: A4 portrait; margin: 10mm; }"]]]),children:"Delivery Note"})]}),(0,t.jsx)("input",{type:"text",value:k,onChange:e=>A(e.target.value),placeholder:"Landmark / instructions",className:v.default.dynamic([["f02beb1531badd5c",["4x6"===h?`
                max-width: 100% !important;
                width: 100% !important;
                padding: 0 !important;
                border: none !important;
              `:`
                width: 105mm !important;
                max-width: 105mm !important;
                margin: 8mm auto 0 !important;
              `,"4x6"===h?".cut-hint { display: none !important; } @page { size: 100mm 150mm; margin: 2.5mm; }":"@page { size: A4 portrait; margin: 10mm; }"]]])+" w-full bg-white border border-gray-300 rounded px-2 py-1 text-xs font-semibold focus:outline-hidden focus:border-[#36135d]"})]})]}),(0,t.jsxs)("div",{className:v.default.dynamic([["f02beb1531badd5c",["4x6"===h?`
                max-width: 100% !important;
                width: 100% !important;
                padding: 0 !important;
                border: none !important;
              `:`
                width: 105mm !important;
                max-width: 105mm !important;
                margin: 8mm auto 0 !important;
              `,"4x6"===h?".cut-hint { display: none !important; } @page { size: 100mm 150mm; margin: 2.5mm; }":"@page { size: A4 portrait; margin: 10mm; }"]]])+" grid grid-cols-1 sm:grid-cols-3 gap-2.5 pt-1 border-t border-emerald-200/60",children:[(0,t.jsxs)("div",{className:v.default.dynamic([["f02beb1531badd5c",["4x6"===h?`
                max-width: 100% !important;
                width: 100% !important;
                padding: 0 !important;
                border: none !important;
              `:`
                width: 105mm !important;
                max-width: 105mm !important;
                margin: 8mm auto 0 !important;
              `,"4x6"===h?".cut-hint { display: none !important; } @page { size: 100mm 150mm; margin: 2.5mm; }":"@page { size: A4 portrait; margin: 10mm; }"]]]),children:[(0,t.jsxs)("label",{className:v.default.dynamic([["f02beb1531badd5c",["4x6"===h?`
                max-width: 100% !important;
                width: 100% !important;
                padding: 0 !important;
                border: none !important;
              `:`
                width: 105mm !important;
                max-width: 105mm !important;
                margin: 8mm auto 0 !important;
              `,"4x6"===h?".cut-hint { display: none !important; } @page { size: 100mm 150mm; margin: 2.5mm; }":"@page { size: A4 portrait; margin: 10mm; }"]]])+" font-bold text-gray-700 mb-0.5 flex items-center gap-1",children:[(0,t.jsx)(P.f,{className:"w-3 h-3 text-emerald-700"}),(0,t.jsx)("span",{className:v.default.dynamic([["f02beb1531badd5c",["4x6"===h?`
                max-width: 100% !important;
                width: 100% !important;
                padding: 0 !important;
                border: none !important;
              `:`
                width: 105mm !important;
                max-width: 105mm !important;
                margin: 8mm auto 0 !important;
              `,"4x6"===h?".cut-hint { display: none !important; } @page { size: 100mm 150mm; margin: 2.5mm; }":"@page { size: A4 portrait; margin: 10mm; }"]]]),children:"From Store Name"})]}),(0,t.jsx)("input",{type:"text",value:O,onChange:e=>T(e.target.value),className:v.default.dynamic([["f02beb1531badd5c",["4x6"===h?`
                max-width: 100% !important;
                width: 100% !important;
                padding: 0 !important;
                border: none !important;
              `:`
                width: 105mm !important;
                max-width: 105mm !important;
                margin: 8mm auto 0 !important;
              `,"4x6"===h?".cut-hint { display: none !important; } @page { size: 100mm 150mm; margin: 2.5mm; }":"@page { size: A4 portrait; margin: 10mm; }"]]])+" w-full bg-white border border-gray-300 rounded px-2 py-1 text-xs font-semibold focus:outline-hidden focus:border-[#36135d]"})]}),(0,t.jsxs)("div",{className:v.default.dynamic([["f02beb1531badd5c",["4x6"===h?`
                max-width: 100% !important;
                width: 100% !important;
                padding: 0 !important;
                border: none !important;
              `:`
                width: 105mm !important;
                max-width: 105mm !important;
                margin: 8mm auto 0 !important;
              `,"4x6"===h?".cut-hint { display: none !important; } @page { size: 100mm 150mm; margin: 2.5mm; }":"@page { size: A4 portrait; margin: 10mm; }"]]]),children:[(0,t.jsxs)("label",{className:v.default.dynamic([["f02beb1531badd5c",["4x6"===h?`
                max-width: 100% !important;
                width: 100% !important;
                padding: 0 !important;
                border: none !important;
              `:`
                width: 105mm !important;
                max-width: 105mm !important;
                margin: 8mm auto 0 !important;
              `,"4x6"===h?".cut-hint { display: none !important; } @page { size: 100mm 150mm; margin: 2.5mm; }":"@page { size: A4 portrait; margin: 10mm; }"]]])+" font-bold text-gray-700 mb-0.5 flex items-center gap-1",children:[(0,t.jsx)(z.f,{className:"w-3 h-3 text-emerald-700"}),(0,t.jsx)("span",{className:v.default.dynamic([["f02beb1531badd5c",["4x6"===h?`
                max-width: 100% !important;
                width: 100% !important;
                padding: 0 !important;
                border: none !important;
              `:`
                width: 105mm !important;
                max-width: 105mm !important;
                margin: 8mm auto 0 !important;
              `,"4x6"===h?".cut-hint { display: none !important; } @page { size: 100mm 150mm; margin: 2.5mm; }":"@page { size: A4 portrait; margin: 10mm; }"]]]),children:"From Store Address"})]}),(0,t.jsx)("input",{type:"text",value:F,onChange:e=>L(e.target.value),className:v.default.dynamic([["f02beb1531badd5c",["4x6"===h?`
                max-width: 100% !important;
                width: 100% !important;
                padding: 0 !important;
                border: none !important;
              `:`
                width: 105mm !important;
                max-width: 105mm !important;
                margin: 8mm auto 0 !important;
              `,"4x6"===h?".cut-hint { display: none !important; } @page { size: 100mm 150mm; margin: 2.5mm; }":"@page { size: A4 portrait; margin: 10mm; }"]]])+" w-full bg-white border border-gray-300 rounded px-2 py-1 text-xs font-semibold focus:outline-hidden focus:border-[#36135d]"})]}),(0,t.jsxs)("div",{className:v.default.dynamic([["f02beb1531badd5c",["4x6"===h?`
                max-width: 100% !important;
                width: 100% !important;
                padding: 0 !important;
                border: none !important;
              `:`
                width: 105mm !important;
                max-width: 105mm !important;
                margin: 8mm auto 0 !important;
              `,"4x6"===h?".cut-hint { display: none !important; } @page { size: 100mm 150mm; margin: 2.5mm; }":"@page { size: A4 portrait; margin: 10mm; }"]]]),children:[(0,t.jsxs)("label",{className:v.default.dynamic([["f02beb1531badd5c",["4x6"===h?`
                max-width: 100% !important;
                width: 100% !important;
                padding: 0 !important;
                border: none !important;
              `:`
                width: 105mm !important;
                max-width: 105mm !important;
                margin: 8mm auto 0 !important;
              `,"4x6"===h?".cut-hint { display: none !important; } @page { size: 100mm 150mm; margin: 2.5mm; }":"@page { size: A4 portrait; margin: 10mm; }"]]])+" font-bold text-gray-700 mb-0.5 flex items-center gap-1",children:[(0,t.jsx)(C.f,{className:"w-3 h-3 text-emerald-700"}),(0,t.jsx)("span",{className:v.default.dynamic([["f02beb1531badd5c",["4x6"===h?`
                max-width: 100% !important;
                width: 100% !important;
                padding: 0 !important;
                border: none !important;
              `:`
                width: 105mm !important;
                max-width: 105mm !important;
                margin: 8mm auto 0 !important;
              `,"4x6"===h?".cut-hint { display: none !important; } @page { size: 100mm 150mm; margin: 2.5mm; }":"@page { size: A4 portrait; margin: 10mm; }"]]]),children:"From Contact #"})]}),(0,t.jsx)("input",{type:"text",value:$,onChange:e=>M(e.target.value),className:v.default.dynamic([["f02beb1531badd5c",["4x6"===h?`
                max-width: 100% !important;
                width: 100% !important;
                padding: 0 !important;
                border: none !important;
              `:`
                width: 105mm !important;
                max-width: 105mm !important;
                margin: 8mm auto 0 !important;
              `,"4x6"===h?".cut-hint { display: none !important; } @page { size: 100mm 150mm; margin: 2.5mm; }":"@page { size: A4 portrait; margin: 10mm; }"]]])+" w-full bg-white border border-gray-300 rounded px-2 py-1 text-xs font-semibold focus:outline-hidden focus:border-[#36135d]"})]})]})]}),(0,t.jsx)("div",{className:v.default.dynamic([["f02beb1531badd5c",["4x6"===h?`
                max-width: 100% !important;
                width: 100% !important;
                padding: 0 !important;
                border: none !important;
              `:`
                width: 105mm !important;
                max-width: 105mm !important;
                margin: 8mm auto 0 !important;
              `,"4x6"===h?".cut-hint { display: none !important; } @page { size: 100mm 150mm; margin: 2.5mm; }":"@page { size: A4 portrait; margin: 10mm; }"]]])+" flex-1 overflow-y-auto p-4 sm:p-6 bg-gray-200/70 printable-delivery-note-content",children:l?(0,t.jsxs)("div",{className:v.default.dynamic([["f02beb1531badd5c",["4x6"===h?`
                max-width: 100% !important;
                width: 100% !important;
                padding: 0 !important;
                border: none !important;
              `:`
                width: 105mm !important;
                max-width: 105mm !important;
                margin: 8mm auto 0 !important;
              `,"4x6"===h?".cut-hint { display: none !important; } @page { size: 100mm 150mm; margin: 2.5mm; }":"@page { size: A4 portrait; margin: 10mm; }"]]])+" p-16 flex flex-col items-center justify-center text-gray-400",children:[(0,t.jsx)(d.f,{className:"w-8 h-8 animate-spin text-[#36135d] mb-2"}),(0,t.jsx)("span",{className:v.default.dynamic([["f02beb1531badd5c",["4x6"===h?`
                max-width: 100% !important;
                width: 100% !important;
                padding: 0 !important;
                border: none !important;
              `:`
                width: 105mm !important;
                max-width: 105mm !important;
                margin: 8mm auto 0 !important;
              `,"4x6"===h?".cut-hint { display: none !important; } @page { size: 100mm 150mm; margin: 2.5mm; }":"@page { size: A4 portrait; margin: 10mm; }"]]])+" text-xs font-semibold",children:"Generating parcel delivery sticker..."})]}):c?(0,t.jsx)("div",{className:v.default.dynamic([["f02beb1531badd5c",["4x6"===h?`
                max-width: 100% !important;
                width: 100% !important;
                padding: 0 !important;
                border: none !important;
              `:`
                width: 105mm !important;
                max-width: 105mm !important;
                margin: 8mm auto 0 !important;
              `,"4x6"===h?".cut-hint { display: none !important; } @page { size: 100mm 150mm; margin: 2.5mm; }":"@page { size: A4 portrait; margin: 10mm; }"]]])+" bg-red-50 border border-red-200 text-red-700 p-4 rounded-xl text-xs font-semibold text-center",children:c}):s?(0,t.jsxs)("div",{className:v.default.dynamic([["f02beb1531badd5c",["4x6"===h?`
                max-width: 100% !important;
                width: 100% !important;
                padding: 0 !important;
                border: none !important;
              `:`
                width: 105mm !important;
                max-width: 105mm !important;
                margin: 8mm auto 0 !important;
              `,"4x6"===h?".cut-hint { display: none !important; } @page { size: 100mm 150mm; margin: 2.5mm; }":"@page { size: A4 portrait; margin: 10mm; }"]]])+" delivery-sticker-cut-frame max-w-[430px] mx-auto bg-white p-3.5 border border-dashed border-gray-400 rounded shadow-md text-black select-text",children:[(0,t.jsx)("div",{className:v.default.dynamic([["f02beb1531badd5c",["4x6"===h?`
                max-width: 100% !important;
                width: 100% !important;
                padding: 0 !important;
                border: none !important;
              `:`
                width: 105mm !important;
                max-width: 105mm !important;
                margin: 8mm auto 0 !important;
              `,"4x6"===h?".cut-hint { display: none !important; } @page { size: 100mm 150mm; margin: 2.5mm; }":"@page { size: A4 portrait; margin: 10mm; }"]]])+" cut-hint text-center text-[9px] font-bold tracking-widest uppercase text-gray-500 mb-2",children:"Parcel Delivery Sticker • Cut & Affix to Package"}),(0,t.jsxs)("div",{className:v.default.dynamic([["f02beb1531badd5c",["4x6"===h?`
                max-width: 100% !important;
                width: 100% !important;
                padding: 0 !important;
                border: none !important;
              `:`
                width: 105mm !important;
                max-width: 105mm !important;
                margin: 8mm auto 0 !important;
              `,"4x6"===h?".cut-hint { display: none !important; } @page { size: 100mm 150mm; margin: 2.5mm; }":"@page { size: A4 portrait; margin: 10mm; }"]]])+" border-2 border-black bg-white",children:[(0,t.jsxs)("div",{className:v.default.dynamic([["f02beb1531badd5c",["4x6"===h?`
                max-width: 100% !important;
                width: 100% !important;
                padding: 0 !important;
                border: none !important;
              `:`
                width: 105mm !important;
                max-width: 105mm !important;
                margin: 8mm auto 0 !important;
              `,"4x6"===h?".cut-hint { display: none !important; } @page { size: 100mm 150mm; margin: 2.5mm; }":"@page { size: A4 portrait; margin: 10mm; }"]]])+" flex items-center justify-between gap-3 px-3 py-2 border-b-2 border-black",children:[(0,t.jsx)("img",{src:"/thyaga/logo.png",alt:"Thyaga Mall",onError:e=>{e.target.src="/logo.png"},className:v.default.dynamic([["f02beb1531badd5c",["4x6"===h?`
                max-width: 100% !important;
                width: 100% !important;
                padding: 0 !important;
                border: none !important;
              `:`
                width: 105mm !important;
                max-width: 105mm !important;
                margin: 8mm auto 0 !important;
              `,"4x6"===h?".cut-hint { display: none !important; } @page { size: 100mm 150mm; margin: 2.5mm; }":"@page { size: A4 portrait; margin: 10mm; }"]]])+" h-7 w-auto object-contain"}),(0,t.jsxs)("div",{className:v.default.dynamic([["f02beb1531badd5c",["4x6"===h?`
                max-width: 100% !important;
                width: 100% !important;
                padding: 0 !important;
                border: none !important;
              `:`
                width: 105mm !important;
                max-width: 105mm !important;
                margin: 8mm auto 0 !important;
              `,"4x6"===h?".cut-hint { display: none !important; } @page { size: 100mm 150mm; margin: 2.5mm; }":"@page { size: A4 portrait; margin: 10mm; }"]]])+" text-right",children:[(0,t.jsx)("span",{className:v.default.dynamic([["f02beb1531badd5c",["4x6"===h?`
                max-width: 100% !important;
                width: 100% !important;
                padding: 0 !important;
                border: none !important;
              `:`
                width: 105mm !important;
                max-width: 105mm !important;
                margin: 8mm auto 0 !important;
              `,"4x6"===h?".cut-hint { display: none !important; } @page { size: 100mm 150mm; margin: 2.5mm; }":"@page { size: A4 portrait; margin: 10mm; }"]]])+" inline-block bg-black text-white text-[9px] font-extrabold tracking-widest uppercase px-2 py-0.5",children:"DELIVERY NOTE"}),(0,t.jsxs)("div",{className:v.default.dynamic([["f02beb1531badd5c",["4x6"===h?`
                max-width: 100% !important;
                width: 100% !important;
                padding: 0 !important;
                border: none !important;
              `:`
                width: 105mm !important;
                max-width: 105mm !important;
                margin: 8mm auto 0 !important;
              `,"4x6"===h?".cut-hint { display: none !important; } @page { size: 100mm 150mm; margin: 2.5mm; }":"@page { size: A4 portrait; margin: 10mm; }"]]])+" font-mono text-[10px] font-bold mt-0.5",children:["DATE: ",b||s.dispatch_date]})]})]}),(0,t.jsxs)("div",{className:v.default.dynamic([["f02beb1531badd5c",["4x6"===h?`
                max-width: 100% !important;
                width: 100% !important;
                padding: 0 !important;
                border: none !important;
              `:`
                width: 105mm !important;
                max-width: 105mm !important;
                margin: 8mm auto 0 !important;
              `,"4x6"===h?".cut-hint { display: none !important; } @page { size: 100mm 150mm; margin: 2.5mm; }":"@page { size: A4 portrait; margin: 10mm; }"]]])+" px-3 py-2 border-b-2 border-black bg-gray-50 flex items-center justify-between gap-2",children:[(0,t.jsxs)("div",{className:v.default.dynamic([["f02beb1531badd5c",["4x6"===h?`
                max-width: 100% !important;
                width: 100% !important;
                padding: 0 !important;
                border: none !important;
              `:`
                width: 105mm !important;
                max-width: 105mm !important;
                margin: 8mm auto 0 !important;
              `,"4x6"===h?".cut-hint { display: none !important; } @page { size: 100mm 150mm; margin: 2.5mm; }":"@page { size: A4 portrait; margin: 10mm; }"]]]),children:[(0,t.jsx)("div",{className:v.default.dynamic([["f02beb1531badd5c",["4x6"===h?`
                max-width: 100% !important;
                width: 100% !important;
                padding: 0 !important;
                border: none !important;
              `:`
                width: 105mm !important;
                max-width: 105mm !important;
                margin: 8mm auto 0 !important;
              `,"4x6"===h?".cut-hint { display: none !important; } @page { size: 100mm 150mm; margin: 2.5mm; }":"@page { size: A4 portrait; margin: 10mm; }"]]])+" text-[9px] font-extrabold uppercase tracking-wider text-gray-600",children:"Order Number"}),(0,t.jsx)("div",{className:v.default.dynamic([["f02beb1531badd5c",["4x6"===h?`
                max-width: 100% !important;
                width: 100% !important;
                padding: 0 !important;
                border: none !important;
              `:`
                width: 105mm !important;
                max-width: 105mm !important;
                margin: 8mm auto 0 !important;
              `,"4x6"===h?".cut-hint { display: none !important; } @page { size: 100mm 150mm; margin: 2.5mm; }":"@page { size: A4 portrait; margin: 10mm; }"]]])+" font-mono text-base font-black tracking-tight text-black",children:s.order_number})]}),(0,t.jsxs)("div",{className:v.default.dynamic([["f02beb1531badd5c",["4x6"===h?`
                max-width: 100% !important;
                width: 100% !important;
                padding: 0 !important;
                border: none !important;
              `:`
                width: 105mm !important;
                max-width: 105mm !important;
                margin: 8mm auto 0 !important;
              `,"4x6"===h?".cut-hint { display: none !important; } @page { size: 100mm 150mm; margin: 2.5mm; }":"@page { size: A4 portrait; margin: 10mm; }"]]])+" text-right font-mono text-[10px] font-bold",children:[(0,t.jsx)("div",{className:v.default.dynamic([["f02beb1531badd5c",["4x6"===h?`
                max-width: 100% !important;
                width: 100% !important;
                padding: 0 !important;
                border: none !important;
              `:`
                width: 105mm !important;
                max-width: 105mm !important;
                margin: 8mm auto 0 !important;
              `,"4x6"===h?".cut-hint { display: none !important; } @page { size: 100mm 150mm; margin: 2.5mm; }":"@page { size: A4 portrait; margin: 10mm; }"]]]),children:s.delivery_note_number}),(0,t.jsxs)("div",{className:v.default.dynamic([["f02beb1531badd5c",["4x6"===h?`
                max-width: 100% !important;
                width: 100% !important;
                padding: 0 !important;
                border: none !important;
              `:`
                width: 105mm !important;
                max-width: 105mm !important;
                margin: 8mm auto 0 !important;
              `,"4x6"===h?".cut-hint { display: none !important; } @page { size: 100mm 150mm; margin: 2.5mm; }":"@page { size: A4 portrait; margin: 10mm; }"]]]),children:[s.total_quantity," ",1===s.total_quantity?"ITEM":"ITEMS"]})]})]}),(y.trim()||j.trim())&&(0,t.jsxs)("div",{className:v.default.dynamic([["f02beb1531badd5c",["4x6"===h?`
                max-width: 100% !important;
                width: 100% !important;
                padding: 0 !important;
                border: none !important;
              `:`
                width: 105mm !important;
                max-width: 105mm !important;
                margin: 8mm auto 0 !important;
              `,"4x6"===h?".cut-hint { display: none !important; } @page { size: 100mm 150mm; margin: 2.5mm; }":"@page { size: A4 portrait; margin: 10mm; }"]]])+" px-3 py-1.5 border-b border-black flex items-center justify-between font-mono text-[10px] font-bold uppercase",children:[(0,t.jsx)("span",{className:v.default.dynamic([["f02beb1531badd5c",["4x6"===h?`
                max-width: 100% !important;
                width: 100% !important;
                padding: 0 !important;
                border: none !important;
              `:`
                width: 105mm !important;
                max-width: 105mm !important;
                margin: 8mm auto 0 !important;
              `,"4x6"===h?".cut-hint { display: none !important; } @page { size: 100mm 150mm; margin: 2.5mm; }":"@page { size: A4 portrait; margin: 10mm; }"]]]),children:y.trim()?`COURIER: ${y}`:"DISPATCH PARCEL"}),j.trim()&&(0,t.jsxs)("span",{className:v.default.dynamic([["f02beb1531badd5c",["4x6"===h?`
                max-width: 100% !important;
                width: 100% !important;
                padding: 0 !important;
                border: none !important;
              `:`
                width: 105mm !important;
                max-width: 105mm !important;
                margin: 8mm auto 0 !important;
              `,"4x6"===h?".cut-hint { display: none !important; } @page { size: 100mm 150mm; margin: 2.5mm; }":"@page { size: A4 portrait; margin: 10mm; }"]]]),children:["TRK: ",j]})]}),(0,t.jsxs)("div",{className:v.default.dynamic([["f02beb1531badd5c",["4x6"===h?`
                max-width: 100% !important;
                width: 100% !important;
                padding: 0 !important;
                border: none !important;
              `:`
                width: 105mm !important;
                max-width: 105mm !important;
                margin: 8mm auto 0 !important;
              `,"4x6"===h?".cut-hint { display: none !important; } @page { size: 100mm 150mm; margin: 2.5mm; }":"@page { size: A4 portrait; margin: 10mm; }"]]])+" px-3 py-3 border-b-2 border-black",children:[(0,t.jsx)("div",{className:v.default.dynamic([["f02beb1531badd5c",["4x6"===h?`
                max-width: 100% !important;
                width: 100% !important;
                padding: 0 !important;
                border: none !important;
              `:`
                width: 105mm !important;
                max-width: 105mm !important;
                margin: 8mm auto 0 !important;
              `,"4x6"===h?".cut-hint { display: none !important; } @page { size: 100mm 150mm; margin: 2.5mm; }":"@page { size: A4 portrait; margin: 10mm; }"]]])+" inline-block text-[9px] font-black uppercase tracking-widest border-b border-black pb-0.5 mb-1.5",children:"Deliver To (Customer Shipping Details)"}),(0,t.jsx)("div",{className:v.default.dynamic([["f02beb1531badd5c",["4x6"===h?`
                max-width: 100% !important;
                width: 100% !important;
                padding: 0 !important;
                border: none !important;
              `:`
                width: 105mm !important;
                max-width: 105mm !important;
                margin: 8mm auto 0 !important;
              `,"4x6"===h?".cut-hint { display: none !important; } @page { size: 100mm 150mm; margin: 2.5mm; }":"@page { size: A4 portrait; margin: 10mm; }"]]])+" text-[15px] font-black leading-tight text-black mb-1",children:s.recipient.name}),(0,t.jsx)("div",{className:v.default.dynamic([["f02beb1531badd5c",["4x6"===h?`
                max-width: 100% !important;
                width: 100% !important;
                padding: 0 !important;
                border: none !important;
              `:`
                width: 105mm !important;
                max-width: 105mm !important;
                margin: 8mm auto 0 !important;
              `,"4x6"===h?".cut-hint { display: none !important; } @page { size: 100mm 150mm; margin: 2.5mm; }":"@page { size: A4 portrait; margin: 10mm; }"]]])+" text-xs font-semibold leading-snug text-gray-900",children:s.recipient.address}),(0,t.jsxs)("div",{className:v.default.dynamic([["f02beb1531badd5c",["4x6"===h?`
                max-width: 100% !important;
                width: 100% !important;
                padding: 0 !important;
                border: none !important;
              `:`
                width: 105mm !important;
                max-width: 105mm !important;
                margin: 8mm auto 0 !important;
              `,"4x6"===h?".cut-hint { display: none !important; } @page { size: 100mm 150mm; margin: 2.5mm; }":"@page { size: A4 portrait; margin: 10mm; }"]]])+" text-xs font-extrabold uppercase mt-0.5",children:[s.recipient.city,s.recipient.postal_code?` - ${s.recipient.postal_code}`:""]}),(0,t.jsxs)("div",{className:v.default.dynamic([["f02beb1531badd5c",["4x6"===h?`
                max-width: 100% !important;
                width: 100% !important;
                padding: 0 !important;
                border: none !important;
              `:`
                width: 105mm !important;
                max-width: 105mm !important;
                margin: 8mm auto 0 !important;
              `,"4x6"===h?".cut-hint { display: none !important; } @page { size: 100mm 150mm; margin: 2.5mm; }":"@page { size: A4 portrait; margin: 10mm; }"]]])+" mt-2 inline-block border border-black bg-gray-50 px-2 py-0.5 font-mono text-xs font-black tracking-wide",children:["TEL: ",s.recipient.phone]}),k.trim()&&(0,t.jsxs)("div",{className:v.default.dynamic([["f02beb1531badd5c",["4x6"===h?`
                max-width: 100% !important;
                width: 100% !important;
                padding: 0 !important;
                border: none !important;
              `:`
                width: 105mm !important;
                max-width: 105mm !important;
                margin: 8mm auto 0 !important;
              `,"4x6"===h?".cut-hint { display: none !important; } @page { size: 100mm 150mm; margin: 2.5mm; }":"@page { size: A4 portrait; margin: 10mm; }"]]])+" mt-2 pt-1.5 border-t border-dashed border-gray-400 text-[10.5px]",children:[(0,t.jsx)("strong",{className:v.default.dynamic([["f02beb1531badd5c",["4x6"===h?`
                max-width: 100% !important;
                width: 100% !important;
                padding: 0 !important;
                border: none !important;
              `:`
                width: 105mm !important;
                max-width: 105mm !important;
                margin: 8mm auto 0 !important;
              `,"4x6"===h?".cut-hint { display: none !important; } @page { size: 100mm 150mm; margin: 2.5mm; }":"@page { size: A4 portrait; margin: 10mm; }"]]]),children:"Note:"})," ",k]})]}),(0,t.jsx)("div",{className:v.default.dynamic([["f02beb1531badd5c",["4x6"===h?`
                max-width: 100% !important;
                width: 100% !important;
                padding: 0 !important;
                border: none !important;
              `:`
                width: 105mm !important;
                max-width: 105mm !important;
                margin: 8mm auto 0 !important;
              `,"4x6"===h?".cut-hint { display: none !important; } @page { size: 100mm 150mm; margin: 2.5mm; }":"@page { size: A4 portrait; margin: 10mm; }"]]])+" "+`px-3 py-2 border-b-2 border-black font-mono text-xs font-black uppercase flex items-center justify-between ${s.totals.is_paid?"bg-gray-100 text-black":"bg-black text-white"}`,children:s.totals.is_paid?(0,t.jsxs)(t.Fragment,{children:[(0,t.jsx)("span",{className:v.default.dynamic([["f02beb1531badd5c",["4x6"===h?`
                max-width: 100% !important;
                width: 100% !important;
                padding: 0 !important;
                border: none !important;
              `:`
                width: 105mm !important;
                max-width: 105mm !important;
                margin: 8mm auto 0 !important;
              `,"4x6"===h?".cut-hint { display: none !important; } @page { size: 100mm 150mm; margin: 2.5mm; }":"@page { size: A4 portrait; margin: 10mm; }"]]]),children:"PREPAID ORDER"}),(0,t.jsx)("span",{className:v.default.dynamic([["f02beb1531badd5c",["4x6"===h?`
                max-width: 100% !important;
                width: 100% !important;
                padding: 0 !important;
                border: none !important;
              `:`
                width: 105mm !important;
                max-width: 105mm !important;
                margin: 8mm auto 0 !important;
              `,"4x6"===h?".cut-hint { display: none !important; } @page { size: 100mm 150mm; margin: 2.5mm; }":"@page { size: A4 portrait; margin: 10mm; }"]]]),children:"DO NOT COLLECT CASH"})]}):(0,t.jsxs)(t.Fragment,{children:[(0,t.jsx)("span",{className:v.default.dynamic([["f02beb1531badd5c",["4x6"===h?`
                max-width: 100% !important;
                width: 100% !important;
                padding: 0 !important;
                border: none !important;
              `:`
                width: 105mm !important;
                max-width: 105mm !important;
                margin: 8mm auto 0 !important;
              `,"4x6"===h?".cut-hint { display: none !important; } @page { size: 100mm 150mm; margin: 2.5mm; }":"@page { size: A4 portrait; margin: 10mm; }"]]]),children:"COD • COLLECT CASH"}),(0,t.jsxs)("span",{className:v.default.dynamic([["f02beb1531badd5c",["4x6"===h?`
                max-width: 100% !important;
                width: 100% !important;
                padding: 0 !important;
                border: none !important;
              `:`
                width: 105mm !important;
                max-width: 105mm !important;
                margin: 8mm auto 0 !important;
              `,"4x6"===h?".cut-hint { display: none !important; } @page { size: 100mm 150mm; margin: 2.5mm; }":"@page { size: A4 portrait; margin: 10mm; }"]]]),children:["RS. ",Number(s.totals.amount_to_collect).toFixed(2)]})]})}),(0,t.jsxs)("div",{className:v.default.dynamic([["f02beb1531badd5c",["4x6"===h?`
                max-width: 100% !important;
                width: 100% !important;
                padding: 0 !important;
                border: none !important;
              `:`
                width: 105mm !important;
                max-width: 105mm !important;
                margin: 8mm auto 0 !important;
              `,"4x6"===h?".cut-hint { display: none !important; } @page { size: 100mm 150mm; margin: 2.5mm; }":"@page { size: A4 portrait; margin: 10mm; }"]]])+" px-3 py-2 border-b-2 border-black text-[11px]",children:[(0,t.jsxs)("div",{className:v.default.dynamic([["f02beb1531badd5c",["4x6"===h?`
                max-width: 100% !important;
                width: 100% !important;
                padding: 0 !important;
                border: none !important;
              `:`
                width: 105mm !important;
                max-width: 105mm !important;
                margin: 8mm auto 0 !important;
              `,"4x6"===h?".cut-hint { display: none !important; } @page { size: 100mm 150mm; margin: 2.5mm; }":"@page { size: A4 portrait; margin: 10mm; }"]]])+" flex justify-between text-[9px] font-extrabold uppercase tracking-wider text-gray-600 mb-1",children:[(0,t.jsx)("span",{className:v.default.dynamic([["f02beb1531badd5c",["4x6"===h?`
                max-width: 100% !important;
                width: 100% !important;
                padding: 0 !important;
                border: none !important;
              `:`
                width: 105mm !important;
                max-width: 105mm !important;
                margin: 8mm auto 0 !important;
              `,"4x6"===h?".cut-hint { display: none !important; } @page { size: 100mm 150mm; margin: 2.5mm; }":"@page { size: A4 portrait; margin: 10mm; }"]]]),children:"Parcel Contents"}),(0,t.jsxs)("span",{className:v.default.dynamic([["f02beb1531badd5c",["4x6"===h?`
                max-width: 100% !important;
                width: 100% !important;
                padding: 0 !important;
                border: none !important;
              `:`
                width: 105mm !important;
                max-width: 105mm !important;
                margin: 8mm auto 0 !important;
              `,"4x6"===h?".cut-hint { display: none !important; } @page { size: 100mm 150mm; margin: 2.5mm; }":"@page { size: A4 portrait; margin: 10mm; }"]]]),children:["Total: Rs. ",Number(s.totals.total).toFixed(2)]})]}),(0,t.jsx)("ul",{className:v.default.dynamic([["f02beb1531badd5c",["4x6"===h?`
                max-width: 100% !important;
                width: 100% !important;
                padding: 0 !important;
                border: none !important;
              `:`
                width: 105mm !important;
                max-width: 105mm !important;
                margin: 8mm auto 0 !important;
              `,"4x6"===h?".cut-hint { display: none !important; } @page { size: 100mm 150mm; margin: 2.5mm; }":"@page { size: A4 portrait; margin: 10mm; }"]]])+" font-mono text-[10px] space-y-0.5",children:s.items.map((e,a)=>(0,t.jsxs)("li",{className:v.default.dynamic([["f02beb1531badd5c",["4x6"===h?`
                max-width: 100% !important;
                width: 100% !important;
                padding: 0 !important;
                border: none !important;
              `:`
                width: 105mm !important;
                max-width: 105mm !important;
                margin: 8mm auto 0 !important;
              `,"4x6"===h?".cut-hint { display: none !important; } @page { size: 100mm 150mm; margin: 2.5mm; }":"@page { size: A4 portrait; margin: 10mm; }"]]]),children:[e.quantity,"x ",e.product_name,e.sku?` [${e.sku}]`:""]},e.id||a))})]}),(0,t.jsxs)("div",{className:v.default.dynamic([["f02beb1531badd5c",["4x6"===h?`
                max-width: 100% !important;
                width: 100% !important;
                padding: 0 !important;
                border: none !important;
              `:`
                width: 105mm !important;
                max-width: 105mm !important;
                margin: 8mm auto 0 !important;
              `,"4x6"===h?".cut-hint { display: none !important; } @page { size: 100mm 150mm; margin: 2.5mm; }":"@page { size: A4 portrait; margin: 10mm; }"]]])+" px-3 py-2 border-b border-black bg-gray-50 text-[10.5px] leading-snug",children:[(0,t.jsx)("div",{className:v.default.dynamic([["f02beb1531badd5c",["4x6"===h?`
                max-width: 100% !important;
                width: 100% !important;
                padding: 0 !important;
                border: none !important;
              `:`
                width: 105mm !important;
                max-width: 105mm !important;
                margin: 8mm auto 0 !important;
              `,"4x6"===h?".cut-hint { display: none !important; } @page { size: 100mm 150mm; margin: 2.5mm; }":"@page { size: A4 portrait; margin: 10mm; }"]]])+" inline-block text-[9px] font-black uppercase tracking-widest border-b border-black pb-0.5 mb-1",children:"From (Store Return Address)"}),(0,t.jsx)("div",{className:v.default.dynamic([["f02beb1531badd5c",["4x6"===h?`
                max-width: 100% !important;
                width: 100% !important;
                padding: 0 !important;
                border: none !important;
              `:`
                width: 105mm !important;
                max-width: 105mm !important;
                margin: 8mm auto 0 !important;
              `,"4x6"===h?".cut-hint { display: none !important; } @page { size: 100mm 150mm; margin: 2.5mm; }":"@page { size: A4 portrait; margin: 10mm; }"]]])+" font-extrabold uppercase",children:O}),(0,t.jsx)("div",{className:v.default.dynamic([["f02beb1531badd5c",["4x6"===h?`
                max-width: 100% !important;
                width: 100% !important;
                padding: 0 !important;
                border: none !important;
              `:`
                width: 105mm !important;
                max-width: 105mm !important;
                margin: 8mm auto 0 !important;
              `,"4x6"===h?".cut-hint { display: none !important; } @page { size: 100mm 150mm; margin: 2.5mm; }":"@page { size: A4 portrait; margin: 10mm; }"]]]),children:F}),(0,t.jsxs)("div",{className:v.default.dynamic([["f02beb1531badd5c",["4x6"===h?`
                max-width: 100% !important;
                width: 100% !important;
                padding: 0 !important;
                border: none !important;
              `:`
                width: 105mm !important;
                max-width: 105mm !important;
                margin: 8mm auto 0 !important;
              `,"4x6"===h?".cut-hint { display: none !important; } @page { size: 100mm 150mm; margin: 2.5mm; }":"@page { size: A4 portrait; margin: 10mm; }"]]]),children:[(0,t.jsx)("strong",{className:v.default.dynamic([["f02beb1531badd5c",["4x6"===h?`
                max-width: 100% !important;
                width: 100% !important;
                padding: 0 !important;
                border: none !important;
              `:`
                width: 105mm !important;
                max-width: 105mm !important;
                margin: 8mm auto 0 !important;
              `,"4x6"===h?".cut-hint { display: none !important; } @page { size: 100mm 150mm; margin: 2.5mm; }":"@page { size: A4 portrait; margin: 10mm; }"]]]),children:"Contact:"})," ",$]})]}),(0,t.jsxs)("div",{className:v.default.dynamic([["f02beb1531badd5c",["4x6"===h?`
                max-width: 100% !important;
                width: 100% !important;
                padding: 0 !important;
                border: none !important;
              `:`
                width: 105mm !important;
                max-width: 105mm !important;
                margin: 8mm auto 0 !important;
              `,"4x6"===h?".cut-hint { display: none !important; } @page { size: 100mm 150mm; margin: 2.5mm; }":"@page { size: A4 portrait; margin: 10mm; }"]]])+" px-3 py-1.5 flex justify-between items-center font-mono text-[9px] font-bold",children:[(0,t.jsx)("span",{className:v.default.dynamic([["f02beb1531badd5c",["4x6"===h?`
                max-width: 100% !important;
                width: 100% !important;
                padding: 0 !important;
                border: none !important;
              `:`
                width: 105mm !important;
                max-width: 105mm !important;
                margin: 8mm auto 0 !important;
              `,"4x6"===h?".cut-hint { display: none !important; } @page { size: 100mm 150mm; margin: 2.5mm; }":"@page { size: A4 portrait; margin: 10mm; }"]]]),children:"HANDLE WITH CARE"}),(0,t.jsx)("span",{className:v.default.dynamic([["f02beb1531badd5c",["4x6"===h?`
                max-width: 100% !important;
                width: 100% !important;
                padding: 0 !important;
                border: none !important;
              `:`
                width: 105mm !important;
                max-width: 105mm !important;
                margin: 8mm auto 0 !important;
              `,"4x6"===h?".cut-hint { display: none !important; } @page { size: 100mm 150mm; margin: 2.5mm; }":"@page { size: A4 portrait; margin: 10mm; }"]]]),children:"RCV SIGN: __________________"})]})]})]}):null})]}),(0,t.jsx)(v.default,{id:"f02beb1531badd5c",dynamic:["4x6"===h?`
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
              `};box-shadow:none!important}}`})]})}let L=[{value:"pending",label:"Pending",accentClass:"accent-amber-600 focus:ring-amber-500",headerClass:"text-amber-700"},{value:"processing",label:"Processing",accentClass:"accent-purple-700 focus:ring-purple-600",headerClass:"text-purple-700"},{value:"shipped",label:"Shipped",accentClass:"accent-blue-600 focus:ring-blue-500",headerClass:"text-blue-700"},{value:"delivered",label:"Delivered",accentClass:"accent-emerald-600 focus:ring-emerald-500",headerClass:"text-emerald-700"},{value:"cancelled",label:"Cancelled",accentClass:"accent-red-600 focus:ring-red-500",headerClass:"text-red-700"}];function $(e){return!!e?.voucher_redemption_id&&e?.voucher_hold?.status!=="released"}function M(e){let t=new Map,a=e?.merchant_dispatches??[];return e?.items?.forEach(e=>{let r=e.product?.merchant,i=r?.id??null,n=null!==i?String(i):"direct",m=e.product?.cost_price,d=null!=m&&""!==m?Number(m):null,s=null===d||Number.isNaN(d)?null:d,o=null!==s?s*e.quantity:null,l=t.get(n);if(!l){let e=a.find(e=>(e.merchant_id??null)===i)??null;l={key:n,id:i,name:r?.name??"Thyaga In-House / Direct",code:r?.code??null,email:r?.email??"",items:[],itemSummary:[],totalUnits:0,costTotal:0,hasAllCosts:!0,dispatch:e},t.set(n,l)}l.items.push({productName:e.product_name,quantity:e.quantity,sku:e.product?.sku??null,unitCost:s,lineCostTotal:o}),l.itemSummary.push(`${e.product_name} \xd7${e.quantity}`),l.totalUnits+=e.quantity,null===o?l.hasAllCosts=!1:l.costTotal+=o}),Array.from(t.values())}function H({groups:e,selectedMerchantKeys:a,merchantEmails:r,sendingMerchants:n,dispatchError:m,dispatchFeedback:s,onToggleMerchant:o,onChangeEmail:l,onOpenWaybill:h,onSend:u}){return(0,t.jsxs)("div",{className:"space-y-2.5 text-xs",children:[(0,t.jsxs)("div",{className:"flex items-center justify-between gap-2",children:[(0,t.jsxs)("div",{children:[(0,t.jsxs)("h4",{className:"font-bold text-gray-900 uppercase text-[10px] tracking-wider",children:["Merchant-Wise Separation & Dispatch (",e.length,")"]}),(0,t.jsx)("p",{className:"text-[11px] text-gray-500",children:"Tick merchants below to email separated items & cost prices."})]}),a.length>0&&(0,t.jsxs)("span",{className:"shrink-0 text-[10px] font-bold bg-purple-100 text-[#36135d] px-2 py-0.5 rounded-full",children:[a.length," ticked"]})]}),e.map(e=>{let n=a.includes(e.key),m=r[e.key]??"";return(0,t.jsxs)("div",{className:`p-3 rounded-xl border transition space-y-2.5 ${n?"border-[#36135d]/40 bg-purple-50/40":"border-gray-200 bg-white"}`,children:[(0,t.jsxs)("div",{className:"flex items-start justify-between gap-2",children:[(0,t.jsxs)("label",{className:"flex items-start gap-2.5 cursor-pointer min-w-0 flex-1",children:[(0,t.jsx)("input",{type:"checkbox",checked:n,onChange:()=>o(e.key),"aria-label":`Select ${e.name} to send order`,className:"mt-0.5 w-4 h-4 rounded border-gray-300 text-[#36135d] focus:ring-[#36135d] cursor-pointer shrink-0"}),(0,t.jsx)("div",{className:"min-w-0",children:(0,t.jsxs)("div",{className:"flex items-center flex-wrap gap-1.5",children:[(0,t.jsx)("span",{className:"font-bold text-gray-900 text-xs",children:e.name}),e.code&&(0,t.jsx)("span",{className:"text-[10px] font-semibold text-gray-500 bg-gray-100 px-1.5 py-0.5 rounded",children:e.code}),e.dispatch?(0,t.jsxs)("span",{className:"inline-flex items-center gap-1 text-[10px] font-bold bg-emerald-50 text-emerald-700 border border-emerald-200 px-1.5 py-0.5 rounded-full",title:`Sent to ${e.dispatch.recipient_email}`,children:[(0,t.jsx)(i.f,{className:"w-3 h-3"}),"Sent · ",new Date(e.dispatch.sent_at).toLocaleDateString()]}):(0,t.jsx)("span",{className:"text-[10px] font-bold bg-amber-50 text-amber-700 border border-amber-200 px-1.5 py-0.5 rounded-full",children:"Not Sent"})]})})]}),(0,t.jsxs)("button",{type:"button",onClick:()=>h(e.id),className:"shrink-0 bg-purple-50 hover:bg-[#36135d] hover:text-white text-[#36135d] px-2.5 py-1.5 rounded-lg font-bold transition cursor-pointer flex items-center gap-1 border border-purple-200 text-[11px]",children:[(0,t.jsx)(p,{className:"w-3.5 h-3.5"}),(0,t.jsx)("span",{children:"Waybill"})]})]}),(0,t.jsxs)("div",{className:"bg-white rounded-lg border border-gray-100 divide-y divide-gray-100",children:[e.items.map((e,a)=>(0,t.jsxs)("div",{className:"px-2.5 py-1.5 flex items-center justify-between gap-2 text-[11px]",children:[(0,t.jsxs)("div",{className:"min-w-0",children:[(0,t.jsx)("span",{className:"font-semibold text-gray-800",children:e.productName}),e.sku&&(0,t.jsxs)("span",{className:"ml-1.5 text-[10px] text-gray-400",children:["(",e.sku,")"]}),(0,t.jsxs)("span",{className:"ml-1.5 font-bold text-[#36135d]",children:["×",e.quantity]})]}),(0,t.jsx)("div",{className:"shrink-0 text-right font-mono text-[11px]",children:null!==e.lineCostTotal&&null!==e.unitCost?(0,t.jsxs)("span",{className:"text-gray-700 font-semibold",children:["Rs. ",e.unitCost.toLocaleString("en-LK",{minimumFractionDigits:2})," ="," ",(0,t.jsxs)("span",{className:"text-[#36135d] font-bold",children:["Rs. ",e.lineCostTotal.toLocaleString("en-LK",{minimumFractionDigits:2})]})]}):(0,t.jsx)("span",{className:"text-amber-600 font-sans font-semibold",children:"Cost N/A"})})]},a)),(0,t.jsxs)("div",{className:"px-2.5 py-1.5 bg-gray-50 flex items-center justify-between text-[11px] font-bold",children:[(0,t.jsxs)("span",{className:"text-gray-600",children:[e.totalUnits," ",1===e.totalUnits?"unit":"units",!e.hasAllCosts&&(0,t.jsx)("span",{className:"ml-1.5 font-normal text-amber-600",children:"(some costs missing)"})]}),(0,t.jsxs)("span",{className:"text-[#36135d]",children:["Cost Subtotal: Rs. ",e.costTotal.toLocaleString("en-LK",{minimumFractionDigits:2})]})]})]}),(0,t.jsxs)("div",{className:"flex items-center gap-2",children:[(0,t.jsxs)("div",{className:"relative flex-1",children:[(0,t.jsx)(x.f,{className:"w-3.5 h-3.5 text-gray-400 absolute left-2.5 top-1/2 -translate-y-1/2"}),(0,t.jsx)("input",{type:"email",value:m,onChange:t=>l(e.key,t.target.value),placeholder:"Enter merchant email...",className:"w-full pl-8 pr-2.5 py-1.5 text-[11px] bg-white border border-gray-200 rounded-lg focus:outline-none focus:border-[#36135d]"})]}),e.dispatch&&(0,t.jsxs)("span",{className:"text-[10px] text-gray-500 shrink-0 max-w-[140px] truncate",title:`Last sent to ${e.dispatch.recipient_email}`,children:["To: ",e.dispatch.recipient_email]})]})]},e.key)}),m&&(0,t.jsx)("div",{className:"text-[11px] font-semibold text-red-700 bg-red-50 border border-red-200 rounded-lg px-3 py-2",children:m}),s&&(0,t.jsx)("div",{className:"text-[11px] font-semibold text-emerald-700 bg-emerald-50 border border-emerald-200 rounded-lg px-3 py-2",children:s}),(0,t.jsx)("div",{className:"flex justify-end pt-1",children:(0,t.jsxs)("button",{type:"button",disabled:0===a.length||n,onClick:u,className:"bg-[#36135d] hover:bg-[#4c1c82] disabled:bg-gray-200 disabled:text-gray-400 text-white px-4 py-2 rounded-lg font-bold text-xs transition cursor-pointer disabled:cursor-not-allowed flex items-center gap-1.5 shadow-sm",children:[n?(0,t.jsx)(d.f,{className:"w-3.5 h-3.5 animate-spin"}):(0,t.jsx)(c.f,{className:"w-3.5 h-3.5"}),(0,t.jsx)("span",{children:n?"Sending...":a.length>0?`Send to Ticked Merchant${a.length>1?`s (${a.length})`:""}`:"Tick Merchants to Send"})]})})]})}e.s(["default",0,function(){let e,[o,l]=(0,a.useState)([]),[x,w]=(0,a.useState)({current_page:1,last_page:1,total:0}),[v,N]=(0,a.useState)(""),[_,k]=(0,a.useState)(""),[S,z]=(0,a.useState)(""),[C,A]=(0,a.useState)(!0),[R,T]=(0,a.useState)(null),[E,F]=(0,a.useState)(null),[D,P]=(0,a.useState)(null),[U,q]=(0,a.useState)(null),[V,Y]=(0,a.useState)(!1),[G,W]=(0,a.useState)(!1),[K,X]=(0,a.useState)(!1),[B,J]=(0,a.useState)({}),[Z,Q]=(0,a.useState)([]),[ee,et]=(0,a.useState)("processing"),[ea,er]=(0,a.useState)(!1),[ei,en]=(0,a.useState)(!1),[em,ed]=(0,a.useState)(null),[es,eo]=(0,a.useState)(!1),[el,ep]=(0,a.useState)(!0),[ec,ex]=(0,a.useState)(!1),[eh,eu]=(0,a.useState)(!1),[eb,eg]=(0,a.useState)(""),[ef,ey]=(0,a.useState)(null),[ew,ej]=(0,a.useState)(null),[ev,eN]=(0,a.useState)(!1),[e_,ek]=(0,a.useState)([]),[eS,ez]=(0,a.useState)({}),[eC,eA]=(0,a.useState)(!1),[eR,eO]=(0,a.useState)(null),[eT,eE]=(0,a.useState)(null),[eF,eD]=(0,a.useState)(null),[eP,eI]=(0,a.useState)(null),eL=M(R),e$=e=>{eO(null),eE(null);let t=M(e);ek(t.filter(e=>!e.dispatch).map(e=>e.key));let a={};t.forEach(e=>{a[e.key]=e.dispatch?.recipient_email||e.email||""}),ez(a)},eM=e=>{ed(e),ep($(e))},eH=e=>{l(t=>t.map(t=>t.id===e.id?e:t)),T(t=>t&&t.id===e.id?e:t),F(t=>t&&t.id===e.id?e:t)},eU=e=>{T(null),F(e),e$(e)},eq=e=>{eE(null),ek(t=>t.includes(e)?t.filter(t=>t!==e):[...t,e])},eV=async e=>{if(!e||0===e_.length)return;let t=localStorage.getItem("thyaga_admin_token")||"";if(!t)return;let a=M(e).find(e=>e_.includes(e.key)&&!(eS[e.key]||e.email||"").trim());if(a)return void eE(`Please enter a valid email address for ${a.name}.`);let r={};e_.forEach(e=>{let t=(eS[e]||"").trim();t&&(r[e]=t)}),eA(!0),eE(null),eO(null);try{let a=await f.k.sendAdminOrderToMerchants(t,e.id,{merchant_keys:e_,emails:r});if(a.success){let t=a.data.merchant_dispatches;T(a=>a&&a.id===e.id?{...a,merchant_dispatches:t}:a),F(a=>a&&a.id===e.id?{...a,merchant_dispatches:t}:a),l(a=>a.map(a=>a.id===e.id?{...a,merchant_dispatches:t}:a)),ek([]),eO(a.message),eG(a.message)}}catch(t){let e=t instanceof Error?t.message:"Failed to send order to selected merchants.";eE(e)}finally{eA(!1)}},eY=async(e=1,t=S)=>{let a=localStorage.getItem("thyaga_admin_token")||"";if(a){A(!0);try{let r=await f.k.getAdminOrders(a,{page:e,status:v||void 0,payment_status:_||void 0,search:t||void 0});r.success&&(l(r.data),w(r.pagination),Q([]))}catch{}finally{A(!1)}}};(0,a.useEffect)(()=>{let e=localStorage.getItem("thyaga_admin_token");if(!e)return;let t=localStorage.getItem("thyaga_admin_user");if(t)try{let e=JSON.parse(t);en(e?.role==="super_admin")}catch{}let a=!1;return f.k.getAdminMe(e).then(e=>{!a&&e.success&&e.admin&&en("super_admin"===e.admin.role)}).catch(()=>{}),()=>{a=!0}},[]),(0,a.useEffect)(()=>{let e=new URLSearchParams(window.location.search).get("search");if(e&&!S){z(e),eY(1,e),window.history.replaceState(null,"",window.location.pathname);return}eY(1)},[v,_]);let eG=e=>{eI(null),eD(e),setTimeout(()=>eD(null),3e3)},eW=async e=>{if(!R)return;if("cancelled"===e&&$(R))return void ej(R);let t=localStorage.getItem("thyaga_admin_token")||"";if(t){W(!0);try{let a=await f.k.updateAdminOrderStatus(t,R.id,e);a.success&&(T(e=>e?{...e,order_status:a.data.order_status}:a.data),l(e=>e.map(e=>e.id===R.id?{...e,order_status:a.data.order_status}:e)),eG(`Order #${R.order_number} status changed to ${e.toUpperCase()}`),v&&v!==e&&eY(x.current_page))}catch{eI("Could not update order status. Please try again.")}finally{W(!1)}}},eK=async e=>{if(!R||R.payment_status===e)return;let t=localStorage.getItem("thyaga_admin_token")||"";if(t){X(!0);try{let a=await f.k.updateAdminOrderStatus(t,R.id,void 0,{payment_status:e});if(a.success){eH(a.data);let e=(0,y.N)(a.data.payment_status).label;eG(`Order #${R.order_number} marked as ${e}`),_&&_!==a.data.payment_status&&eY(x.current_page)}}catch{eI("Could not update payment status. Please try again.")}finally{X(!1)}}},eX=async(e,t)=>{if(e.order_status===t||B[e.id])return;if("cancelled"===t&&$(e))return void ej(e);let a=localStorage.getItem("thyaga_admin_token")||"";if(!a)return;let r=e.order_status;J(t=>({...t,[e.id]:!0})),l(a=>a.map(a=>a.id===e.id?{...a,order_status:t}:a)),R?.id===e.id&&T(e=>e?{...e,order_status:t}:null);try{let r=await f.k.updateAdminOrderStatus(a,e.id,t);if(r.success){let t=r.data.order_status;l(a=>a.map(a=>a.id===e.id?{...a,order_status:t}:a)),R?.id===e.id&&T(e=>e?{...e,order_status:t}:null),eG(`Order #${e.order_number} updated to ${t.toUpperCase()}`),v&&v!==t&&eY(x.current_page)}else throw Error("Failed to update status")}catch{l(t=>t.map(t=>t.id===e.id?{...t,order_status:r}:t)),R?.id===e.id&&T(e=>e?{...e,order_status:r}:null),eI(`Could not update Order #${e.order_number} status.`)}finally{J(t=>{let a={...t};return delete a[e.id],a})}},eB=o.length>0&&o.every(e=>Z.includes(e.id)),eJ=async()=>{if(0===Z.length||ea)return;let e=localStorage.getItem("thyaga_admin_token")||"";if(e){er(!0),eI(null);try{let t=await f.k.bulkUpdateAdminOrderStatus(e,Z,ee);if(t.success){let e=new Set(t.data.order_ids),a=t.data.order_status;l(t=>t.map(t=>e.has(t.id)?{...t,order_status:a}:t)),R&&e.has(R.id)&&T(e=>e?{...e,order_status:a}:null),Q([]),eG(t.message),v&&v!==a&&eY(x.current_page)}else eI("Could not apply bulk status update. Please try again.")}catch(e){eI(e instanceof Error?e.message:"Could not apply bulk status update. Please try again.")}finally{er(!1)}}},eZ=async e=>{if(ec)return;let t=localStorage.getItem("thyaga_admin_token")||"";if(t){ex(!0),ey(null),eI(null);try{let a=await f.k.reverseAdminOrderVoucher(t,e.id,eb.trim()||void 0);a.success?(eH(a.data),eu(!1),eg(""),eG(a.message)):ey(a.message||"Could not reverse voucher redemption.")}catch(e){ey(e instanceof Error?e.message:"Failed to reverse Thyāga voucher.")}finally{ex(!1)}}},eQ=async e=>{if(!ew||ev)return;let t=localStorage.getItem("thyaga_admin_token")||"";if(t){eN(!0),eI(null);try{let a=await f.k.updateAdminOrderStatus(t,ew.id,"cancelled",{reverse_voucher:e});a.success?(eH(a.data),ej(null),eG(a.message),v&&"cancelled"!==v&&eY(x.current_page)):eI(a.message||"Could not cancel order.")}catch(e){eI(e instanceof Error?e.message:"Could not cancel order."),ej(null)}finally{eN(!1)}}},e0=async()=>{if(!em||es||!ei)return;let e=localStorage.getItem("thyaga_admin_token")||"";if(!e)return;eo(!0),eI(null);let t=em.id,a=o.length-1,r=$(em)&&el;try{let i=await f.k.deleteAdminOrder(e,t,{reverse_voucher:r});i.success?(l(e=>e.filter(e=>e.id!==t)),Q(e=>e.filter(e=>e!==t)),w(e=>({...e,total:Math.max(0,e.total-1)})),R?.id===t&&T(null),E?.id===t&&F(null),ed(null),eG(i.message),0===a&&x.current_page>1&&eY(x.current_page-1)):eI("Could not delete the order. Please try again.")}catch(e){eI(e instanceof Error?e.message:"Failed to delete the order.")}finally{eo(!1)}};return(0,t.jsxs)("div",{className:"space-y-6",children:[(0,t.jsxs)("div",{className:`space-y-6 ${U||D?"print:hidden":""}`,children:[(0,t.jsxs)("div",{className:"bg-white rounded-2xl border border-gray-200/80 p-6 shadow-xs flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4",children:[(0,t.jsxs)("div",{children:[(0,t.jsx)("h1",{className:"text-xl sm:text-2xl font-black text-gray-900",children:"Order Fulfillment"}),(0,t.jsx)("p",{className:"text-xs text-gray-500",children:"Track and dispatch customer orders across Sri Lanka"})]}),(0,t.jsx)("button",{type:"button",onClick:()=>Y(!0),className:"px-4 py-2 rounded-lg border border-purple-200 bg-purple-50 hover:bg-[#36135d] hover:text-white text-[#36135d] text-xs font-bold transition cursor-pointer",children:"Order numbers"})]}),eF&&(0,t.jsxs)("div",{className:"p-3 bg-emerald-50 border border-emerald-200 text-emerald-800 text-xs rounded-xl font-semibold flex items-center gap-2",children:[(0,t.jsx)(i.f,{className:"w-4 h-4 text-emerald-600"}),(0,t.jsx)("span",{children:eF})]}),eP&&(0,t.jsxs)("div",{className:"p-3 bg-red-50 border border-red-200 text-red-800 text-xs rounded-xl font-semibold flex items-center justify-between gap-2",children:[(0,t.jsx)("span",{children:eP}),(0,t.jsx)("button",{type:"button",onClick:()=>eI(null),className:"text-red-500 hover:text-red-700 cursor-pointer",children:(0,t.jsx)(m.X,{className:"w-4 h-4"})})]}),(0,t.jsxs)("div",{className:"bg-white p-4 rounded-xl border border-gray-200/80 shadow-xs flex flex-wrap items-center justify-between gap-4",children:[(0,t.jsxs)("form",{onSubmit:e=>{e.preventDefault(),eY(1)},className:"flex-1 max-w-md flex gap-2",children:[(0,t.jsx)("input",{type:"text",placeholder:"Search by order number or customer name...",value:S,onChange:e=>z(e.target.value),className:"flex-1 px-3 py-2 text-xs border border-gray-300 rounded-lg focus:outline-hidden focus:border-[#36135d]"}),(0,t.jsx)("button",{type:"submit",className:"bg-gray-100 hover:bg-[#36135d] hover:text-white px-3 py-2 rounded-lg text-xs font-bold transition cursor-pointer",children:(0,t.jsx)(r.f,{className:"w-3.5 h-3.5"})})]}),(0,t.jsxs)("div",{className:"flex flex-wrap items-center gap-3",children:[(0,t.jsxs)("div",{className:"flex items-center gap-2",children:[(0,t.jsx)("span",{className:"text-xs text-gray-500",children:"Status:"}),(0,t.jsxs)("select",{value:v,onChange:e=>N(e.target.value),className:"bg-gray-50 border border-gray-200 text-xs rounded-lg px-3 py-2 focus:outline-hidden",children:[(0,t.jsx)("option",{value:"",children:"All Orders"}),(0,t.jsx)("option",{value:"pending",children:"Pending"}),(0,t.jsx)("option",{value:"processing",children:"Processing"}),(0,t.jsx)("option",{value:"shipped",children:"Shipped"}),(0,t.jsx)("option",{value:"delivered",children:"Delivered"}),(0,t.jsx)("option",{value:"cancelled",children:"Cancelled"})]})]}),(0,t.jsxs)("div",{className:"flex items-center gap-2",children:[(0,t.jsx)("span",{className:"text-xs text-gray-500",children:"Payment:"}),(0,t.jsxs)("select",{value:_,onChange:e=>k(e.target.value),className:"bg-gray-50 border border-gray-200 text-xs rounded-lg px-3 py-2 focus:outline-hidden",children:[(0,t.jsx)("option",{value:"",children:"All Payments"}),y.Z.map(e=>(0,t.jsx)("option",{value:e.value,children:e.label},e.value))]})]})]})]}),Z.length>0&&(0,t.jsxs)("div",{className:"bg-purple-50 border border-purple-200 rounded-xl px-4 py-3 flex flex-wrap items-center justify-between gap-3 shadow-xs",children:[(0,t.jsxs)("div",{className:"flex items-center gap-3 text-xs",children:[(0,t.jsxs)("span",{className:"inline-flex items-center gap-1.5 font-bold text-[#36135d]",children:[(0,t.jsx)(i.f,{className:"w-4 h-4"}),(0,t.jsxs)("span",{children:[Z.length," order",1===Z.length?"":"s"," selected"]})]}),(0,t.jsx)("button",{type:"button",onClick:()=>Q([]),disabled:ea,className:"text-gray-500 hover:text-gray-800 underline font-medium cursor-pointer disabled:opacity-50",children:"Clear selection"})]}),(0,t.jsxs)("div",{className:"flex flex-wrap items-center gap-2",children:[(0,t.jsx)("label",{htmlFor:"bulk-order-status",className:"text-xs font-semibold text-gray-700",children:"Set status to:"}),(0,t.jsx)("select",{id:"bulk-order-status",value:ee,onChange:e=>et(e.target.value),disabled:ea,className:"bg-white border border-purple-200 text-xs font-semibold text-gray-800 rounded-lg px-3 py-1.5 focus:outline-hidden focus:border-[#36135d]",children:L.map(e=>(0,t.jsx)("option",{value:e.value,children:e.label},e.value))}),(0,t.jsxs)("button",{type:"button",onClick:eJ,disabled:ea,className:"bg-[#36135d] hover:bg-[#4c1c82] disabled:opacity-60 text-white px-4 py-1.5 rounded-lg text-xs font-bold transition cursor-pointer disabled:cursor-not-allowed flex items-center gap-1.5 shadow-xs",children:[ea&&(0,t.jsx)(d.f,{className:"w-3.5 h-3.5 animate-spin"}),(0,t.jsx)("span",{children:ea?"Applying...":"Apply Status"})]})]})]}),(0,t.jsx)("div",{className:"bg-white rounded-2xl border border-gray-200/80 shadow-xs overflow-hidden",children:(0,t.jsx)("div",{className:"overflow-x-auto",children:C?(0,t.jsxs)("div",{className:"p-16 flex flex-col items-center justify-center text-gray-400",children:[(0,t.jsx)(d.f,{className:"w-8 h-8 animate-spin text-[#36135d] mb-2"}),(0,t.jsx)("span",{className:"text-xs font-semibold",children:"Loading orders..."})]}):0===o.length?(0,t.jsx)("div",{className:"p-16 text-center text-xs text-gray-400",children:"No orders found."}):(0,t.jsxs)("table",{className:"w-full text-left text-xs",children:[(0,t.jsx)("thead",{className:"bg-gray-50 text-gray-500 font-bold uppercase text-[10px] border-b border-gray-100",children:(0,t.jsxs)("tr",{children:[(0,t.jsx)("th",{className:"p-3 w-10 text-center",children:(0,t.jsx)("input",{type:"checkbox",checked:eB,onChange:()=>{Q(eB?[]:o.map(e=>e.id))},"aria-label":"Select all orders on this page",title:"Select all on this page",className:"w-4 h-4 rounded border-gray-300 text-[#36135d] accent-[#36135d] cursor-pointer"})}),(0,t.jsx)("th",{className:"p-3",children:"Order Number"}),(0,t.jsx)("th",{className:"p-3",children:"Customer"}),(0,t.jsx)("th",{className:"p-3",children:"Destination"}),(0,t.jsx)("th",{className:"p-3",children:"Total Amount"}),(0,t.jsx)("th",{className:"p-3",children:"Payment"}),(0,t.jsx)("th",{className:"p-3",children:"Status"}),L.map(e=>(0,t.jsx)("th",{className:`px-2 py-3 text-center whitespace-nowrap ${e.headerClass}`,children:e.label},e.value)),(0,t.jsx)("th",{className:"p-3 text-right",children:"Actions"})]})}),(0,t.jsx)("tbody",{className:"divide-y divide-gray-100",children:o.map(e=>{let a,r=!!B[e.id],i=Z.includes(e.id);return(0,t.jsxs)("tr",{className:`transition ${i?"bg-purple-50/50 hover:bg-purple-50/70":"hover:bg-gray-50/50"}`,children:[(0,t.jsx)("td",{className:"p-3 text-center",children:(0,t.jsx)("input",{type:"checkbox",checked:i,disabled:ea,onChange:()=>{var t;return t=e.id,void Q(e=>e.includes(t)?e.filter(e=>e!==t):[...e,t])},"aria-label":`Select order ${e.order_number}`,className:"w-4 h-4 rounded border-gray-300 text-[#36135d] accent-[#36135d] cursor-pointer disabled:opacity-50"})}),(0,t.jsx)("td",{className:"p-3 font-bold text-[#36135d] whitespace-nowrap",children:e.order_number}),(0,t.jsxs)("td",{className:"p-3",children:[(0,t.jsx)("div",{className:"font-semibold text-gray-900",children:e.customer_name}),(0,t.jsx)("div",{className:"text-[10px] text-gray-400",children:e.customer_phone})]}),(0,t.jsx)("td",{className:"p-3 text-gray-600",children:"pickup"===e.delivery_method?(0,t.jsx)("span",{className:"inline-block rounded-full bg-emerald-100 px-2 py-0.5 text-[10px] font-bold uppercase text-emerald-800 whitespace-nowrap",children:"Store Pickup"}):e.shipping_city}),(0,t.jsxs)("td",{className:"p-3 font-black text-gray-900 whitespace-nowrap",children:["Rs. ",Number(e.total).toLocaleString()]}),(0,t.jsxs)("td",{className:"p-3 font-semibold text-gray-600",children:[(0,t.jsx)("div",{className:"uppercase",children:e.payment_method}),(a=(0,y.N)(e.payment_status),(0,t.jsx)("span",{className:`inline-block mt-1 px-2 py-0.5 rounded-full text-[10px] font-bold border whitespace-nowrap ${a.badgeClass}`,children:a.label})),e.voucher_redemption_id&&(0,t.jsx)("span",{className:`inline-block mt-1 ml-1 px-1.5 py-0.5 rounded text-[9px] font-bold normal-case ${e.voucher_hold?.status==="released"?"bg-emerald-50 text-emerald-700 border border-emerald-200":"bg-purple-50 text-[#36135d] border border-purple-200"}`,children:e.voucher_hold?.status==="released"?"Voucher Reversed":"Thyāga Voucher"})]}),(0,t.jsx)("td",{className:"p-3",children:(0,t.jsxs)("div",{className:"flex items-center gap-1.5",children:[(0,t.jsx)("span",{className:`px-2 py-0.5 rounded-full text-[10px] font-black uppercase whitespace-nowrap ${"delivered"===e.order_status?"bg-emerald-100 text-emerald-800":"shipped"===e.order_status?"bg-blue-100 text-blue-800":"processing"===e.order_status?"bg-purple-100 text-purple-800":"cancelled"===e.order_status?"bg-red-100 text-red-800":"bg-amber-100 text-amber-800"}`,children:e.order_status}),r&&(0,t.jsx)(d.f,{className:"w-3 h-3 animate-spin text-[#36135d] shrink-0"})]})}),L.map(a=>{let i=e.order_status===a.value;return(0,t.jsx)("td",{className:"px-2 py-3 text-center",children:(0,t.jsx)("input",{type:"checkbox",checked:i,disabled:r,onChange:()=>eX(e,a.value),"aria-label":`Set order ${e.order_number} status to ${a.label}`,title:`Mark as ${a.label}`,className:`w-4 h-4 rounded border-gray-300 cursor-pointer disabled:opacity-50 disabled:cursor-wait ${a.accentClass}`})},a.value)}),(0,t.jsx)("td",{className:"p-3 text-right",children:(0,t.jsxs)("div",{className:"flex items-center justify-end gap-1.5",children:[(0,t.jsxs)("button",{onClick:()=>P({id:e.id,order_number:e.order_number}),className:"bg-purple-50 hover:bg-[#36135d] hover:text-white text-[#36135d] px-2.5 py-1.5 rounded-lg font-bold text-xs transition cursor-pointer flex items-center gap-1 border border-purple-200 whitespace-nowrap",title:"Generate Merchant Waybill",children:[(0,t.jsx)(p,{className:"w-3.5 h-3.5"}),(0,t.jsx)("span",{children:"Waybill"})]}),(()=>{let a=M(e);if(0===a.length)return null;let r=a.filter(e=>!!e.dispatch).length,i=r===a.length;return(0,t.jsxs)("button",{type:"button",onClick:()=>eU(e),className:`px-2.5 py-1.5 rounded-lg font-bold text-xs transition cursor-pointer flex items-center gap-1 border whitespace-nowrap ${i?"bg-emerald-50 hover:bg-emerald-700 hover:text-white text-emerald-700 border-emerald-200":"bg-indigo-50 hover:bg-indigo-700 hover:text-white text-indigo-700 border-indigo-200"}`,title:`Send separated waybill / order to merchant (${r} of ${a.length} sent)`,children:[(0,t.jsx)(c.f,{className:"w-3.5 h-3.5"}),(0,t.jsx)("span",{children:"Send Waybill"}),(0,t.jsxs)("span",{className:`px-1.5 py-0.5 rounded-full text-[9px] font-bold leading-none ${i?"bg-emerald-100 text-emerald-800":r>0?"bg-amber-100 text-amber-800":"bg-white/90 text-indigo-800"}`,children:[r,"/",a.length]})]})})(),"pickup"!==e.delivery_method&&(0,t.jsxs)("button",{type:"button",onClick:()=>q({id:e.id,order_number:e.order_number}),className:"bg-emerald-50 hover:bg-emerald-700 hover:text-white text-emerald-700 px-2.5 py-1.5 rounded-lg font-bold text-xs transition cursor-pointer flex items-center gap-1 border border-emerald-200 whitespace-nowrap",title:"Generate Customer Delivery Note",children:[(0,t.jsx)(n.f,{className:"w-3.5 h-3.5"}),(0,t.jsx)("span",{children:"Delivery Note"})]}),(0,t.jsxs)("button",{onClick:()=>{F(null),T(e),eu(!1),eg(""),ey(null),e$(e)},className:"bg-gray-100 hover:bg-gray-800 hover:text-white text-gray-700 px-2.5 py-1.5 rounded-lg font-bold text-xs transition cursor-pointer flex items-center gap-1",children:[(0,t.jsx)(s.f,{className:"w-3.5 h-3.5"}),(0,t.jsx)("span",{children:"Manage"})]}),ei&&(0,t.jsx)("button",{type:"button",onClick:()=>eM(e),className:"bg-rose-50 hover:bg-rose-600 hover:text-white text-rose-600 px-2 py-1.5 rounded-lg font-bold text-xs transition cursor-pointer flex items-center gap-1 border border-rose-200",title:"Delete order and restore product stock (Super Admin only)","aria-label":`Delete order ${e.order_number}`,children:(0,t.jsx)(h.f,{className:"w-3.5 h-3.5"})})]})})]},e.id)})})]})})}),x.last_page>1&&(0,t.jsxs)("div",{className:"bg-white p-3 rounded-xl border border-gray-100 flex items-center justify-between text-xs text-gray-600",children:[(0,t.jsxs)("span",{children:["Page ",x.current_page," of ",x.last_page," (",x.total," total orders)"]}),(0,t.jsxs)("div",{className:"flex gap-2",children:[(0,t.jsx)("button",{disabled:x.current_page<=1,onClick:()=>eY(x.current_page-1),className:"px-3 py-1 rounded border border-gray-200 disabled:opacity-40 hover:bg-gray-50 cursor-pointer",children:"Previous"}),(0,t.jsx)("button",{disabled:x.current_page>=x.last_page,onClick:()=>eY(x.current_page+1),className:"px-3 py-1 rounded border border-gray-200 disabled:opacity-40 hover:bg-gray-50 cursor-pointer",children:"Next"})]})]}),R&&(0,t.jsx)("div",{className:"fixed inset-0 z-50 overflow-y-auto bg-black/50 backdrop-blur-xs flex items-center justify-center p-4",children:(0,t.jsxs)("div",{className:"bg-white rounded-2xl max-w-lg w-full max-h-[92vh] overflow-y-auto p-6 shadow-2xl space-y-4",children:[(0,t.jsxs)("div",{className:"flex items-center justify-between border-b border-gray-100 pb-3",children:[(0,t.jsxs)("div",{children:[(0,t.jsxs)("h3",{className:"text-base font-black text-gray-900",children:["Order Details: ",R.order_number]}),(0,t.jsxs)("span",{className:"text-[11px] text-gray-400",children:["Placed on ",new Date(R.created_at).toLocaleString()]})]}),(0,t.jsx)("button",{onClick:()=>T(null),className:"text-gray-400 hover:text-gray-600",children:(0,t.jsx)(m.X,{className:"w-5 h-5"})})]}),(0,t.jsxs)("div",{className:"space-y-4 text-xs",children:[(0,t.jsxs)("div",{className:"bg-gray-50 p-3.5 rounded-xl space-y-1 text-gray-700",children:[(0,t.jsxs)("div",{children:[(0,t.jsx)("strong",{children:"Customer:"})," ",R.customer_name]}),(0,t.jsxs)("div",{children:[(0,t.jsx)("strong",{children:"Email:"})," ",R.customer_email]}),(0,t.jsxs)("div",{children:[(0,t.jsx)("strong",{children:"Phone:"})," ",R.customer_phone]}),(0,t.jsxs)("div",{children:[(0,t.jsx)("strong",{children:"pickup"===R.delivery_method?"Store Pickup at:":"Shipping Address:"})," ",R.shipping_address,", ",R.shipping_city]}),(0,t.jsxs)("div",{className:"flex items-center gap-2 pt-0.5",children:[(0,t.jsx)("strong",{children:"Payment:"}),(0,t.jsx)("span",{className:"uppercase font-semibold",children:R.payment_method}),(e=(0,y.N)(R.payment_status),(0,t.jsx)("span",{className:`inline-block px-2 py-0.5 rounded-full text-[10px] font-bold border ${e.badgeClass}`,children:e.label}))]}),R.notes&&(0,t.jsxs)("div",{children:[(0,t.jsx)("strong",{children:"Notes:"})," ",R.notes]})]}),(0,t.jsxs)("div",{children:[(0,t.jsxs)("h4",{className:"font-bold text-gray-900 uppercase text-[10px] tracking-wider mb-2",children:["Purchased Items (",R.items?.length||0,")"]}),(0,t.jsx)("div",{className:"space-y-2 max-h-40 overflow-y-auto pr-1",children:R.items?.map(e=>(0,t.jsxs)("div",{className:"flex justify-between items-center p-2 border border-gray-100 rounded-lg",children:[(0,t.jsxs)("div",{children:[(0,t.jsx)("div",{className:"font-bold text-gray-800",children:e.product_name}),(0,t.jsxs)("span",{className:"text-gray-400",children:["Qty: ",e.quantity," × Rs. ",Number(e.unit_price).toLocaleString()]})]}),(0,t.jsxs)("span",{className:"font-bold text-gray-900",children:["Rs. ",Number(e.total_price).toLocaleString()]})]},e.id||e.product_id))})]}),(0,t.jsxs)("div",{className:"pt-2 border-t border-gray-100 space-y-1 text-gray-600",children:[(0,t.jsxs)("div",{className:"flex justify-between",children:[(0,t.jsx)("span",{children:"Subtotal:"}),(0,t.jsxs)("span",{children:["Rs. ",Number(R.subtotal).toLocaleString()]})]}),Number(R.discount)>0&&(0,t.jsxs)("div",{className:"flex justify-between text-emerald-700 font-semibold",children:[(0,t.jsx)("span",{children:"Voucher Discount:"}),(0,t.jsxs)("span",{children:["- Rs. ",Number(R.discount).toLocaleString()]})]}),(0,t.jsxs)("div",{className:"flex justify-between",children:[(0,t.jsx)("span",{children:"pickup"===R.delivery_method?"Store Pickup:":"Delivery Fee:"}),(0,t.jsxs)("span",{children:["Rs. ",Number(R.shipping_fee).toLocaleString()]})]}),(0,t.jsxs)("div",{className:"flex justify-between text-sm font-black text-gray-900 pt-1 border-t border-gray-100",children:[(0,t.jsx)("span",{children:"Total Payable:"}),(0,t.jsxs)("span",{className:"text-[#36135d]",children:["Rs. ",Number(R.total).toLocaleString()]})]})]}),(0,t.jsxs)("div",{className:"pt-3 border-t border-gray-100 grid grid-cols-1 sm:grid-cols-2 gap-3",children:[(0,t.jsxs)("div",{children:[(0,t.jsx)("label",{className:"block font-bold text-gray-800 mb-1.5",children:"Update Order Fulfillment Status:"}),(0,t.jsxs)("div",{className:"flex items-center gap-2",children:[(0,t.jsxs)("select",{disabled:G,value:R.order_status,onChange:e=>eW(e.target.value),className:"flex-1 bg-purple-50 border border-purple-200 text-xs font-bold text-[#36135d] rounded-lg px-3 py-2 focus:outline-hidden",children:[(0,t.jsx)("option",{value:"pending",children:"Pending (Awaiting Confirmation)"}),(0,t.jsx)("option",{value:"processing",children:"Processing (Packing / Ready)"}),(0,t.jsx)("option",{value:"shipped",children:"Shipped (Handed to Courier)"}),(0,t.jsx)("option",{value:"delivered",children:"Delivered (Successfully Received)"}),(0,t.jsx)("option",{value:"cancelled",children:"Cancelled"})]}),G&&(0,t.jsx)(d.f,{className:"w-4 h-4 animate-spin text-[#36135d]"})]})]}),(0,t.jsxs)("div",{children:[(0,t.jsx)("label",{className:"block font-bold text-gray-800 mb-1.5",children:"Update Payment Status:"}),(0,t.jsxs)("div",{className:"flex items-center gap-2",children:[(0,t.jsx)("select",{disabled:K,value:R.payment_status||"pending",onChange:e=>eK(e.target.value),className:"flex-1 bg-gray-50 border border-gray-200 text-xs font-bold text-gray-800 rounded-lg px-3 py-2 focus:outline-hidden",children:y.Z.map(e=>(0,t.jsx)("option",{value:e.value,children:e.label},e.value))}),K&&(0,t.jsx)(d.f,{className:"w-4 h-4 animate-spin text-[#36135d]"})]})]})]}),R.voucher_redemption_id&&(0,t.jsx)("div",{className:"pt-3 border-t border-gray-100",children:(0,t.jsxs)("div",{className:`rounded-xl border p-3.5 space-y-2.5 ${R.voucher_hold?.status==="released"?"bg-emerald-50/70 border-emerald-200":"bg-purple-50/60 border-purple-200"}`,children:[(0,t.jsxs)("div",{className:"flex items-start justify-between gap-2",children:[(0,t.jsxs)("div",{className:"min-w-0",children:[(0,t.jsxs)("div",{className:"flex items-center gap-1.5 font-bold text-gray-900",children:[(0,t.jsx)(g.f,{className:"w-3.5 h-3.5 text-[#36135d]"}),(0,t.jsx)("span",{children:"Thyāga Voucher Redemption"}),R.voucher_hold?.status==="released"?(0,t.jsxs)("span",{className:"inline-flex items-center gap-1 text-[10px] font-bold bg-emerald-100 text-emerald-800 px-2 py-0.5 rounded-full",children:[(0,t.jsx)(i.f,{className:"w-3 h-3"}),"Reversed"]}):(0,t.jsx)("span",{className:"text-[10px] font-bold bg-purple-100 text-[#36135d] px-2 py-0.5 rounded-full",children:"Active / Used"})]}),(0,t.jsxs)("div",{className:"text-[11px] text-gray-600 mt-1 space-y-0.5",children:[(0,t.jsxs)("div",{children:["Code: ",(0,t.jsx)("span",{className:"font-mono font-bold text-gray-900",children:R.voucher_code||R.voucher_hold?.voucher_code||"THYAGA-VOUCHER"}),R.voucher_owner_name&&(0,t.jsxs)("span",{className:"text-gray-500",children:[" • ",R.voucher_owner_name]})]}),(0,t.jsxs)("div",{children:["Redemption ID: ",(0,t.jsx)("span",{className:"font-mono text-gray-800",children:R.voucher_redemption_id})]}),(0,t.jsxs)("div",{children:["Redeemed Amount: ",(0,t.jsxs)("strong",{className:"text-[#36135d]",children:["Rs. ",Number(R.voucher_hold?.amount??R.discount).toLocaleString()]}),R.voucher_hold?.released_at&&(0,t.jsxs)("span",{className:"text-emerald-700 ml-2",children:["(Released ",new Date(R.voucher_hold.released_at).toLocaleString(),")"]})]})]})]}),$(R)&&!eh&&(0,t.jsxs)("button",{type:"button",onClick:()=>{ey(null),eu(!0)},className:"shrink-0 bg-white hover:bg-rose-600 hover:text-white text-rose-700 border border-rose-200 px-3 py-1.5 rounded-lg font-bold text-[11px] transition cursor-pointer flex items-center gap-1.5 shadow-2xs",children:[(0,t.jsx)(b.f,{className:"w-3.5 h-3.5"}),(0,t.jsx)("span",{children:"Reverse Voucher"})]})]}),eh&&$(R)&&(0,t.jsxs)("div",{className:"pt-2 border-t border-purple-200/70 space-y-2",children:[(0,t.jsx)("input",{type:"text",value:eb,onChange:e=>eg(e.target.value),placeholder:"Reason for reversal (optional, e.g. customer requested refund)",disabled:ec,className:"w-full px-3 py-1.5 text-[11px] bg-white border border-gray-200 rounded-lg focus:outline-none focus:border-[#36135d]"}),(0,t.jsxs)("div",{className:"flex items-center justify-end gap-2",children:[(0,t.jsx)("button",{type:"button",disabled:ec,onClick:()=>{eu(!1),eg(""),ey(null)},className:"px-3 py-1.5 rounded-lg border border-gray-200 bg-white text-gray-600 font-bold text-[11px] hover:bg-gray-50 cursor-pointer disabled:opacity-50",children:"Cancel"}),(0,t.jsxs)("button",{type:"button",disabled:ec,onClick:()=>eZ(R),className:"bg-rose-600 hover:bg-rose-700 disabled:opacity-60 text-white px-3.5 py-1.5 rounded-lg font-bold text-[11px] transition cursor-pointer flex items-center gap-1.5",children:[ec?(0,t.jsx)(d.f,{className:"w-3.5 h-3.5 animate-spin"}):(0,t.jsx)(b.f,{className:"w-3.5 h-3.5"}),(0,t.jsx)("span",{children:ec?"Reversing...":"Confirm Reverse Voucher"})]})]})]}),ef&&(0,t.jsx)("div",{className:"text-[11px] font-semibold text-red-700 bg-red-50 border border-red-200 rounded-lg px-3 py-2",children:ef})]})}),"pickup"!==R.delivery_method&&(0,t.jsxs)("div",{className:"pt-3 border-t border-gray-100 flex items-center justify-between gap-3",children:[(0,t.jsxs)("div",{children:[(0,t.jsx)("h4",{className:"font-bold text-gray-900 uppercase text-[10px] tracking-wider",children:"Customer Delivery Note"}),(0,t.jsx)("p",{className:"text-[11px] text-gray-400",children:"Printable dispatch slip with recipient address & COD summary"})]}),(0,t.jsxs)("button",{type:"button",onClick:()=>q({id:R.id,order_number:R.order_number}),className:"shrink-0 bg-emerald-50 hover:bg-emerald-700 hover:text-white text-emerald-700 px-3 py-1.5 rounded-lg font-bold transition cursor-pointer flex items-center gap-1 border border-emerald-200",children:[(0,t.jsx)(n.f,{className:"w-3.5 h-3.5"}),(0,t.jsx)("span",{children:"Delivery Note"})]})]}),(0,t.jsx)("div",{className:"pt-3 border-t border-gray-100",children:(0,t.jsx)(H,{order:R,groups:eL,selectedMerchantKeys:e_,merchantEmails:eS,sendingMerchants:eC,dispatchError:eT,dispatchFeedback:eR,onToggleMerchant:eq,onChangeEmail:(e,t)=>{eE(null),ez(a=>({...a,[e]:t}))},onOpenWaybill:e=>P({id:R.id,order_number:R.order_number,merchantId:e}),onSend:()=>eV(R)})}),ei&&(0,t.jsxs)("div",{className:"pt-3 border-t border-gray-100 flex items-center justify-between gap-3",children:[(0,t.jsx)("span",{className:"text-[11px] text-gray-400",children:"Super Admin: Permanently remove order & restore stock"}),(0,t.jsxs)("button",{type:"button",onClick:()=>eM(R),className:"shrink-0 bg-rose-50 hover:bg-rose-600 hover:text-white text-rose-700 px-3 py-1.5 rounded-lg font-bold transition cursor-pointer flex items-center gap-1.5 border border-rose-200",children:[(0,t.jsx)(h.f,{className:"w-3.5 h-3.5"}),(0,t.jsx)("span",{children:"Delete Order"})]})]})]})]})}),E&&(0,t.jsx)("div",{className:"fixed inset-0 z-50 overflow-y-auto bg-black/50 backdrop-blur-xs flex items-center justify-center p-4",children:(0,t.jsxs)("div",{className:"bg-white rounded-2xl max-w-lg w-full max-h-[92vh] overflow-y-auto p-6 shadow-2xl space-y-4",children:[(0,t.jsxs)("div",{className:"flex items-center justify-between border-b border-gray-100 pb-3",children:[(0,t.jsxs)("div",{children:[(0,t.jsxs)("h3",{className:"text-base font-black text-gray-900",children:["Send Waybill to Merchant: ",E.order_number]}),(0,t.jsxs)("span",{className:"text-[11px] text-gray-400",children:[E.customer_name," • ",new Date(E.created_at).toLocaleString()]})]}),(0,t.jsx)("button",{type:"button",onClick:()=>F(null),className:"text-gray-400 hover:text-gray-600 cursor-pointer",children:(0,t.jsx)(m.X,{className:"w-5 h-5"})})]}),(0,t.jsx)(H,{order:E,groups:M(E),selectedMerchantKeys:e_,merchantEmails:eS,sendingMerchants:eC,dispatchError:eT,dispatchFeedback:eR,onToggleMerchant:eq,onChangeEmail:(e,t)=>{eE(null),ez(a=>({...a,[e]:t}))},onOpenWaybill:e=>P({id:E.id,order_number:E.order_number,merchantId:e}),onSend:()=>eV(E)})]})}),V&&(0,t.jsx)(j,{onClose:()=>Y(!1),onSaved:e=>{Y(!1),eG(e)}})]}),D&&(0,t.jsx)(O,{orderId:D.id,orderNumber:D.order_number,initialMerchantId:D.merchantId,onOpenSend:()=>{let e=o.find(e=>e.id===D.id)||(R?.id===D.id?R:null)||(E?.id===D.id?E:null);P(null),e&&eU(e)},onClose:()=>P(null)}),U&&(0,t.jsx)(I,{orderId:U.id,orderNumber:U.order_number,onClose:()=>q(null)}),em&&(0,t.jsx)("div",{className:"fixed inset-0 z-[60] overflow-y-auto bg-black/55 backdrop-blur-xs flex items-center justify-center p-4",children:(0,t.jsxs)("div",{className:"bg-white rounded-2xl max-w-md w-full p-6 shadow-2xl space-y-4",children:[(0,t.jsxs)("div",{className:"flex items-start gap-3",children:[(0,t.jsx)("div",{className:"w-10 h-10 rounded-xl bg-rose-100 text-rose-600 flex items-center justify-center shrink-0",children:(0,t.jsx)(u.f,{className:"w-5 h-5"})}),(0,t.jsxs)("div",{className:"min-w-0 flex-1",children:[(0,t.jsxs)("h3",{className:"text-base font-black text-gray-900",children:["Delete Order #",em.order_number,"?"]}),(0,t.jsxs)("p",{className:"text-xs text-gray-500 mt-0.5",children:["Customer: ",em.customer_name," • Rs. ",Number(em.total).toLocaleString()]})]}),(0,t.jsx)("button",{type:"button",disabled:es,onClick:()=>ed(null),className:"text-gray-400 hover:text-gray-600 cursor-pointer disabled:opacity-40",children:(0,t.jsx)(m.X,{className:"w-5 h-5"})})]}),(0,t.jsxs)("div",{className:"bg-amber-50 border border-amber-200 rounded-xl p-3 text-xs text-amber-900 leading-relaxed",children:[(0,t.jsx)("strong",{children:"Stock will be restored:"})," ","All ordered item quantities (",em.items?.reduce((e,t)=>e+Number(t.quantity||0),0)||0," ","unit(s)) will be added back to their product stock automatically. This cannot be undone."]}),$(em)&&(0,t.jsxs)("label",{className:"flex items-start gap-2.5 p-3 rounded-xl border border-purple-200 bg-purple-50/70 text-xs text-gray-800 cursor-pointer",children:[(0,t.jsx)("input",{type:"checkbox",checked:el,disabled:es,onChange:e=>ep(e.target.checked),className:"mt-0.5 w-4 h-4 rounded border-gray-300 text-[#36135d] accent-[#36135d] cursor-pointer shrink-0"}),(0,t.jsxs)("span",{children:[(0,t.jsx)("strong",{className:"text-[#36135d]",children:"Reverse Thyāga voucher redemption"})," ","(Rs. ",Number(em.voucher_hold?.amount??em.discount).toLocaleString()," •"," ",(0,t.jsx)("span",{className:"font-mono",children:em.voucher_redemption_id}),") so the customer gets the voucher balance back."]})]}),(0,t.jsxs)("div",{className:"flex items-center justify-end gap-2 pt-1",children:[(0,t.jsx)("button",{type:"button",disabled:es,onClick:()=>ed(null),className:"px-4 py-2 rounded-lg border border-gray-200 text-xs font-bold text-gray-700 hover:bg-gray-50 transition cursor-pointer disabled:opacity-50",children:"Cancel"}),(0,t.jsxs)("button",{type:"button",disabled:es,onClick:e0,className:"bg-rose-600 hover:bg-rose-700 disabled:opacity-60 text-white px-4 py-2 rounded-lg text-xs font-bold transition cursor-pointer disabled:cursor-not-allowed flex items-center gap-1.5 shadow-sm",children:[es?(0,t.jsx)(d.f,{className:"w-3.5 h-3.5 animate-spin"}):(0,t.jsx)(h.f,{className:"w-3.5 h-3.5"}),(0,t.jsx)("span",{children:es?"Deleting...":"Delete & Restore Stock"})]})]})]})}),ew&&(0,t.jsx)("div",{className:"fixed inset-0 z-[60] overflow-y-auto bg-black/55 backdrop-blur-xs flex items-center justify-center p-4",children:(0,t.jsxs)("div",{className:"bg-white rounded-2xl max-w-md w-full p-6 shadow-2xl space-y-4",children:[(0,t.jsxs)("div",{className:"flex items-start gap-3",children:[(0,t.jsx)("div",{className:"w-10 h-10 rounded-xl bg-purple-100 text-[#36135d] flex items-center justify-center shrink-0",children:(0,t.jsx)(b.f,{className:"w-5 h-5"})}),(0,t.jsxs)("div",{className:"min-w-0 flex-1",children:[(0,t.jsx)("h3",{className:"text-base font-black text-gray-900",children:"Reverse Voucher on Cancel?"}),(0,t.jsxs)("p",{className:"text-xs text-gray-500 mt-0.5",children:["Order #",ew.order_number," used a Thyāga voucher (Rs."," ",Number(ew.voucher_hold?.amount??ew.discount).toLocaleString(),")."]})]}),(0,t.jsx)("button",{type:"button",disabled:ev,onClick:()=>ej(null),className:"text-gray-400 hover:text-gray-600 cursor-pointer disabled:opacity-40",children:(0,t.jsx)(m.X,{className:"w-5 h-5"})})]}),(0,t.jsxs)("div",{className:"bg-purple-50 border border-purple-200 rounded-xl p-3 text-xs text-gray-800 space-y-1",children:[(0,t.jsxs)("div",{children:[(0,t.jsx)("strong",{children:"Voucher Code:"})," ",(0,t.jsx)("span",{className:"font-mono",children:ew.voucher_code||"THYAGA-VOUCHER"})]}),(0,t.jsxs)("div",{children:[(0,t.jsx)("strong",{children:"Redemption ID:"})," ",(0,t.jsx)("span",{className:"font-mono",children:ew.voucher_redemption_id})]})]}),(0,t.jsxs)("div",{className:"flex flex-col sm:flex-row sm:justify-end gap-2 pt-1",children:[(0,t.jsx)("button",{type:"button",disabled:ev,onClick:()=>ej(null),className:"px-3.5 py-2 rounded-lg border border-gray-200 text-xs font-bold text-gray-700 hover:bg-gray-50 transition cursor-pointer disabled:opacity-50",children:"Back"}),(0,t.jsx)("button",{type:"button",disabled:ev,onClick:()=>eQ(!1),className:"px-3.5 py-2 rounded-lg border border-amber-300 bg-amber-50 hover:bg-amber-100 text-amber-800 text-xs font-bold transition cursor-pointer disabled:opacity-50",children:"Cancel Order Only"}),(0,t.jsxs)("button",{type:"button",disabled:ev,onClick:()=>eQ(!0),className:"bg-[#36135d] hover:bg-[#4c1c82] disabled:opacity-60 text-white px-4 py-2 rounded-lg text-xs font-bold transition cursor-pointer disabled:cursor-not-allowed flex items-center justify-center gap-1.5 shadow-sm",children:[ev?(0,t.jsx)(d.f,{className:"w-3.5 h-3.5 animate-spin"}):(0,t.jsx)(b.f,{className:"w-3.5 h-3.5"}),(0,t.jsx)("span",{children:"Cancel & Reverse Voucher"})]})]})]})})]})}],84690)}]);