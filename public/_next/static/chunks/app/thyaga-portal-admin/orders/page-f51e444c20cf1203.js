(self.webpackChunk_N_E=self.webpackChunk_N_E||[]).push([[3020],{1351:(t,e,a)=>{Promise.resolve().then(a.bind(a,39953))},39953:(t,e,a)=>{"use strict";a.r(e),a.d(e,{default:()=>R});var r=a(95155),i=a(12115),n=a(64962),m=a(9005),d=a(65377),s=a(92571),o=a(36483),l=a(9383),p=a(13488),c=a(25182),x=a(25879),b=a(11012),h=a(75796),g=a(60668);let u="w-full px-3 py-2 border border-gray-300 rounded-lg text-xs focus:outline-hidden focus:border-[#36135d] bg-white";function y({onClose:t,onSaved:e}){let[a,n]=(0,i.useState)(null),[d,o]=(0,i.useState)(!1),[l,p]=(0,i.useState)(""),[c,x]=(0,i.useState)("1"),[b,h]=(0,i.useState)("1"),[w,j]=(0,i.useState)(!1),[f,N]=(0,i.useState)(null);(0,i.useEffect)(()=>{let t=!1;return g.F.getAdminOrderNumbers(localStorage.getItem("thyaga_admin_token")||"").then(e=>{t||(n(e.data),o(e.data.enabled),p(e.data.prefix),x(String(e.data.digits)),h(String(e.data.next_number)))}).catch(e=>{t||N(e instanceof Error?e.message:"Could not load the settings")}),()=>{t=!0}},[]);let v=async t=>{if(t.preventDefault(),a){j(!0),N(null);try{let t=Number(b),r=await g.F.updateAdminOrderNumbers(localStorage.getItem("thyaga_admin_token")||"",{enabled:d,prefix:l.trim(),digits:Number(c),...t!==a.next_number?{next_number:t}:{}});e(r.message)}catch(t){N(t instanceof Error?t.message:"Could not save the settings"),j(!1)}}},k=t=>`${l.trim().toUpperCase()}${String((Number(b)||1)+t).padStart(Number(c)||1,"0")}`;return(0,r.jsx)("div",{className:"fixed inset-0 z-50 bg-black/50 flex items-center justify-center p-4",children:(0,r.jsxs)("form",{onSubmit:v,role:"dialog","aria-modal":"true","aria-labelledby":"order-number-title",className:"bg-white rounded-2xl max-w-md w-full p-6 shadow-2xl space-y-4 text-xs",children:[(0,r.jsxs)("div",{className:"flex items-center justify-between",children:[(0,r.jsx)("h2",{id:"order-number-title",className:"text-base font-black text-gray-900",children:"Order numbers"}),(0,r.jsx)("button",{type:"button",onClick:t,"aria-label":"Close",className:"text-gray-400 hover:text-gray-600 cursor-pointer",children:(0,r.jsx)(m.A,{className:"w-5 h-5"})})]}),f&&(0,r.jsx)("div",{role:"alert",className:"bg-red-50 border border-red-200 text-red-700 p-3 rounded-xl font-semibold",children:f}),a?(0,r.jsxs)(r.Fragment,{children:[(0,r.jsxs)("label",{className:"flex items-center gap-2 font-bold text-gray-800 cursor-pointer",children:[(0,r.jsx)("input",{type:"checkbox",checked:d,onChange:t=>o(t.target.checked),className:"w-4 h-4 accent-[#36135d]"}),"Number new orders in sequence"]}),(0,r.jsxs)("fieldset",{disabled:!d,className:"space-y-3 disabled:opacity-50",children:[(0,r.jsxs)("div",{children:[(0,r.jsx)("label",{htmlFor:"order-next-number",className:"block font-semibold text-gray-700 mb-1",children:"Next order number"}),(0,r.jsx)("input",{id:"order-next-number",type:"number",required:!0,min:"1",max:"999999999",step:"1",value:b,onChange:t=>h(t.target.value),className:u})]}),(0,r.jsxs)("div",{className:"grid grid-cols-2 gap-3",children:[(0,r.jsxs)("div",{children:[(0,r.jsx)("label",{htmlFor:"order-prefix",className:"block font-semibold text-gray-700 mb-1",children:"Prefix (optional)"}),(0,r.jsx)("input",{id:"order-prefix",type:"text",maxLength:15,pattern:"[A-Za-z0-9\\-]*",title:"Letters, numbers and dashes",placeholder:"THY-",value:l,onChange:t=>p(t.target.value),className:`${u} uppercase placeholder:normal-case`})]}),(0,r.jsxs)("div",{children:[(0,r.jsx)("label",{htmlFor:"order-digits",className:"block font-semibold text-gray-700 mb-1",children:"Minimum digits"}),(0,r.jsx)("input",{id:"order-digits",type:"number",required:!0,min:"1",max:"10",step:"1",value:c,onChange:t=>x(t.target.value),className:u})]})]})]}),(0,r.jsxs)("p",{className:"bg-purple-50 border border-purple-100 rounded-xl p-3 text-gray-700",children:[d?(0,r.jsxs)(r.Fragment,{children:["New orders will be ",(0,r.jsx)("strong",{className:"font-mono",children:k(0)}),", ",(0,r.jsx)("strong",{className:"font-mono",children:k(1)}),", ",(0,r.jsx)("strong",{className:"font-mono",children:k(2)}),"…"]}):"Off: new orders get a random number such as THY-20261203-AB12CD34EF.",(0,r.jsx)("span",{className:"block mt-1 text-gray-500",children:"Existing orders keep their numbers."})]}),(0,r.jsxs)("div",{className:"flex justify-end gap-2",children:[(0,r.jsx)("button",{type:"button",onClick:t,className:"px-4 py-2 rounded-lg border border-gray-200 font-bold text-gray-600 cursor-pointer",children:"Cancel"}),(0,r.jsxs)("button",{type:"submit",disabled:w,className:"px-4 py-2 rounded-lg bg-[#36135d] hover:bg-[#4d1c83] text-white font-bold flex items-center gap-1.5 cursor-pointer disabled:opacity-50",children:[w&&(0,r.jsx)(s.A,{className:"w-3.5 h-3.5 animate-spin"})," Save"]})]})]}):!f&&(0,r.jsxs)("div",{className:"py-10 flex items-center justify-center gap-2 text-gray-400",children:[(0,r.jsx)(s.A,{className:"w-4 h-4 animate-spin"})," Loading..."]})]})})}var w=a(39092),j=a.n(w),f=a(22350),N=a(3565),v=a(19707),k=a(1275),A=a(44539),z=a(67033),_=a(16369);function S({orderId:t,orderNumber:e,initialMerchantId:a,onOpenSend:n,onClose:d}){let[o,p]=(0,i.useState)(!0),[c,x]=(0,i.useState)(null),[b,h]=(0,i.useState)([]),[u,y]=(0,i.useState)(0),[w,C]=(0,i.useState)(!1),[E,D]=(0,i.useState)("Within 24 hours"),[O,F]=(0,i.useState)("THYAGA OFFICE"),[T,R]=(0,i.useState)("JOY- 0710982629"),[L,$]=(0,i.useState)("No.2 Sulaiman Terrace, Colombo 5"),[P,I]=(0,i.useState)("");(0,i.useEffect)(()=>{(async()=>{let e=localStorage.getItem("thyaga_admin_token")||"";if(!e){x("Admin session expired. Please log in again."),p(!1);return}p(!0);try{let r=await g.F.getAdminOrderWaybills(e,t);if(r.success&&r.data){let t=r.data.waybills||[];h(t),void 0!==a&&y(Math.max(0,t.findIndex(t=>t.merchant.id===a))),r.data.waybills?.[0]&&(D(r.data.waybills[0].delivery_date||"Within 24 hours"),F(r.data.waybills[0].delivery_address||"THYAGA OFFICE"),R(r.data.waybills[0].dispatch_contact||"JOY- 0710982629"),$(r.data.waybills[0].store_address||"No.2 Sulaiman Terrace, Colombo 5")),r.data.order?.shipping_address&&I(`${r.data.order.shipping_address}, ${r.data.order.shipping_city||""}`.trim())}else x("Failed to generate waybills for this order.")}catch(t){x(t instanceof Error?t.message:"Failed to load waybills")}finally{p(!1)}})()},[t,a]);let M=async()=>{let e=window.open("","_blank");try{let a=w?null:b[u]?.merchant.id??0,r=await g.F.getAdminWaybillPrintPage(localStorage.getItem("thyaga_admin_token")||"",t,a,{delivery_date:E,delivery_address:O,dispatch_contact:T,store_address:L}),i=URL.createObjectURL(r);e&&(e.location.href=i),setTimeout(()=>URL.revokeObjectURL(i),6e4)}catch(t){e?.close(),x(t instanceof Error?t.message:"Could not open the printable waybill.")}},U=(0,i.useMemo)(()=>{if(w)return b;let t=b[u];return t?[t]:[]},[b,u,w]);return(0,r.jsxs)("div",{className:"jsx-30bec0addd633955 fixed inset-0 z-50 overflow-y-auto bg-black/60 backdrop-blur-xs flex items-center justify-center p-2 sm:p-4 waybill-modal-backdrop",children:[(0,r.jsxs)("div",{className:"jsx-30bec0addd633955 bg-gray-100 rounded-2xl max-w-4xl w-full max-h-[95vh] flex flex-col shadow-2xl overflow-hidden border border-gray-300 waybill-modal-shell",children:[(0,r.jsxs)("div",{className:"jsx-30bec0addd633955 no-print bg-white px-5 py-4 border-b border-gray-200 flex flex-wrap items-center justify-between gap-3",children:[(0,r.jsxs)("div",{className:"jsx-30bec0addd633955 flex items-center gap-2.5",children:[(0,r.jsx)("div",{className:"jsx-30bec0addd633955 w-8 h-8 rounded-xl bg-purple-100 text-[#36135d] flex items-center justify-center font-bold",children:(0,r.jsx)(f.A,{className:"w-4 h-4"})}),(0,r.jsxs)("div",{className:"jsx-30bec0addd633955",children:[(0,r.jsxs)("h2",{className:"jsx-30bec0addd633955 text-sm sm:text-base font-black text-gray-900 flex items-center gap-2",children:[(0,r.jsx)("span",{className:"jsx-30bec0addd633955",children:"Merchant Waybill Generator"}),(0,r.jsxs)("span",{className:"jsx-30bec0addd633955 text-xs bg-purple-100 text-[#36135d] px-2 py-0.5 rounded-full font-bold",children:["Order #",e]})]}),(0,r.jsx)("p",{className:"jsx-30bec0addd633955 text-[11px] text-gray-500",children:"Generate separate order collection forms for partner merchants"})]})]}),(0,r.jsxs)("div",{className:"jsx-30bec0addd633955 flex items-center gap-2",children:[n&&(0,r.jsxs)("button",{type:"button",onClick:n,disabled:o||0===b.length,className:"jsx-30bec0addd633955 bg-indigo-50 hover:bg-indigo-600 hover:text-white text-indigo-700 border border-indigo-200 px-3.5 py-2 rounded-xl text-xs font-bold transition flex items-center gap-1.5 disabled:opacity-40 cursor-pointer",children:[(0,r.jsx)(l.A,{className:"w-3.5 h-3.5"}),(0,r.jsx)("span",{className:"jsx-30bec0addd633955",children:"Send Waybill"})]}),(0,r.jsxs)("button",{onClick:()=>{window.print()},disabled:o||0===b.length,className:"jsx-30bec0addd633955 bg-[#36135d] hover:bg-[#4d1c83] text-white px-4 py-2 rounded-xl text-xs font-bold transition flex items-center gap-1.5 shadow-sm disabled:opacity-40 cursor-pointer",children:[(0,r.jsx)(N.A,{className:"w-3.5 h-3.5"}),(0,r.jsx)("span",{className:"jsx-30bec0addd633955",children:w?`Print All (${b.length})`:"Print Waybill"})]}),(0,r.jsx)("button",{onClick:d,className:"jsx-30bec0addd633955 text-gray-400 hover:text-gray-600 p-1.5 rounded-lg hover:bg-gray-100 transition",children:(0,r.jsx)(m.A,{className:"w-5 h-5"})})]})]}),!o&&b.length>0&&(0,r.jsxs)("div",{className:"jsx-30bec0addd633955 no-print bg-gray-50 px-5 py-2.5 border-b border-gray-200 flex flex-wrap items-center justify-between gap-2 text-xs",children:[(0,r.jsxs)("div",{className:"jsx-30bec0addd633955 flex items-center gap-1.5 flex-wrap",children:[(0,r.jsx)("span",{className:"jsx-30bec0addd633955 text-[11px] font-bold text-gray-500 uppercase mr-1",children:"Merchants:"}),b.map((t,e)=>{let a=!w&&u===e;return(0,r.jsxs)("button",{onClick:()=>{C(!1),y(e)},className:`jsx-30bec0addd633955 px-3 py-1.5 rounded-lg font-bold text-xs transition cursor-pointer flex items-center gap-1.5 ${a?"bg-[#36135d] text-white shadow-xs":"bg-white border border-gray-200 text-gray-700 hover:border-purple-300"}`,children:[(0,r.jsx)("span",{className:"jsx-30bec0addd633955",children:t.merchant.name}),(0,r.jsxs)("span",{className:`jsx-30bec0addd633955 text-[10px] px-1.5 py-0.2 rounded-full ${a?"bg-white/20 text-white":"bg-gray-100 text-gray-600"}`,children:[t.items.length," ",1===t.items.length?"item":"items"]})]},t.merchant.code||e)}),b.length>1&&(0,r.jsxs)("button",{onClick:()=>C(!0),className:`jsx-30bec0addd633955 px-3 py-1.5 rounded-lg font-bold text-xs transition cursor-pointer flex items-center gap-1 ${w?"bg-[#36135d] text-white shadow-xs":"bg-white border border-gray-200 text-gray-700 hover:border-purple-300"}`,children:[(0,r.jsx)(v.A,{className:"w-3 h-3"}),(0,r.jsxs)("span",{className:"jsx-30bec0addd633955",children:["All Merchants (",b.length,")"]})]})]}),(0,r.jsxs)("button",{type:"button",onClick:M,className:"jsx-30bec0addd633955 text-[#6d28d9] hover:text-[#5b21b6] font-bold text-[11px] flex items-center gap-1 ml-auto cursor-pointer",children:[(0,r.jsx)("span",{className:"jsx-30bec0addd633955",children:"Open in new tab"}),(0,r.jsx)(k.A,{className:"w-3 h-3"})]})]}),!o&&b.length>0&&(0,r.jsxs)("div",{className:"jsx-30bec0addd633955 no-print bg-purple-50/70 border-b border-purple-100 px-5 py-2.5 grid grid-cols-1 sm:grid-cols-3 gap-2.5 text-[11px]",children:[(0,r.jsxs)("div",{className:"jsx-30bec0addd633955",children:[(0,r.jsxs)("label",{className:"jsx-30bec0addd633955 block font-bold text-gray-700 mb-0.5 flex items-center gap-1",children:[(0,r.jsx)(A.A,{className:"w-3 h-3 text-[#36135d]"}),(0,r.jsx)("span",{className:"jsx-30bec0addd633955",children:"Delivery Date"})]}),(0,r.jsx)("div",{className:"jsx-30bec0addd633955 flex gap-1",children:(0,r.jsx)("input",{type:"text",value:E,onChange:t=>D(t.target.value),className:"jsx-30bec0addd633955 w-full bg-white border border-gray-300 rounded px-2 py-1 text-xs font-semibold focus:outline-hidden focus:border-[#36135d]"})})]}),(0,r.jsxs)("div",{className:"jsx-30bec0addd633955",children:[(0,r.jsxs)("label",{className:"jsx-30bec0addd633955 block font-bold text-gray-700 mb-0.5 flex items-center gap-1",children:[(0,r.jsx)(z.A,{className:"w-3 h-3 text-[#36135d]"}),(0,r.jsx)("span",{className:"jsx-30bec0addd633955",children:"Delivery Address"})]}),(0,r.jsxs)("div",{className:"jsx-30bec0addd633955 flex gap-1",children:[(0,r.jsx)("input",{type:"text",value:O,onChange:t=>F(t.target.value),className:"jsx-30bec0addd633955 w-full bg-white border border-gray-300 rounded px-2 py-1 text-xs font-semibold focus:outline-hidden focus:border-[#36135d]"}),P&&(0,r.jsx)("button",{type:"button",title:"Switch between THYAGA OFFICE and Customer Address",onClick:()=>F("THYAGA OFFICE"===O?P:"THYAGA OFFICE"),className:"jsx-30bec0addd633955 shrink-0 bg-white hover:bg-purple-100 text-purple-700 border border-purple-300 rounded px-1.5 py-1 text-[10px] font-bold",children:"Swap"})]})]}),(0,r.jsxs)("div",{className:"jsx-30bec0addd633955",children:[(0,r.jsxs)("label",{className:"jsx-30bec0addd633955 block font-bold text-gray-700 mb-0.5 flex items-center gap-1",children:[(0,r.jsx)(_.A,{className:"w-3 h-3 text-[#36135d]"}),(0,r.jsx)("span",{className:"jsx-30bec0addd633955",children:"Dispatch Contact"})]}),(0,r.jsx)("input",{type:"text",value:T,onChange:t=>R(t.target.value),className:"jsx-30bec0addd633955 w-full bg-white border border-gray-300 rounded px-2 py-1 text-xs font-semibold focus:outline-hidden focus:border-[#36135d]"})]})]}),(0,r.jsx)("div",{className:"jsx-30bec0addd633955 flex-1 overflow-y-auto p-4 sm:p-6 bg-gray-200/60 printable-waybill-content",children:o?(0,r.jsxs)("div",{className:"jsx-30bec0addd633955 p-16 flex flex-col items-center justify-center text-gray-400",children:[(0,r.jsx)(s.A,{className:"w-8 h-8 animate-spin text-[#36135d] mb-2"}),(0,r.jsx)("span",{className:"jsx-30bec0addd633955 text-xs font-semibold",children:"Generating merchant waybills..."})]}):c?(0,r.jsx)("div",{className:"jsx-30bec0addd633955 bg-red-50 border border-red-200 text-red-700 p-4 rounded-xl text-xs font-semibold text-center",children:c}):0===b.length?(0,r.jsx)("div",{className:"jsx-30bec0addd633955 p-16 text-center text-xs text-gray-400",children:"No items or merchants found for this order."}):(0,r.jsx)("div",{className:"jsx-30bec0addd633955 space-y-6",children:U.map((t,e)=>{let a=Math.max(2,10-t.items.length);return(0,r.jsxs)("div",{style:{minHeight:"900px"},className:"jsx-30bec0addd633955 waybill-paper-sheet bg-white max-w-[760px] mx-auto p-8 sm:p-12 rounded-sm shadow-md border border-gray-300 text-black font-mono select-text",children:[(0,r.jsxs)("div",{className:"jsx-30bec0addd633955 text-center mb-2",children:[(0,r.jsx)("div",{className:"jsx-30bec0addd633955 flex justify-center mb-1",children:(0,r.jsx)("img",{src:"/thyaga/logo.png",alt:"Thyaga Mall",onError:t=>{t.target.src="/logo.png"},className:"jsx-30bec0addd633955 h-12 w-auto object-contain mx-auto"})}),(0,r.jsx)("h1",{className:"jsx-30bec0addd633955 font-serif text-lg sm:text-xl font-bold tracking-[0.35em] text-gray-900 uppercase my-2",children:"O R D E R \xa0 F O R M"})]}),(0,r.jsx)("div",{className:"jsx-30bec0addd633955 border-b-2 border-black mb-4"}),(0,r.jsxs)("div",{className:"jsx-30bec0addd633955 grid grid-cols-2 gap-4 text-xs font-bold uppercase mb-4 leading-relaxed tracking-tight",children:[(0,r.jsxs)("div",{className:"jsx-30bec0addd633955 space-y-1",children:[(0,r.jsxs)("div",{className:"jsx-30bec0addd633955 flex justify-between sm:justify-start sm:gap-4",children:[(0,r.jsx)("span",{className:"jsx-30bec0addd633955 w-32 shrink-0",children:"ORDER NO"}),(0,r.jsx)("span",{className:"jsx-30bec0addd633955",children:t.order_no})]}),(0,r.jsxs)("div",{className:"jsx-30bec0addd633955 flex justify-between sm:justify-start sm:gap-4",children:[(0,r.jsx)("span",{className:"jsx-30bec0addd633955 w-32 shrink-0",children:"MERCHANT -"}),(0,r.jsx)("span",{className:"jsx-30bec0addd633955 font-black",children:t.merchant.name})]}),(0,r.jsxs)("div",{className:"jsx-30bec0addd633955 flex justify-between sm:justify-start sm:gap-4",children:[(0,r.jsx)("span",{className:"jsx-30bec0addd633955 w-32 shrink-0",children:"MERCHANT CODE"}),(0,r.jsx)("span",{className:"jsx-30bec0addd633955",children:t.merchant.code})]})]}),(0,r.jsxs)("div",{className:"jsx-30bec0addd633955 space-y-1",children:[(0,r.jsxs)("div",{className:"jsx-30bec0addd633955 flex justify-between sm:justify-start sm:gap-4",children:[(0,r.jsx)("span",{className:"jsx-30bec0addd633955 w-36 shrink-0",children:"DATE:"}),(0,r.jsx)("span",{className:"jsx-30bec0addd633955",children:t.date})]}),(0,r.jsxs)("div",{className:"jsx-30bec0addd633955 flex justify-between sm:justify-start sm:gap-4",children:[(0,r.jsx)("span",{className:"jsx-30bec0addd633955 w-36 shrink-0",children:"DELIVERY DATE"}),(0,r.jsx)("span",{className:"jsx-30bec0addd633955",children:E})]}),(0,r.jsxs)("div",{className:"jsx-30bec0addd633955 flex justify-between sm:justify-start sm:gap-4",children:[(0,r.jsx)("span",{className:"jsx-30bec0addd633955 w-36 shrink-0",children:"DELIVERY ADDRESS"}),(0,r.jsx)("span",{className:"jsx-30bec0addd633955 truncate",children:O})]})]})]}),(0,r.jsxs)("div",{className:"jsx-30bec0addd633955 border-2 border-black mb-6",children:[(0,r.jsxs)("table",{className:"jsx-30bec0addd633955 w-full text-xs border-collapse",children:[(0,r.jsx)("thead",{className:"jsx-30bec0addd633955",children:(0,r.jsxs)("tr",{className:"jsx-30bec0addd633955 border-b border-black font-bold uppercase text-black",children:[(0,r.jsx)("th",{className:"jsx-30bec0addd633955 p-2 text-left border-r border-black w-[55%]",children:"ITEM"}),(0,r.jsxs)("th",{className:"jsx-30bec0addd633955 p-2 text-center border-r border-black w-[12%]",children:["QTY",(0,r.jsx)("div",{className:"jsx-30bec0addd633955 text-[9px] -mt-1 tracking-tighter font-normal",children:"---"})]}),(0,r.jsxs)("th",{className:"jsx-30bec0addd633955 p-2 text-right border-r border-black w-[16%]",children:["PRICE",(0,r.jsx)("div",{className:"jsx-30bec0addd633955 text-[9px] -mt-1 tracking-tighter font-normal",children:"---"})]}),(0,r.jsxs)("th",{className:"jsx-30bec0addd633955 p-2 text-right w-[17%]",children:["TOTAL",(0,r.jsx)("div",{className:"jsx-30bec0addd633955 text-[9px] -mt-1 tracking-tighter font-normal",children:"---"})]})]})}),(0,r.jsxs)("tbody",{className:"jsx-30bec0addd633955",children:[t.items.map((t,e)=>(0,r.jsxs)("tr",{className:"jsx-30bec0addd633955 border-b border-gray-300",children:[(0,r.jsxs)("td",{className:"jsx-30bec0addd633955 p-2 border-r border-black font-semibold text-gray-900",children:[(0,r.jsx)("div",{className:"jsx-30bec0addd633955",children:t.product_name}),t.sku&&(0,r.jsxs)("div",{className:"jsx-30bec0addd633955 text-[10px] text-gray-500 font-normal",children:["SKU: ",t.sku]})]}),(0,r.jsx)("td",{className:"jsx-30bec0addd633955 p-2 border-r border-black text-center font-bold",children:t.quantity}),(0,r.jsx)("td",{className:"jsx-30bec0addd633955 p-2 border-r border-black text-right",children:Number(t.unit_price).toFixed(2)}),(0,r.jsx)("td",{className:"jsx-30bec0addd633955 p-2 text-right font-bold",children:Number(t.total_price).toFixed(2)})]},t.id||e)),Array.from({length:a}).map((t,e)=>(0,r.jsxs)("tr",{className:"jsx-30bec0addd633955 border-b border-gray-200 h-7",children:[(0,r.jsx)("td",{className:"jsx-30bec0addd633955 p-2 border-r border-black",children:"\xa0"}),(0,r.jsx)("td",{className:"jsx-30bec0addd633955 p-2 border-r border-black",children:"\xa0"}),(0,r.jsx)("td",{className:"jsx-30bec0addd633955 p-2 border-r border-black",children:"\xa0"}),(0,r.jsx)("td",{className:"jsx-30bec0addd633955 p-2",children:"\xa0"})]},`blank-${e}`))]})]}),(0,r.jsxs)("div",{className:"jsx-30bec0addd633955 grid grid-cols-2 border-t border-black text-xs",children:[(0,r.jsxs)("div",{className:"jsx-30bec0addd633955 p-3 border-r border-black flex flex-col justify-center space-y-4",children:[(0,r.jsxs)("div",{className:"jsx-30bec0addd633955 flex items-baseline gap-2 font-bold",children:[(0,r.jsx)("span",{className:"jsx-30bec0addd633955 shrink-0",children:t.pickup_label||"Pickup-"}),(0,r.jsx)("span",{className:"jsx-30bec0addd633955 flex-1 border-b border-black inline-block h-2"})]}),(0,r.jsxs)("div",{className:"jsx-30bec0addd633955 flex items-baseline gap-2 font-bold",children:[(0,r.jsx)("span",{className:"jsx-30bec0addd633955 shrink-0",children:t.delivery_label||"Delivery-"}),(0,r.jsx)("span",{className:"jsx-30bec0addd633955 flex-1 border-b border-black inline-block h-2"})]})]}),(0,r.jsxs)("div",{className:"jsx-30bec0addd633955 p-2.5 font-bold uppercase space-y-1",children:[(0,r.jsxs)("div",{className:"jsx-30bec0addd633955 flex justify-between",children:[(0,r.jsx)("span",{className:"jsx-30bec0addd633955",children:"SUBTOTAL"}),(0,r.jsx)("span",{className:"jsx-30bec0addd633955",children:Number(t.subtotal).toFixed(2)})]}),(0,r.jsxs)("div",{className:"jsx-30bec0addd633955 flex justify-between text-gray-700",children:[(0,r.jsx)("span",{className:"jsx-30bec0addd633955",children:"DELIVERY CHARGES"}),(0,r.jsx)("span",{className:"jsx-30bec0addd633955",children:t.delivery_charges>0?Number(t.delivery_charges).toFixed(2):"-"})]}),(0,r.jsxs)("div",{className:"jsx-30bec0addd633955 flex justify-between border-t border-black pt-1.5 font-black text-sm text-black",children:[(0,r.jsx)("span",{className:"jsx-30bec0addd633955",children:"GRAND TOTAL"}),(0,r.jsx)("span",{className:"jsx-30bec0addd633955",children:Number(t.grand_total).toFixed(2)})]})]})]})]}),(0,r.jsxs)("div",{className:"jsx-30bec0addd633955 flex justify-between items-center text-xs font-bold uppercase tracking-tight text-gray-900 pt-2",children:[(0,r.jsx)("div",{className:"jsx-30bec0addd633955",children:L}),(0,r.jsx)("div",{className:"jsx-30bec0addd633955",children:T})]})]},`${t.merchant.code}-${e}`)})})})]}),(0,r.jsx)(j(),{id:"30bec0addd633955",children:"@media print{body{background:#fff!important;padding:0!important;margin:0!important}main{padding:0!important;margin:0!important;max-width:none!important}.no-print,.waybill-modal-backdrop>*:not(.waybill-modal-shell),header,footer,nav,aside{display:none!important}.waybill-modal-backdrop{position:static!important;inset:auto!important;display:block!important;overflow:visible!important;background:#fff!important;padding:0!important;margin:0!important}.waybill-modal-shell{max-width:100%!important;max-height:none!important;display:block!important;overflow:visible!important;border:none!important;border-radius:0!important;box-shadow:none!important;background:#fff!important}.printable-waybill-content{display:block!important;overflow:visible!important;padding:0!important;margin:0!important;background:#fff!important}.waybill-paper-sheet{max-width:100%!important;min-height:0!important;margin:0!important;padding:14mm 12mm!important;border:none!important;box-shadow:none!important;page-break-after:always!important;break-after:page!important;break-inside:avoid!important}.waybill-paper-sheet:last-child{page-break-after:auto!important;break-after:auto!important}@page{size:A4 portrait;margin:0}}"})]})}var C=a(47421),E=a(82879),D=a(85974);function O({orderId:t,orderNumber:e,onClose:a}){let[n,d]=(0,i.useState)(null),[o,l]=(0,i.useState)(!0),[c,x]=(0,i.useState)(null),[b,h]=(0,i.useState)("a4"),[u,y]=(0,i.useState)(""),[w,f]=(0,i.useState)(""),[v,S]=(0,i.useState)(""),[F,T]=(0,i.useState)(""),[R,L]=(0,i.useState)(""),[$,P]=(0,i.useState)(""),[I,M]=(0,i.useState)(""),[U,H]=(0,i.useState)(!1);(0,i.useEffect)(()=>{let e=!1;return(async()=>{l(!0),x(null);try{let a=localStorage.getItem("thyaga_admin_token")||"",r=await g.F.getAdminOrderDeliveryNote(a,t);if(e)return;d(r.data),y(r.data.dispatch_date||""),f(r.data.courier_name||""),S(r.data.tracking_number||""),T(r.data.recipient.notes||""),L(r.data.sender.name||"Thyaga Mall"),P(r.data.sender.address||""),M(r.data.sender.phone||r.data.sender.dispatch_contact||"")}catch(t){e||x(t instanceof Error?t.message:"Failed to load parcel delivery note.")}finally{e||l(!1)}})(),()=>{e=!0}},[t]);let Y=async()=>{if(n&&!U){H(!0);try{let e=localStorage.getItem("thyaga_admin_token")||"",a=await g.F.getAdminDeliveryNotePrintPage(e,t,{dispatch_date:u,courier_name:w,tracking_number:v,delivery_notes:F,sender_name:R,sender_address:$,sender_phone:I,label_size:b}),r=URL.createObjectURL(a);window.open(r,"_blank","noopener,noreferrer"),setTimeout(()=>URL.revokeObjectURL(r),6e4)}catch(t){x(t instanceof Error?t.message:"Could not open printable parcel sticker.")}finally{H(!1)}}};return(0,r.jsxs)("div",{className:j().dynamic([["f02beb1531badd5c",["4x6"===b?`
                max-width: 100% !important;
                width: 100% !important;
                padding: 0 !important;
                border: none !important;
              `:`
                width: 105mm !important;
                max-width: 105mm !important;
                margin: 8mm auto 0 !important;
              `,"4x6"===b?".cut-hint { display: none !important; } @page { size: 100mm 150mm; margin: 2.5mm; }":"@page { size: A4 portrait; margin: 10mm; }"]]])+" fixed inset-0 z-50 overflow-y-auto bg-black/60 backdrop-blur-xs flex items-center justify-center p-2 sm:p-4 delivery-note-modal-backdrop",children:[(0,r.jsxs)("div",{className:j().dynamic([["f02beb1531badd5c",["4x6"===b?`
                max-width: 100% !important;
                width: 100% !important;
                padding: 0 !important;
                border: none !important;
              `:`
                width: 105mm !important;
                max-width: 105mm !important;
                margin: 8mm auto 0 !important;
              `,"4x6"===b?".cut-hint { display: none !important; } @page { size: 100mm 150mm; margin: 2.5mm; }":"@page { size: A4 portrait; margin: 10mm; }"]]])+" bg-gray-100 rounded-2xl max-w-4xl w-full max-h-[95vh] flex flex-col shadow-2xl overflow-hidden delivery-note-modal-shell",children:[(0,r.jsxs)("div",{className:j().dynamic([["f02beb1531badd5c",["4x6"===b?`
                max-width: 100% !important;
                width: 100% !important;
                padding: 0 !important;
                border: none !important;
              `:`
                width: 105mm !important;
                max-width: 105mm !important;
                margin: 8mm auto 0 !important;
              `,"4x6"===b?".cut-hint { display: none !important; } @page { size: 100mm 150mm; margin: 2.5mm; }":"@page { size: A4 portrait; margin: 10mm; }"]]])+" no-print bg-white px-5 py-4 border-b border-gray-200 flex flex-wrap items-center justify-between gap-3",children:[(0,r.jsxs)("div",{className:j().dynamic([["f02beb1531badd5c",["4x6"===b?`
                max-width: 100% !important;
                width: 100% !important;
                padding: 0 !important;
                border: none !important;
              `:`
                width: 105mm !important;
                max-width: 105mm !important;
                margin: 8mm auto 0 !important;
              `,"4x6"===b?".cut-hint { display: none !important; } @page { size: 100mm 150mm; margin: 2.5mm; }":"@page { size: A4 portrait; margin: 10mm; }"]]])+" flex items-center gap-2.5",children:[(0,r.jsx)("div",{className:j().dynamic([["f02beb1531badd5c",["4x6"===b?`
                max-width: 100% !important;
                width: 100% !important;
                padding: 0 !important;
                border: none !important;
              `:`
                width: 105mm !important;
                max-width: 105mm !important;
                margin: 8mm auto 0 !important;
              `,"4x6"===b?".cut-hint { display: none !important; } @page { size: 100mm 150mm; margin: 2.5mm; }":"@page { size: A4 portrait; margin: 10mm; }"]]])+" w-8 h-8 rounded-xl bg-emerald-100 text-emerald-700 flex items-center justify-center font-bold",children:(0,r.jsx)(p.A,{className:"w-4 h-4"})}),(0,r.jsxs)("div",{className:j().dynamic([["f02beb1531badd5c",["4x6"===b?`
                max-width: 100% !important;
                width: 100% !important;
                padding: 0 !important;
                border: none !important;
              `:`
                width: 105mm !important;
                max-width: 105mm !important;
                margin: 8mm auto 0 !important;
              `,"4x6"===b?".cut-hint { display: none !important; } @page { size: 100mm 150mm; margin: 2.5mm; }":"@page { size: A4 portrait; margin: 10mm; }"]]]),children:[(0,r.jsxs)("h2",{className:j().dynamic([["f02beb1531badd5c",["4x6"===b?`
                max-width: 100% !important;
                width: 100% !important;
                padding: 0 !important;
                border: none !important;
              `:`
                width: 105mm !important;
                max-width: 105mm !important;
                margin: 8mm auto 0 !important;
              `,"4x6"===b?".cut-hint { display: none !important; } @page { size: 100mm 150mm; margin: 2.5mm; }":"@page { size: A4 portrait; margin: 10mm; }"]]])+" text-sm sm:text-base font-black text-gray-900 flex items-center gap-2",children:[(0,r.jsx)("span",{className:j().dynamic([["f02beb1531badd5c",["4x6"===b?`
                max-width: 100% !important;
                width: 100% !important;
                padding: 0 !important;
                border: none !important;
              `:`
                width: 105mm !important;
                max-width: 105mm !important;
                margin: 8mm auto 0 !important;
              `,"4x6"===b?".cut-hint { display: none !important; } @page { size: 100mm 150mm; margin: 2.5mm; }":"@page { size: A4 portrait; margin: 10mm; }"]]]),children:"Parcel Delivery Sticker"}),(0,r.jsxs)("span",{className:j().dynamic([["f02beb1531badd5c",["4x6"===b?`
                max-width: 100% !important;
                width: 100% !important;
                padding: 0 !important;
                border: none !important;
              `:`
                width: 105mm !important;
                max-width: 105mm !important;
                margin: 8mm auto 0 !important;
              `,"4x6"===b?".cut-hint { display: none !important; } @page { size: 100mm 150mm; margin: 2.5mm; }":"@page { size: A4 portrait; margin: 10mm; }"]]])+" text-xs bg-emerald-100 text-emerald-800 px-2 py-0.5 rounded-full font-bold",children:["Order #",e]})]}),(0,r.jsx)("p",{className:j().dynamic([["f02beb1531badd5c",["4x6"===b?`
                max-width: 100% !important;
                width: 100% !important;
                padding: 0 !important;
                border: none !important;
              `:`
                width: 105mm !important;
                max-width: 105mm !important;
                margin: 8mm auto 0 !important;
              `,"4x6"===b?".cut-hint { display: none !important; } @page { size: 100mm 150mm; margin: 2.5mm; }":"@page { size: A4 portrait; margin: 10mm; }"]]])+" text-[11px] text-gray-500",children:"Shipping label to stick on the parcel with order, recipient, COD, and store return details"})]})]}),(0,r.jsxs)("div",{className:j().dynamic([["f02beb1531badd5c",["4x6"===b?`
                max-width: 100% !important;
                width: 100% !important;
                padding: 0 !important;
                border: none !important;
              `:`
                width: 105mm !important;
                max-width: 105mm !important;
                margin: 8mm auto 0 !important;
              `,"4x6"===b?".cut-hint { display: none !important; } @page { size: 100mm 150mm; margin: 2.5mm; }":"@page { size: A4 portrait; margin: 10mm; }"]]])+" flex flex-wrap items-center gap-2",children:[(0,r.jsxs)("div",{className:j().dynamic([["f02beb1531badd5c",["4x6"===b?`
                max-width: 100% !important;
                width: 100% !important;
                padding: 0 !important;
                border: none !important;
              `:`
                width: 105mm !important;
                max-width: 105mm !important;
                margin: 8mm auto 0 !important;
              `,"4x6"===b?".cut-hint { display: none !important; } @page { size: 100mm 150mm; margin: 2.5mm; }":"@page { size: A4 portrait; margin: 10mm; }"]]])+" inline-flex rounded-lg border border-gray-200 bg-gray-50 p-0.5 text-[11px] font-bold",children:[(0,r.jsx)("button",{type:"button",onClick:()=>h("a4"),className:j().dynamic([["f02beb1531badd5c",["4x6"===b?`
                max-width: 100% !important;
                width: 100% !important;
                padding: 0 !important;
                border: none !important;
              `:`
                width: 105mm !important;
                max-width: 105mm !important;
                margin: 8mm auto 0 !important;
              `,"4x6"===b?".cut-hint { display: none !important; } @page { size: 100mm 150mm; margin: 2.5mm; }":"@page { size: A4 portrait; margin: 10mm; }"]]])+" "+`px-2.5 py-1 rounded-md transition cursor-pointer ${"a4"===b?"bg-white text-[#36135d] shadow-xs":"text-gray-600 hover:text-gray-900"}`,children:"A4 Cut & Stick"}),(0,r.jsx)("button",{type:"button",onClick:()=>h("4x6"),className:j().dynamic([["f02beb1531badd5c",["4x6"===b?`
                max-width: 100% !important;
                width: 100% !important;
                padding: 0 !important;
                border: none !important;
              `:`
                width: 105mm !important;
                max-width: 105mm !important;
                margin: 8mm auto 0 !important;
              `,"4x6"===b?".cut-hint { display: none !important; } @page { size: 100mm 150mm; margin: 2.5mm; }":"@page { size: A4 portrait; margin: 10mm; }"]]])+" "+`px-2.5 py-1 rounded-md transition cursor-pointer ${"4x6"===b?"bg-white text-[#36135d] shadow-xs":"text-gray-600 hover:text-gray-900"}`,children:"4\xd76 Label"})]}),(0,r.jsxs)("button",{type:"button",onClick:Y,disabled:o||!n||U,className:j().dynamic([["f02beb1531badd5c",["4x6"===b?`
                max-width: 100% !important;
                width: 100% !important;
                padding: 0 !important;
                border: none !important;
              `:`
                width: 105mm !important;
                max-width: 105mm !important;
                margin: 8mm auto 0 !important;
              `,"4x6"===b?".cut-hint { display: none !important; } @page { size: 100mm 150mm; margin: 2.5mm; }":"@page { size: A4 portrait; margin: 10mm; }"]]])+" bg-white border border-gray-300 hover:border-[#36135d] text-gray-700 hover:text-[#36135d] px-3 py-2 rounded-xl text-xs font-bold transition flex items-center gap-1.5 disabled:opacity-40 cursor-pointer",children:[U?(0,r.jsx)(s.A,{className:"w-3.5 h-3.5 animate-spin"}):(0,r.jsx)(k.A,{className:"w-3.5 h-3.5"}),(0,r.jsx)("span",{className:j().dynamic([["f02beb1531badd5c",["4x6"===b?`
                max-width: 100% !important;
                width: 100% !important;
                padding: 0 !important;
                border: none !important;
              `:`
                width: 105mm !important;
                max-width: 105mm !important;
                margin: 8mm auto 0 !important;
              `,"4x6"===b?".cut-hint { display: none !important; } @page { size: 100mm 150mm; margin: 2.5mm; }":"@page { size: A4 portrait; margin: 10mm; }"]]]),children:"Open in new tab"})]}),(0,r.jsxs)("button",{type:"button",onClick:()=>{window.print()},disabled:o||!n,className:j().dynamic([["f02beb1531badd5c",["4x6"===b?`
                max-width: 100% !important;
                width: 100% !important;
                padding: 0 !important;
                border: none !important;
              `:`
                width: 105mm !important;
                max-width: 105mm !important;
                margin: 8mm auto 0 !important;
              `,"4x6"===b?".cut-hint { display: none !important; } @page { size: 100mm 150mm; margin: 2.5mm; }":"@page { size: A4 portrait; margin: 10mm; }"]]])+" bg-[#36135d] hover:bg-[#4d1c83] text-white px-4 py-2 rounded-xl text-xs font-bold transition flex items-center gap-1.5 shadow-sm disabled:opacity-40 cursor-pointer",children:[(0,r.jsx)(N.A,{className:"w-3.5 h-3.5"}),(0,r.jsx)("span",{className:j().dynamic([["f02beb1531badd5c",["4x6"===b?`
                max-width: 100% !important;
                width: 100% !important;
                padding: 0 !important;
                border: none !important;
              `:`
                width: 105mm !important;
                max-width: 105mm !important;
                margin: 8mm auto 0 !important;
              `,"4x6"===b?".cut-hint { display: none !important; } @page { size: 100mm 150mm; margin: 2.5mm; }":"@page { size: A4 portrait; margin: 10mm; }"]]]),children:"Print Sticker"})]}),(0,r.jsx)("button",{type:"button",onClick:a,"aria-label":"Close delivery note modal",className:j().dynamic([["f02beb1531badd5c",["4x6"===b?`
                max-width: 100% !important;
                width: 100% !important;
                padding: 0 !important;
                border: none !important;
              `:`
                width: 105mm !important;
                max-width: 105mm !important;
                margin: 8mm auto 0 !important;
              `,"4x6"===b?".cut-hint { display: none !important; } @page { size: 100mm 150mm; margin: 2.5mm; }":"@page { size: A4 portrait; margin: 10mm; }"]]])+" text-gray-400 hover:text-gray-600 p-1.5 rounded-lg hover:bg-gray-100 transition cursor-pointer",children:(0,r.jsx)(m.A,{className:"w-5 h-5"})})]})]}),!o&&n&&(0,r.jsxs)("div",{className:j().dynamic([["f02beb1531badd5c",["4x6"===b?`
                max-width: 100% !important;
                width: 100% !important;
                padding: 0 !important;
                border: none !important;
              `:`
                width: 105mm !important;
                max-width: 105mm !important;
                margin: 8mm auto 0 !important;
              `,"4x6"===b?".cut-hint { display: none !important; } @page { size: 100mm 150mm; margin: 2.5mm; }":"@page { size: A4 portrait; margin: 10mm; }"]]])+" no-print bg-emerald-50/70 border-b border-emerald-100 px-5 py-3 space-y-2.5 text-[11px]",children:[(0,r.jsxs)("div",{className:j().dynamic([["f02beb1531badd5c",["4x6"===b?`
                max-width: 100% !important;
                width: 100% !important;
                padding: 0 !important;
                border: none !important;
              `:`
                width: 105mm !important;
                max-width: 105mm !important;
                margin: 8mm auto 0 !important;
              `,"4x6"===b?".cut-hint { display: none !important; } @page { size: 100mm 150mm; margin: 2.5mm; }":"@page { size: A4 portrait; margin: 10mm; }"]]])+" grid grid-cols-1 sm:grid-cols-4 gap-2.5",children:[(0,r.jsxs)("div",{className:j().dynamic([["f02beb1531badd5c",["4x6"===b?`
                max-width: 100% !important;
                width: 100% !important;
                padding: 0 !important;
                border: none !important;
              `:`
                width: 105mm !important;
                max-width: 105mm !important;
                margin: 8mm auto 0 !important;
              `,"4x6"===b?".cut-hint { display: none !important; } @page { size: 100mm 150mm; margin: 2.5mm; }":"@page { size: A4 portrait; margin: 10mm; }"]]]),children:[(0,r.jsxs)("label",{className:j().dynamic([["f02beb1531badd5c",["4x6"===b?`
                max-width: 100% !important;
                width: 100% !important;
                padding: 0 !important;
                border: none !important;
              `:`
                width: 105mm !important;
                max-width: 105mm !important;
                margin: 8mm auto 0 !important;
              `,"4x6"===b?".cut-hint { display: none !important; } @page { size: 100mm 150mm; margin: 2.5mm; }":"@page { size: A4 portrait; margin: 10mm; }"]]])+" font-bold text-gray-700 mb-0.5 flex items-center gap-1",children:[(0,r.jsx)(A.A,{className:"w-3 h-3 text-emerald-700"}),(0,r.jsx)("span",{className:j().dynamic([["f02beb1531badd5c",["4x6"===b?`
                max-width: 100% !important;
                width: 100% !important;
                padding: 0 !important;
                border: none !important;
              `:`
                width: 105mm !important;
                max-width: 105mm !important;
                margin: 8mm auto 0 !important;
              `,"4x6"===b?".cut-hint { display: none !important; } @page { size: 100mm 150mm; margin: 2.5mm; }":"@page { size: A4 portrait; margin: 10mm; }"]]]),children:"Dispatch Date"})]}),(0,r.jsx)("input",{type:"text",value:u,onChange:t=>y(t.target.value),placeholder:"DD/MM/YYYY",className:j().dynamic([["f02beb1531badd5c",["4x6"===b?`
                max-width: 100% !important;
                width: 100% !important;
                padding: 0 !important;
                border: none !important;
              `:`
                width: 105mm !important;
                max-width: 105mm !important;
                margin: 8mm auto 0 !important;
              `,"4x6"===b?".cut-hint { display: none !important; } @page { size: 100mm 150mm; margin: 2.5mm; }":"@page { size: A4 portrait; margin: 10mm; }"]]])+" w-full bg-white border border-gray-300 rounded px-2 py-1 text-xs font-semibold focus:outline-hidden focus:border-[#36135d]"})]}),(0,r.jsxs)("div",{className:j().dynamic([["f02beb1531badd5c",["4x6"===b?`
                max-width: 100% !important;
                width: 100% !important;
                padding: 0 !important;
                border: none !important;
              `:`
                width: 105mm !important;
                max-width: 105mm !important;
                margin: 8mm auto 0 !important;
              `,"4x6"===b?".cut-hint { display: none !important; } @page { size: 100mm 150mm; margin: 2.5mm; }":"@page { size: A4 portrait; margin: 10mm; }"]]]),children:[(0,r.jsxs)("label",{className:j().dynamic([["f02beb1531badd5c",["4x6"===b?`
                max-width: 100% !important;
                width: 100% !important;
                padding: 0 !important;
                border: none !important;
              `:`
                width: 105mm !important;
                max-width: 105mm !important;
                margin: 8mm auto 0 !important;
              `,"4x6"===b?".cut-hint { display: none !important; } @page { size: 100mm 150mm; margin: 2.5mm; }":"@page { size: A4 portrait; margin: 10mm; }"]]])+" font-bold text-gray-700 mb-0.5 flex items-center gap-1",children:[(0,r.jsx)(p.A,{className:"w-3 h-3 text-emerald-700"}),(0,r.jsx)("span",{className:j().dynamic([["f02beb1531badd5c",["4x6"===b?`
                max-width: 100% !important;
                width: 100% !important;
                padding: 0 !important;
                border: none !important;
              `:`
                width: 105mm !important;
                max-width: 105mm !important;
                margin: 8mm auto 0 !important;
              `,"4x6"===b?".cut-hint { display: none !important; } @page { size: 100mm 150mm; margin: 2.5mm; }":"@page { size: A4 portrait; margin: 10mm; }"]]]),children:"Courier / Rider"})]}),(0,r.jsx)("input",{type:"text",value:w,onChange:t=>f(t.target.value),placeholder:"e.g. PromptXP",className:j().dynamic([["f02beb1531badd5c",["4x6"===b?`
                max-width: 100% !important;
                width: 100% !important;
                padding: 0 !important;
                border: none !important;
              `:`
                width: 105mm !important;
                max-width: 105mm !important;
                margin: 8mm auto 0 !important;
              `,"4x6"===b?".cut-hint { display: none !important; } @page { size: 100mm 150mm; margin: 2.5mm; }":"@page { size: A4 portrait; margin: 10mm; }"]]])+" w-full bg-white border border-gray-300 rounded px-2 py-1 text-xs font-semibold focus:outline-hidden focus:border-[#36135d]"})]}),(0,r.jsxs)("div",{className:j().dynamic([["f02beb1531badd5c",["4x6"===b?`
                max-width: 100% !important;
                width: 100% !important;
                padding: 0 !important;
                border: none !important;
              `:`
                width: 105mm !important;
                max-width: 105mm !important;
                margin: 8mm auto 0 !important;
              `,"4x6"===b?".cut-hint { display: none !important; } @page { size: 100mm 150mm; margin: 2.5mm; }":"@page { size: A4 portrait; margin: 10mm; }"]]]),children:[(0,r.jsxs)("label",{className:j().dynamic([["f02beb1531badd5c",["4x6"===b?`
                max-width: 100% !important;
                width: 100% !important;
                padding: 0 !important;
                border: none !important;
              `:`
                width: 105mm !important;
                max-width: 105mm !important;
                margin: 8mm auto 0 !important;
              `,"4x6"===b?".cut-hint { display: none !important; } @page { size: 100mm 150mm; margin: 2.5mm; }":"@page { size: A4 portrait; margin: 10mm; }"]]])+" font-bold text-gray-700 mb-0.5 flex items-center gap-1",children:[(0,r.jsx)(C.A,{className:"w-3 h-3 text-emerald-700"}),(0,r.jsx)("span",{className:j().dynamic([["f02beb1531badd5c",["4x6"===b?`
                max-width: 100% !important;
                width: 100% !important;
                padding: 0 !important;
                border: none !important;
              `:`
                width: 105mm !important;
                max-width: 105mm !important;
                margin: 8mm auto 0 !important;
              `,"4x6"===b?".cut-hint { display: none !important; } @page { size: 100mm 150mm; margin: 2.5mm; }":"@page { size: A4 portrait; margin: 10mm; }"]]]),children:"Tracking #"})]}),(0,r.jsx)("input",{type:"text",value:v,onChange:t=>S(t.target.value),placeholder:"Optional tracking ID",className:j().dynamic([["f02beb1531badd5c",["4x6"===b?`
                max-width: 100% !important;
                width: 100% !important;
                padding: 0 !important;
                border: none !important;
              `:`
                width: 105mm !important;
                max-width: 105mm !important;
                margin: 8mm auto 0 !important;
              `,"4x6"===b?".cut-hint { display: none !important; } @page { size: 100mm 150mm; margin: 2.5mm; }":"@page { size: A4 portrait; margin: 10mm; }"]]])+" w-full bg-white border border-gray-300 rounded px-2 py-1 text-xs font-semibold focus:outline-hidden focus:border-[#36135d]"})]}),(0,r.jsxs)("div",{className:j().dynamic([["f02beb1531badd5c",["4x6"===b?`
                max-width: 100% !important;
                width: 100% !important;
                padding: 0 !important;
                border: none !important;
              `:`
                width: 105mm !important;
                max-width: 105mm !important;
                margin: 8mm auto 0 !important;
              `,"4x6"===b?".cut-hint { display: none !important; } @page { size: 100mm 150mm; margin: 2.5mm; }":"@page { size: A4 portrait; margin: 10mm; }"]]]),children:[(0,r.jsxs)("label",{className:j().dynamic([["f02beb1531badd5c",["4x6"===b?`
                max-width: 100% !important;
                width: 100% !important;
                padding: 0 !important;
                border: none !important;
              `:`
                width: 105mm !important;
                max-width: 105mm !important;
                margin: 8mm auto 0 !important;
              `,"4x6"===b?".cut-hint { display: none !important; } @page { size: 100mm 150mm; margin: 2.5mm; }":"@page { size: A4 portrait; margin: 10mm; }"]]])+" font-bold text-gray-700 mb-0.5 flex items-center gap-1",children:[(0,r.jsx)(E.A,{className:"w-3 h-3 text-emerald-700"}),(0,r.jsx)("span",{className:j().dynamic([["f02beb1531badd5c",["4x6"===b?`
                max-width: 100% !important;
                width: 100% !important;
                padding: 0 !important;
                border: none !important;
              `:`
                width: 105mm !important;
                max-width: 105mm !important;
                margin: 8mm auto 0 !important;
              `,"4x6"===b?".cut-hint { display: none !important; } @page { size: 100mm 150mm; margin: 2.5mm; }":"@page { size: A4 portrait; margin: 10mm; }"]]]),children:"Delivery Note"})]}),(0,r.jsx)("input",{type:"text",value:F,onChange:t=>T(t.target.value),placeholder:"Landmark / instructions",className:j().dynamic([["f02beb1531badd5c",["4x6"===b?`
                max-width: 100% !important;
                width: 100% !important;
                padding: 0 !important;
                border: none !important;
              `:`
                width: 105mm !important;
                max-width: 105mm !important;
                margin: 8mm auto 0 !important;
              `,"4x6"===b?".cut-hint { display: none !important; } @page { size: 100mm 150mm; margin: 2.5mm; }":"@page { size: A4 portrait; margin: 10mm; }"]]])+" w-full bg-white border border-gray-300 rounded px-2 py-1 text-xs font-semibold focus:outline-hidden focus:border-[#36135d]"})]})]}),(0,r.jsxs)("div",{className:j().dynamic([["f02beb1531badd5c",["4x6"===b?`
                max-width: 100% !important;
                width: 100% !important;
                padding: 0 !important;
                border: none !important;
              `:`
                width: 105mm !important;
                max-width: 105mm !important;
                margin: 8mm auto 0 !important;
              `,"4x6"===b?".cut-hint { display: none !important; } @page { size: 100mm 150mm; margin: 2.5mm; }":"@page { size: A4 portrait; margin: 10mm; }"]]])+" grid grid-cols-1 sm:grid-cols-3 gap-2.5 pt-1 border-t border-emerald-200/60",children:[(0,r.jsxs)("div",{className:j().dynamic([["f02beb1531badd5c",["4x6"===b?`
                max-width: 100% !important;
                width: 100% !important;
                padding: 0 !important;
                border: none !important;
              `:`
                width: 105mm !important;
                max-width: 105mm !important;
                margin: 8mm auto 0 !important;
              `,"4x6"===b?".cut-hint { display: none !important; } @page { size: 100mm 150mm; margin: 2.5mm; }":"@page { size: A4 portrait; margin: 10mm; }"]]]),children:[(0,r.jsxs)("label",{className:j().dynamic([["f02beb1531badd5c",["4x6"===b?`
                max-width: 100% !important;
                width: 100% !important;
                padding: 0 !important;
                border: none !important;
              `:`
                width: 105mm !important;
                max-width: 105mm !important;
                margin: 8mm auto 0 !important;
              `,"4x6"===b?".cut-hint { display: none !important; } @page { size: 100mm 150mm; margin: 2.5mm; }":"@page { size: A4 portrait; margin: 10mm; }"]]])+" font-bold text-gray-700 mb-0.5 flex items-center gap-1",children:[(0,r.jsx)(D.A,{className:"w-3 h-3 text-emerald-700"}),(0,r.jsx)("span",{className:j().dynamic([["f02beb1531badd5c",["4x6"===b?`
                max-width: 100% !important;
                width: 100% !important;
                padding: 0 !important;
                border: none !important;
              `:`
                width: 105mm !important;
                max-width: 105mm !important;
                margin: 8mm auto 0 !important;
              `,"4x6"===b?".cut-hint { display: none !important; } @page { size: 100mm 150mm; margin: 2.5mm; }":"@page { size: A4 portrait; margin: 10mm; }"]]]),children:"From Store Name"})]}),(0,r.jsx)("input",{type:"text",value:R,onChange:t=>L(t.target.value),className:j().dynamic([["f02beb1531badd5c",["4x6"===b?`
                max-width: 100% !important;
                width: 100% !important;
                padding: 0 !important;
                border: none !important;
              `:`
                width: 105mm !important;
                max-width: 105mm !important;
                margin: 8mm auto 0 !important;
              `,"4x6"===b?".cut-hint { display: none !important; } @page { size: 100mm 150mm; margin: 2.5mm; }":"@page { size: A4 portrait; margin: 10mm; }"]]])+" w-full bg-white border border-gray-300 rounded px-2 py-1 text-xs font-semibold focus:outline-hidden focus:border-[#36135d]"})]}),(0,r.jsxs)("div",{className:j().dynamic([["f02beb1531badd5c",["4x6"===b?`
                max-width: 100% !important;
                width: 100% !important;
                padding: 0 !important;
                border: none !important;
              `:`
                width: 105mm !important;
                max-width: 105mm !important;
                margin: 8mm auto 0 !important;
              `,"4x6"===b?".cut-hint { display: none !important; } @page { size: 100mm 150mm; margin: 2.5mm; }":"@page { size: A4 portrait; margin: 10mm; }"]]]),children:[(0,r.jsxs)("label",{className:j().dynamic([["f02beb1531badd5c",["4x6"===b?`
                max-width: 100% !important;
                width: 100% !important;
                padding: 0 !important;
                border: none !important;
              `:`
                width: 105mm !important;
                max-width: 105mm !important;
                margin: 8mm auto 0 !important;
              `,"4x6"===b?".cut-hint { display: none !important; } @page { size: 100mm 150mm; margin: 2.5mm; }":"@page { size: A4 portrait; margin: 10mm; }"]]])+" font-bold text-gray-700 mb-0.5 flex items-center gap-1",children:[(0,r.jsx)(z.A,{className:"w-3 h-3 text-emerald-700"}),(0,r.jsx)("span",{className:j().dynamic([["f02beb1531badd5c",["4x6"===b?`
                max-width: 100% !important;
                width: 100% !important;
                padding: 0 !important;
                border: none !important;
              `:`
                width: 105mm !important;
                max-width: 105mm !important;
                margin: 8mm auto 0 !important;
              `,"4x6"===b?".cut-hint { display: none !important; } @page { size: 100mm 150mm; margin: 2.5mm; }":"@page { size: A4 portrait; margin: 10mm; }"]]]),children:"From Store Address"})]}),(0,r.jsx)("input",{type:"text",value:$,onChange:t=>P(t.target.value),className:j().dynamic([["f02beb1531badd5c",["4x6"===b?`
                max-width: 100% !important;
                width: 100% !important;
                padding: 0 !important;
                border: none !important;
              `:`
                width: 105mm !important;
                max-width: 105mm !important;
                margin: 8mm auto 0 !important;
              `,"4x6"===b?".cut-hint { display: none !important; } @page { size: 100mm 150mm; margin: 2.5mm; }":"@page { size: A4 portrait; margin: 10mm; }"]]])+" w-full bg-white border border-gray-300 rounded px-2 py-1 text-xs font-semibold focus:outline-hidden focus:border-[#36135d]"})]}),(0,r.jsxs)("div",{className:j().dynamic([["f02beb1531badd5c",["4x6"===b?`
                max-width: 100% !important;
                width: 100% !important;
                padding: 0 !important;
                border: none !important;
              `:`
                width: 105mm !important;
                max-width: 105mm !important;
                margin: 8mm auto 0 !important;
              `,"4x6"===b?".cut-hint { display: none !important; } @page { size: 100mm 150mm; margin: 2.5mm; }":"@page { size: A4 portrait; margin: 10mm; }"]]]),children:[(0,r.jsxs)("label",{className:j().dynamic([["f02beb1531badd5c",["4x6"===b?`
                max-width: 100% !important;
                width: 100% !important;
                padding: 0 !important;
                border: none !important;
              `:`
                width: 105mm !important;
                max-width: 105mm !important;
                margin: 8mm auto 0 !important;
              `,"4x6"===b?".cut-hint { display: none !important; } @page { size: 100mm 150mm; margin: 2.5mm; }":"@page { size: A4 portrait; margin: 10mm; }"]]])+" font-bold text-gray-700 mb-0.5 flex items-center gap-1",children:[(0,r.jsx)(_.A,{className:"w-3 h-3 text-emerald-700"}),(0,r.jsx)("span",{className:j().dynamic([["f02beb1531badd5c",["4x6"===b?`
                max-width: 100% !important;
                width: 100% !important;
                padding: 0 !important;
                border: none !important;
              `:`
                width: 105mm !important;
                max-width: 105mm !important;
                margin: 8mm auto 0 !important;
              `,"4x6"===b?".cut-hint { display: none !important; } @page { size: 100mm 150mm; margin: 2.5mm; }":"@page { size: A4 portrait; margin: 10mm; }"]]]),children:"From Contact #"})]}),(0,r.jsx)("input",{type:"text",value:I,onChange:t=>M(t.target.value),className:j().dynamic([["f02beb1531badd5c",["4x6"===b?`
                max-width: 100% !important;
                width: 100% !important;
                padding: 0 !important;
                border: none !important;
              `:`
                width: 105mm !important;
                max-width: 105mm !important;
                margin: 8mm auto 0 !important;
              `,"4x6"===b?".cut-hint { display: none !important; } @page { size: 100mm 150mm; margin: 2.5mm; }":"@page { size: A4 portrait; margin: 10mm; }"]]])+" w-full bg-white border border-gray-300 rounded px-2 py-1 text-xs font-semibold focus:outline-hidden focus:border-[#36135d]"})]})]})]}),(0,r.jsx)("div",{className:j().dynamic([["f02beb1531badd5c",["4x6"===b?`
                max-width: 100% !important;
                width: 100% !important;
                padding: 0 !important;
                border: none !important;
              `:`
                width: 105mm !important;
                max-width: 105mm !important;
                margin: 8mm auto 0 !important;
              `,"4x6"===b?".cut-hint { display: none !important; } @page { size: 100mm 150mm; margin: 2.5mm; }":"@page { size: A4 portrait; margin: 10mm; }"]]])+" flex-1 overflow-y-auto p-4 sm:p-6 bg-gray-200/70 printable-delivery-note-content",children:o?(0,r.jsxs)("div",{className:j().dynamic([["f02beb1531badd5c",["4x6"===b?`
                max-width: 100% !important;
                width: 100% !important;
                padding: 0 !important;
                border: none !important;
              `:`
                width: 105mm !important;
                max-width: 105mm !important;
                margin: 8mm auto 0 !important;
              `,"4x6"===b?".cut-hint { display: none !important; } @page { size: 100mm 150mm; margin: 2.5mm; }":"@page { size: A4 portrait; margin: 10mm; }"]]])+" p-16 flex flex-col items-center justify-center text-gray-400",children:[(0,r.jsx)(s.A,{className:"w-8 h-8 animate-spin text-[#36135d] mb-2"}),(0,r.jsx)("span",{className:j().dynamic([["f02beb1531badd5c",["4x6"===b?`
                max-width: 100% !important;
                width: 100% !important;
                padding: 0 !important;
                border: none !important;
              `:`
                width: 105mm !important;
                max-width: 105mm !important;
                margin: 8mm auto 0 !important;
              `,"4x6"===b?".cut-hint { display: none !important; } @page { size: 100mm 150mm; margin: 2.5mm; }":"@page { size: A4 portrait; margin: 10mm; }"]]])+" text-xs font-semibold",children:"Generating parcel delivery sticker..."})]}):c?(0,r.jsx)("div",{className:j().dynamic([["f02beb1531badd5c",["4x6"===b?`
                max-width: 100% !important;
                width: 100% !important;
                padding: 0 !important;
                border: none !important;
              `:`
                width: 105mm !important;
                max-width: 105mm !important;
                margin: 8mm auto 0 !important;
              `,"4x6"===b?".cut-hint { display: none !important; } @page { size: 100mm 150mm; margin: 2.5mm; }":"@page { size: A4 portrait; margin: 10mm; }"]]])+" bg-red-50 border border-red-200 text-red-700 p-4 rounded-xl text-xs font-semibold text-center",children:c}):n?(0,r.jsxs)("div",{className:j().dynamic([["f02beb1531badd5c",["4x6"===b?`
                max-width: 100% !important;
                width: 100% !important;
                padding: 0 !important;
                border: none !important;
              `:`
                width: 105mm !important;
                max-width: 105mm !important;
                margin: 8mm auto 0 !important;
              `,"4x6"===b?".cut-hint { display: none !important; } @page { size: 100mm 150mm; margin: 2.5mm; }":"@page { size: A4 portrait; margin: 10mm; }"]]])+" delivery-sticker-cut-frame max-w-[430px] mx-auto bg-white p-3.5 border border-dashed border-gray-400 rounded shadow-md text-black select-text",children:[(0,r.jsx)("div",{className:j().dynamic([["f02beb1531badd5c",["4x6"===b?`
                max-width: 100% !important;
                width: 100% !important;
                padding: 0 !important;
                border: none !important;
              `:`
                width: 105mm !important;
                max-width: 105mm !important;
                margin: 8mm auto 0 !important;
              `,"4x6"===b?".cut-hint { display: none !important; } @page { size: 100mm 150mm; margin: 2.5mm; }":"@page { size: A4 portrait; margin: 10mm; }"]]])+" cut-hint text-center text-[9px] font-bold tracking-widest uppercase text-gray-500 mb-2",children:"Parcel Delivery Sticker • Cut & Affix to Package"}),(0,r.jsxs)("div",{className:j().dynamic([["f02beb1531badd5c",["4x6"===b?`
                max-width: 100% !important;
                width: 100% !important;
                padding: 0 !important;
                border: none !important;
              `:`
                width: 105mm !important;
                max-width: 105mm !important;
                margin: 8mm auto 0 !important;
              `,"4x6"===b?".cut-hint { display: none !important; } @page { size: 100mm 150mm; margin: 2.5mm; }":"@page { size: A4 portrait; margin: 10mm; }"]]])+" border-2 border-black bg-white",children:[(0,r.jsxs)("div",{className:j().dynamic([["f02beb1531badd5c",["4x6"===b?`
                max-width: 100% !important;
                width: 100% !important;
                padding: 0 !important;
                border: none !important;
              `:`
                width: 105mm !important;
                max-width: 105mm !important;
                margin: 8mm auto 0 !important;
              `,"4x6"===b?".cut-hint { display: none !important; } @page { size: 100mm 150mm; margin: 2.5mm; }":"@page { size: A4 portrait; margin: 10mm; }"]]])+" flex items-center justify-between gap-3 px-3 py-2 border-b-2 border-black",children:[(0,r.jsx)("img",{src:"/thyaga/logo.png",alt:"Thyaga Mall",onError:t=>{t.target.src="/logo.png"},className:j().dynamic([["f02beb1531badd5c",["4x6"===b?`
                max-width: 100% !important;
                width: 100% !important;
                padding: 0 !important;
                border: none !important;
              `:`
                width: 105mm !important;
                max-width: 105mm !important;
                margin: 8mm auto 0 !important;
              `,"4x6"===b?".cut-hint { display: none !important; } @page { size: 100mm 150mm; margin: 2.5mm; }":"@page { size: A4 portrait; margin: 10mm; }"]]])+" h-7 w-auto object-contain"}),(0,r.jsxs)("div",{className:j().dynamic([["f02beb1531badd5c",["4x6"===b?`
                max-width: 100% !important;
                width: 100% !important;
                padding: 0 !important;
                border: none !important;
              `:`
                width: 105mm !important;
                max-width: 105mm !important;
                margin: 8mm auto 0 !important;
              `,"4x6"===b?".cut-hint { display: none !important; } @page { size: 100mm 150mm; margin: 2.5mm; }":"@page { size: A4 portrait; margin: 10mm; }"]]])+" text-right",children:[(0,r.jsx)("span",{className:j().dynamic([["f02beb1531badd5c",["4x6"===b?`
                max-width: 100% !important;
                width: 100% !important;
                padding: 0 !important;
                border: none !important;
              `:`
                width: 105mm !important;
                max-width: 105mm !important;
                margin: 8mm auto 0 !important;
              `,"4x6"===b?".cut-hint { display: none !important; } @page { size: 100mm 150mm; margin: 2.5mm; }":"@page { size: A4 portrait; margin: 10mm; }"]]])+" inline-block bg-black text-white text-[9px] font-extrabold tracking-widest uppercase px-2 py-0.5",children:"DELIVERY NOTE"}),(0,r.jsxs)("div",{className:j().dynamic([["f02beb1531badd5c",["4x6"===b?`
                max-width: 100% !important;
                width: 100% !important;
                padding: 0 !important;
                border: none !important;
              `:`
                width: 105mm !important;
                max-width: 105mm !important;
                margin: 8mm auto 0 !important;
              `,"4x6"===b?".cut-hint { display: none !important; } @page { size: 100mm 150mm; margin: 2.5mm; }":"@page { size: A4 portrait; margin: 10mm; }"]]])+" font-mono text-[10px] font-bold mt-0.5",children:["DATE: ",u||n.dispatch_date]})]})]}),(0,r.jsxs)("div",{className:j().dynamic([["f02beb1531badd5c",["4x6"===b?`
                max-width: 100% !important;
                width: 100% !important;
                padding: 0 !important;
                border: none !important;
              `:`
                width: 105mm !important;
                max-width: 105mm !important;
                margin: 8mm auto 0 !important;
              `,"4x6"===b?".cut-hint { display: none !important; } @page { size: 100mm 150mm; margin: 2.5mm; }":"@page { size: A4 portrait; margin: 10mm; }"]]])+" px-3 py-2 border-b-2 border-black bg-gray-50 flex items-center justify-between gap-2",children:[(0,r.jsxs)("div",{className:j().dynamic([["f02beb1531badd5c",["4x6"===b?`
                max-width: 100% !important;
                width: 100% !important;
                padding: 0 !important;
                border: none !important;
              `:`
                width: 105mm !important;
                max-width: 105mm !important;
                margin: 8mm auto 0 !important;
              `,"4x6"===b?".cut-hint { display: none !important; } @page { size: 100mm 150mm; margin: 2.5mm; }":"@page { size: A4 portrait; margin: 10mm; }"]]]),children:[(0,r.jsx)("div",{className:j().dynamic([["f02beb1531badd5c",["4x6"===b?`
                max-width: 100% !important;
                width: 100% !important;
                padding: 0 !important;
                border: none !important;
              `:`
                width: 105mm !important;
                max-width: 105mm !important;
                margin: 8mm auto 0 !important;
              `,"4x6"===b?".cut-hint { display: none !important; } @page { size: 100mm 150mm; margin: 2.5mm; }":"@page { size: A4 portrait; margin: 10mm; }"]]])+" text-[9px] font-extrabold uppercase tracking-wider text-gray-600",children:"Order Number"}),(0,r.jsx)("div",{className:j().dynamic([["f02beb1531badd5c",["4x6"===b?`
                max-width: 100% !important;
                width: 100% !important;
                padding: 0 !important;
                border: none !important;
              `:`
                width: 105mm !important;
                max-width: 105mm !important;
                margin: 8mm auto 0 !important;
              `,"4x6"===b?".cut-hint { display: none !important; } @page { size: 100mm 150mm; margin: 2.5mm; }":"@page { size: A4 portrait; margin: 10mm; }"]]])+" font-mono text-base font-black tracking-tight text-black",children:n.order_number})]}),(0,r.jsxs)("div",{className:j().dynamic([["f02beb1531badd5c",["4x6"===b?`
                max-width: 100% !important;
                width: 100% !important;
                padding: 0 !important;
                border: none !important;
              `:`
                width: 105mm !important;
                max-width: 105mm !important;
                margin: 8mm auto 0 !important;
              `,"4x6"===b?".cut-hint { display: none !important; } @page { size: 100mm 150mm; margin: 2.5mm; }":"@page { size: A4 portrait; margin: 10mm; }"]]])+" text-right font-mono text-[10px] font-bold",children:[(0,r.jsx)("div",{className:j().dynamic([["f02beb1531badd5c",["4x6"===b?`
                max-width: 100% !important;
                width: 100% !important;
                padding: 0 !important;
                border: none !important;
              `:`
                width: 105mm !important;
                max-width: 105mm !important;
                margin: 8mm auto 0 !important;
              `,"4x6"===b?".cut-hint { display: none !important; } @page { size: 100mm 150mm; margin: 2.5mm; }":"@page { size: A4 portrait; margin: 10mm; }"]]]),children:n.delivery_note_number}),(0,r.jsxs)("div",{className:j().dynamic([["f02beb1531badd5c",["4x6"===b?`
                max-width: 100% !important;
                width: 100% !important;
                padding: 0 !important;
                border: none !important;
              `:`
                width: 105mm !important;
                max-width: 105mm !important;
                margin: 8mm auto 0 !important;
              `,"4x6"===b?".cut-hint { display: none !important; } @page { size: 100mm 150mm; margin: 2.5mm; }":"@page { size: A4 portrait; margin: 10mm; }"]]]),children:[n.total_quantity," ",1===n.total_quantity?"ITEM":"ITEMS"]})]})]}),(w.trim()||v.trim())&&(0,r.jsxs)("div",{className:j().dynamic([["f02beb1531badd5c",["4x6"===b?`
                max-width: 100% !important;
                width: 100% !important;
                padding: 0 !important;
                border: none !important;
              `:`
                width: 105mm !important;
                max-width: 105mm !important;
                margin: 8mm auto 0 !important;
              `,"4x6"===b?".cut-hint { display: none !important; } @page { size: 100mm 150mm; margin: 2.5mm; }":"@page { size: A4 portrait; margin: 10mm; }"]]])+" px-3 py-1.5 border-b border-black flex items-center justify-between font-mono text-[10px] font-bold uppercase",children:[(0,r.jsx)("span",{className:j().dynamic([["f02beb1531badd5c",["4x6"===b?`
                max-width: 100% !important;
                width: 100% !important;
                padding: 0 !important;
                border: none !important;
              `:`
                width: 105mm !important;
                max-width: 105mm !important;
                margin: 8mm auto 0 !important;
              `,"4x6"===b?".cut-hint { display: none !important; } @page { size: 100mm 150mm; margin: 2.5mm; }":"@page { size: A4 portrait; margin: 10mm; }"]]]),children:w.trim()?`COURIER: ${w}`:"DISPATCH PARCEL"}),v.trim()&&(0,r.jsxs)("span",{className:j().dynamic([["f02beb1531badd5c",["4x6"===b?`
                max-width: 100% !important;
                width: 100% !important;
                padding: 0 !important;
                border: none !important;
              `:`
                width: 105mm !important;
                max-width: 105mm !important;
                margin: 8mm auto 0 !important;
              `,"4x6"===b?".cut-hint { display: none !important; } @page { size: 100mm 150mm; margin: 2.5mm; }":"@page { size: A4 portrait; margin: 10mm; }"]]]),children:["TRK: ",v]})]}),(0,r.jsxs)("div",{className:j().dynamic([["f02beb1531badd5c",["4x6"===b?`
                max-width: 100% !important;
                width: 100% !important;
                padding: 0 !important;
                border: none !important;
              `:`
                width: 105mm !important;
                max-width: 105mm !important;
                margin: 8mm auto 0 !important;
              `,"4x6"===b?".cut-hint { display: none !important; } @page { size: 100mm 150mm; margin: 2.5mm; }":"@page { size: A4 portrait; margin: 10mm; }"]]])+" px-3 py-3 border-b-2 border-black",children:[(0,r.jsx)("div",{className:j().dynamic([["f02beb1531badd5c",["4x6"===b?`
                max-width: 100% !important;
                width: 100% !important;
                padding: 0 !important;
                border: none !important;
              `:`
                width: 105mm !important;
                max-width: 105mm !important;
                margin: 8mm auto 0 !important;
              `,"4x6"===b?".cut-hint { display: none !important; } @page { size: 100mm 150mm; margin: 2.5mm; }":"@page { size: A4 portrait; margin: 10mm; }"]]])+" inline-block text-[9px] font-black uppercase tracking-widest border-b border-black pb-0.5 mb-1.5",children:"Deliver To (Customer Shipping Details)"}),(0,r.jsx)("div",{className:j().dynamic([["f02beb1531badd5c",["4x6"===b?`
                max-width: 100% !important;
                width: 100% !important;
                padding: 0 !important;
                border: none !important;
              `:`
                width: 105mm !important;
                max-width: 105mm !important;
                margin: 8mm auto 0 !important;
              `,"4x6"===b?".cut-hint { display: none !important; } @page { size: 100mm 150mm; margin: 2.5mm; }":"@page { size: A4 portrait; margin: 10mm; }"]]])+" text-[15px] font-black leading-tight text-black mb-1",children:n.recipient.name}),(0,r.jsx)("div",{className:j().dynamic([["f02beb1531badd5c",["4x6"===b?`
                max-width: 100% !important;
                width: 100% !important;
                padding: 0 !important;
                border: none !important;
              `:`
                width: 105mm !important;
                max-width: 105mm !important;
                margin: 8mm auto 0 !important;
              `,"4x6"===b?".cut-hint { display: none !important; } @page { size: 100mm 150mm; margin: 2.5mm; }":"@page { size: A4 portrait; margin: 10mm; }"]]])+" text-xs font-semibold leading-snug text-gray-900",children:n.recipient.address}),(0,r.jsxs)("div",{className:j().dynamic([["f02beb1531badd5c",["4x6"===b?`
                max-width: 100% !important;
                width: 100% !important;
                padding: 0 !important;
                border: none !important;
              `:`
                width: 105mm !important;
                max-width: 105mm !important;
                margin: 8mm auto 0 !important;
              `,"4x6"===b?".cut-hint { display: none !important; } @page { size: 100mm 150mm; margin: 2.5mm; }":"@page { size: A4 portrait; margin: 10mm; }"]]])+" text-xs font-extrabold uppercase mt-0.5",children:[n.recipient.city,n.recipient.postal_code?` - ${n.recipient.postal_code}`:""]}),(0,r.jsxs)("div",{className:j().dynamic([["f02beb1531badd5c",["4x6"===b?`
                max-width: 100% !important;
                width: 100% !important;
                padding: 0 !important;
                border: none !important;
              `:`
                width: 105mm !important;
                max-width: 105mm !important;
                margin: 8mm auto 0 !important;
              `,"4x6"===b?".cut-hint { display: none !important; } @page { size: 100mm 150mm; margin: 2.5mm; }":"@page { size: A4 portrait; margin: 10mm; }"]]])+" mt-2 inline-block border border-black bg-gray-50 px-2 py-0.5 font-mono text-xs font-black tracking-wide",children:["TEL: ",n.recipient.phone]}),F.trim()&&(0,r.jsxs)("div",{className:j().dynamic([["f02beb1531badd5c",["4x6"===b?`
                max-width: 100% !important;
                width: 100% !important;
                padding: 0 !important;
                border: none !important;
              `:`
                width: 105mm !important;
                max-width: 105mm !important;
                margin: 8mm auto 0 !important;
              `,"4x6"===b?".cut-hint { display: none !important; } @page { size: 100mm 150mm; margin: 2.5mm; }":"@page { size: A4 portrait; margin: 10mm; }"]]])+" mt-2 pt-1.5 border-t border-dashed border-gray-400 text-[10.5px]",children:[(0,r.jsx)("strong",{className:j().dynamic([["f02beb1531badd5c",["4x6"===b?`
                max-width: 100% !important;
                width: 100% !important;
                padding: 0 !important;
                border: none !important;
              `:`
                width: 105mm !important;
                max-width: 105mm !important;
                margin: 8mm auto 0 !important;
              `,"4x6"===b?".cut-hint { display: none !important; } @page { size: 100mm 150mm; margin: 2.5mm; }":"@page { size: A4 portrait; margin: 10mm; }"]]]),children:"Note:"})," ",F]})]}),(0,r.jsx)("div",{className:j().dynamic([["f02beb1531badd5c",["4x6"===b?`
                max-width: 100% !important;
                width: 100% !important;
                padding: 0 !important;
                border: none !important;
              `:`
                width: 105mm !important;
                max-width: 105mm !important;
                margin: 8mm auto 0 !important;
              `,"4x6"===b?".cut-hint { display: none !important; } @page { size: 100mm 150mm; margin: 2.5mm; }":"@page { size: A4 portrait; margin: 10mm; }"]]])+" "+`px-3 py-2 border-b-2 border-black font-mono text-xs font-black uppercase flex items-center justify-between ${n.totals.is_paid?"bg-gray-100 text-black":"bg-black text-white"}`,children:n.totals.is_paid?(0,r.jsxs)(r.Fragment,{children:[(0,r.jsx)("span",{className:j().dynamic([["f02beb1531badd5c",["4x6"===b?`
                max-width: 100% !important;
                width: 100% !important;
                padding: 0 !important;
                border: none !important;
              `:`
                width: 105mm !important;
                max-width: 105mm !important;
                margin: 8mm auto 0 !important;
              `,"4x6"===b?".cut-hint { display: none !important; } @page { size: 100mm 150mm; margin: 2.5mm; }":"@page { size: A4 portrait; margin: 10mm; }"]]]),children:"PREPAID ORDER"}),(0,r.jsx)("span",{className:j().dynamic([["f02beb1531badd5c",["4x6"===b?`
                max-width: 100% !important;
                width: 100% !important;
                padding: 0 !important;
                border: none !important;
              `:`
                width: 105mm !important;
                max-width: 105mm !important;
                margin: 8mm auto 0 !important;
              `,"4x6"===b?".cut-hint { display: none !important; } @page { size: 100mm 150mm; margin: 2.5mm; }":"@page { size: A4 portrait; margin: 10mm; }"]]]),children:"DO NOT COLLECT CASH"})]}):(0,r.jsxs)(r.Fragment,{children:[(0,r.jsx)("span",{className:j().dynamic([["f02beb1531badd5c",["4x6"===b?`
                max-width: 100% !important;
                width: 100% !important;
                padding: 0 !important;
                border: none !important;
              `:`
                width: 105mm !important;
                max-width: 105mm !important;
                margin: 8mm auto 0 !important;
              `,"4x6"===b?".cut-hint { display: none !important; } @page { size: 100mm 150mm; margin: 2.5mm; }":"@page { size: A4 portrait; margin: 10mm; }"]]]),children:"COD • COLLECT CASH"}),(0,r.jsxs)("span",{className:j().dynamic([["f02beb1531badd5c",["4x6"===b?`
                max-width: 100% !important;
                width: 100% !important;
                padding: 0 !important;
                border: none !important;
              `:`
                width: 105mm !important;
                max-width: 105mm !important;
                margin: 8mm auto 0 !important;
              `,"4x6"===b?".cut-hint { display: none !important; } @page { size: 100mm 150mm; margin: 2.5mm; }":"@page { size: A4 portrait; margin: 10mm; }"]]]),children:["RS. ",Number(n.totals.amount_to_collect).toFixed(2)]})]})}),(0,r.jsxs)("div",{className:j().dynamic([["f02beb1531badd5c",["4x6"===b?`
                max-width: 100% !important;
                width: 100% !important;
                padding: 0 !important;
                border: none !important;
              `:`
                width: 105mm !important;
                max-width: 105mm !important;
                margin: 8mm auto 0 !important;
              `,"4x6"===b?".cut-hint { display: none !important; } @page { size: 100mm 150mm; margin: 2.5mm; }":"@page { size: A4 portrait; margin: 10mm; }"]]])+" px-3 py-2 border-b-2 border-black text-[11px]",children:[(0,r.jsxs)("div",{className:j().dynamic([["f02beb1531badd5c",["4x6"===b?`
                max-width: 100% !important;
                width: 100% !important;
                padding: 0 !important;
                border: none !important;
              `:`
                width: 105mm !important;
                max-width: 105mm !important;
                margin: 8mm auto 0 !important;
              `,"4x6"===b?".cut-hint { display: none !important; } @page { size: 100mm 150mm; margin: 2.5mm; }":"@page { size: A4 portrait; margin: 10mm; }"]]])+" flex justify-between text-[9px] font-extrabold uppercase tracking-wider text-gray-600 mb-1",children:[(0,r.jsx)("span",{className:j().dynamic([["f02beb1531badd5c",["4x6"===b?`
                max-width: 100% !important;
                width: 100% !important;
                padding: 0 !important;
                border: none !important;
              `:`
                width: 105mm !important;
                max-width: 105mm !important;
                margin: 8mm auto 0 !important;
              `,"4x6"===b?".cut-hint { display: none !important; } @page { size: 100mm 150mm; margin: 2.5mm; }":"@page { size: A4 portrait; margin: 10mm; }"]]]),children:"Parcel Contents"}),(0,r.jsxs)("span",{className:j().dynamic([["f02beb1531badd5c",["4x6"===b?`
                max-width: 100% !important;
                width: 100% !important;
                padding: 0 !important;
                border: none !important;
              `:`
                width: 105mm !important;
                max-width: 105mm !important;
                margin: 8mm auto 0 !important;
              `,"4x6"===b?".cut-hint { display: none !important; } @page { size: 100mm 150mm; margin: 2.5mm; }":"@page { size: A4 portrait; margin: 10mm; }"]]]),children:["Total: Rs. ",Number(n.totals.total).toFixed(2)]})]}),(0,r.jsx)("ul",{className:j().dynamic([["f02beb1531badd5c",["4x6"===b?`
                max-width: 100% !important;
                width: 100% !important;
                padding: 0 !important;
                border: none !important;
              `:`
                width: 105mm !important;
                max-width: 105mm !important;
                margin: 8mm auto 0 !important;
              `,"4x6"===b?".cut-hint { display: none !important; } @page { size: 100mm 150mm; margin: 2.5mm; }":"@page { size: A4 portrait; margin: 10mm; }"]]])+" font-mono text-[10px] space-y-0.5",children:n.items.map((t,e)=>(0,r.jsxs)("li",{className:j().dynamic([["f02beb1531badd5c",["4x6"===b?`
                max-width: 100% !important;
                width: 100% !important;
                padding: 0 !important;
                border: none !important;
              `:`
                width: 105mm !important;
                max-width: 105mm !important;
                margin: 8mm auto 0 !important;
              `,"4x6"===b?".cut-hint { display: none !important; } @page { size: 100mm 150mm; margin: 2.5mm; }":"@page { size: A4 portrait; margin: 10mm; }"]]]),children:[t.quantity,"x ",t.product_name,t.sku?` [${t.sku}]`:""]},t.id||e))})]}),(0,r.jsxs)("div",{className:j().dynamic([["f02beb1531badd5c",["4x6"===b?`
                max-width: 100% !important;
                width: 100% !important;
                padding: 0 !important;
                border: none !important;
              `:`
                width: 105mm !important;
                max-width: 105mm !important;
                margin: 8mm auto 0 !important;
              `,"4x6"===b?".cut-hint { display: none !important; } @page { size: 100mm 150mm; margin: 2.5mm; }":"@page { size: A4 portrait; margin: 10mm; }"]]])+" px-3 py-2 border-b border-black bg-gray-50 text-[10.5px] leading-snug",children:[(0,r.jsx)("div",{className:j().dynamic([["f02beb1531badd5c",["4x6"===b?`
                max-width: 100% !important;
                width: 100% !important;
                padding: 0 !important;
                border: none !important;
              `:`
                width: 105mm !important;
                max-width: 105mm !important;
                margin: 8mm auto 0 !important;
              `,"4x6"===b?".cut-hint { display: none !important; } @page { size: 100mm 150mm; margin: 2.5mm; }":"@page { size: A4 portrait; margin: 10mm; }"]]])+" inline-block text-[9px] font-black uppercase tracking-widest border-b border-black pb-0.5 mb-1",children:"From (Store Return Address)"}),(0,r.jsx)("div",{className:j().dynamic([["f02beb1531badd5c",["4x6"===b?`
                max-width: 100% !important;
                width: 100% !important;
                padding: 0 !important;
                border: none !important;
              `:`
                width: 105mm !important;
                max-width: 105mm !important;
                margin: 8mm auto 0 !important;
              `,"4x6"===b?".cut-hint { display: none !important; } @page { size: 100mm 150mm; margin: 2.5mm; }":"@page { size: A4 portrait; margin: 10mm; }"]]])+" font-extrabold uppercase",children:R}),(0,r.jsx)("div",{className:j().dynamic([["f02beb1531badd5c",["4x6"===b?`
                max-width: 100% !important;
                width: 100% !important;
                padding: 0 !important;
                border: none !important;
              `:`
                width: 105mm !important;
                max-width: 105mm !important;
                margin: 8mm auto 0 !important;
              `,"4x6"===b?".cut-hint { display: none !important; } @page { size: 100mm 150mm; margin: 2.5mm; }":"@page { size: A4 portrait; margin: 10mm; }"]]]),children:$}),(0,r.jsxs)("div",{className:j().dynamic([["f02beb1531badd5c",["4x6"===b?`
                max-width: 100% !important;
                width: 100% !important;
                padding: 0 !important;
                border: none !important;
              `:`
                width: 105mm !important;
                max-width: 105mm !important;
                margin: 8mm auto 0 !important;
              `,"4x6"===b?".cut-hint { display: none !important; } @page { size: 100mm 150mm; margin: 2.5mm; }":"@page { size: A4 portrait; margin: 10mm; }"]]]),children:[(0,r.jsx)("strong",{className:j().dynamic([["f02beb1531badd5c",["4x6"===b?`
                max-width: 100% !important;
                width: 100% !important;
                padding: 0 !important;
                border: none !important;
              `:`
                width: 105mm !important;
                max-width: 105mm !important;
                margin: 8mm auto 0 !important;
              `,"4x6"===b?".cut-hint { display: none !important; } @page { size: 100mm 150mm; margin: 2.5mm; }":"@page { size: A4 portrait; margin: 10mm; }"]]]),children:"Contact:"})," ",I]})]}),(0,r.jsxs)("div",{className:j().dynamic([["f02beb1531badd5c",["4x6"===b?`
                max-width: 100% !important;
                width: 100% !important;
                padding: 0 !important;
                border: none !important;
              `:`
                width: 105mm !important;
                max-width: 105mm !important;
                margin: 8mm auto 0 !important;
              `,"4x6"===b?".cut-hint { display: none !important; } @page { size: 100mm 150mm; margin: 2.5mm; }":"@page { size: A4 portrait; margin: 10mm; }"]]])+" px-3 py-1.5 flex justify-between items-center font-mono text-[9px] font-bold",children:[(0,r.jsx)("span",{className:j().dynamic([["f02beb1531badd5c",["4x6"===b?`
                max-width: 100% !important;
                width: 100% !important;
                padding: 0 !important;
                border: none !important;
              `:`
                width: 105mm !important;
                max-width: 105mm !important;
                margin: 8mm auto 0 !important;
              `,"4x6"===b?".cut-hint { display: none !important; } @page { size: 100mm 150mm; margin: 2.5mm; }":"@page { size: A4 portrait; margin: 10mm; }"]]]),children:"HANDLE WITH CARE"}),(0,r.jsx)("span",{className:j().dynamic([["f02beb1531badd5c",["4x6"===b?`
                max-width: 100% !important;
                width: 100% !important;
                padding: 0 !important;
                border: none !important;
              `:`
                width: 105mm !important;
                max-width: 105mm !important;
                margin: 8mm auto 0 !important;
              `,"4x6"===b?".cut-hint { display: none !important; } @page { size: 100mm 150mm; margin: 2.5mm; }":"@page { size: A4 portrait; margin: 10mm; }"]]]),children:"RCV SIGN: __________________"})]})]})]}):null})]}),(0,r.jsx)(j(),{id:"f02beb1531badd5c",dynamic:["4x6"===b?`
                max-width: 100% !important;
                width: 100% !important;
                padding: 0 !important;
                border: none !important;
              `:`
                width: 105mm !important;
                max-width: 105mm !important;
                margin: 8mm auto 0 !important;
              `,"4x6"===b?".cut-hint { display: none !important; } @page { size: 100mm 150mm; margin: 2.5mm; }":"@page { size: A4 portrait; margin: 10mm; }"],children:`@media print{body{background:#fff!important;padding:0!important;margin:0!important}.no-print,.delivery-note-modal-backdrop>*:not(.delivery-note-modal-shell),header,footer,nav,aside{display:none!important}.delivery-note-modal-backdrop{position:static!important;background:#fff!important;padding:0!important}.delivery-note-modal-shell{max-width:100%!important;max-height:none!important;box-shadow:none!important;border-radius:0!important;background:#fff!important}.printable-delivery-note-content{display:block!important;padding:0!important;margin:0!important;background:#fff!important;overflow:visible!important}.delivery-sticker-cut-frame{box-shadow:none!important;${"4x6"===b?`
                max-width: 100% !important;
                width: 100% !important;
                padding: 0 !important;
                border: none !important;
              `:`
                width: 105mm !important;
                max-width: 105mm !important;
                margin: 8mm auto 0 !important;
              `}}${"4x6"===b?".cut-hint { display: none !important; } @page { size: 100mm 150mm; margin: 2.5mm; }":"@page { size: A4 portrait; margin: 10mm; }"}
        }`})]})}let F=[{value:"pending",label:"Pending",accentClass:"accent-amber-600 focus:ring-amber-500",headerClass:"text-amber-700"},{value:"processing",label:"Processing",accentClass:"accent-purple-700 focus:ring-purple-600",headerClass:"text-purple-700"},{value:"shipped",label:"Shipped",accentClass:"accent-blue-600 focus:ring-blue-500",headerClass:"text-blue-700"},{value:"delivered",label:"Delivered",accentClass:"accent-emerald-600 focus:ring-emerald-500",headerClass:"text-emerald-700"},{value:"cancelled",label:"Cancelled",accentClass:"accent-red-600 focus:ring-red-500",headerClass:"text-red-700"}];function T(t){let e=new Map,a=t?.merchant_dispatches??[];return t?.items?.forEach(t=>{let r=t.product?.merchant,i=r?.id??null,n=null!==i?String(i):"direct",m=t.product?.cost_price,d=null!=m&&""!==m?Number(m):null,s=null===d||Number.isNaN(d)?null:d,o=null!==s?s*t.quantity:null,l=e.get(n);if(!l){let t=a.find(t=>(t.merchant_id??null)===i)??null;l={key:n,id:i,name:r?.name??"Thyaga In-House / Direct",code:r?.code??null,email:r?.email??"",items:[],itemSummary:[],totalUnits:0,costTotal:0,hasAllCosts:!0,dispatch:t},e.set(n,l)}l.items.push({productName:t.product_name,quantity:t.quantity,sku:t.product?.sku??null,unitCost:s,lineCostTotal:o}),l.itemSummary.push(`${t.product_name} \xd7${t.quantity}`),l.totalUnits+=t.quantity,null===o?l.hasAllCosts=!1:l.costTotal+=o}),Array.from(e.values())}function R(){let[t,e]=(0,i.useState)([]),[a,h]=(0,i.useState)({current_page:1,last_page:1,total:0}),[u,w]=(0,i.useState)(""),[j,f]=(0,i.useState)(""),[N,v]=(0,i.useState)(!0),[k,A]=(0,i.useState)(null),[z,_]=(0,i.useState)(null),[C,E]=(0,i.useState)(null),[D,R]=(0,i.useState)(null),[$,P]=(0,i.useState)(!1),[I,M]=(0,i.useState)(!1),[U,H]=(0,i.useState)({}),[Y,q]=(0,i.useState)([]),[W,G]=(0,i.useState)("processing"),[K,V]=(0,i.useState)(!1),[J,B]=(0,i.useState)(!1),[Q,X]=(0,i.useState)(null),[Z,tt]=(0,i.useState)(!1),[te,ta]=(0,i.useState)([]),[tr,ti]=(0,i.useState)({}),[tn,tm]=(0,i.useState)(!1),[td,ts]=(0,i.useState)(null),[to,tl]=(0,i.useState)(null),[tp,tc]=(0,i.useState)(null),[tx,tb]=(0,i.useState)(null),th=T(k),tg=t=>{ts(null),tl(null);let e=T(t);ta(e.filter(t=>!t.dispatch).map(t=>t.key));let a={};e.forEach(t=>{a[t.key]=t.dispatch?.recipient_email||t.email||""}),ti(a)},tu=t=>{A(null),_(t),tg(t)},ty=t=>{tl(null),ta(e=>e.includes(t)?e.filter(e=>e!==t):[...e,t])},tw=async t=>{if(!t||0===te.length)return;let a=localStorage.getItem("thyaga_admin_token")||"";if(!a)return;let r=T(t).find(t=>te.includes(t.key)&&!(tr[t.key]||t.email||"").trim());if(r)return void tl(`Please enter a valid email address for ${r.name}.`);let i={};te.forEach(t=>{let e=(tr[t]||"").trim();e&&(i[t]=e)}),tm(!0),tl(null),ts(null);try{let r=await g.F.sendAdminOrderToMerchants(a,t.id,{merchant_keys:te,emails:i});if(r.success){let a=r.data.merchant_dispatches;A(e=>e&&e.id===t.id?{...e,merchant_dispatches:a}:e),_(e=>e&&e.id===t.id?{...e,merchant_dispatches:a}:e),e(e=>e.map(e=>e.id===t.id?{...e,merchant_dispatches:a}:e)),ta([]),ts(r.message),tf(r.message)}}catch(e){let t=e instanceof Error?e.message:"Failed to send order to selected merchants.";tl(t)}finally{tm(!1)}},tj=async(t=1,a=j)=>{let r=localStorage.getItem("thyaga_admin_token")||"";if(r){v(!0);try{let i=await g.F.getAdminOrders(r,{page:t,status:u||void 0,search:a||void 0});i.success&&(e(i.data),h(i.pagination),q([]))}catch{}finally{v(!1)}}};(0,i.useEffect)(()=>{let t=localStorage.getItem("thyaga_admin_token");if(!t)return;let e=localStorage.getItem("thyaga_admin_user");if(e)try{let t=JSON.parse(e);B(t?.role==="super_admin")}catch{}let a=!1;return g.F.getAdminMe(t).then(t=>{!a&&t.success&&t.admin&&B("super_admin"===t.admin.role)}).catch(()=>{}),()=>{a=!0}},[]),(0,i.useEffect)(()=>{let t=new URLSearchParams(window.location.search).get("search");if(t&&!j){f(t),tj(1,t),window.history.replaceState(null,"",window.location.pathname);return}tj(1)},[u]);let tf=t=>{tb(null),tc(t),setTimeout(()=>tc(null),3e3)},tN=async t=>{if(!k)return;let r=localStorage.getItem("thyaga_admin_token")||"";if(r){M(!0);try{let i=await g.F.updateAdminOrderStatus(r,k.id,t);i.success&&(A(t=>t?{...t,order_status:i.data.order_status}:i.data),e(t=>t.map(t=>t.id===k.id?{...t,order_status:i.data.order_status}:t)),tf(`Order #${k.order_number} status changed to ${t.toUpperCase()}`),u&&u!==t&&tj(a.current_page))}catch{tb("Could not update order status. Please try again.")}finally{M(!1)}}},tv=async(t,r)=>{if(t.order_status===r||U[t.id])return;let i=localStorage.getItem("thyaga_admin_token")||"";if(!i)return;let n=t.order_status;H(e=>({...e,[t.id]:!0})),e(e=>e.map(e=>e.id===t.id?{...e,order_status:r}:e)),k?.id===t.id&&A(t=>t?{...t,order_status:r}:null);try{let n=await g.F.updateAdminOrderStatus(i,t.id,r);if(n.success){let r=n.data.order_status;e(e=>e.map(e=>e.id===t.id?{...e,order_status:r}:e)),k?.id===t.id&&A(t=>t?{...t,order_status:r}:null),tf(`Order #${t.order_number} updated to ${r.toUpperCase()}`),u&&u!==r&&tj(a.current_page)}else throw Error("Failed to update status")}catch{e(e=>e.map(e=>e.id===t.id?{...e,order_status:n}:e)),k?.id===t.id&&A(t=>t?{...t,order_status:n}:null),tb(`Could not update Order #${t.order_number} status.`)}finally{H(e=>{let a={...e};return delete a[t.id],a})}},tk=t.length>0&&t.every(t=>Y.includes(t.id)),tA=async()=>{if(0===Y.length||K)return;let t=localStorage.getItem("thyaga_admin_token")||"";if(t){V(!0),tb(null);try{let r=await g.F.bulkUpdateAdminOrderStatus(t,Y,W);if(r.success){let t=new Set(r.data.order_ids),i=r.data.order_status;e(e=>e.map(e=>t.has(e.id)?{...e,order_status:i}:e)),k&&t.has(k.id)&&A(t=>t?{...t,order_status:i}:null),q([]),tf(r.message),u&&u!==i&&tj(a.current_page)}else tb("Could not apply bulk status update. Please try again.")}catch(t){tb(t instanceof Error?t.message:"Could not apply bulk status update. Please try again.")}finally{V(!1)}}},tz=async()=>{if(!Q||Z||!J)return;let r=localStorage.getItem("thyaga_admin_token")||"";if(!r)return;tt(!0),tb(null);let i=Q.id,n=t.length-1;try{let t=await g.F.deleteAdminOrder(r,i);t.success?(e(t=>t.filter(t=>t.id!==i)),q(t=>t.filter(t=>t!==i)),h(t=>({...t,total:Math.max(0,t.total-1)})),k?.id===i&&A(null),z?.id===i&&_(null),X(null),tf(t.message),0===n&&a.current_page>1&&tj(a.current_page-1)):tb("Could not delete the order. Please try again.")}catch(t){tb(t instanceof Error?t.message:"Failed to delete the order.")}finally{tt(!1)}};return(0,r.jsxs)("div",{className:"space-y-6",children:[(0,r.jsxs)("div",{className:`space-y-6 ${D||C?"print:hidden":""}`,children:[(0,r.jsxs)("div",{className:"bg-white rounded-2xl border border-gray-200/80 p-6 shadow-xs flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4",children:[(0,r.jsxs)("div",{children:[(0,r.jsx)("h1",{className:"text-xl sm:text-2xl font-black text-gray-900",children:"Order Fulfillment"}),(0,r.jsx)("p",{className:"text-xs text-gray-500",children:"Track and dispatch customer orders across Sri Lanka"})]}),(0,r.jsx)("button",{type:"button",onClick:()=>P(!0),className:"px-4 py-2 rounded-lg border border-purple-200 bg-purple-50 hover:bg-[#36135d] hover:text-white text-[#36135d] text-xs font-bold transition cursor-pointer",children:"Order numbers"})]}),tp&&(0,r.jsxs)("div",{className:"p-3 bg-emerald-50 border border-emerald-200 text-emerald-800 text-xs rounded-xl font-semibold flex items-center gap-2",children:[(0,r.jsx)(n.A,{className:"w-4 h-4 text-emerald-600"}),(0,r.jsx)("span",{children:tp})]}),tx&&(0,r.jsxs)("div",{className:"p-3 bg-red-50 border border-red-200 text-red-800 text-xs rounded-xl font-semibold flex items-center justify-between gap-2",children:[(0,r.jsx)("span",{children:tx}),(0,r.jsx)("button",{type:"button",onClick:()=>tb(null),className:"text-red-500 hover:text-red-700 cursor-pointer",children:(0,r.jsx)(m.A,{className:"w-4 h-4"})})]}),(0,r.jsxs)("div",{className:"bg-white p-4 rounded-xl border border-gray-200/80 shadow-xs flex flex-wrap items-center justify-between gap-4",children:[(0,r.jsxs)("form",{onSubmit:t=>{t.preventDefault(),tj(1)},className:"flex-1 max-w-md flex gap-2",children:[(0,r.jsx)("input",{type:"text",placeholder:"Search by order number or customer name...",value:j,onChange:t=>f(t.target.value),className:"flex-1 px-3 py-2 text-xs border border-gray-300 rounded-lg focus:outline-hidden focus:border-[#36135d]"}),(0,r.jsx)("button",{type:"submit",className:"bg-gray-100 hover:bg-[#36135d] hover:text-white px-3 py-2 rounded-lg text-xs font-bold transition cursor-pointer",children:(0,r.jsx)(d.A,{className:"w-3.5 h-3.5"})})]}),(0,r.jsxs)("div",{className:"flex items-center gap-2",children:[(0,r.jsx)("span",{className:"text-xs text-gray-500",children:"Status:"}),(0,r.jsxs)("select",{value:u,onChange:t=>w(t.target.value),className:"bg-gray-50 border border-gray-200 text-xs rounded-lg px-3 py-2 focus:outline-hidden",children:[(0,r.jsx)("option",{value:"",children:"All Orders"}),(0,r.jsx)("option",{value:"pending",children:"Pending"}),(0,r.jsx)("option",{value:"processing",children:"Processing"}),(0,r.jsx)("option",{value:"shipped",children:"Shipped"}),(0,r.jsx)("option",{value:"delivered",children:"Delivered"}),(0,r.jsx)("option",{value:"cancelled",children:"Cancelled"})]})]})]}),Y.length>0&&(0,r.jsxs)("div",{className:"bg-purple-50 border border-purple-200 rounded-xl px-4 py-3 flex flex-wrap items-center justify-between gap-3 shadow-xs",children:[(0,r.jsxs)("div",{className:"flex items-center gap-3 text-xs",children:[(0,r.jsxs)("span",{className:"inline-flex items-center gap-1.5 font-bold text-[#36135d]",children:[(0,r.jsx)(n.A,{className:"w-4 h-4"}),(0,r.jsxs)("span",{children:[Y.length," order",1===Y.length?"":"s"," selected"]})]}),(0,r.jsx)("button",{type:"button",onClick:()=>q([]),disabled:K,className:"text-gray-500 hover:text-gray-800 underline font-medium cursor-pointer disabled:opacity-50",children:"Clear selection"})]}),(0,r.jsxs)("div",{className:"flex flex-wrap items-center gap-2",children:[(0,r.jsx)("label",{htmlFor:"bulk-order-status",className:"text-xs font-semibold text-gray-700",children:"Set status to:"}),(0,r.jsx)("select",{id:"bulk-order-status",value:W,onChange:t=>G(t.target.value),disabled:K,className:"bg-white border border-purple-200 text-xs font-semibold text-gray-800 rounded-lg px-3 py-1.5 focus:outline-hidden focus:border-[#36135d]",children:F.map(t=>(0,r.jsx)("option",{value:t.value,children:t.label},t.value))}),(0,r.jsxs)("button",{type:"button",onClick:tA,disabled:K,className:"bg-[#36135d] hover:bg-[#4c1c82] disabled:opacity-60 text-white px-4 py-1.5 rounded-lg text-xs font-bold transition cursor-pointer disabled:cursor-not-allowed flex items-center gap-1.5 shadow-xs",children:[K&&(0,r.jsx)(s.A,{className:"w-3.5 h-3.5 animate-spin"}),(0,r.jsx)("span",{children:K?"Applying...":"Apply Status"})]})]})]}),(0,r.jsx)("div",{className:"bg-white rounded-2xl border border-gray-200/80 shadow-xs overflow-hidden",children:(0,r.jsx)("div",{className:"overflow-x-auto",children:N?(0,r.jsxs)("div",{className:"p-16 flex flex-col items-center justify-center text-gray-400",children:[(0,r.jsx)(s.A,{className:"w-8 h-8 animate-spin text-[#36135d] mb-2"}),(0,r.jsx)("span",{className:"text-xs font-semibold",children:"Loading orders..."})]}):0===t.length?(0,r.jsx)("div",{className:"p-16 text-center text-xs text-gray-400",children:"No orders found."}):(0,r.jsxs)("table",{className:"w-full text-left text-xs",children:[(0,r.jsx)("thead",{className:"bg-gray-50 text-gray-500 font-bold uppercase text-[10px] border-b border-gray-100",children:(0,r.jsxs)("tr",{children:[(0,r.jsx)("th",{className:"p-3 w-10 text-center",children:(0,r.jsx)("input",{type:"checkbox",checked:tk,onChange:()=>{q(tk?[]:t.map(t=>t.id))},"aria-label":"Select all orders on this page",title:"Select all on this page",className:"w-4 h-4 rounded border-gray-300 text-[#36135d] accent-[#36135d] cursor-pointer"})}),(0,r.jsx)("th",{className:"p-3",children:"Order Number"}),(0,r.jsx)("th",{className:"p-3",children:"Customer"}),(0,r.jsx)("th",{className:"p-3",children:"Destination"}),(0,r.jsx)("th",{className:"p-3",children:"Total Amount"}),(0,r.jsx)("th",{className:"p-3",children:"Payment"}),(0,r.jsx)("th",{className:"p-3",children:"Status"}),F.map(t=>(0,r.jsx)("th",{className:`px-2 py-3 text-center whitespace-nowrap ${t.headerClass}`,children:t.label},t.value)),(0,r.jsx)("th",{className:"p-3 text-right",children:"Actions"})]})}),(0,r.jsx)("tbody",{className:"divide-y divide-gray-100",children:t.map(t=>{let e=!!U[t.id],a=Y.includes(t.id);return(0,r.jsxs)("tr",{className:`transition ${a?"bg-purple-50/50 hover:bg-purple-50/70":"hover:bg-gray-50/50"}`,children:[(0,r.jsx)("td",{className:"p-3 text-center",children:(0,r.jsx)("input",{type:"checkbox",checked:a,disabled:K,onChange:()=>{var e;return e=t.id,void q(t=>t.includes(e)?t.filter(t=>t!==e):[...t,e])},"aria-label":`Select order ${t.order_number}`,className:"w-4 h-4 rounded border-gray-300 text-[#36135d] accent-[#36135d] cursor-pointer disabled:opacity-50"})}),(0,r.jsx)("td",{className:"p-3 font-bold text-[#36135d] whitespace-nowrap",children:t.order_number}),(0,r.jsxs)("td",{className:"p-3",children:[(0,r.jsx)("div",{className:"font-semibold text-gray-900",children:t.customer_name}),(0,r.jsx)("div",{className:"text-[10px] text-gray-400",children:t.customer_phone})]}),(0,r.jsx)("td",{className:"p-3 text-gray-600",children:"pickup"===t.delivery_method?(0,r.jsx)("span",{className:"inline-block rounded-full bg-emerald-100 px-2 py-0.5 text-[10px] font-bold uppercase text-emerald-800 whitespace-nowrap",children:"Store Pickup"}):t.shipping_city}),(0,r.jsxs)("td",{className:"p-3 font-black text-gray-900 whitespace-nowrap",children:["Rs. ",Number(t.total).toLocaleString()]}),(0,r.jsx)("td",{className:"p-3 uppercase font-semibold text-gray-600",children:t.payment_method}),(0,r.jsx)("td",{className:"p-3",children:(0,r.jsxs)("div",{className:"flex items-center gap-1.5",children:[(0,r.jsx)("span",{className:`px-2 py-0.5 rounded-full text-[10px] font-black uppercase whitespace-nowrap ${"delivered"===t.order_status?"bg-emerald-100 text-emerald-800":"shipped"===t.order_status?"bg-blue-100 text-blue-800":"processing"===t.order_status?"bg-purple-100 text-purple-800":"cancelled"===t.order_status?"bg-red-100 text-red-800":"bg-amber-100 text-amber-800"}`,children:t.order_status}),e&&(0,r.jsx)(s.A,{className:"w-3 h-3 animate-spin text-[#36135d] shrink-0"})]})}),F.map(a=>{let i=t.order_status===a.value;return(0,r.jsx)("td",{className:"px-2 py-3 text-center",children:(0,r.jsx)("input",{type:"checkbox",checked:i,disabled:e,onChange:()=>tv(t,a.value),"aria-label":`Set order ${t.order_number} status to ${a.label}`,title:`Mark as ${a.label}`,className:`w-4 h-4 rounded border-gray-300 cursor-pointer disabled:opacity-50 disabled:cursor-wait ${a.accentClass}`})},a.value)}),(0,r.jsx)("td",{className:"p-3 text-right",children:(0,r.jsxs)("div",{className:"flex items-center justify-end gap-1.5",children:[(0,r.jsxs)("button",{onClick:()=>E({id:t.id,order_number:t.order_number}),className:"bg-purple-50 hover:bg-[#36135d] hover:text-white text-[#36135d] px-2.5 py-1.5 rounded-lg font-bold text-xs transition cursor-pointer flex items-center gap-1 border border-purple-200 whitespace-nowrap",title:"Generate Merchant Waybill",children:[(0,r.jsx)(o.A,{className:"w-3.5 h-3.5"}),(0,r.jsx)("span",{children:"Waybill"})]}),(()=>{let e=T(t);if(0===e.length)return null;let a=e.filter(t=>!!t.dispatch).length,i=a===e.length;return(0,r.jsxs)("button",{type:"button",onClick:()=>tu(t),className:`px-2.5 py-1.5 rounded-lg font-bold text-xs transition cursor-pointer flex items-center gap-1 border whitespace-nowrap ${i?"bg-emerald-50 hover:bg-emerald-700 hover:text-white text-emerald-700 border-emerald-200":"bg-indigo-50 hover:bg-indigo-700 hover:text-white text-indigo-700 border-indigo-200"}`,title:`Send separated waybill / order to merchant (${a} of ${e.length} sent)`,children:[(0,r.jsx)(l.A,{className:"w-3.5 h-3.5"}),(0,r.jsx)("span",{children:"Send Waybill"}),(0,r.jsxs)("span",{className:`px-1.5 py-0.5 rounded-full text-[9px] font-bold leading-none ${i?"bg-emerald-100 text-emerald-800":a>0?"bg-amber-100 text-amber-800":"bg-white/90 text-indigo-800"}`,children:[a,"/",e.length]})]})})(),"pickup"!==t.delivery_method&&(0,r.jsxs)("button",{type:"button",onClick:()=>R({id:t.id,order_number:t.order_number}),className:"bg-emerald-50 hover:bg-emerald-700 hover:text-white text-emerald-700 px-2.5 py-1.5 rounded-lg font-bold text-xs transition cursor-pointer flex items-center gap-1 border border-emerald-200 whitespace-nowrap",title:"Generate Customer Delivery Note",children:[(0,r.jsx)(p.A,{className:"w-3.5 h-3.5"}),(0,r.jsx)("span",{children:"Delivery Note"})]}),(0,r.jsxs)("button",{onClick:()=>{_(null),A(t),tg(t)},className:"bg-gray-100 hover:bg-gray-800 hover:text-white text-gray-700 px-2.5 py-1.5 rounded-lg font-bold text-xs transition cursor-pointer flex items-center gap-1",children:[(0,r.jsx)(c.A,{className:"w-3.5 h-3.5"}),(0,r.jsx)("span",{children:"Manage"})]}),J&&(0,r.jsx)("button",{type:"button",onClick:()=>X(t),className:"bg-rose-50 hover:bg-rose-600 hover:text-white text-rose-600 px-2 py-1.5 rounded-lg font-bold text-xs transition cursor-pointer flex items-center gap-1 border border-rose-200",title:"Delete order and restore product stock (Super Admin only)","aria-label":`Delete order ${t.order_number}`,children:(0,r.jsx)(x.A,{className:"w-3.5 h-3.5"})})]})})]},t.id)})})]})})}),a.last_page>1&&(0,r.jsxs)("div",{className:"bg-white p-3 rounded-xl border border-gray-100 flex items-center justify-between text-xs text-gray-600",children:[(0,r.jsxs)("span",{children:["Page ",a.current_page," of ",a.last_page," (",a.total," total orders)"]}),(0,r.jsxs)("div",{className:"flex gap-2",children:[(0,r.jsx)("button",{disabled:a.current_page<=1,onClick:()=>tj(a.current_page-1),className:"px-3 py-1 rounded border border-gray-200 disabled:opacity-40 hover:bg-gray-50 cursor-pointer",children:"Previous"}),(0,r.jsx)("button",{disabled:a.current_page>=a.last_page,onClick:()=>tj(a.current_page+1),className:"px-3 py-1 rounded border border-gray-200 disabled:opacity-40 hover:bg-gray-50 cursor-pointer",children:"Next"})]})]}),k&&(0,r.jsx)("div",{className:"fixed inset-0 z-50 overflow-y-auto bg-black/50 backdrop-blur-xs flex items-center justify-center p-4",children:(0,r.jsxs)("div",{className:"bg-white rounded-2xl max-w-lg w-full max-h-[92vh] overflow-y-auto p-6 shadow-2xl space-y-4",children:[(0,r.jsxs)("div",{className:"flex items-center justify-between border-b border-gray-100 pb-3",children:[(0,r.jsxs)("div",{children:[(0,r.jsxs)("h3",{className:"text-base font-black text-gray-900",children:["Order Details: ",k.order_number]}),(0,r.jsxs)("span",{className:"text-[11px] text-gray-400",children:["Placed on ",new Date(k.created_at).toLocaleString()]})]}),(0,r.jsx)("button",{onClick:()=>A(null),className:"text-gray-400 hover:text-gray-600",children:(0,r.jsx)(m.A,{className:"w-5 h-5"})})]}),(0,r.jsxs)("div",{className:"space-y-4 text-xs",children:[(0,r.jsxs)("div",{className:"bg-gray-50 p-3.5 rounded-xl space-y-1 text-gray-700",children:[(0,r.jsxs)("div",{children:[(0,r.jsx)("strong",{children:"Customer:"})," ",k.customer_name]}),(0,r.jsxs)("div",{children:[(0,r.jsx)("strong",{children:"Email:"})," ",k.customer_email]}),(0,r.jsxs)("div",{children:[(0,r.jsx)("strong",{children:"Phone:"})," ",k.customer_phone]}),(0,r.jsxs)("div",{children:[(0,r.jsx)("strong",{children:"pickup"===k.delivery_method?"Store Pickup at:":"Shipping Address:"})," ",k.shipping_address,", ",k.shipping_city]}),k.notes&&(0,r.jsxs)("div",{children:[(0,r.jsx)("strong",{children:"Notes:"})," ",k.notes]})]}),(0,r.jsxs)("div",{children:[(0,r.jsxs)("h4",{className:"font-bold text-gray-900 uppercase text-[10px] tracking-wider mb-2",children:["Purchased Items (",k.items?.length||0,")"]}),(0,r.jsx)("div",{className:"space-y-2 max-h-40 overflow-y-auto pr-1",children:k.items?.map(t=>(0,r.jsxs)("div",{className:"flex justify-between items-center p-2 border border-gray-100 rounded-lg",children:[(0,r.jsxs)("div",{children:[(0,r.jsx)("div",{className:"font-bold text-gray-800",children:t.product_name}),(0,r.jsxs)("span",{className:"text-gray-400",children:["Qty: ",t.quantity," \xd7 Rs. ",Number(t.unit_price).toLocaleString()]})]}),(0,r.jsxs)("span",{className:"font-bold text-gray-900",children:["Rs. ",Number(t.total_price).toLocaleString()]})]},t.id||t.product_id))})]}),(0,r.jsxs)("div",{className:"pt-2 border-t border-gray-100 space-y-1 text-gray-600",children:[(0,r.jsxs)("div",{className:"flex justify-between",children:[(0,r.jsx)("span",{children:"Subtotal:"}),(0,r.jsxs)("span",{children:["Rs. ",Number(k.subtotal).toLocaleString()]})]}),Number(k.discount)>0&&(0,r.jsxs)("div",{className:"flex justify-between text-emerald-700 font-semibold",children:[(0,r.jsx)("span",{children:"Voucher Discount:"}),(0,r.jsxs)("span",{children:["- Rs. ",Number(k.discount).toLocaleString()]})]}),(0,r.jsxs)("div",{className:"flex justify-between",children:[(0,r.jsx)("span",{children:"pickup"===k.delivery_method?"Store Pickup:":"Delivery Fee:"}),(0,r.jsxs)("span",{children:["Rs. ",Number(k.shipping_fee).toLocaleString()]})]}),(0,r.jsxs)("div",{className:"flex justify-between text-sm font-black text-gray-900 pt-1 border-t border-gray-100",children:[(0,r.jsx)("span",{children:"Total Payable:"}),(0,r.jsxs)("span",{className:"text-[#36135d]",children:["Rs. ",Number(k.total).toLocaleString()]})]})]}),(0,r.jsxs)("div",{className:"pt-3 border-t border-gray-100",children:[(0,r.jsx)("label",{className:"block font-bold text-gray-800 mb-1.5",children:"Update Order Fulfillment Status:"}),(0,r.jsxs)("div",{className:"flex items-center gap-2",children:[(0,r.jsxs)("select",{disabled:I,value:k.order_status,onChange:t=>tN(t.target.value),className:"flex-1 bg-purple-50 border border-purple-200 text-xs font-bold text-[#36135d] rounded-lg px-3 py-2 focus:outline-hidden",children:[(0,r.jsx)("option",{value:"pending",children:"Pending (Awaiting Confirmation)"}),(0,r.jsx)("option",{value:"processing",children:"Processing (Packing / Ready)"}),(0,r.jsx)("option",{value:"shipped",children:"Shipped (Handed to Courier)"}),(0,r.jsx)("option",{value:"delivered",children:"Delivered (Successfully Received)"}),(0,r.jsx)("option",{value:"cancelled",children:"Cancelled"})]}),I&&(0,r.jsx)(s.A,{className:"w-4 h-4 animate-spin text-[#36135d]"})]})]}),"pickup"!==k.delivery_method&&(0,r.jsxs)("div",{className:"pt-3 border-t border-gray-100 flex items-center justify-between gap-3",children:[(0,r.jsxs)("div",{children:[(0,r.jsx)("h4",{className:"font-bold text-gray-900 uppercase text-[10px] tracking-wider",children:"Customer Delivery Note"}),(0,r.jsx)("p",{className:"text-[11px] text-gray-400",children:"Printable dispatch slip with recipient address & COD summary"})]}),(0,r.jsxs)("button",{type:"button",onClick:()=>R({id:k.id,order_number:k.order_number}),className:"shrink-0 bg-emerald-50 hover:bg-emerald-700 hover:text-white text-emerald-700 px-3 py-1.5 rounded-lg font-bold transition cursor-pointer flex items-center gap-1 border border-emerald-200",children:[(0,r.jsx)(p.A,{className:"w-3.5 h-3.5"}),(0,r.jsx)("span",{children:"Delivery Note"})]})]}),(0,r.jsx)("div",{className:"pt-3 border-t border-gray-100",children:(0,r.jsx)(L,{order:k,groups:th,selectedMerchantKeys:te,merchantEmails:tr,sendingMerchants:tn,dispatchError:to,dispatchFeedback:td,onToggleMerchant:ty,onChangeEmail:(t,e)=>{tl(null),ti(a=>({...a,[t]:e}))},onOpenWaybill:t=>E({id:k.id,order_number:k.order_number,merchantId:t}),onSend:()=>tw(k)})}),J&&(0,r.jsxs)("div",{className:"pt-3 border-t border-gray-100 flex items-center justify-between gap-3",children:[(0,r.jsx)("span",{className:"text-[11px] text-gray-400",children:"Super Admin: Permanently remove order & restore stock"}),(0,r.jsxs)("button",{type:"button",onClick:()=>X(k),className:"shrink-0 bg-rose-50 hover:bg-rose-600 hover:text-white text-rose-700 px-3 py-1.5 rounded-lg font-bold transition cursor-pointer flex items-center gap-1.5 border border-rose-200",children:[(0,r.jsx)(x.A,{className:"w-3.5 h-3.5"}),(0,r.jsx)("span",{children:"Delete Order"})]})]})]})]})}),z&&(0,r.jsx)("div",{className:"fixed inset-0 z-50 overflow-y-auto bg-black/50 backdrop-blur-xs flex items-center justify-center p-4",children:(0,r.jsxs)("div",{className:"bg-white rounded-2xl max-w-lg w-full max-h-[92vh] overflow-y-auto p-6 shadow-2xl space-y-4",children:[(0,r.jsxs)("div",{className:"flex items-center justify-between border-b border-gray-100 pb-3",children:[(0,r.jsxs)("div",{children:[(0,r.jsxs)("h3",{className:"text-base font-black text-gray-900",children:["Send Waybill to Merchant: ",z.order_number]}),(0,r.jsxs)("span",{className:"text-[11px] text-gray-400",children:[z.customer_name," • ",new Date(z.created_at).toLocaleString()]})]}),(0,r.jsx)("button",{type:"button",onClick:()=>_(null),className:"text-gray-400 hover:text-gray-600 cursor-pointer",children:(0,r.jsx)(m.A,{className:"w-5 h-5"})})]}),(0,r.jsx)(L,{order:z,groups:T(z),selectedMerchantKeys:te,merchantEmails:tr,sendingMerchants:tn,dispatchError:to,dispatchFeedback:td,onToggleMerchant:ty,onChangeEmail:(t,e)=>{tl(null),ti(a=>({...a,[t]:e}))},onOpenWaybill:t=>E({id:z.id,order_number:z.order_number,merchantId:t}),onSend:()=>tw(z)})]})}),$&&(0,r.jsx)(y,{onClose:()=>P(!1),onSaved:t=>{P(!1),tf(t)}})]}),C&&(0,r.jsx)(S,{orderId:C.id,orderNumber:C.order_number,initialMerchantId:C.merchantId,onOpenSend:()=>{let e=t.find(t=>t.id===C.id)||(k?.id===C.id?k:null)||(z?.id===C.id?z:null);E(null),e&&tu(e)},onClose:()=>E(null)}),D&&(0,r.jsx)(O,{orderId:D.id,orderNumber:D.order_number,onClose:()=>R(null)}),Q&&(0,r.jsx)("div",{className:"fixed inset-0 z-[60] overflow-y-auto bg-black/55 backdrop-blur-xs flex items-center justify-center p-4",children:(0,r.jsxs)("div",{className:"bg-white rounded-2xl max-w-md w-full p-6 shadow-2xl space-y-4",children:[(0,r.jsxs)("div",{className:"flex items-start gap-3",children:[(0,r.jsx)("div",{className:"w-10 h-10 rounded-xl bg-rose-100 text-rose-600 flex items-center justify-center shrink-0",children:(0,r.jsx)(b.A,{className:"w-5 h-5"})}),(0,r.jsxs)("div",{className:"min-w-0 flex-1",children:[(0,r.jsxs)("h3",{className:"text-base font-black text-gray-900",children:["Delete Order #",Q.order_number,"?"]}),(0,r.jsxs)("p",{className:"text-xs text-gray-500 mt-0.5",children:["Customer: ",Q.customer_name," • Rs. ",Number(Q.total).toLocaleString()]})]}),(0,r.jsx)("button",{type:"button",disabled:Z,onClick:()=>X(null),className:"text-gray-400 hover:text-gray-600 cursor-pointer disabled:opacity-40",children:(0,r.jsx)(m.A,{className:"w-5 h-5"})})]}),(0,r.jsxs)("div",{className:"bg-amber-50 border border-amber-200 rounded-xl p-3 text-xs text-amber-900 leading-relaxed",children:[(0,r.jsx)("strong",{children:"Stock will be restored:"})," ","All ordered item quantities (",Q.items?.reduce((t,e)=>t+Number(e.quantity||0),0)||0," ","unit(s)) will be added back to their product stock automatically. This cannot be undone."]}),(0,r.jsxs)("div",{className:"flex items-center justify-end gap-2 pt-1",children:[(0,r.jsx)("button",{type:"button",disabled:Z,onClick:()=>X(null),className:"px-4 py-2 rounded-lg border border-gray-200 text-xs font-bold text-gray-700 hover:bg-gray-50 transition cursor-pointer disabled:opacity-50",children:"Cancel"}),(0,r.jsxs)("button",{type:"button",disabled:Z,onClick:tz,className:"bg-rose-600 hover:bg-rose-700 disabled:opacity-60 text-white px-4 py-2 rounded-lg text-xs font-bold transition cursor-pointer disabled:cursor-not-allowed flex items-center gap-1.5 shadow-sm",children:[Z?(0,r.jsx)(s.A,{className:"w-3.5 h-3.5 animate-spin"}):(0,r.jsx)(x.A,{className:"w-3.5 h-3.5"}),(0,r.jsx)("span",{children:Z?"Deleting...":"Delete & Restore Stock"})]})]})]})})]})}function L({groups:t,selectedMerchantKeys:e,merchantEmails:a,sendingMerchants:i,dispatchError:m,dispatchFeedback:d,onToggleMerchant:p,onChangeEmail:c,onOpenWaybill:x,onSend:b}){return(0,r.jsxs)("div",{className:"space-y-2.5 text-xs",children:[(0,r.jsxs)("div",{className:"flex items-center justify-between gap-2",children:[(0,r.jsxs)("div",{children:[(0,r.jsxs)("h4",{className:"font-bold text-gray-900 uppercase text-[10px] tracking-wider",children:["Merchant-Wise Separation & Dispatch (",t.length,")"]}),(0,r.jsx)("p",{className:"text-[11px] text-gray-500",children:"Tick merchants below to email separated items & cost prices."})]}),e.length>0&&(0,r.jsxs)("span",{className:"shrink-0 text-[10px] font-bold bg-purple-100 text-[#36135d] px-2 py-0.5 rounded-full",children:[e.length," ticked"]})]}),t.map(t=>{let i=e.includes(t.key),m=a[t.key]??"";return(0,r.jsxs)("div",{className:`p-3 rounded-xl border transition space-y-2.5 ${i?"border-[#36135d]/40 bg-purple-50/40":"border-gray-200 bg-white"}`,children:[(0,r.jsxs)("div",{className:"flex items-start justify-between gap-2",children:[(0,r.jsxs)("label",{className:"flex items-start gap-2.5 cursor-pointer min-w-0 flex-1",children:[(0,r.jsx)("input",{type:"checkbox",checked:i,onChange:()=>p(t.key),"aria-label":`Select ${t.name} to send order`,className:"mt-0.5 w-4 h-4 rounded border-gray-300 text-[#36135d] focus:ring-[#36135d] cursor-pointer shrink-0"}),(0,r.jsx)("div",{className:"min-w-0",children:(0,r.jsxs)("div",{className:"flex items-center flex-wrap gap-1.5",children:[(0,r.jsx)("span",{className:"font-bold text-gray-900 text-xs",children:t.name}),t.code&&(0,r.jsx)("span",{className:"text-[10px] font-semibold text-gray-500 bg-gray-100 px-1.5 py-0.5 rounded",children:t.code}),t.dispatch?(0,r.jsxs)("span",{className:"inline-flex items-center gap-1 text-[10px] font-bold bg-emerald-50 text-emerald-700 border border-emerald-200 px-1.5 py-0.5 rounded-full",title:`Sent to ${t.dispatch.recipient_email}`,children:[(0,r.jsx)(n.A,{className:"w-3 h-3"}),"Sent \xb7 ",new Date(t.dispatch.sent_at).toLocaleDateString()]}):(0,r.jsx)("span",{className:"text-[10px] font-bold bg-amber-50 text-amber-700 border border-amber-200 px-1.5 py-0.5 rounded-full",children:"Not Sent"})]})})]}),(0,r.jsxs)("button",{type:"button",onClick:()=>x(t.id),className:"shrink-0 bg-purple-50 hover:bg-[#36135d] hover:text-white text-[#36135d] px-2.5 py-1.5 rounded-lg font-bold transition cursor-pointer flex items-center gap-1 border border-purple-200 text-[11px]",children:[(0,r.jsx)(o.A,{className:"w-3.5 h-3.5"}),(0,r.jsx)("span",{children:"Waybill"})]})]}),(0,r.jsxs)("div",{className:"bg-white rounded-lg border border-gray-100 divide-y divide-gray-100",children:[t.items.map((t,e)=>(0,r.jsxs)("div",{className:"px-2.5 py-1.5 flex items-center justify-between gap-2 text-[11px]",children:[(0,r.jsxs)("div",{className:"min-w-0",children:[(0,r.jsx)("span",{className:"font-semibold text-gray-800",children:t.productName}),t.sku&&(0,r.jsxs)("span",{className:"ml-1.5 text-[10px] text-gray-400",children:["(",t.sku,")"]}),(0,r.jsxs)("span",{className:"ml-1.5 font-bold text-[#36135d]",children:["\xd7",t.quantity]})]}),(0,r.jsx)("div",{className:"shrink-0 text-right font-mono text-[11px]",children:null!==t.lineCostTotal&&null!==t.unitCost?(0,r.jsxs)("span",{className:"text-gray-700 font-semibold",children:["Rs. ",t.unitCost.toLocaleString("en-LK",{minimumFractionDigits:2})," ="," ",(0,r.jsxs)("span",{className:"text-[#36135d] font-bold",children:["Rs. ",t.lineCostTotal.toLocaleString("en-LK",{minimumFractionDigits:2})]})]}):(0,r.jsx)("span",{className:"text-amber-600 font-sans font-semibold",children:"Cost N/A"})})]},e)),(0,r.jsxs)("div",{className:"px-2.5 py-1.5 bg-gray-50 flex items-center justify-between text-[11px] font-bold",children:[(0,r.jsxs)("span",{className:"text-gray-600",children:[t.totalUnits," ",1===t.totalUnits?"unit":"units",!t.hasAllCosts&&(0,r.jsx)("span",{className:"ml-1.5 font-normal text-amber-600",children:"(some costs missing)"})]}),(0,r.jsxs)("span",{className:"text-[#36135d]",children:["Cost Subtotal: Rs. ",t.costTotal.toLocaleString("en-LK",{minimumFractionDigits:2})]})]})]}),(0,r.jsxs)("div",{className:"flex items-center gap-2",children:[(0,r.jsxs)("div",{className:"relative flex-1",children:[(0,r.jsx)(h.A,{className:"w-3.5 h-3.5 text-gray-400 absolute left-2.5 top-1/2 -translate-y-1/2"}),(0,r.jsx)("input",{type:"email",value:m,onChange:e=>c(t.key,e.target.value),placeholder:"Enter merchant email...",className:"w-full pl-8 pr-2.5 py-1.5 text-[11px] bg-white border border-gray-200 rounded-lg focus:outline-none focus:border-[#36135d]"})]}),t.dispatch&&(0,r.jsxs)("span",{className:"text-[10px] text-gray-500 shrink-0 max-w-[140px] truncate",title:`Last sent to ${t.dispatch.recipient_email}`,children:["To: ",t.dispatch.recipient_email]})]})]},t.key)}),m&&(0,r.jsx)("div",{className:"text-[11px] font-semibold text-red-700 bg-red-50 border border-red-200 rounded-lg px-3 py-2",children:m}),d&&(0,r.jsx)("div",{className:"text-[11px] font-semibold text-emerald-700 bg-emerald-50 border border-emerald-200 rounded-lg px-3 py-2",children:d}),(0,r.jsx)("div",{className:"flex justify-end pt-1",children:(0,r.jsxs)("button",{type:"button",disabled:0===e.length||i,onClick:b,className:"bg-[#36135d] hover:bg-[#4c1c82] disabled:bg-gray-200 disabled:text-gray-400 text-white px-4 py-2 rounded-lg font-bold text-xs transition cursor-pointer disabled:cursor-not-allowed flex items-center gap-1.5 shadow-sm",children:[i?(0,r.jsx)(s.A,{className:"w-3.5 h-3.5 animate-spin"}):(0,r.jsx)(l.A,{className:"w-3.5 h-3.5"}),(0,r.jsx)("span",{children:i?"Sending...":e.length>0?`Send to Ticked Merchant${e.length>1?`s (${e.length})`:""}`:"Tick Merchants to Send"})]})})]})}}},t=>{t.O(0,[6505,668,8441,3794,7358],()=>t(t.s=1351)),_N_E=t.O()}]);