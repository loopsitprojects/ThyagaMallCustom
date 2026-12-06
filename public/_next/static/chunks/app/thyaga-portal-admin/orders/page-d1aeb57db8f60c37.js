(self.webpackChunk_N_E=self.webpackChunk_N_E||[]).push([[3020],{1351:(t,a,e)=>{Promise.resolve().then(e.bind(e,39953))},39953:(t,a,e)=>{"use strict";e.r(a),e.d(a,{default:()=>E});var i=e(95155),m=e(12115),r=e(64962),n=e(9005),d=e(65377),s=e(92571),o=e(36483),p=e(13488),l=e(25182),c=e(60668);let x="w-full px-3 py-2 border border-gray-300 rounded-lg text-xs focus:outline-hidden focus:border-[#36135d] bg-white";function b({onClose:t,onSaved:a}){let[e,r]=(0,m.useState)(null),[d,o]=(0,m.useState)(!1),[p,l]=(0,m.useState)(""),[h,g]=(0,m.useState)("1"),[u,w]=(0,m.useState)("1"),[y,j]=(0,m.useState)(!1),[f,N]=(0,m.useState)(null);(0,m.useEffect)(()=>{let t=!1;return c.F.getAdminOrderNumbers(localStorage.getItem("thyaga_admin_token")||"").then(a=>{t||(r(a.data),o(a.data.enabled),l(a.data.prefix),g(String(a.data.digits)),w(String(a.data.next_number)))}).catch(a=>{t||N(a instanceof Error?a.message:"Could not load the settings")}),()=>{t=!0}},[]);let v=async t=>{if(t.preventDefault(),e){j(!0),N(null);try{let t=Number(u),i=await c.F.updateAdminOrderNumbers(localStorage.getItem("thyaga_admin_token")||"",{enabled:d,prefix:p.trim(),digits:Number(h),...t!==e.next_number?{next_number:t}:{}});a(i.message)}catch(t){N(t instanceof Error?t.message:"Could not save the settings"),j(!1)}}},z=t=>`${p.trim().toUpperCase()}${String((Number(u)||1)+t).padStart(Number(h)||1,"0")}`;return(0,i.jsx)("div",{className:"fixed inset-0 z-50 bg-black/50 flex items-center justify-center p-4",children:(0,i.jsxs)("form",{onSubmit:v,role:"dialog","aria-modal":"true","aria-labelledby":"order-number-title",className:"bg-white rounded-2xl max-w-md w-full p-6 shadow-2xl space-y-4 text-xs",children:[(0,i.jsxs)("div",{className:"flex items-center justify-between",children:[(0,i.jsx)("h2",{id:"order-number-title",className:"text-base font-black text-gray-900",children:"Order numbers"}),(0,i.jsx)("button",{type:"button",onClick:t,"aria-label":"Close",className:"text-gray-400 hover:text-gray-600 cursor-pointer",children:(0,i.jsx)(n.A,{className:"w-5 h-5"})})]}),f&&(0,i.jsx)("div",{role:"alert",className:"bg-red-50 border border-red-200 text-red-700 p-3 rounded-xl font-semibold",children:f}),e?(0,i.jsxs)(i.Fragment,{children:[(0,i.jsxs)("label",{className:"flex items-center gap-2 font-bold text-gray-800 cursor-pointer",children:[(0,i.jsx)("input",{type:"checkbox",checked:d,onChange:t=>o(t.target.checked),className:"w-4 h-4 accent-[#36135d]"}),"Number new orders in sequence"]}),(0,i.jsxs)("fieldset",{disabled:!d,className:"space-y-3 disabled:opacity-50",children:[(0,i.jsxs)("div",{children:[(0,i.jsx)("label",{htmlFor:"order-next-number",className:"block font-semibold text-gray-700 mb-1",children:"Next order number"}),(0,i.jsx)("input",{id:"order-next-number",type:"number",required:!0,min:"1",max:"999999999",step:"1",value:u,onChange:t=>w(t.target.value),className:x})]}),(0,i.jsxs)("div",{className:"grid grid-cols-2 gap-3",children:[(0,i.jsxs)("div",{children:[(0,i.jsx)("label",{htmlFor:"order-prefix",className:"block font-semibold text-gray-700 mb-1",children:"Prefix (optional)"}),(0,i.jsx)("input",{id:"order-prefix",type:"text",maxLength:15,pattern:"[A-Za-z0-9\\-]*",title:"Letters, numbers and dashes",placeholder:"THY-",value:p,onChange:t=>l(t.target.value),className:`${x} uppercase placeholder:normal-case`})]}),(0,i.jsxs)("div",{children:[(0,i.jsx)("label",{htmlFor:"order-digits",className:"block font-semibold text-gray-700 mb-1",children:"Minimum digits"}),(0,i.jsx)("input",{id:"order-digits",type:"number",required:!0,min:"1",max:"10",step:"1",value:h,onChange:t=>g(t.target.value),className:x})]})]})]}),(0,i.jsxs)("p",{className:"bg-purple-50 border border-purple-100 rounded-xl p-3 text-gray-700",children:[d?(0,i.jsxs)(i.Fragment,{children:["New orders will be ",(0,i.jsx)("strong",{className:"font-mono",children:z(0)}),", ",(0,i.jsx)("strong",{className:"font-mono",children:z(1)}),", ",(0,i.jsx)("strong",{className:"font-mono",children:z(2)}),"…"]}):"Off: new orders get a random number such as THY-20261203-AB12CD34EF.",(0,i.jsx)("span",{className:"block mt-1 text-gray-500",children:"Existing orders keep their numbers."})]}),(0,i.jsxs)("div",{className:"flex justify-end gap-2",children:[(0,i.jsx)("button",{type:"button",onClick:t,className:"px-4 py-2 rounded-lg border border-gray-200 font-bold text-gray-600 cursor-pointer",children:"Cancel"}),(0,i.jsxs)("button",{type:"submit",disabled:y,className:"px-4 py-2 rounded-lg bg-[#36135d] hover:bg-[#4d1c83] text-white font-bold flex items-center gap-1.5 cursor-pointer disabled:opacity-50",children:[y&&(0,i.jsx)(s.A,{className:"w-3.5 h-3.5 animate-spin"})," Save"]})]})]}):!f&&(0,i.jsxs)("div",{className:"py-10 flex items-center justify-center gap-2 text-gray-400",children:[(0,i.jsx)(s.A,{className:"w-4 h-4 animate-spin"})," Loading..."]})]})})}var h=e(39092),g=e.n(h),u=e(22350),w=e(3565),y=e(19707),j=e(1275),f=e(44539),N=e(67033),v=e(16369);function z({orderId:t,orderNumber:a,initialMerchantId:e,onClose:r}){let[d,o]=(0,m.useState)(!0),[p,l]=(0,m.useState)(null),[x,b]=(0,m.useState)([]),[h,k]=(0,m.useState)(0),[A,_]=(0,m.useState)(!1),[C,S]=(0,m.useState)("Within 24 hours"),[E,O]=(0,m.useState)("THYAGA OFFICE"),[D,F]=(0,m.useState)("JOY- 0710982629"),[R,T]=(0,m.useState)("No.2 Sulaiman Terrace, Colombo 5"),[P,L]=(0,m.useState)("");(0,m.useEffect)(()=>{(async()=>{let a=localStorage.getItem("thyaga_admin_token")||"";if(!a){l("Admin session expired. Please log in again."),o(!1);return}o(!0);try{let i=await c.F.getAdminOrderWaybills(a,t);if(i.success&&i.data){let t=i.data.waybills||[];b(t),void 0!==e&&k(Math.max(0,t.findIndex(t=>t.merchant.id===e))),i.data.waybills?.[0]&&(S(i.data.waybills[0].delivery_date||"Within 24 hours"),O(i.data.waybills[0].delivery_address||"THYAGA OFFICE"),F(i.data.waybills[0].dispatch_contact||"JOY- 0710982629"),T(i.data.waybills[0].store_address||"No.2 Sulaiman Terrace, Colombo 5")),i.data.order?.shipping_address&&L(`${i.data.order.shipping_address}, ${i.data.order.shipping_city||""}`.trim())}else l("Failed to generate waybills for this order.")}catch(t){l(t instanceof Error?t.message:"Failed to load waybills")}finally{o(!1)}})()},[t,e]);let I=async()=>{let a=window.open("","_blank");try{let e=A?null:x[h]?.merchant.id??0,i=await c.F.getAdminWaybillPrintPage(localStorage.getItem("thyaga_admin_token")||"",t,e,{delivery_date:C,delivery_address:E,dispatch_contact:D,store_address:R}),m=URL.createObjectURL(i);a&&(a.location.href=m),setTimeout(()=>URL.revokeObjectURL(m),6e4)}catch(t){a?.close(),l(t instanceof Error?t.message:"Could not open the printable waybill.")}},$=(0,m.useMemo)(()=>{if(A)return x;let t=x[h];return t?[t]:[]},[x,h,A]);return(0,i.jsxs)("div",{className:"jsx-30bec0addd633955 fixed inset-0 z-50 overflow-y-auto bg-black/60 backdrop-blur-xs flex items-center justify-center p-2 sm:p-4 waybill-modal-backdrop",children:[(0,i.jsxs)("div",{className:"jsx-30bec0addd633955 bg-gray-100 rounded-2xl max-w-4xl w-full max-h-[95vh] flex flex-col shadow-2xl overflow-hidden border border-gray-300 waybill-modal-shell",children:[(0,i.jsxs)("div",{className:"jsx-30bec0addd633955 no-print bg-white px-5 py-4 border-b border-gray-200 flex flex-wrap items-center justify-between gap-3",children:[(0,i.jsxs)("div",{className:"jsx-30bec0addd633955 flex items-center gap-2.5",children:[(0,i.jsx)("div",{className:"jsx-30bec0addd633955 w-8 h-8 rounded-xl bg-purple-100 text-[#36135d] flex items-center justify-center font-bold",children:(0,i.jsx)(u.A,{className:"w-4 h-4"})}),(0,i.jsxs)("div",{className:"jsx-30bec0addd633955",children:[(0,i.jsxs)("h2",{className:"jsx-30bec0addd633955 text-sm sm:text-base font-black text-gray-900 flex items-center gap-2",children:[(0,i.jsx)("span",{className:"jsx-30bec0addd633955",children:"Merchant Waybill Generator"}),(0,i.jsxs)("span",{className:"jsx-30bec0addd633955 text-xs bg-purple-100 text-[#36135d] px-2 py-0.5 rounded-full font-bold",children:["Order #",a]})]}),(0,i.jsx)("p",{className:"jsx-30bec0addd633955 text-[11px] text-gray-500",children:"Generate separate order collection forms for partner merchants"})]})]}),(0,i.jsxs)("div",{className:"jsx-30bec0addd633955 flex items-center gap-2",children:[(0,i.jsxs)("button",{onClick:()=>{window.print()},disabled:d||0===x.length,className:"jsx-30bec0addd633955 bg-[#36135d] hover:bg-[#4d1c83] text-white px-4 py-2 rounded-xl text-xs font-bold transition flex items-center gap-1.5 shadow-sm disabled:opacity-40 cursor-pointer",children:[(0,i.jsx)(w.A,{className:"w-3.5 h-3.5"}),(0,i.jsx)("span",{className:"jsx-30bec0addd633955",children:A?`Print All (${x.length})`:"Print Waybill"})]}),(0,i.jsx)("button",{onClick:r,className:"jsx-30bec0addd633955 text-gray-400 hover:text-gray-600 p-1.5 rounded-lg hover:bg-gray-100 transition",children:(0,i.jsx)(n.A,{className:"w-5 h-5"})})]})]}),!d&&x.length>0&&(0,i.jsxs)("div",{className:"jsx-30bec0addd633955 no-print bg-gray-50 px-5 py-2.5 border-b border-gray-200 flex flex-wrap items-center justify-between gap-2 text-xs",children:[(0,i.jsxs)("div",{className:"jsx-30bec0addd633955 flex items-center gap-1.5 flex-wrap",children:[(0,i.jsx)("span",{className:"jsx-30bec0addd633955 text-[11px] font-bold text-gray-500 uppercase mr-1",children:"Merchants:"}),x.map((t,a)=>{let e=!A&&h===a;return(0,i.jsxs)("button",{onClick:()=>{_(!1),k(a)},className:`jsx-30bec0addd633955 px-3 py-1.5 rounded-lg font-bold text-xs transition cursor-pointer flex items-center gap-1.5 ${e?"bg-[#36135d] text-white shadow-xs":"bg-white border border-gray-200 text-gray-700 hover:border-purple-300"}`,children:[(0,i.jsx)("span",{className:"jsx-30bec0addd633955",children:t.merchant.name}),(0,i.jsxs)("span",{className:`jsx-30bec0addd633955 text-[10px] px-1.5 py-0.2 rounded-full ${e?"bg-white/20 text-white":"bg-gray-100 text-gray-600"}`,children:[t.items.length," ",1===t.items.length?"item":"items"]})]},t.merchant.code||a)}),x.length>1&&(0,i.jsxs)("button",{onClick:()=>_(!0),className:`jsx-30bec0addd633955 px-3 py-1.5 rounded-lg font-bold text-xs transition cursor-pointer flex items-center gap-1 ${A?"bg-[#36135d] text-white shadow-xs":"bg-white border border-gray-200 text-gray-700 hover:border-purple-300"}`,children:[(0,i.jsx)(y.A,{className:"w-3 h-3"}),(0,i.jsxs)("span",{className:"jsx-30bec0addd633955",children:["All Merchants (",x.length,")"]})]})]}),(0,i.jsxs)("button",{type:"button",onClick:I,className:"jsx-30bec0addd633955 text-[#6d28d9] hover:text-[#5b21b6] font-bold text-[11px] flex items-center gap-1 ml-auto cursor-pointer",children:[(0,i.jsx)("span",{className:"jsx-30bec0addd633955",children:"Open in new tab"}),(0,i.jsx)(j.A,{className:"w-3 h-3"})]})]}),!d&&x.length>0&&(0,i.jsxs)("div",{className:"jsx-30bec0addd633955 no-print bg-purple-50/70 border-b border-purple-100 px-5 py-2.5 grid grid-cols-1 sm:grid-cols-3 gap-2.5 text-[11px]",children:[(0,i.jsxs)("div",{className:"jsx-30bec0addd633955",children:[(0,i.jsxs)("label",{className:"jsx-30bec0addd633955 block font-bold text-gray-700 mb-0.5 flex items-center gap-1",children:[(0,i.jsx)(f.A,{className:"w-3 h-3 text-[#36135d]"}),(0,i.jsx)("span",{className:"jsx-30bec0addd633955",children:"Delivery Date"})]}),(0,i.jsx)("div",{className:"jsx-30bec0addd633955 flex gap-1",children:(0,i.jsx)("input",{type:"text",value:C,onChange:t=>S(t.target.value),className:"jsx-30bec0addd633955 w-full bg-white border border-gray-300 rounded px-2 py-1 text-xs font-semibold focus:outline-hidden focus:border-[#36135d]"})})]}),(0,i.jsxs)("div",{className:"jsx-30bec0addd633955",children:[(0,i.jsxs)("label",{className:"jsx-30bec0addd633955 block font-bold text-gray-700 mb-0.5 flex items-center gap-1",children:[(0,i.jsx)(N.A,{className:"w-3 h-3 text-[#36135d]"}),(0,i.jsx)("span",{className:"jsx-30bec0addd633955",children:"Delivery Address"})]}),(0,i.jsxs)("div",{className:"jsx-30bec0addd633955 flex gap-1",children:[(0,i.jsx)("input",{type:"text",value:E,onChange:t=>O(t.target.value),className:"jsx-30bec0addd633955 w-full bg-white border border-gray-300 rounded px-2 py-1 text-xs font-semibold focus:outline-hidden focus:border-[#36135d]"}),P&&(0,i.jsx)("button",{type:"button",title:"Switch between THYAGA OFFICE and Customer Address",onClick:()=>O("THYAGA OFFICE"===E?P:"THYAGA OFFICE"),className:"jsx-30bec0addd633955 shrink-0 bg-white hover:bg-purple-100 text-purple-700 border border-purple-300 rounded px-1.5 py-1 text-[10px] font-bold",children:"Swap"})]})]}),(0,i.jsxs)("div",{className:"jsx-30bec0addd633955",children:[(0,i.jsxs)("label",{className:"jsx-30bec0addd633955 block font-bold text-gray-700 mb-0.5 flex items-center gap-1",children:[(0,i.jsx)(v.A,{className:"w-3 h-3 text-[#36135d]"}),(0,i.jsx)("span",{className:"jsx-30bec0addd633955",children:"Dispatch Contact"})]}),(0,i.jsx)("input",{type:"text",value:D,onChange:t=>F(t.target.value),className:"jsx-30bec0addd633955 w-full bg-white border border-gray-300 rounded px-2 py-1 text-xs font-semibold focus:outline-hidden focus:border-[#36135d]"})]})]}),(0,i.jsx)("div",{className:"jsx-30bec0addd633955 flex-1 overflow-y-auto p-4 sm:p-6 bg-gray-200/60 printable-waybill-content",children:d?(0,i.jsxs)("div",{className:"jsx-30bec0addd633955 p-16 flex flex-col items-center justify-center text-gray-400",children:[(0,i.jsx)(s.A,{className:"w-8 h-8 animate-spin text-[#36135d] mb-2"}),(0,i.jsx)("span",{className:"jsx-30bec0addd633955 text-xs font-semibold",children:"Generating merchant waybills..."})]}):p?(0,i.jsx)("div",{className:"jsx-30bec0addd633955 bg-red-50 border border-red-200 text-red-700 p-4 rounded-xl text-xs font-semibold text-center",children:p}):0===x.length?(0,i.jsx)("div",{className:"jsx-30bec0addd633955 p-16 text-center text-xs text-gray-400",children:"No items or merchants found for this order."}):(0,i.jsx)("div",{className:"jsx-30bec0addd633955 space-y-6",children:$.map((t,a)=>{let e=Math.max(2,10-t.items.length);return(0,i.jsxs)("div",{style:{minHeight:"900px"},className:"jsx-30bec0addd633955 waybill-paper-sheet bg-white max-w-[760px] mx-auto p-8 sm:p-12 rounded-sm shadow-md border border-gray-300 text-black font-mono select-text",children:[(0,i.jsxs)("div",{className:"jsx-30bec0addd633955 text-center mb-2",children:[(0,i.jsx)("div",{className:"jsx-30bec0addd633955 flex justify-center mb-1",children:(0,i.jsx)("img",{src:"/thyaga/logo.png",alt:"Thyaga Mall",onError:t=>{t.target.src="/logo.png"},className:"jsx-30bec0addd633955 h-12 w-auto object-contain mx-auto"})}),(0,i.jsx)("h1",{className:"jsx-30bec0addd633955 font-serif text-lg sm:text-xl font-bold tracking-[0.35em] text-gray-900 uppercase my-2",children:"O R D E R \xa0 F O R M"})]}),(0,i.jsx)("div",{className:"jsx-30bec0addd633955 border-b-2 border-black mb-4"}),(0,i.jsxs)("div",{className:"jsx-30bec0addd633955 grid grid-cols-2 gap-4 text-xs font-bold uppercase mb-4 leading-relaxed tracking-tight",children:[(0,i.jsxs)("div",{className:"jsx-30bec0addd633955 space-y-1",children:[(0,i.jsxs)("div",{className:"jsx-30bec0addd633955 flex justify-between sm:justify-start sm:gap-4",children:[(0,i.jsx)("span",{className:"jsx-30bec0addd633955 w-32 shrink-0",children:"ORDER NO"}),(0,i.jsx)("span",{className:"jsx-30bec0addd633955",children:t.order_no})]}),(0,i.jsxs)("div",{className:"jsx-30bec0addd633955 flex justify-between sm:justify-start sm:gap-4",children:[(0,i.jsx)("span",{className:"jsx-30bec0addd633955 w-32 shrink-0",children:"MERCHANT -"}),(0,i.jsx)("span",{className:"jsx-30bec0addd633955 font-black",children:t.merchant.name})]}),(0,i.jsxs)("div",{className:"jsx-30bec0addd633955 flex justify-between sm:justify-start sm:gap-4",children:[(0,i.jsx)("span",{className:"jsx-30bec0addd633955 w-32 shrink-0",children:"MERCHANT CODE"}),(0,i.jsx)("span",{className:"jsx-30bec0addd633955",children:t.merchant.code})]})]}),(0,i.jsxs)("div",{className:"jsx-30bec0addd633955 space-y-1",children:[(0,i.jsxs)("div",{className:"jsx-30bec0addd633955 flex justify-between sm:justify-start sm:gap-4",children:[(0,i.jsx)("span",{className:"jsx-30bec0addd633955 w-36 shrink-0",children:"DATE:"}),(0,i.jsx)("span",{className:"jsx-30bec0addd633955",children:t.date})]}),(0,i.jsxs)("div",{className:"jsx-30bec0addd633955 flex justify-between sm:justify-start sm:gap-4",children:[(0,i.jsx)("span",{className:"jsx-30bec0addd633955 w-36 shrink-0",children:"DELIVERY DATE"}),(0,i.jsx)("span",{className:"jsx-30bec0addd633955",children:C})]}),(0,i.jsxs)("div",{className:"jsx-30bec0addd633955 flex justify-between sm:justify-start sm:gap-4",children:[(0,i.jsx)("span",{className:"jsx-30bec0addd633955 w-36 shrink-0",children:"DELIVERY ADDRESS"}),(0,i.jsx)("span",{className:"jsx-30bec0addd633955 truncate",children:E})]})]})]}),(0,i.jsxs)("div",{className:"jsx-30bec0addd633955 border-2 border-black mb-6",children:[(0,i.jsxs)("table",{className:"jsx-30bec0addd633955 w-full text-xs border-collapse",children:[(0,i.jsx)("thead",{className:"jsx-30bec0addd633955",children:(0,i.jsxs)("tr",{className:"jsx-30bec0addd633955 border-b border-black font-bold uppercase text-black",children:[(0,i.jsx)("th",{className:"jsx-30bec0addd633955 p-2 text-left border-r border-black w-[55%]",children:"ITEM"}),(0,i.jsxs)("th",{className:"jsx-30bec0addd633955 p-2 text-center border-r border-black w-[12%]",children:["QTY",(0,i.jsx)("div",{className:"jsx-30bec0addd633955 text-[9px] -mt-1 tracking-tighter font-normal",children:"---"})]}),(0,i.jsxs)("th",{className:"jsx-30bec0addd633955 p-2 text-right border-r border-black w-[16%]",children:["PRICE",(0,i.jsx)("div",{className:"jsx-30bec0addd633955 text-[9px] -mt-1 tracking-tighter font-normal",children:"---"})]}),(0,i.jsxs)("th",{className:"jsx-30bec0addd633955 p-2 text-right w-[17%]",children:["TOTAL",(0,i.jsx)("div",{className:"jsx-30bec0addd633955 text-[9px] -mt-1 tracking-tighter font-normal",children:"---"})]})]})}),(0,i.jsxs)("tbody",{className:"jsx-30bec0addd633955",children:[t.items.map((t,a)=>(0,i.jsxs)("tr",{className:"jsx-30bec0addd633955 border-b border-gray-300",children:[(0,i.jsxs)("td",{className:"jsx-30bec0addd633955 p-2 border-r border-black font-semibold text-gray-900",children:[(0,i.jsx)("div",{className:"jsx-30bec0addd633955",children:t.product_name}),t.sku&&(0,i.jsxs)("div",{className:"jsx-30bec0addd633955 text-[10px] text-gray-500 font-normal",children:["SKU: ",t.sku]})]}),(0,i.jsx)("td",{className:"jsx-30bec0addd633955 p-2 border-r border-black text-center font-bold",children:t.quantity}),(0,i.jsx)("td",{className:"jsx-30bec0addd633955 p-2 border-r border-black text-right",children:Number(t.unit_price).toFixed(2)}),(0,i.jsx)("td",{className:"jsx-30bec0addd633955 p-2 text-right font-bold",children:Number(t.total_price).toFixed(2)})]},t.id||a)),Array.from({length:e}).map((t,a)=>(0,i.jsxs)("tr",{className:"jsx-30bec0addd633955 border-b border-gray-200 h-7",children:[(0,i.jsx)("td",{className:"jsx-30bec0addd633955 p-2 border-r border-black",children:"\xa0"}),(0,i.jsx)("td",{className:"jsx-30bec0addd633955 p-2 border-r border-black",children:"\xa0"}),(0,i.jsx)("td",{className:"jsx-30bec0addd633955 p-2 border-r border-black",children:"\xa0"}),(0,i.jsx)("td",{className:"jsx-30bec0addd633955 p-2",children:"\xa0"})]},`blank-${a}`))]})]}),(0,i.jsxs)("div",{className:"jsx-30bec0addd633955 grid grid-cols-2 border-t border-black text-xs",children:[(0,i.jsxs)("div",{className:"jsx-30bec0addd633955 p-3 border-r border-black flex flex-col justify-center space-y-4",children:[(0,i.jsxs)("div",{className:"jsx-30bec0addd633955 flex items-baseline gap-2 font-bold",children:[(0,i.jsx)("span",{className:"jsx-30bec0addd633955 shrink-0",children:t.pickup_label||"Pickup-"}),(0,i.jsx)("span",{className:"jsx-30bec0addd633955 flex-1 border-b border-black inline-block h-2"})]}),(0,i.jsxs)("div",{className:"jsx-30bec0addd633955 flex items-baseline gap-2 font-bold",children:[(0,i.jsx)("span",{className:"jsx-30bec0addd633955 shrink-0",children:t.delivery_label||"Delivery-"}),(0,i.jsx)("span",{className:"jsx-30bec0addd633955 flex-1 border-b border-black inline-block h-2"})]})]}),(0,i.jsxs)("div",{className:"jsx-30bec0addd633955 p-2.5 font-bold uppercase space-y-1",children:[(0,i.jsxs)("div",{className:"jsx-30bec0addd633955 flex justify-between",children:[(0,i.jsx)("span",{className:"jsx-30bec0addd633955",children:"SUBTOTAL"}),(0,i.jsx)("span",{className:"jsx-30bec0addd633955",children:Number(t.subtotal).toFixed(2)})]}),(0,i.jsxs)("div",{className:"jsx-30bec0addd633955 flex justify-between text-gray-700",children:[(0,i.jsx)("span",{className:"jsx-30bec0addd633955",children:"DELIVERY CHARGES"}),(0,i.jsx)("span",{className:"jsx-30bec0addd633955",children:t.delivery_charges>0?Number(t.delivery_charges).toFixed(2):"-"})]}),(0,i.jsxs)("div",{className:"jsx-30bec0addd633955 flex justify-between border-t border-black pt-1.5 font-black text-sm text-black",children:[(0,i.jsx)("span",{className:"jsx-30bec0addd633955",children:"GRAND TOTAL"}),(0,i.jsx)("span",{className:"jsx-30bec0addd633955",children:Number(t.grand_total).toFixed(2)})]})]})]})]}),(0,i.jsxs)("div",{className:"jsx-30bec0addd633955 flex justify-between items-center text-xs font-bold uppercase tracking-tight text-gray-900 pt-2",children:[(0,i.jsx)("div",{className:"jsx-30bec0addd633955",children:R}),(0,i.jsx)("div",{className:"jsx-30bec0addd633955",children:D})]})]},`${t.merchant.code}-${a}`)})})})]}),(0,i.jsx)(g(),{id:"30bec0addd633955",children:"@media print{body{background:#fff!important;padding:0!important;margin:0!important}main{padding:0!important;margin:0!important;max-width:none!important}.no-print,.waybill-modal-backdrop>*:not(.waybill-modal-shell),header,footer,nav,aside{display:none!important}.waybill-modal-backdrop{position:static!important;inset:auto!important;display:block!important;overflow:visible!important;background:#fff!important;padding:0!important;margin:0!important}.waybill-modal-shell{max-width:100%!important;max-height:none!important;display:block!important;overflow:visible!important;border:none!important;border-radius:0!important;box-shadow:none!important;background:#fff!important}.printable-waybill-content{display:block!important;overflow:visible!important;padding:0!important;margin:0!important;background:#fff!important}.waybill-paper-sheet{max-width:100%!important;min-height:0!important;margin:0!important;padding:14mm 12mm!important;border:none!important;box-shadow:none!important;page-break-after:always!important;break-after:page!important;break-inside:avoid!important}.waybill-paper-sheet:last-child{page-break-after:auto!important;break-after:auto!important}@page{size:A4 portrait;margin:0}}"})]})}var k=e(47421),A=e(82879),_=e(85974);function C({orderId:t,orderNumber:a,onClose:e}){let[r,d]=(0,m.useState)(null),[o,l]=(0,m.useState)(!0),[x,b]=(0,m.useState)(null),[h,u]=(0,m.useState)("a4"),[y,z]=(0,m.useState)(""),[S,E]=(0,m.useState)(""),[O,D]=(0,m.useState)(""),[F,R]=(0,m.useState)(""),[T,P]=(0,m.useState)(""),[L,I]=(0,m.useState)(""),[$,M]=(0,m.useState)(""),[H,Y]=(0,m.useState)(!1);(0,m.useEffect)(()=>{let a=!1;return(async()=>{l(!0),b(null);try{let e=localStorage.getItem("thyaga_admin_token")||"",i=await c.F.getAdminOrderDeliveryNote(e,t);if(a)return;d(i.data),z(i.data.dispatch_date||""),E(i.data.courier_name||""),D(i.data.tracking_number||""),R(i.data.recipient.notes||""),P(i.data.sender.name||"Thyaga Mall"),I(i.data.sender.address||""),M(i.data.sender.phone||i.data.sender.dispatch_contact||"")}catch(t){a||b(t instanceof Error?t.message:"Failed to load parcel delivery note.")}finally{a||l(!1)}})(),()=>{a=!0}},[t]);let U=async()=>{if(r&&!H){Y(!0);try{let a=localStorage.getItem("thyaga_admin_token")||"",e=await c.F.getAdminDeliveryNotePrintPage(a,t,{dispatch_date:y,courier_name:S,tracking_number:O,delivery_notes:F,sender_name:T,sender_address:L,sender_phone:$,label_size:h}),i=URL.createObjectURL(e);window.open(i,"_blank","noopener,noreferrer"),setTimeout(()=>URL.revokeObjectURL(i),6e4)}catch(t){b(t instanceof Error?t.message:"Could not open printable parcel sticker.")}finally{Y(!1)}}};return(0,i.jsxs)("div",{className:g().dynamic([["f02beb1531badd5c",["4x6"===h?`
                max-width: 100% !important;
                width: 100% !important;
                padding: 0 !important;
                border: none !important;
              `:`
                width: 105mm !important;
                max-width: 105mm !important;
                margin: 8mm auto 0 !important;
              `,"4x6"===h?".cut-hint { display: none !important; } @page { size: 100mm 150mm; margin: 2.5mm; }":"@page { size: A4 portrait; margin: 10mm; }"]]])+" fixed inset-0 z-50 overflow-y-auto bg-black/60 backdrop-blur-xs flex items-center justify-center p-2 sm:p-4 delivery-note-modal-backdrop",children:[(0,i.jsxs)("div",{className:g().dynamic([["f02beb1531badd5c",["4x6"===h?`
                max-width: 100% !important;
                width: 100% !important;
                padding: 0 !important;
                border: none !important;
              `:`
                width: 105mm !important;
                max-width: 105mm !important;
                margin: 8mm auto 0 !important;
              `,"4x6"===h?".cut-hint { display: none !important; } @page { size: 100mm 150mm; margin: 2.5mm; }":"@page { size: A4 portrait; margin: 10mm; }"]]])+" bg-gray-100 rounded-2xl max-w-4xl w-full max-h-[95vh] flex flex-col shadow-2xl overflow-hidden delivery-note-modal-shell",children:[(0,i.jsxs)("div",{className:g().dynamic([["f02beb1531badd5c",["4x6"===h?`
                max-width: 100% !important;
                width: 100% !important;
                padding: 0 !important;
                border: none !important;
              `:`
                width: 105mm !important;
                max-width: 105mm !important;
                margin: 8mm auto 0 !important;
              `,"4x6"===h?".cut-hint { display: none !important; } @page { size: 100mm 150mm; margin: 2.5mm; }":"@page { size: A4 portrait; margin: 10mm; }"]]])+" no-print bg-white px-5 py-4 border-b border-gray-200 flex flex-wrap items-center justify-between gap-3",children:[(0,i.jsxs)("div",{className:g().dynamic([["f02beb1531badd5c",["4x6"===h?`
                max-width: 100% !important;
                width: 100% !important;
                padding: 0 !important;
                border: none !important;
              `:`
                width: 105mm !important;
                max-width: 105mm !important;
                margin: 8mm auto 0 !important;
              `,"4x6"===h?".cut-hint { display: none !important; } @page { size: 100mm 150mm; margin: 2.5mm; }":"@page { size: A4 portrait; margin: 10mm; }"]]])+" flex items-center gap-2.5",children:[(0,i.jsx)("div",{className:g().dynamic([["f02beb1531badd5c",["4x6"===h?`
                max-width: 100% !important;
                width: 100% !important;
                padding: 0 !important;
                border: none !important;
              `:`
                width: 105mm !important;
                max-width: 105mm !important;
                margin: 8mm auto 0 !important;
              `,"4x6"===h?".cut-hint { display: none !important; } @page { size: 100mm 150mm; margin: 2.5mm; }":"@page { size: A4 portrait; margin: 10mm; }"]]])+" w-8 h-8 rounded-xl bg-emerald-100 text-emerald-700 flex items-center justify-center font-bold",children:(0,i.jsx)(p.A,{className:"w-4 h-4"})}),(0,i.jsxs)("div",{className:g().dynamic([["f02beb1531badd5c",["4x6"===h?`
                max-width: 100% !important;
                width: 100% !important;
                padding: 0 !important;
                border: none !important;
              `:`
                width: 105mm !important;
                max-width: 105mm !important;
                margin: 8mm auto 0 !important;
              `,"4x6"===h?".cut-hint { display: none !important; } @page { size: 100mm 150mm; margin: 2.5mm; }":"@page { size: A4 portrait; margin: 10mm; }"]]]),children:[(0,i.jsxs)("h2",{className:g().dynamic([["f02beb1531badd5c",["4x6"===h?`
                max-width: 100% !important;
                width: 100% !important;
                padding: 0 !important;
                border: none !important;
              `:`
                width: 105mm !important;
                max-width: 105mm !important;
                margin: 8mm auto 0 !important;
              `,"4x6"===h?".cut-hint { display: none !important; } @page { size: 100mm 150mm; margin: 2.5mm; }":"@page { size: A4 portrait; margin: 10mm; }"]]])+" text-sm sm:text-base font-black text-gray-900 flex items-center gap-2",children:[(0,i.jsx)("span",{className:g().dynamic([["f02beb1531badd5c",["4x6"===h?`
                max-width: 100% !important;
                width: 100% !important;
                padding: 0 !important;
                border: none !important;
              `:`
                width: 105mm !important;
                max-width: 105mm !important;
                margin: 8mm auto 0 !important;
              `,"4x6"===h?".cut-hint { display: none !important; } @page { size: 100mm 150mm; margin: 2.5mm; }":"@page { size: A4 portrait; margin: 10mm; }"]]]),children:"Parcel Delivery Sticker"}),(0,i.jsxs)("span",{className:g().dynamic([["f02beb1531badd5c",["4x6"===h?`
                max-width: 100% !important;
                width: 100% !important;
                padding: 0 !important;
                border: none !important;
              `:`
                width: 105mm !important;
                max-width: 105mm !important;
                margin: 8mm auto 0 !important;
              `,"4x6"===h?".cut-hint { display: none !important; } @page { size: 100mm 150mm; margin: 2.5mm; }":"@page { size: A4 portrait; margin: 10mm; }"]]])+" text-xs bg-emerald-100 text-emerald-800 px-2 py-0.5 rounded-full font-bold",children:["Order #",a]})]}),(0,i.jsx)("p",{className:g().dynamic([["f02beb1531badd5c",["4x6"===h?`
                max-width: 100% !important;
                width: 100% !important;
                padding: 0 !important;
                border: none !important;
              `:`
                width: 105mm !important;
                max-width: 105mm !important;
                margin: 8mm auto 0 !important;
              `,"4x6"===h?".cut-hint { display: none !important; } @page { size: 100mm 150mm; margin: 2.5mm; }":"@page { size: A4 portrait; margin: 10mm; }"]]])+" text-[11px] text-gray-500",children:"Shipping label to stick on the parcel with order, recipient, COD, and store return details"})]})]}),(0,i.jsxs)("div",{className:g().dynamic([["f02beb1531badd5c",["4x6"===h?`
                max-width: 100% !important;
                width: 100% !important;
                padding: 0 !important;
                border: none !important;
              `:`
                width: 105mm !important;
                max-width: 105mm !important;
                margin: 8mm auto 0 !important;
              `,"4x6"===h?".cut-hint { display: none !important; } @page { size: 100mm 150mm; margin: 2.5mm; }":"@page { size: A4 portrait; margin: 10mm; }"]]])+" flex flex-wrap items-center gap-2",children:[(0,i.jsxs)("div",{className:g().dynamic([["f02beb1531badd5c",["4x6"===h?`
                max-width: 100% !important;
                width: 100% !important;
                padding: 0 !important;
                border: none !important;
              `:`
                width: 105mm !important;
                max-width: 105mm !important;
                margin: 8mm auto 0 !important;
              `,"4x6"===h?".cut-hint { display: none !important; } @page { size: 100mm 150mm; margin: 2.5mm; }":"@page { size: A4 portrait; margin: 10mm; }"]]])+" inline-flex rounded-lg border border-gray-200 bg-gray-50 p-0.5 text-[11px] font-bold",children:[(0,i.jsx)("button",{type:"button",onClick:()=>u("a4"),className:g().dynamic([["f02beb1531badd5c",["4x6"===h?`
                max-width: 100% !important;
                width: 100% !important;
                padding: 0 !important;
                border: none !important;
              `:`
                width: 105mm !important;
                max-width: 105mm !important;
                margin: 8mm auto 0 !important;
              `,"4x6"===h?".cut-hint { display: none !important; } @page { size: 100mm 150mm; margin: 2.5mm; }":"@page { size: A4 portrait; margin: 10mm; }"]]])+" "+`px-2.5 py-1 rounded-md transition cursor-pointer ${"a4"===h?"bg-white text-[#36135d] shadow-xs":"text-gray-600 hover:text-gray-900"}`,children:"A4 Cut & Stick"}),(0,i.jsx)("button",{type:"button",onClick:()=>u("4x6"),className:g().dynamic([["f02beb1531badd5c",["4x6"===h?`
                max-width: 100% !important;
                width: 100% !important;
                padding: 0 !important;
                border: none !important;
              `:`
                width: 105mm !important;
                max-width: 105mm !important;
                margin: 8mm auto 0 !important;
              `,"4x6"===h?".cut-hint { display: none !important; } @page { size: 100mm 150mm; margin: 2.5mm; }":"@page { size: A4 portrait; margin: 10mm; }"]]])+" "+`px-2.5 py-1 rounded-md transition cursor-pointer ${"4x6"===h?"bg-white text-[#36135d] shadow-xs":"text-gray-600 hover:text-gray-900"}`,children:"4\xd76 Label"})]}),(0,i.jsxs)("button",{type:"button",onClick:U,disabled:o||!r||H,className:g().dynamic([["f02beb1531badd5c",["4x6"===h?`
                max-width: 100% !important;
                width: 100% !important;
                padding: 0 !important;
                border: none !important;
              `:`
                width: 105mm !important;
                max-width: 105mm !important;
                margin: 8mm auto 0 !important;
              `,"4x6"===h?".cut-hint { display: none !important; } @page { size: 100mm 150mm; margin: 2.5mm; }":"@page { size: A4 portrait; margin: 10mm; }"]]])+" bg-white border border-gray-300 hover:border-[#36135d] text-gray-700 hover:text-[#36135d] px-3 py-2 rounded-xl text-xs font-bold transition flex items-center gap-1.5 disabled:opacity-40 cursor-pointer",children:[H?(0,i.jsx)(s.A,{className:"w-3.5 h-3.5 animate-spin"}):(0,i.jsx)(j.A,{className:"w-3.5 h-3.5"}),(0,i.jsx)("span",{className:g().dynamic([["f02beb1531badd5c",["4x6"===h?`
                max-width: 100% !important;
                width: 100% !important;
                padding: 0 !important;
                border: none !important;
              `:`
                width: 105mm !important;
                max-width: 105mm !important;
                margin: 8mm auto 0 !important;
              `,"4x6"===h?".cut-hint { display: none !important; } @page { size: 100mm 150mm; margin: 2.5mm; }":"@page { size: A4 portrait; margin: 10mm; }"]]]),children:"Open in new tab"})]}),(0,i.jsxs)("button",{type:"button",onClick:()=>{window.print()},disabled:o||!r,className:g().dynamic([["f02beb1531badd5c",["4x6"===h?`
                max-width: 100% !important;
                width: 100% !important;
                padding: 0 !important;
                border: none !important;
              `:`
                width: 105mm !important;
                max-width: 105mm !important;
                margin: 8mm auto 0 !important;
              `,"4x6"===h?".cut-hint { display: none !important; } @page { size: 100mm 150mm; margin: 2.5mm; }":"@page { size: A4 portrait; margin: 10mm; }"]]])+" bg-[#36135d] hover:bg-[#4d1c83] text-white px-4 py-2 rounded-xl text-xs font-bold transition flex items-center gap-1.5 shadow-sm disabled:opacity-40 cursor-pointer",children:[(0,i.jsx)(w.A,{className:"w-3.5 h-3.5"}),(0,i.jsx)("span",{className:g().dynamic([["f02beb1531badd5c",["4x6"===h?`
                max-width: 100% !important;
                width: 100% !important;
                padding: 0 !important;
                border: none !important;
              `:`
                width: 105mm !important;
                max-width: 105mm !important;
                margin: 8mm auto 0 !important;
              `,"4x6"===h?".cut-hint { display: none !important; } @page { size: 100mm 150mm; margin: 2.5mm; }":"@page { size: A4 portrait; margin: 10mm; }"]]]),children:"Print Sticker"})]}),(0,i.jsx)("button",{type:"button",onClick:e,"aria-label":"Close delivery note modal",className:g().dynamic([["f02beb1531badd5c",["4x6"===h?`
                max-width: 100% !important;
                width: 100% !important;
                padding: 0 !important;
                border: none !important;
              `:`
                width: 105mm !important;
                max-width: 105mm !important;
                margin: 8mm auto 0 !important;
              `,"4x6"===h?".cut-hint { display: none !important; } @page { size: 100mm 150mm; margin: 2.5mm; }":"@page { size: A4 portrait; margin: 10mm; }"]]])+" text-gray-400 hover:text-gray-600 p-1.5 rounded-lg hover:bg-gray-100 transition cursor-pointer",children:(0,i.jsx)(n.A,{className:"w-5 h-5"})})]})]}),!o&&r&&(0,i.jsxs)("div",{className:g().dynamic([["f02beb1531badd5c",["4x6"===h?`
                max-width: 100% !important;
                width: 100% !important;
                padding: 0 !important;
                border: none !important;
              `:`
                width: 105mm !important;
                max-width: 105mm !important;
                margin: 8mm auto 0 !important;
              `,"4x6"===h?".cut-hint { display: none !important; } @page { size: 100mm 150mm; margin: 2.5mm; }":"@page { size: A4 portrait; margin: 10mm; }"]]])+" no-print bg-emerald-50/70 border-b border-emerald-100 px-5 py-3 space-y-2.5 text-[11px]",children:[(0,i.jsxs)("div",{className:g().dynamic([["f02beb1531badd5c",["4x6"===h?`
                max-width: 100% !important;
                width: 100% !important;
                padding: 0 !important;
                border: none !important;
              `:`
                width: 105mm !important;
                max-width: 105mm !important;
                margin: 8mm auto 0 !important;
              `,"4x6"===h?".cut-hint { display: none !important; } @page { size: 100mm 150mm; margin: 2.5mm; }":"@page { size: A4 portrait; margin: 10mm; }"]]])+" grid grid-cols-1 sm:grid-cols-4 gap-2.5",children:[(0,i.jsxs)("div",{className:g().dynamic([["f02beb1531badd5c",["4x6"===h?`
                max-width: 100% !important;
                width: 100% !important;
                padding: 0 !important;
                border: none !important;
              `:`
                width: 105mm !important;
                max-width: 105mm !important;
                margin: 8mm auto 0 !important;
              `,"4x6"===h?".cut-hint { display: none !important; } @page { size: 100mm 150mm; margin: 2.5mm; }":"@page { size: A4 portrait; margin: 10mm; }"]]]),children:[(0,i.jsxs)("label",{className:g().dynamic([["f02beb1531badd5c",["4x6"===h?`
                max-width: 100% !important;
                width: 100% !important;
                padding: 0 !important;
                border: none !important;
              `:`
                width: 105mm !important;
                max-width: 105mm !important;
                margin: 8mm auto 0 !important;
              `,"4x6"===h?".cut-hint { display: none !important; } @page { size: 100mm 150mm; margin: 2.5mm; }":"@page { size: A4 portrait; margin: 10mm; }"]]])+" font-bold text-gray-700 mb-0.5 flex items-center gap-1",children:[(0,i.jsx)(f.A,{className:"w-3 h-3 text-emerald-700"}),(0,i.jsx)("span",{className:g().dynamic([["f02beb1531badd5c",["4x6"===h?`
                max-width: 100% !important;
                width: 100% !important;
                padding: 0 !important;
                border: none !important;
              `:`
                width: 105mm !important;
                max-width: 105mm !important;
                margin: 8mm auto 0 !important;
              `,"4x6"===h?".cut-hint { display: none !important; } @page { size: 100mm 150mm; margin: 2.5mm; }":"@page { size: A4 portrait; margin: 10mm; }"]]]),children:"Dispatch Date"})]}),(0,i.jsx)("input",{type:"text",value:y,onChange:t=>z(t.target.value),placeholder:"DD/MM/YYYY",className:g().dynamic([["f02beb1531badd5c",["4x6"===h?`
                max-width: 100% !important;
                width: 100% !important;
                padding: 0 !important;
                border: none !important;
              `:`
                width: 105mm !important;
                max-width: 105mm !important;
                margin: 8mm auto 0 !important;
              `,"4x6"===h?".cut-hint { display: none !important; } @page { size: 100mm 150mm; margin: 2.5mm; }":"@page { size: A4 portrait; margin: 10mm; }"]]])+" w-full bg-white border border-gray-300 rounded px-2 py-1 text-xs font-semibold focus:outline-hidden focus:border-[#36135d]"})]}),(0,i.jsxs)("div",{className:g().dynamic([["f02beb1531badd5c",["4x6"===h?`
                max-width: 100% !important;
                width: 100% !important;
                padding: 0 !important;
                border: none !important;
              `:`
                width: 105mm !important;
                max-width: 105mm !important;
                margin: 8mm auto 0 !important;
              `,"4x6"===h?".cut-hint { display: none !important; } @page { size: 100mm 150mm; margin: 2.5mm; }":"@page { size: A4 portrait; margin: 10mm; }"]]]),children:[(0,i.jsxs)("label",{className:g().dynamic([["f02beb1531badd5c",["4x6"===h?`
                max-width: 100% !important;
                width: 100% !important;
                padding: 0 !important;
                border: none !important;
              `:`
                width: 105mm !important;
                max-width: 105mm !important;
                margin: 8mm auto 0 !important;
              `,"4x6"===h?".cut-hint { display: none !important; } @page { size: 100mm 150mm; margin: 2.5mm; }":"@page { size: A4 portrait; margin: 10mm; }"]]])+" font-bold text-gray-700 mb-0.5 flex items-center gap-1",children:[(0,i.jsx)(p.A,{className:"w-3 h-3 text-emerald-700"}),(0,i.jsx)("span",{className:g().dynamic([["f02beb1531badd5c",["4x6"===h?`
                max-width: 100% !important;
                width: 100% !important;
                padding: 0 !important;
                border: none !important;
              `:`
                width: 105mm !important;
                max-width: 105mm !important;
                margin: 8mm auto 0 !important;
              `,"4x6"===h?".cut-hint { display: none !important; } @page { size: 100mm 150mm; margin: 2.5mm; }":"@page { size: A4 portrait; margin: 10mm; }"]]]),children:"Courier / Rider"})]}),(0,i.jsx)("input",{type:"text",value:S,onChange:t=>E(t.target.value),placeholder:"e.g. PromptXP",className:g().dynamic([["f02beb1531badd5c",["4x6"===h?`
                max-width: 100% !important;
                width: 100% !important;
                padding: 0 !important;
                border: none !important;
              `:`
                width: 105mm !important;
                max-width: 105mm !important;
                margin: 8mm auto 0 !important;
              `,"4x6"===h?".cut-hint { display: none !important; } @page { size: 100mm 150mm; margin: 2.5mm; }":"@page { size: A4 portrait; margin: 10mm; }"]]])+" w-full bg-white border border-gray-300 rounded px-2 py-1 text-xs font-semibold focus:outline-hidden focus:border-[#36135d]"})]}),(0,i.jsxs)("div",{className:g().dynamic([["f02beb1531badd5c",["4x6"===h?`
                max-width: 100% !important;
                width: 100% !important;
                padding: 0 !important;
                border: none !important;
              `:`
                width: 105mm !important;
                max-width: 105mm !important;
                margin: 8mm auto 0 !important;
              `,"4x6"===h?".cut-hint { display: none !important; } @page { size: 100mm 150mm; margin: 2.5mm; }":"@page { size: A4 portrait; margin: 10mm; }"]]]),children:[(0,i.jsxs)("label",{className:g().dynamic([["f02beb1531badd5c",["4x6"===h?`
                max-width: 100% !important;
                width: 100% !important;
                padding: 0 !important;
                border: none !important;
              `:`
                width: 105mm !important;
                max-width: 105mm !important;
                margin: 8mm auto 0 !important;
              `,"4x6"===h?".cut-hint { display: none !important; } @page { size: 100mm 150mm; margin: 2.5mm; }":"@page { size: A4 portrait; margin: 10mm; }"]]])+" font-bold text-gray-700 mb-0.5 flex items-center gap-1",children:[(0,i.jsx)(k.A,{className:"w-3 h-3 text-emerald-700"}),(0,i.jsx)("span",{className:g().dynamic([["f02beb1531badd5c",["4x6"===h?`
                max-width: 100% !important;
                width: 100% !important;
                padding: 0 !important;
                border: none !important;
              `:`
                width: 105mm !important;
                max-width: 105mm !important;
                margin: 8mm auto 0 !important;
              `,"4x6"===h?".cut-hint { display: none !important; } @page { size: 100mm 150mm; margin: 2.5mm; }":"@page { size: A4 portrait; margin: 10mm; }"]]]),children:"Tracking #"})]}),(0,i.jsx)("input",{type:"text",value:O,onChange:t=>D(t.target.value),placeholder:"Optional tracking ID",className:g().dynamic([["f02beb1531badd5c",["4x6"===h?`
                max-width: 100% !important;
                width: 100% !important;
                padding: 0 !important;
                border: none !important;
              `:`
                width: 105mm !important;
                max-width: 105mm !important;
                margin: 8mm auto 0 !important;
              `,"4x6"===h?".cut-hint { display: none !important; } @page { size: 100mm 150mm; margin: 2.5mm; }":"@page { size: A4 portrait; margin: 10mm; }"]]])+" w-full bg-white border border-gray-300 rounded px-2 py-1 text-xs font-semibold focus:outline-hidden focus:border-[#36135d]"})]}),(0,i.jsxs)("div",{className:g().dynamic([["f02beb1531badd5c",["4x6"===h?`
                max-width: 100% !important;
                width: 100% !important;
                padding: 0 !important;
                border: none !important;
              `:`
                width: 105mm !important;
                max-width: 105mm !important;
                margin: 8mm auto 0 !important;
              `,"4x6"===h?".cut-hint { display: none !important; } @page { size: 100mm 150mm; margin: 2.5mm; }":"@page { size: A4 portrait; margin: 10mm; }"]]]),children:[(0,i.jsxs)("label",{className:g().dynamic([["f02beb1531badd5c",["4x6"===h?`
                max-width: 100% !important;
                width: 100% !important;
                padding: 0 !important;
                border: none !important;
              `:`
                width: 105mm !important;
                max-width: 105mm !important;
                margin: 8mm auto 0 !important;
              `,"4x6"===h?".cut-hint { display: none !important; } @page { size: 100mm 150mm; margin: 2.5mm; }":"@page { size: A4 portrait; margin: 10mm; }"]]])+" font-bold text-gray-700 mb-0.5 flex items-center gap-1",children:[(0,i.jsx)(A.A,{className:"w-3 h-3 text-emerald-700"}),(0,i.jsx)("span",{className:g().dynamic([["f02beb1531badd5c",["4x6"===h?`
                max-width: 100% !important;
                width: 100% !important;
                padding: 0 !important;
                border: none !important;
              `:`
                width: 105mm !important;
                max-width: 105mm !important;
                margin: 8mm auto 0 !important;
              `,"4x6"===h?".cut-hint { display: none !important; } @page { size: 100mm 150mm; margin: 2.5mm; }":"@page { size: A4 portrait; margin: 10mm; }"]]]),children:"Delivery Note"})]}),(0,i.jsx)("input",{type:"text",value:F,onChange:t=>R(t.target.value),placeholder:"Landmark / instructions",className:g().dynamic([["f02beb1531badd5c",["4x6"===h?`
                max-width: 100% !important;
                width: 100% !important;
                padding: 0 !important;
                border: none !important;
              `:`
                width: 105mm !important;
                max-width: 105mm !important;
                margin: 8mm auto 0 !important;
              `,"4x6"===h?".cut-hint { display: none !important; } @page { size: 100mm 150mm; margin: 2.5mm; }":"@page { size: A4 portrait; margin: 10mm; }"]]])+" w-full bg-white border border-gray-300 rounded px-2 py-1 text-xs font-semibold focus:outline-hidden focus:border-[#36135d]"})]})]}),(0,i.jsxs)("div",{className:g().dynamic([["f02beb1531badd5c",["4x6"===h?`
                max-width: 100% !important;
                width: 100% !important;
                padding: 0 !important;
                border: none !important;
              `:`
                width: 105mm !important;
                max-width: 105mm !important;
                margin: 8mm auto 0 !important;
              `,"4x6"===h?".cut-hint { display: none !important; } @page { size: 100mm 150mm; margin: 2.5mm; }":"@page { size: A4 portrait; margin: 10mm; }"]]])+" grid grid-cols-1 sm:grid-cols-3 gap-2.5 pt-1 border-t border-emerald-200/60",children:[(0,i.jsxs)("div",{className:g().dynamic([["f02beb1531badd5c",["4x6"===h?`
                max-width: 100% !important;
                width: 100% !important;
                padding: 0 !important;
                border: none !important;
              `:`
                width: 105mm !important;
                max-width: 105mm !important;
                margin: 8mm auto 0 !important;
              `,"4x6"===h?".cut-hint { display: none !important; } @page { size: 100mm 150mm; margin: 2.5mm; }":"@page { size: A4 portrait; margin: 10mm; }"]]]),children:[(0,i.jsxs)("label",{className:g().dynamic([["f02beb1531badd5c",["4x6"===h?`
                max-width: 100% !important;
                width: 100% !important;
                padding: 0 !important;
                border: none !important;
              `:`
                width: 105mm !important;
                max-width: 105mm !important;
                margin: 8mm auto 0 !important;
              `,"4x6"===h?".cut-hint { display: none !important; } @page { size: 100mm 150mm; margin: 2.5mm; }":"@page { size: A4 portrait; margin: 10mm; }"]]])+" font-bold text-gray-700 mb-0.5 flex items-center gap-1",children:[(0,i.jsx)(_.A,{className:"w-3 h-3 text-emerald-700"}),(0,i.jsx)("span",{className:g().dynamic([["f02beb1531badd5c",["4x6"===h?`
                max-width: 100% !important;
                width: 100% !important;
                padding: 0 !important;
                border: none !important;
              `:`
                width: 105mm !important;
                max-width: 105mm !important;
                margin: 8mm auto 0 !important;
              `,"4x6"===h?".cut-hint { display: none !important; } @page { size: 100mm 150mm; margin: 2.5mm; }":"@page { size: A4 portrait; margin: 10mm; }"]]]),children:"From Store Name"})]}),(0,i.jsx)("input",{type:"text",value:T,onChange:t=>P(t.target.value),className:g().dynamic([["f02beb1531badd5c",["4x6"===h?`
                max-width: 100% !important;
                width: 100% !important;
                padding: 0 !important;
                border: none !important;
              `:`
                width: 105mm !important;
                max-width: 105mm !important;
                margin: 8mm auto 0 !important;
              `,"4x6"===h?".cut-hint { display: none !important; } @page { size: 100mm 150mm; margin: 2.5mm; }":"@page { size: A4 portrait; margin: 10mm; }"]]])+" w-full bg-white border border-gray-300 rounded px-2 py-1 text-xs font-semibold focus:outline-hidden focus:border-[#36135d]"})]}),(0,i.jsxs)("div",{className:g().dynamic([["f02beb1531badd5c",["4x6"===h?`
                max-width: 100% !important;
                width: 100% !important;
                padding: 0 !important;
                border: none !important;
              `:`
                width: 105mm !important;
                max-width: 105mm !important;
                margin: 8mm auto 0 !important;
              `,"4x6"===h?".cut-hint { display: none !important; } @page { size: 100mm 150mm; margin: 2.5mm; }":"@page { size: A4 portrait; margin: 10mm; }"]]]),children:[(0,i.jsxs)("label",{className:g().dynamic([["f02beb1531badd5c",["4x6"===h?`
                max-width: 100% !important;
                width: 100% !important;
                padding: 0 !important;
                border: none !important;
              `:`
                width: 105mm !important;
                max-width: 105mm !important;
                margin: 8mm auto 0 !important;
              `,"4x6"===h?".cut-hint { display: none !important; } @page { size: 100mm 150mm; margin: 2.5mm; }":"@page { size: A4 portrait; margin: 10mm; }"]]])+" font-bold text-gray-700 mb-0.5 flex items-center gap-1",children:[(0,i.jsx)(N.A,{className:"w-3 h-3 text-emerald-700"}),(0,i.jsx)("span",{className:g().dynamic([["f02beb1531badd5c",["4x6"===h?`
                max-width: 100% !important;
                width: 100% !important;
                padding: 0 !important;
                border: none !important;
              `:`
                width: 105mm !important;
                max-width: 105mm !important;
                margin: 8mm auto 0 !important;
              `,"4x6"===h?".cut-hint { display: none !important; } @page { size: 100mm 150mm; margin: 2.5mm; }":"@page { size: A4 portrait; margin: 10mm; }"]]]),children:"From Store Address"})]}),(0,i.jsx)("input",{type:"text",value:L,onChange:t=>I(t.target.value),className:g().dynamic([["f02beb1531badd5c",["4x6"===h?`
                max-width: 100% !important;
                width: 100% !important;
                padding: 0 !important;
                border: none !important;
              `:`
                width: 105mm !important;
                max-width: 105mm !important;
                margin: 8mm auto 0 !important;
              `,"4x6"===h?".cut-hint { display: none !important; } @page { size: 100mm 150mm; margin: 2.5mm; }":"@page { size: A4 portrait; margin: 10mm; }"]]])+" w-full bg-white border border-gray-300 rounded px-2 py-1 text-xs font-semibold focus:outline-hidden focus:border-[#36135d]"})]}),(0,i.jsxs)("div",{className:g().dynamic([["f02beb1531badd5c",["4x6"===h?`
                max-width: 100% !important;
                width: 100% !important;
                padding: 0 !important;
                border: none !important;
              `:`
                width: 105mm !important;
                max-width: 105mm !important;
                margin: 8mm auto 0 !important;
              `,"4x6"===h?".cut-hint { display: none !important; } @page { size: 100mm 150mm; margin: 2.5mm; }":"@page { size: A4 portrait; margin: 10mm; }"]]]),children:[(0,i.jsxs)("label",{className:g().dynamic([["f02beb1531badd5c",["4x6"===h?`
                max-width: 100% !important;
                width: 100% !important;
                padding: 0 !important;
                border: none !important;
              `:`
                width: 105mm !important;
                max-width: 105mm !important;
                margin: 8mm auto 0 !important;
              `,"4x6"===h?".cut-hint { display: none !important; } @page { size: 100mm 150mm; margin: 2.5mm; }":"@page { size: A4 portrait; margin: 10mm; }"]]])+" font-bold text-gray-700 mb-0.5 flex items-center gap-1",children:[(0,i.jsx)(v.A,{className:"w-3 h-3 text-emerald-700"}),(0,i.jsx)("span",{className:g().dynamic([["f02beb1531badd5c",["4x6"===h?`
                max-width: 100% !important;
                width: 100% !important;
                padding: 0 !important;
                border: none !important;
              `:`
                width: 105mm !important;
                max-width: 105mm !important;
                margin: 8mm auto 0 !important;
              `,"4x6"===h?".cut-hint { display: none !important; } @page { size: 100mm 150mm; margin: 2.5mm; }":"@page { size: A4 portrait; margin: 10mm; }"]]]),children:"From Contact #"})]}),(0,i.jsx)("input",{type:"text",value:$,onChange:t=>M(t.target.value),className:g().dynamic([["f02beb1531badd5c",["4x6"===h?`
                max-width: 100% !important;
                width: 100% !important;
                padding: 0 !important;
                border: none !important;
              `:`
                width: 105mm !important;
                max-width: 105mm !important;
                margin: 8mm auto 0 !important;
              `,"4x6"===h?".cut-hint { display: none !important; } @page { size: 100mm 150mm; margin: 2.5mm; }":"@page { size: A4 portrait; margin: 10mm; }"]]])+" w-full bg-white border border-gray-300 rounded px-2 py-1 text-xs font-semibold focus:outline-hidden focus:border-[#36135d]"})]})]})]}),(0,i.jsx)("div",{className:g().dynamic([["f02beb1531badd5c",["4x6"===h?`
                max-width: 100% !important;
                width: 100% !important;
                padding: 0 !important;
                border: none !important;
              `:`
                width: 105mm !important;
                max-width: 105mm !important;
                margin: 8mm auto 0 !important;
              `,"4x6"===h?".cut-hint { display: none !important; } @page { size: 100mm 150mm; margin: 2.5mm; }":"@page { size: A4 portrait; margin: 10mm; }"]]])+" flex-1 overflow-y-auto p-4 sm:p-6 bg-gray-200/70 printable-delivery-note-content",children:o?(0,i.jsxs)("div",{className:g().dynamic([["f02beb1531badd5c",["4x6"===h?`
                max-width: 100% !important;
                width: 100% !important;
                padding: 0 !important;
                border: none !important;
              `:`
                width: 105mm !important;
                max-width: 105mm !important;
                margin: 8mm auto 0 !important;
              `,"4x6"===h?".cut-hint { display: none !important; } @page { size: 100mm 150mm; margin: 2.5mm; }":"@page { size: A4 portrait; margin: 10mm; }"]]])+" p-16 flex flex-col items-center justify-center text-gray-400",children:[(0,i.jsx)(s.A,{className:"w-8 h-8 animate-spin text-[#36135d] mb-2"}),(0,i.jsx)("span",{className:g().dynamic([["f02beb1531badd5c",["4x6"===h?`
                max-width: 100% !important;
                width: 100% !important;
                padding: 0 !important;
                border: none !important;
              `:`
                width: 105mm !important;
                max-width: 105mm !important;
                margin: 8mm auto 0 !important;
              `,"4x6"===h?".cut-hint { display: none !important; } @page { size: 100mm 150mm; margin: 2.5mm; }":"@page { size: A4 portrait; margin: 10mm; }"]]])+" text-xs font-semibold",children:"Generating parcel delivery sticker..."})]}):x?(0,i.jsx)("div",{className:g().dynamic([["f02beb1531badd5c",["4x6"===h?`
                max-width: 100% !important;
                width: 100% !important;
                padding: 0 !important;
                border: none !important;
              `:`
                width: 105mm !important;
                max-width: 105mm !important;
                margin: 8mm auto 0 !important;
              `,"4x6"===h?".cut-hint { display: none !important; } @page { size: 100mm 150mm; margin: 2.5mm; }":"@page { size: A4 portrait; margin: 10mm; }"]]])+" bg-red-50 border border-red-200 text-red-700 p-4 rounded-xl text-xs font-semibold text-center",children:x}):r?(0,i.jsxs)("div",{className:g().dynamic([["f02beb1531badd5c",["4x6"===h?`
                max-width: 100% !important;
                width: 100% !important;
                padding: 0 !important;
                border: none !important;
              `:`
                width: 105mm !important;
                max-width: 105mm !important;
                margin: 8mm auto 0 !important;
              `,"4x6"===h?".cut-hint { display: none !important; } @page { size: 100mm 150mm; margin: 2.5mm; }":"@page { size: A4 portrait; margin: 10mm; }"]]])+" delivery-sticker-cut-frame max-w-[430px] mx-auto bg-white p-3.5 border border-dashed border-gray-400 rounded shadow-md text-black select-text",children:[(0,i.jsx)("div",{className:g().dynamic([["f02beb1531badd5c",["4x6"===h?`
                max-width: 100% !important;
                width: 100% !important;
                padding: 0 !important;
                border: none !important;
              `:`
                width: 105mm !important;
                max-width: 105mm !important;
                margin: 8mm auto 0 !important;
              `,"4x6"===h?".cut-hint { display: none !important; } @page { size: 100mm 150mm; margin: 2.5mm; }":"@page { size: A4 portrait; margin: 10mm; }"]]])+" cut-hint text-center text-[9px] font-bold tracking-widest uppercase text-gray-500 mb-2",children:"Parcel Delivery Sticker • Cut & Affix to Package"}),(0,i.jsxs)("div",{className:g().dynamic([["f02beb1531badd5c",["4x6"===h?`
                max-width: 100% !important;
                width: 100% !important;
                padding: 0 !important;
                border: none !important;
              `:`
                width: 105mm !important;
                max-width: 105mm !important;
                margin: 8mm auto 0 !important;
              `,"4x6"===h?".cut-hint { display: none !important; } @page { size: 100mm 150mm; margin: 2.5mm; }":"@page { size: A4 portrait; margin: 10mm; }"]]])+" border-2 border-black bg-white",children:[(0,i.jsxs)("div",{className:g().dynamic([["f02beb1531badd5c",["4x6"===h?`
                max-width: 100% !important;
                width: 100% !important;
                padding: 0 !important;
                border: none !important;
              `:`
                width: 105mm !important;
                max-width: 105mm !important;
                margin: 8mm auto 0 !important;
              `,"4x6"===h?".cut-hint { display: none !important; } @page { size: 100mm 150mm; margin: 2.5mm; }":"@page { size: A4 portrait; margin: 10mm; }"]]])+" flex items-center justify-between gap-3 px-3 py-2 border-b-2 border-black",children:[(0,i.jsx)("img",{src:"/thyaga/logo.png",alt:"Thyaga Mall",onError:t=>{t.target.src="/logo.png"},className:g().dynamic([["f02beb1531badd5c",["4x6"===h?`
                max-width: 100% !important;
                width: 100% !important;
                padding: 0 !important;
                border: none !important;
              `:`
                width: 105mm !important;
                max-width: 105mm !important;
                margin: 8mm auto 0 !important;
              `,"4x6"===h?".cut-hint { display: none !important; } @page { size: 100mm 150mm; margin: 2.5mm; }":"@page { size: A4 portrait; margin: 10mm; }"]]])+" h-7 w-auto object-contain"}),(0,i.jsxs)("div",{className:g().dynamic([["f02beb1531badd5c",["4x6"===h?`
                max-width: 100% !important;
                width: 100% !important;
                padding: 0 !important;
                border: none !important;
              `:`
                width: 105mm !important;
                max-width: 105mm !important;
                margin: 8mm auto 0 !important;
              `,"4x6"===h?".cut-hint { display: none !important; } @page { size: 100mm 150mm; margin: 2.5mm; }":"@page { size: A4 portrait; margin: 10mm; }"]]])+" text-right",children:[(0,i.jsx)("span",{className:g().dynamic([["f02beb1531badd5c",["4x6"===h?`
                max-width: 100% !important;
                width: 100% !important;
                padding: 0 !important;
                border: none !important;
              `:`
                width: 105mm !important;
                max-width: 105mm !important;
                margin: 8mm auto 0 !important;
              `,"4x6"===h?".cut-hint { display: none !important; } @page { size: 100mm 150mm; margin: 2.5mm; }":"@page { size: A4 portrait; margin: 10mm; }"]]])+" inline-block bg-black text-white text-[9px] font-extrabold tracking-widest uppercase px-2 py-0.5",children:"DELIVERY NOTE"}),(0,i.jsxs)("div",{className:g().dynamic([["f02beb1531badd5c",["4x6"===h?`
                max-width: 100% !important;
                width: 100% !important;
                padding: 0 !important;
                border: none !important;
              `:`
                width: 105mm !important;
                max-width: 105mm !important;
                margin: 8mm auto 0 !important;
              `,"4x6"===h?".cut-hint { display: none !important; } @page { size: 100mm 150mm; margin: 2.5mm; }":"@page { size: A4 portrait; margin: 10mm; }"]]])+" font-mono text-[10px] font-bold mt-0.5",children:["DATE: ",y||r.dispatch_date]})]})]}),(0,i.jsxs)("div",{className:g().dynamic([["f02beb1531badd5c",["4x6"===h?`
                max-width: 100% !important;
                width: 100% !important;
                padding: 0 !important;
                border: none !important;
              `:`
                width: 105mm !important;
                max-width: 105mm !important;
                margin: 8mm auto 0 !important;
              `,"4x6"===h?".cut-hint { display: none !important; } @page { size: 100mm 150mm; margin: 2.5mm; }":"@page { size: A4 portrait; margin: 10mm; }"]]])+" px-3 py-2 border-b-2 border-black bg-gray-50 flex items-center justify-between gap-2",children:[(0,i.jsxs)("div",{className:g().dynamic([["f02beb1531badd5c",["4x6"===h?`
                max-width: 100% !important;
                width: 100% !important;
                padding: 0 !important;
                border: none !important;
              `:`
                width: 105mm !important;
                max-width: 105mm !important;
                margin: 8mm auto 0 !important;
              `,"4x6"===h?".cut-hint { display: none !important; } @page { size: 100mm 150mm; margin: 2.5mm; }":"@page { size: A4 portrait; margin: 10mm; }"]]]),children:[(0,i.jsx)("div",{className:g().dynamic([["f02beb1531badd5c",["4x6"===h?`
                max-width: 100% !important;
                width: 100% !important;
                padding: 0 !important;
                border: none !important;
              `:`
                width: 105mm !important;
                max-width: 105mm !important;
                margin: 8mm auto 0 !important;
              `,"4x6"===h?".cut-hint { display: none !important; } @page { size: 100mm 150mm; margin: 2.5mm; }":"@page { size: A4 portrait; margin: 10mm; }"]]])+" text-[9px] font-extrabold uppercase tracking-wider text-gray-600",children:"Order Number"}),(0,i.jsx)("div",{className:g().dynamic([["f02beb1531badd5c",["4x6"===h?`
                max-width: 100% !important;
                width: 100% !important;
                padding: 0 !important;
                border: none !important;
              `:`
                width: 105mm !important;
                max-width: 105mm !important;
                margin: 8mm auto 0 !important;
              `,"4x6"===h?".cut-hint { display: none !important; } @page { size: 100mm 150mm; margin: 2.5mm; }":"@page { size: A4 portrait; margin: 10mm; }"]]])+" font-mono text-base font-black tracking-tight text-black",children:r.order_number})]}),(0,i.jsxs)("div",{className:g().dynamic([["f02beb1531badd5c",["4x6"===h?`
                max-width: 100% !important;
                width: 100% !important;
                padding: 0 !important;
                border: none !important;
              `:`
                width: 105mm !important;
                max-width: 105mm !important;
                margin: 8mm auto 0 !important;
              `,"4x6"===h?".cut-hint { display: none !important; } @page { size: 100mm 150mm; margin: 2.5mm; }":"@page { size: A4 portrait; margin: 10mm; }"]]])+" text-right font-mono text-[10px] font-bold",children:[(0,i.jsx)("div",{className:g().dynamic([["f02beb1531badd5c",["4x6"===h?`
                max-width: 100% !important;
                width: 100% !important;
                padding: 0 !important;
                border: none !important;
              `:`
                width: 105mm !important;
                max-width: 105mm !important;
                margin: 8mm auto 0 !important;
              `,"4x6"===h?".cut-hint { display: none !important; } @page { size: 100mm 150mm; margin: 2.5mm; }":"@page { size: A4 portrait; margin: 10mm; }"]]]),children:r.delivery_note_number}),(0,i.jsxs)("div",{className:g().dynamic([["f02beb1531badd5c",["4x6"===h?`
                max-width: 100% !important;
                width: 100% !important;
                padding: 0 !important;
                border: none !important;
              `:`
                width: 105mm !important;
                max-width: 105mm !important;
                margin: 8mm auto 0 !important;
              `,"4x6"===h?".cut-hint { display: none !important; } @page { size: 100mm 150mm; margin: 2.5mm; }":"@page { size: A4 portrait; margin: 10mm; }"]]]),children:[r.total_quantity," ",1===r.total_quantity?"ITEM":"ITEMS"]})]})]}),(S.trim()||O.trim())&&(0,i.jsxs)("div",{className:g().dynamic([["f02beb1531badd5c",["4x6"===h?`
                max-width: 100% !important;
                width: 100% !important;
                padding: 0 !important;
                border: none !important;
              `:`
                width: 105mm !important;
                max-width: 105mm !important;
                margin: 8mm auto 0 !important;
              `,"4x6"===h?".cut-hint { display: none !important; } @page { size: 100mm 150mm; margin: 2.5mm; }":"@page { size: A4 portrait; margin: 10mm; }"]]])+" px-3 py-1.5 border-b border-black flex items-center justify-between font-mono text-[10px] font-bold uppercase",children:[(0,i.jsx)("span",{className:g().dynamic([["f02beb1531badd5c",["4x6"===h?`
                max-width: 100% !important;
                width: 100% !important;
                padding: 0 !important;
                border: none !important;
              `:`
                width: 105mm !important;
                max-width: 105mm !important;
                margin: 8mm auto 0 !important;
              `,"4x6"===h?".cut-hint { display: none !important; } @page { size: 100mm 150mm; margin: 2.5mm; }":"@page { size: A4 portrait; margin: 10mm; }"]]]),children:S.trim()?`COURIER: ${S}`:"DISPATCH PARCEL"}),O.trim()&&(0,i.jsxs)("span",{className:g().dynamic([["f02beb1531badd5c",["4x6"===h?`
                max-width: 100% !important;
                width: 100% !important;
                padding: 0 !important;
                border: none !important;
              `:`
                width: 105mm !important;
                max-width: 105mm !important;
                margin: 8mm auto 0 !important;
              `,"4x6"===h?".cut-hint { display: none !important; } @page { size: 100mm 150mm; margin: 2.5mm; }":"@page { size: A4 portrait; margin: 10mm; }"]]]),children:["TRK: ",O]})]}),(0,i.jsxs)("div",{className:g().dynamic([["f02beb1531badd5c",["4x6"===h?`
                max-width: 100% !important;
                width: 100% !important;
                padding: 0 !important;
                border: none !important;
              `:`
                width: 105mm !important;
                max-width: 105mm !important;
                margin: 8mm auto 0 !important;
              `,"4x6"===h?".cut-hint { display: none !important; } @page { size: 100mm 150mm; margin: 2.5mm; }":"@page { size: A4 portrait; margin: 10mm; }"]]])+" px-3 py-3 border-b-2 border-black",children:[(0,i.jsx)("div",{className:g().dynamic([["f02beb1531badd5c",["4x6"===h?`
                max-width: 100% !important;
                width: 100% !important;
                padding: 0 !important;
                border: none !important;
              `:`
                width: 105mm !important;
                max-width: 105mm !important;
                margin: 8mm auto 0 !important;
              `,"4x6"===h?".cut-hint { display: none !important; } @page { size: 100mm 150mm; margin: 2.5mm; }":"@page { size: A4 portrait; margin: 10mm; }"]]])+" inline-block text-[9px] font-black uppercase tracking-widest border-b border-black pb-0.5 mb-1.5",children:"Deliver To (Customer Shipping Details)"}),(0,i.jsx)("div",{className:g().dynamic([["f02beb1531badd5c",["4x6"===h?`
                max-width: 100% !important;
                width: 100% !important;
                padding: 0 !important;
                border: none !important;
              `:`
                width: 105mm !important;
                max-width: 105mm !important;
                margin: 8mm auto 0 !important;
              `,"4x6"===h?".cut-hint { display: none !important; } @page { size: 100mm 150mm; margin: 2.5mm; }":"@page { size: A4 portrait; margin: 10mm; }"]]])+" text-[15px] font-black leading-tight text-black mb-1",children:r.recipient.name}),(0,i.jsx)("div",{className:g().dynamic([["f02beb1531badd5c",["4x6"===h?`
                max-width: 100% !important;
                width: 100% !important;
                padding: 0 !important;
                border: none !important;
              `:`
                width: 105mm !important;
                max-width: 105mm !important;
                margin: 8mm auto 0 !important;
              `,"4x6"===h?".cut-hint { display: none !important; } @page { size: 100mm 150mm; margin: 2.5mm; }":"@page { size: A4 portrait; margin: 10mm; }"]]])+" text-xs font-semibold leading-snug text-gray-900",children:r.recipient.address}),(0,i.jsxs)("div",{className:g().dynamic([["f02beb1531badd5c",["4x6"===h?`
                max-width: 100% !important;
                width: 100% !important;
                padding: 0 !important;
                border: none !important;
              `:`
                width: 105mm !important;
                max-width: 105mm !important;
                margin: 8mm auto 0 !important;
              `,"4x6"===h?".cut-hint { display: none !important; } @page { size: 100mm 150mm; margin: 2.5mm; }":"@page { size: A4 portrait; margin: 10mm; }"]]])+" text-xs font-extrabold uppercase mt-0.5",children:[r.recipient.city,r.recipient.postal_code?` - ${r.recipient.postal_code}`:""]}),(0,i.jsxs)("div",{className:g().dynamic([["f02beb1531badd5c",["4x6"===h?`
                max-width: 100% !important;
                width: 100% !important;
                padding: 0 !important;
                border: none !important;
              `:`
                width: 105mm !important;
                max-width: 105mm !important;
                margin: 8mm auto 0 !important;
              `,"4x6"===h?".cut-hint { display: none !important; } @page { size: 100mm 150mm; margin: 2.5mm; }":"@page { size: A4 portrait; margin: 10mm; }"]]])+" mt-2 inline-block border border-black bg-gray-50 px-2 py-0.5 font-mono text-xs font-black tracking-wide",children:["TEL: ",r.recipient.phone]}),F.trim()&&(0,i.jsxs)("div",{className:g().dynamic([["f02beb1531badd5c",["4x6"===h?`
                max-width: 100% !important;
                width: 100% !important;
                padding: 0 !important;
                border: none !important;
              `:`
                width: 105mm !important;
                max-width: 105mm !important;
                margin: 8mm auto 0 !important;
              `,"4x6"===h?".cut-hint { display: none !important; } @page { size: 100mm 150mm; margin: 2.5mm; }":"@page { size: A4 portrait; margin: 10mm; }"]]])+" mt-2 pt-1.5 border-t border-dashed border-gray-400 text-[10.5px]",children:[(0,i.jsx)("strong",{className:g().dynamic([["f02beb1531badd5c",["4x6"===h?`
                max-width: 100% !important;
                width: 100% !important;
                padding: 0 !important;
                border: none !important;
              `:`
                width: 105mm !important;
                max-width: 105mm !important;
                margin: 8mm auto 0 !important;
              `,"4x6"===h?".cut-hint { display: none !important; } @page { size: 100mm 150mm; margin: 2.5mm; }":"@page { size: A4 portrait; margin: 10mm; }"]]]),children:"Note:"})," ",F]})]}),(0,i.jsx)("div",{className:g().dynamic([["f02beb1531badd5c",["4x6"===h?`
                max-width: 100% !important;
                width: 100% !important;
                padding: 0 !important;
                border: none !important;
              `:`
                width: 105mm !important;
                max-width: 105mm !important;
                margin: 8mm auto 0 !important;
              `,"4x6"===h?".cut-hint { display: none !important; } @page { size: 100mm 150mm; margin: 2.5mm; }":"@page { size: A4 portrait; margin: 10mm; }"]]])+" "+`px-3 py-2 border-b-2 border-black font-mono text-xs font-black uppercase flex items-center justify-between ${r.totals.is_paid?"bg-gray-100 text-black":"bg-black text-white"}`,children:r.totals.is_paid?(0,i.jsxs)(i.Fragment,{children:[(0,i.jsx)("span",{className:g().dynamic([["f02beb1531badd5c",["4x6"===h?`
                max-width: 100% !important;
                width: 100% !important;
                padding: 0 !important;
                border: none !important;
              `:`
                width: 105mm !important;
                max-width: 105mm !important;
                margin: 8mm auto 0 !important;
              `,"4x6"===h?".cut-hint { display: none !important; } @page { size: 100mm 150mm; margin: 2.5mm; }":"@page { size: A4 portrait; margin: 10mm; }"]]]),children:"PREPAID ORDER"}),(0,i.jsx)("span",{className:g().dynamic([["f02beb1531badd5c",["4x6"===h?`
                max-width: 100% !important;
                width: 100% !important;
                padding: 0 !important;
                border: none !important;
              `:`
                width: 105mm !important;
                max-width: 105mm !important;
                margin: 8mm auto 0 !important;
              `,"4x6"===h?".cut-hint { display: none !important; } @page { size: 100mm 150mm; margin: 2.5mm; }":"@page { size: A4 portrait; margin: 10mm; }"]]]),children:"DO NOT COLLECT CASH"})]}):(0,i.jsxs)(i.Fragment,{children:[(0,i.jsx)("span",{className:g().dynamic([["f02beb1531badd5c",["4x6"===h?`
                max-width: 100% !important;
                width: 100% !important;
                padding: 0 !important;
                border: none !important;
              `:`
                width: 105mm !important;
                max-width: 105mm !important;
                margin: 8mm auto 0 !important;
              `,"4x6"===h?".cut-hint { display: none !important; } @page { size: 100mm 150mm; margin: 2.5mm; }":"@page { size: A4 portrait; margin: 10mm; }"]]]),children:"COD • COLLECT CASH"}),(0,i.jsxs)("span",{className:g().dynamic([["f02beb1531badd5c",["4x6"===h?`
                max-width: 100% !important;
                width: 100% !important;
                padding: 0 !important;
                border: none !important;
              `:`
                width: 105mm !important;
                max-width: 105mm !important;
                margin: 8mm auto 0 !important;
              `,"4x6"===h?".cut-hint { display: none !important; } @page { size: 100mm 150mm; margin: 2.5mm; }":"@page { size: A4 portrait; margin: 10mm; }"]]]),children:["RS. ",Number(r.totals.amount_to_collect).toFixed(2)]})]})}),(0,i.jsxs)("div",{className:g().dynamic([["f02beb1531badd5c",["4x6"===h?`
                max-width: 100% !important;
                width: 100% !important;
                padding: 0 !important;
                border: none !important;
              `:`
                width: 105mm !important;
                max-width: 105mm !important;
                margin: 8mm auto 0 !important;
              `,"4x6"===h?".cut-hint { display: none !important; } @page { size: 100mm 150mm; margin: 2.5mm; }":"@page { size: A4 portrait; margin: 10mm; }"]]])+" px-3 py-2 border-b-2 border-black text-[11px]",children:[(0,i.jsxs)("div",{className:g().dynamic([["f02beb1531badd5c",["4x6"===h?`
                max-width: 100% !important;
                width: 100% !important;
                padding: 0 !important;
                border: none !important;
              `:`
                width: 105mm !important;
                max-width: 105mm !important;
                margin: 8mm auto 0 !important;
              `,"4x6"===h?".cut-hint { display: none !important; } @page { size: 100mm 150mm; margin: 2.5mm; }":"@page { size: A4 portrait; margin: 10mm; }"]]])+" flex justify-between text-[9px] font-extrabold uppercase tracking-wider text-gray-600 mb-1",children:[(0,i.jsx)("span",{className:g().dynamic([["f02beb1531badd5c",["4x6"===h?`
                max-width: 100% !important;
                width: 100% !important;
                padding: 0 !important;
                border: none !important;
              `:`
                width: 105mm !important;
                max-width: 105mm !important;
                margin: 8mm auto 0 !important;
              `,"4x6"===h?".cut-hint { display: none !important; } @page { size: 100mm 150mm; margin: 2.5mm; }":"@page { size: A4 portrait; margin: 10mm; }"]]]),children:"Parcel Contents"}),(0,i.jsxs)("span",{className:g().dynamic([["f02beb1531badd5c",["4x6"===h?`
                max-width: 100% !important;
                width: 100% !important;
                padding: 0 !important;
                border: none !important;
              `:`
                width: 105mm !important;
                max-width: 105mm !important;
                margin: 8mm auto 0 !important;
              `,"4x6"===h?".cut-hint { display: none !important; } @page { size: 100mm 150mm; margin: 2.5mm; }":"@page { size: A4 portrait; margin: 10mm; }"]]]),children:["Total: Rs. ",Number(r.totals.total).toFixed(2)]})]}),(0,i.jsx)("ul",{className:g().dynamic([["f02beb1531badd5c",["4x6"===h?`
                max-width: 100% !important;
                width: 100% !important;
                padding: 0 !important;
                border: none !important;
              `:`
                width: 105mm !important;
                max-width: 105mm !important;
                margin: 8mm auto 0 !important;
              `,"4x6"===h?".cut-hint { display: none !important; } @page { size: 100mm 150mm; margin: 2.5mm; }":"@page { size: A4 portrait; margin: 10mm; }"]]])+" font-mono text-[10px] space-y-0.5",children:r.items.map((t,a)=>(0,i.jsxs)("li",{className:g().dynamic([["f02beb1531badd5c",["4x6"===h?`
                max-width: 100% !important;
                width: 100% !important;
                padding: 0 !important;
                border: none !important;
              `:`
                width: 105mm !important;
                max-width: 105mm !important;
                margin: 8mm auto 0 !important;
              `,"4x6"===h?".cut-hint { display: none !important; } @page { size: 100mm 150mm; margin: 2.5mm; }":"@page { size: A4 portrait; margin: 10mm; }"]]]),children:[t.quantity,"x ",t.product_name,t.sku?` [${t.sku}]`:""]},t.id||a))})]}),(0,i.jsxs)("div",{className:g().dynamic([["f02beb1531badd5c",["4x6"===h?`
                max-width: 100% !important;
                width: 100% !important;
                padding: 0 !important;
                border: none !important;
              `:`
                width: 105mm !important;
                max-width: 105mm !important;
                margin: 8mm auto 0 !important;
              `,"4x6"===h?".cut-hint { display: none !important; } @page { size: 100mm 150mm; margin: 2.5mm; }":"@page { size: A4 portrait; margin: 10mm; }"]]])+" px-3 py-2 border-b border-black bg-gray-50 text-[10.5px] leading-snug",children:[(0,i.jsx)("div",{className:g().dynamic([["f02beb1531badd5c",["4x6"===h?`
                max-width: 100% !important;
                width: 100% !important;
                padding: 0 !important;
                border: none !important;
              `:`
                width: 105mm !important;
                max-width: 105mm !important;
                margin: 8mm auto 0 !important;
              `,"4x6"===h?".cut-hint { display: none !important; } @page { size: 100mm 150mm; margin: 2.5mm; }":"@page { size: A4 portrait; margin: 10mm; }"]]])+" inline-block text-[9px] font-black uppercase tracking-widest border-b border-black pb-0.5 mb-1",children:"From (Store Return Address)"}),(0,i.jsx)("div",{className:g().dynamic([["f02beb1531badd5c",["4x6"===h?`
                max-width: 100% !important;
                width: 100% !important;
                padding: 0 !important;
                border: none !important;
              `:`
                width: 105mm !important;
                max-width: 105mm !important;
                margin: 8mm auto 0 !important;
              `,"4x6"===h?".cut-hint { display: none !important; } @page { size: 100mm 150mm; margin: 2.5mm; }":"@page { size: A4 portrait; margin: 10mm; }"]]])+" font-extrabold uppercase",children:T}),(0,i.jsx)("div",{className:g().dynamic([["f02beb1531badd5c",["4x6"===h?`
                max-width: 100% !important;
                width: 100% !important;
                padding: 0 !important;
                border: none !important;
              `:`
                width: 105mm !important;
                max-width: 105mm !important;
                margin: 8mm auto 0 !important;
              `,"4x6"===h?".cut-hint { display: none !important; } @page { size: 100mm 150mm; margin: 2.5mm; }":"@page { size: A4 portrait; margin: 10mm; }"]]]),children:L}),(0,i.jsxs)("div",{className:g().dynamic([["f02beb1531badd5c",["4x6"===h?`
                max-width: 100% !important;
                width: 100% !important;
                padding: 0 !important;
                border: none !important;
              `:`
                width: 105mm !important;
                max-width: 105mm !important;
                margin: 8mm auto 0 !important;
              `,"4x6"===h?".cut-hint { display: none !important; } @page { size: 100mm 150mm; margin: 2.5mm; }":"@page { size: A4 portrait; margin: 10mm; }"]]]),children:[(0,i.jsx)("strong",{className:g().dynamic([["f02beb1531badd5c",["4x6"===h?`
                max-width: 100% !important;
                width: 100% !important;
                padding: 0 !important;
                border: none !important;
              `:`
                width: 105mm !important;
                max-width: 105mm !important;
                margin: 8mm auto 0 !important;
              `,"4x6"===h?".cut-hint { display: none !important; } @page { size: 100mm 150mm; margin: 2.5mm; }":"@page { size: A4 portrait; margin: 10mm; }"]]]),children:"Contact:"})," ",$]})]}),(0,i.jsxs)("div",{className:g().dynamic([["f02beb1531badd5c",["4x6"===h?`
                max-width: 100% !important;
                width: 100% !important;
                padding: 0 !important;
                border: none !important;
              `:`
                width: 105mm !important;
                max-width: 105mm !important;
                margin: 8mm auto 0 !important;
              `,"4x6"===h?".cut-hint { display: none !important; } @page { size: 100mm 150mm; margin: 2.5mm; }":"@page { size: A4 portrait; margin: 10mm; }"]]])+" px-3 py-1.5 flex justify-between items-center font-mono text-[9px] font-bold",children:[(0,i.jsx)("span",{className:g().dynamic([["f02beb1531badd5c",["4x6"===h?`
                max-width: 100% !important;
                width: 100% !important;
                padding: 0 !important;
                border: none !important;
              `:`
                width: 105mm !important;
                max-width: 105mm !important;
                margin: 8mm auto 0 !important;
              `,"4x6"===h?".cut-hint { display: none !important; } @page { size: 100mm 150mm; margin: 2.5mm; }":"@page { size: A4 portrait; margin: 10mm; }"]]]),children:"HANDLE WITH CARE"}),(0,i.jsx)("span",{className:g().dynamic([["f02beb1531badd5c",["4x6"===h?`
                max-width: 100% !important;
                width: 100% !important;
                padding: 0 !important;
                border: none !important;
              `:`
                width: 105mm !important;
                max-width: 105mm !important;
                margin: 8mm auto 0 !important;
              `,"4x6"===h?".cut-hint { display: none !important; } @page { size: 100mm 150mm; margin: 2.5mm; }":"@page { size: A4 portrait; margin: 10mm; }"]]]),children:"RCV SIGN: __________________"})]})]})]}):null})]}),(0,i.jsx)(g(),{id:"f02beb1531badd5c",dynamic:["4x6"===h?`
                max-width: 100% !important;
                width: 100% !important;
                padding: 0 !important;
                border: none !important;
              `:`
                width: 105mm !important;
                max-width: 105mm !important;
                margin: 8mm auto 0 !important;
              `,"4x6"===h?".cut-hint { display: none !important; } @page { size: 100mm 150mm; margin: 2.5mm; }":"@page { size: A4 portrait; margin: 10mm; }"],children:`@media print{body{background:#fff!important;padding:0!important;margin:0!important}.no-print,.delivery-note-modal-backdrop>*:not(.delivery-note-modal-shell),header,footer,nav,aside{display:none!important}.delivery-note-modal-backdrop{position:static!important;background:#fff!important;padding:0!important}.delivery-note-modal-shell{max-width:100%!important;max-height:none!important;box-shadow:none!important;border-radius:0!important;background:#fff!important}.printable-delivery-note-content{display:block!important;padding:0!important;margin:0!important;background:#fff!important;overflow:visible!important}.delivery-sticker-cut-frame{box-shadow:none!important;${"4x6"===h?`
                max-width: 100% !important;
                width: 100% !important;
                padding: 0 !important;
                border: none !important;
              `:`
                width: 105mm !important;
                max-width: 105mm !important;
                margin: 8mm auto 0 !important;
              `}}${"4x6"===h?".cut-hint { display: none !important; } @page { size: 100mm 150mm; margin: 2.5mm; }":"@page { size: A4 portrait; margin: 10mm; }"}
        }`})]})}let S=[{value:"pending",label:"Pending",accentClass:"accent-amber-600 focus:ring-amber-500",headerClass:"text-amber-700"},{value:"processing",label:"Processing",accentClass:"accent-purple-700 focus:ring-purple-600",headerClass:"text-purple-700"},{value:"shipped",label:"Shipped",accentClass:"accent-blue-600 focus:ring-blue-500",headerClass:"text-blue-700"},{value:"delivered",label:"Delivered",accentClass:"accent-emerald-600 focus:ring-emerald-500",headerClass:"text-emerald-700"},{value:"cancelled",label:"Cancelled",accentClass:"accent-red-600 focus:ring-red-500",headerClass:"text-red-700"}];function E(){let t,[a,e]=(0,m.useState)([]),[x,h]=(0,m.useState)({current_page:1,last_page:1,total:0}),[g,u]=(0,m.useState)(""),[w,y]=(0,m.useState)(""),[j,f]=(0,m.useState)(!0),[N,v]=(0,m.useState)(null),[k,A]=(0,m.useState)(null),[_,E]=(0,m.useState)(null),[O,D]=(0,m.useState)(!1),[F,R]=(0,m.useState)(!1),[T,P]=(0,m.useState)({}),[L,I]=(0,m.useState)(null),[$,M]=(0,m.useState)(null),H=(t=new Map,N?.items?.forEach(a=>{let e=a.product?.merchant,i=e?.id??null,m=t.get(i)??{id:i,name:e?.name??"Thyaga In-House / Direct",items:[]};m.items.push(`${a.product_name} \xd7${a.quantity}`),t.set(i,m)}),Array.from(t.values())),Y=async(t=1,a=w)=>{let i=localStorage.getItem("thyaga_admin_token")||"";if(i){f(!0);try{let m=await c.F.getAdminOrders(i,{page:t,status:g||void 0,search:a||void 0});m.success&&(e(m.data),h(m.pagination))}catch{}finally{f(!1)}}};(0,m.useEffect)(()=>{let t=new URLSearchParams(window.location.search).get("search");if(t&&!w){y(t),Y(1,t),window.history.replaceState(null,"",window.location.pathname);return}Y(1)},[g]);let U=t=>{M(null),I(t),setTimeout(()=>I(null),3e3)},G=async t=>{if(!N)return;let a=localStorage.getItem("thyaga_admin_token")||"";if(a){R(!0);try{let i=await c.F.updateAdminOrderStatus(a,N.id,t);i.success&&(v(t=>t?{...t,order_status:i.data.order_status}:i.data),e(t=>t.map(t=>t.id===N.id?{...t,order_status:i.data.order_status}:t)),U(`Order #${N.order_number} status changed to ${t.toUpperCase()}`),g&&g!==t&&Y(x.current_page))}catch{M("Could not update order status. Please try again.")}finally{R(!1)}}},W=async(t,a)=>{if(t.order_status===a||T[t.id])return;let i=localStorage.getItem("thyaga_admin_token")||"";if(!i)return;let m=t.order_status;P(a=>({...a,[t.id]:!0})),e(e=>e.map(e=>e.id===t.id?{...e,order_status:a}:e)),N?.id===t.id&&v(t=>t?{...t,order_status:a}:null);try{let m=await c.F.updateAdminOrderStatus(i,t.id,a);if(m.success){let a=m.data.order_status;e(e=>e.map(e=>e.id===t.id?{...e,order_status:a}:e)),N?.id===t.id&&v(t=>t?{...t,order_status:a}:null),U(`Order #${t.order_number} updated to ${a.toUpperCase()}`),g&&g!==a&&Y(x.current_page)}else throw Error("Failed to update status")}catch{e(a=>a.map(a=>a.id===t.id?{...a,order_status:m}:a)),N?.id===t.id&&v(t=>t?{...t,order_status:m}:null),M(`Could not update Order #${t.order_number} status.`)}finally{P(a=>{let e={...a};return delete e[t.id],e})}};return(0,i.jsxs)("div",{className:"space-y-6",children:[(0,i.jsxs)("div",{className:`space-y-6 ${_||k?"print:hidden":""}`,children:[(0,i.jsxs)("div",{className:"bg-white rounded-2xl border border-gray-200/80 p-6 shadow-xs flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4",children:[(0,i.jsxs)("div",{children:[(0,i.jsx)("h1",{className:"text-xl sm:text-2xl font-black text-gray-900",children:"Order Fulfillment"}),(0,i.jsx)("p",{className:"text-xs text-gray-500",children:"Track and dispatch customer orders across Sri Lanka"})]}),(0,i.jsx)("button",{type:"button",onClick:()=>D(!0),className:"px-4 py-2 rounded-lg border border-purple-200 bg-purple-50 hover:bg-[#36135d] hover:text-white text-[#36135d] text-xs font-bold transition cursor-pointer",children:"Order numbers"})]}),L&&(0,i.jsxs)("div",{className:"p-3 bg-emerald-50 border border-emerald-200 text-emerald-800 text-xs rounded-xl font-semibold flex items-center gap-2",children:[(0,i.jsx)(r.A,{className:"w-4 h-4 text-emerald-600"}),(0,i.jsx)("span",{children:L})]}),$&&(0,i.jsxs)("div",{className:"p-3 bg-red-50 border border-red-200 text-red-800 text-xs rounded-xl font-semibold flex items-center justify-between gap-2",children:[(0,i.jsx)("span",{children:$}),(0,i.jsx)("button",{type:"button",onClick:()=>M(null),className:"text-red-500 hover:text-red-700 cursor-pointer",children:(0,i.jsx)(n.A,{className:"w-4 h-4"})})]}),(0,i.jsxs)("div",{className:"bg-white p-4 rounded-xl border border-gray-200/80 shadow-xs flex flex-wrap items-center justify-between gap-4",children:[(0,i.jsxs)("form",{onSubmit:t=>{t.preventDefault(),Y(1)},className:"flex-1 max-w-md flex gap-2",children:[(0,i.jsx)("input",{type:"text",placeholder:"Search by order number or customer name...",value:w,onChange:t=>y(t.target.value),className:"flex-1 px-3 py-2 text-xs border border-gray-300 rounded-lg focus:outline-hidden focus:border-[#36135d]"}),(0,i.jsx)("button",{type:"submit",className:"bg-gray-100 hover:bg-[#36135d] hover:text-white px-3 py-2 rounded-lg text-xs font-bold transition cursor-pointer",children:(0,i.jsx)(d.A,{className:"w-3.5 h-3.5"})})]}),(0,i.jsxs)("div",{className:"flex items-center gap-2",children:[(0,i.jsx)("span",{className:"text-xs text-gray-500",children:"Status:"}),(0,i.jsxs)("select",{value:g,onChange:t=>u(t.target.value),className:"bg-gray-50 border border-gray-200 text-xs rounded-lg px-3 py-2 focus:outline-hidden",children:[(0,i.jsx)("option",{value:"",children:"All Orders"}),(0,i.jsx)("option",{value:"pending",children:"Pending"}),(0,i.jsx)("option",{value:"processing",children:"Processing"}),(0,i.jsx)("option",{value:"shipped",children:"Shipped"}),(0,i.jsx)("option",{value:"delivered",children:"Delivered"}),(0,i.jsx)("option",{value:"cancelled",children:"Cancelled"})]})]})]}),(0,i.jsx)("div",{className:"bg-white rounded-2xl border border-gray-200/80 shadow-xs overflow-hidden",children:(0,i.jsx)("div",{className:"overflow-x-auto",children:j?(0,i.jsxs)("div",{className:"p-16 flex flex-col items-center justify-center text-gray-400",children:[(0,i.jsx)(s.A,{className:"w-8 h-8 animate-spin text-[#36135d] mb-2"}),(0,i.jsx)("span",{className:"text-xs font-semibold",children:"Loading orders..."})]}):0===a.length?(0,i.jsx)("div",{className:"p-16 text-center text-xs text-gray-400",children:"No orders found."}):(0,i.jsxs)("table",{className:"w-full text-left text-xs",children:[(0,i.jsx)("thead",{className:"bg-gray-50 text-gray-500 font-bold uppercase text-[10px] border-b border-gray-100",children:(0,i.jsxs)("tr",{children:[(0,i.jsx)("th",{className:"p-3",children:"Order Number"}),(0,i.jsx)("th",{className:"p-3",children:"Customer"}),(0,i.jsx)("th",{className:"p-3",children:"Destination"}),(0,i.jsx)("th",{className:"p-3",children:"Total Amount"}),(0,i.jsx)("th",{className:"p-3",children:"Payment"}),(0,i.jsx)("th",{className:"p-3",children:"Status"}),S.map(t=>(0,i.jsx)("th",{className:`px-2 py-3 text-center whitespace-nowrap ${t.headerClass}`,children:t.label},t.value)),(0,i.jsx)("th",{className:"p-3 text-right",children:"Actions"})]})}),(0,i.jsx)("tbody",{className:"divide-y divide-gray-100",children:a.map(t=>{let a=!!T[t.id];return(0,i.jsxs)("tr",{className:"hover:bg-gray-50/50 transition",children:[(0,i.jsx)("td",{className:"p-3 font-bold text-[#36135d] whitespace-nowrap",children:t.order_number}),(0,i.jsxs)("td",{className:"p-3",children:[(0,i.jsx)("div",{className:"font-semibold text-gray-900",children:t.customer_name}),(0,i.jsx)("div",{className:"text-[10px] text-gray-400",children:t.customer_phone})]}),(0,i.jsx)("td",{className:"p-3 text-gray-600",children:"pickup"===t.delivery_method?(0,i.jsx)("span",{className:"inline-block rounded-full bg-emerald-100 px-2 py-0.5 text-[10px] font-bold uppercase text-emerald-800 whitespace-nowrap",children:"Store Pickup"}):t.shipping_city}),(0,i.jsxs)("td",{className:"p-3 font-black text-gray-900 whitespace-nowrap",children:["Rs. ",Number(t.total).toLocaleString()]}),(0,i.jsx)("td",{className:"p-3 uppercase font-semibold text-gray-600",children:t.payment_method}),(0,i.jsx)("td",{className:"p-3",children:(0,i.jsxs)("div",{className:"flex items-center gap-1.5",children:[(0,i.jsx)("span",{className:`px-2 py-0.5 rounded-full text-[10px] font-black uppercase whitespace-nowrap ${"delivered"===t.order_status?"bg-emerald-100 text-emerald-800":"shipped"===t.order_status?"bg-blue-100 text-blue-800":"processing"===t.order_status?"bg-purple-100 text-purple-800":"cancelled"===t.order_status?"bg-red-100 text-red-800":"bg-amber-100 text-amber-800"}`,children:t.order_status}),a&&(0,i.jsx)(s.A,{className:"w-3 h-3 animate-spin text-[#36135d] shrink-0"})]})}),S.map(e=>{let m=t.order_status===e.value;return(0,i.jsx)("td",{className:"px-2 py-3 text-center",children:(0,i.jsx)("input",{type:"checkbox",checked:m,disabled:a,onChange:()=>W(t,e.value),"aria-label":`Set order ${t.order_number} status to ${e.label}`,title:`Mark as ${e.label}`,className:`w-4 h-4 rounded border-gray-300 cursor-pointer disabled:opacity-50 disabled:cursor-wait ${e.accentClass}`})},e.value)}),(0,i.jsx)("td",{className:"p-3 text-right",children:(0,i.jsxs)("div",{className:"flex items-center justify-end gap-1.5",children:[(0,i.jsxs)("button",{onClick:()=>A({id:t.id,order_number:t.order_number}),className:"bg-purple-50 hover:bg-[#36135d] hover:text-white text-[#36135d] px-2.5 py-1.5 rounded-lg font-bold text-xs transition cursor-pointer flex items-center gap-1 border border-purple-200",title:"Generate Merchant Waybill",children:[(0,i.jsx)(o.A,{className:"w-3.5 h-3.5"}),(0,i.jsx)("span",{children:"Waybill"})]}),"pickup"!==t.delivery_method&&(0,i.jsxs)("button",{type:"button",onClick:()=>E({id:t.id,order_number:t.order_number}),className:"bg-emerald-50 hover:bg-emerald-700 hover:text-white text-emerald-700 px-2.5 py-1.5 rounded-lg font-bold text-xs transition cursor-pointer flex items-center gap-1 border border-emerald-200 whitespace-nowrap",title:"Generate Customer Delivery Note",children:[(0,i.jsx)(p.A,{className:"w-3.5 h-3.5"}),(0,i.jsx)("span",{children:"Delivery Note"})]}),(0,i.jsxs)("button",{onClick:()=>v(t),className:"bg-gray-100 hover:bg-gray-800 hover:text-white text-gray-700 px-2.5 py-1.5 rounded-lg font-bold text-xs transition cursor-pointer flex items-center gap-1",children:[(0,i.jsx)(l.A,{className:"w-3.5 h-3.5"}),(0,i.jsx)("span",{children:"Manage"})]})]})})]},t.id)})})]})})}),x.last_page>1&&(0,i.jsxs)("div",{className:"bg-white p-3 rounded-xl border border-gray-100 flex items-center justify-between text-xs text-gray-600",children:[(0,i.jsxs)("span",{children:["Page ",x.current_page," of ",x.last_page," (",x.total," total orders)"]}),(0,i.jsxs)("div",{className:"flex gap-2",children:[(0,i.jsx)("button",{disabled:x.current_page<=1,onClick:()=>Y(x.current_page-1),className:"px-3 py-1 rounded border border-gray-200 disabled:opacity-40 hover:bg-gray-50 cursor-pointer",children:"Previous"}),(0,i.jsx)("button",{disabled:x.current_page>=x.last_page,onClick:()=>Y(x.current_page+1),className:"px-3 py-1 rounded border border-gray-200 disabled:opacity-40 hover:bg-gray-50 cursor-pointer",children:"Next"})]})]}),N&&(0,i.jsx)("div",{className:"fixed inset-0 z-50 overflow-y-auto bg-black/50 backdrop-blur-xs flex items-center justify-center p-4",children:(0,i.jsxs)("div",{className:"bg-white rounded-2xl max-w-lg w-full max-h-[92vh] overflow-y-auto p-6 shadow-2xl space-y-4",children:[(0,i.jsxs)("div",{className:"flex items-center justify-between border-b border-gray-100 pb-3",children:[(0,i.jsxs)("div",{children:[(0,i.jsxs)("h3",{className:"text-base font-black text-gray-900",children:["Order Details: ",N.order_number]}),(0,i.jsxs)("span",{className:"text-[11px] text-gray-400",children:["Placed on ",new Date(N.created_at).toLocaleString()]})]}),(0,i.jsx)("button",{onClick:()=>v(null),className:"text-gray-400 hover:text-gray-600",children:(0,i.jsx)(n.A,{className:"w-5 h-5"})})]}),(0,i.jsxs)("div",{className:"space-y-4 text-xs",children:[(0,i.jsxs)("div",{className:"bg-gray-50 p-3.5 rounded-xl space-y-1 text-gray-700",children:[(0,i.jsxs)("div",{children:[(0,i.jsx)("strong",{children:"Customer:"})," ",N.customer_name]}),(0,i.jsxs)("div",{children:[(0,i.jsx)("strong",{children:"Email:"})," ",N.customer_email]}),(0,i.jsxs)("div",{children:[(0,i.jsx)("strong",{children:"Phone:"})," ",N.customer_phone]}),(0,i.jsxs)("div",{children:[(0,i.jsx)("strong",{children:"pickup"===N.delivery_method?"Store Pickup at:":"Shipping Address:"})," ",N.shipping_address,", ",N.shipping_city]}),N.notes&&(0,i.jsxs)("div",{children:[(0,i.jsx)("strong",{children:"Notes:"})," ",N.notes]})]}),(0,i.jsxs)("div",{children:[(0,i.jsxs)("h4",{className:"font-bold text-gray-900 uppercase text-[10px] tracking-wider mb-2",children:["Purchased Items (",N.items?.length||0,")"]}),(0,i.jsx)("div",{className:"space-y-2 max-h-40 overflow-y-auto pr-1",children:N.items?.map(t=>(0,i.jsxs)("div",{className:"flex justify-between items-center p-2 border border-gray-100 rounded-lg",children:[(0,i.jsxs)("div",{children:[(0,i.jsx)("div",{className:"font-bold text-gray-800",children:t.product_name}),(0,i.jsxs)("span",{className:"text-gray-400",children:["Qty: ",t.quantity," \xd7 Rs. ",Number(t.unit_price).toLocaleString()]})]}),(0,i.jsxs)("span",{className:"font-bold text-gray-900",children:["Rs. ",Number(t.total_price).toLocaleString()]})]},t.id||t.product_id))})]}),(0,i.jsxs)("div",{className:"pt-2 border-t border-gray-100 space-y-1 text-gray-600",children:[(0,i.jsxs)("div",{className:"flex justify-between",children:[(0,i.jsx)("span",{children:"Subtotal:"}),(0,i.jsxs)("span",{children:["Rs. ",Number(N.subtotal).toLocaleString()]})]}),Number(N.discount)>0&&(0,i.jsxs)("div",{className:"flex justify-between text-emerald-700 font-semibold",children:[(0,i.jsx)("span",{children:"Voucher Discount:"}),(0,i.jsxs)("span",{children:["- Rs. ",Number(N.discount).toLocaleString()]})]}),(0,i.jsxs)("div",{className:"flex justify-between",children:[(0,i.jsx)("span",{children:"pickup"===N.delivery_method?"Store Pickup:":"Delivery Fee:"}),(0,i.jsxs)("span",{children:["Rs. ",Number(N.shipping_fee).toLocaleString()]})]}),(0,i.jsxs)("div",{className:"flex justify-between text-sm font-black text-gray-900 pt-1 border-t border-gray-100",children:[(0,i.jsx)("span",{children:"Total Payable:"}),(0,i.jsxs)("span",{className:"text-[#36135d]",children:["Rs. ",Number(N.total).toLocaleString()]})]})]}),(0,i.jsxs)("div",{className:"pt-3 border-t border-gray-100",children:[(0,i.jsx)("label",{className:"block font-bold text-gray-800 mb-1.5",children:"Update Order Fulfillment Status:"}),(0,i.jsxs)("div",{className:"flex items-center gap-2",children:[(0,i.jsxs)("select",{disabled:F,value:N.order_status,onChange:t=>G(t.target.value),className:"flex-1 bg-purple-50 border border-purple-200 text-xs font-bold text-[#36135d] rounded-lg px-3 py-2 focus:outline-hidden",children:[(0,i.jsx)("option",{value:"pending",children:"Pending (Awaiting Confirmation)"}),(0,i.jsx)("option",{value:"processing",children:"Processing (Packing / Ready)"}),(0,i.jsx)("option",{value:"shipped",children:"Shipped (Handed to Courier)"}),(0,i.jsx)("option",{value:"delivered",children:"Delivered (Successfully Received)"}),(0,i.jsx)("option",{value:"cancelled",children:"Cancelled"})]}),F&&(0,i.jsx)(s.A,{className:"w-4 h-4 animate-spin text-[#36135d]"})]})]}),"pickup"!==N.delivery_method&&(0,i.jsxs)("div",{className:"pt-3 border-t border-gray-100 flex items-center justify-between gap-3",children:[(0,i.jsxs)("div",{children:[(0,i.jsx)("h4",{className:"font-bold text-gray-900 uppercase text-[10px] tracking-wider",children:"Customer Delivery Note"}),(0,i.jsx)("p",{className:"text-[11px] text-gray-400",children:"Printable dispatch slip with recipient address & COD summary"})]}),(0,i.jsxs)("button",{type:"button",onClick:()=>E({id:N.id,order_number:N.order_number}),className:"shrink-0 bg-emerald-50 hover:bg-emerald-700 hover:text-white text-emerald-700 px-3 py-1.5 rounded-lg font-bold transition cursor-pointer flex items-center gap-1 border border-emerald-200",children:[(0,i.jsx)(p.A,{className:"w-3.5 h-3.5"}),(0,i.jsx)("span",{children:"Delivery Note"})]})]}),(0,i.jsxs)("div",{className:"pt-3 border-t border-gray-100 space-y-2",children:[(0,i.jsxs)("h4",{className:"font-bold text-gray-900 uppercase text-[10px] tracking-wider",children:["Waybills by Merchant (",H.length,")"]}),H.map(t=>(0,i.jsxs)("div",{className:"flex items-center justify-between gap-3 p-2 border border-gray-100 rounded-lg",children:[(0,i.jsxs)("div",{className:"min-w-0",children:[(0,i.jsx)("div",{className:"font-bold text-gray-800 truncate",children:t.name}),(0,i.jsx)("div",{className:"text-gray-400 truncate",title:t.items.join(", "),children:t.items.join(", ")})]}),(0,i.jsxs)("button",{type:"button",onClick:()=>A({id:N.id,order_number:N.order_number,merchantId:t.id}),className:"shrink-0 bg-purple-50 hover:bg-[#36135d] hover:text-white text-[#36135d] px-2.5 py-1.5 rounded-lg font-bold transition cursor-pointer flex items-center gap-1 border border-purple-200",children:[(0,i.jsx)(o.A,{className:"w-3.5 h-3.5"}),(0,i.jsx)("span",{children:"Waybill"})]})]},t.id??"direct"))]})]})]})}),O&&(0,i.jsx)(b,{onClose:()=>D(!1),onSaved:t=>{D(!1),U(t)}})]}),k&&(0,i.jsx)(z,{orderId:k.id,orderNumber:k.order_number,initialMerchantId:k.merchantId,onClose:()=>A(null)}),_&&(0,i.jsx)(C,{orderId:_.id,orderNumber:_.order_number,onClose:()=>E(null)})]})}}},t=>{t.O(0,[4215,668,8441,3794,7358],()=>t(t.s=1351)),_N_E=t.O()}]);