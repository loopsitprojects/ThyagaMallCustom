(self.webpackChunk_N_E=self.webpackChunk_N_E||[]).push([[3020],{1351:(e,t,a)=>{Promise.resolve().then(a.bind(a,39953))},39953:(e,t,a)=>{"use strict";a.r(t),a.d(t,{default:()=>I});var r=a(95155),i=a(12115),n=a(64962),m=a(9005),d=a(65377),s=a(92571),o=a(36483),l=a(9383),p=a(13488),c=a(25182),x=a(25879),h=a(5173),b=a(92298),g=a(11012),u=a(75796),y=a(60668),w=a(42699);let j="w-full px-3 py-2 border border-gray-300 rounded-lg text-xs focus:outline-hidden focus:border-[#36135d] bg-white";function f({onClose:e,onSaved:t}){let[a,n]=(0,i.useState)(null),[d,o]=(0,i.useState)(!1),[l,p]=(0,i.useState)(""),[c,x]=(0,i.useState)("1"),[h,b]=(0,i.useState)("1"),[g,u]=(0,i.useState)(!1),[w,N]=(0,i.useState)(null);(0,i.useEffect)(()=>{let e=!1;return y.F.getAdminOrderNumbers(localStorage.getItem("thyaga_admin_token")||"").then(t=>{e||(n(t.data),o(t.data.enabled),p(t.data.prefix),x(String(t.data.digits)),b(String(t.data.next_number)))}).catch(t=>{e||N(t instanceof Error?t.message:"Could not load the settings")}),()=>{e=!0}},[]);let v=async e=>{if(e.preventDefault(),a){u(!0),N(null);try{let e=Number(h),r=await y.F.updateAdminOrderNumbers(localStorage.getItem("thyaga_admin_token")||"",{enabled:d,prefix:l.trim(),digits:Number(c),...e!==a.next_number?{next_number:e}:{}});t(r.message)}catch(e){N(e instanceof Error?e.message:"Could not save the settings"),u(!1)}}},k=e=>`${l.trim().toUpperCase()}${String((Number(h)||1)+e).padStart(Number(c)||1,"0")}`;return(0,r.jsx)("div",{className:"fixed inset-0 z-50 bg-black/50 flex items-center justify-center p-4",children:(0,r.jsxs)("form",{onSubmit:v,role:"dialog","aria-modal":"true","aria-labelledby":"order-number-title",className:"bg-white rounded-2xl max-w-md w-full p-6 shadow-2xl space-y-4 text-xs",children:[(0,r.jsxs)("div",{className:"flex items-center justify-between",children:[(0,r.jsx)("h2",{id:"order-number-title",className:"text-base font-black text-gray-900",children:"Order numbers"}),(0,r.jsx)("button",{type:"button",onClick:e,"aria-label":"Close",className:"text-gray-400 hover:text-gray-600 cursor-pointer",children:(0,r.jsx)(m.A,{className:"w-5 h-5"})})]}),w&&(0,r.jsx)("div",{role:"alert",className:"bg-red-50 border border-red-200 text-red-700 p-3 rounded-xl font-semibold",children:w}),a?(0,r.jsxs)(r.Fragment,{children:[(0,r.jsxs)("label",{className:"flex items-center gap-2 font-bold text-gray-800 cursor-pointer",children:[(0,r.jsx)("input",{type:"checkbox",checked:d,onChange:e=>o(e.target.checked),className:"w-4 h-4 accent-[#36135d]"}),"Number new orders in sequence"]}),(0,r.jsxs)("fieldset",{disabled:!d,className:"space-y-3 disabled:opacity-50",children:[(0,r.jsxs)("div",{children:[(0,r.jsx)("label",{htmlFor:"order-next-number",className:"block font-semibold text-gray-700 mb-1",children:"Next order number"}),(0,r.jsx)("input",{id:"order-next-number",type:"number",required:!0,min:"1",max:"999999999",step:"1",value:h,onChange:e=>b(e.target.value),className:j})]}),(0,r.jsxs)("div",{className:"grid grid-cols-2 gap-3",children:[(0,r.jsxs)("div",{children:[(0,r.jsx)("label",{htmlFor:"order-prefix",className:"block font-semibold text-gray-700 mb-1",children:"Prefix (optional)"}),(0,r.jsx)("input",{id:"order-prefix",type:"text",maxLength:15,pattern:"[A-Za-z0-9\\-]*",title:"Letters, numbers and dashes",placeholder:"THY-",value:l,onChange:e=>p(e.target.value),className:`${j} uppercase placeholder:normal-case`})]}),(0,r.jsxs)("div",{children:[(0,r.jsx)("label",{htmlFor:"order-digits",className:"block font-semibold text-gray-700 mb-1",children:"Minimum digits"}),(0,r.jsx)("input",{id:"order-digits",type:"number",required:!0,min:"1",max:"10",step:"1",value:c,onChange:e=>x(e.target.value),className:j})]})]})]}),(0,r.jsxs)("p",{className:"bg-purple-50 border border-purple-100 rounded-xl p-3 text-gray-700",children:[d?(0,r.jsxs)(r.Fragment,{children:["New orders will be ",(0,r.jsx)("strong",{className:"font-mono",children:k(0)}),", ",(0,r.jsx)("strong",{className:"font-mono",children:k(1)}),", ",(0,r.jsx)("strong",{className:"font-mono",children:k(2)}),"…"]}):"Off: new orders get a random number such as THY-20261203-AB12CD34EF.",(0,r.jsx)("span",{className:"block mt-1 text-gray-500",children:"Existing orders keep their numbers."})]}),(0,r.jsxs)("div",{className:"flex justify-end gap-2",children:[(0,r.jsx)("button",{type:"button",onClick:e,className:"px-4 py-2 rounded-lg border border-gray-200 font-bold text-gray-600 cursor-pointer",children:"Cancel"}),(0,r.jsxs)("button",{type:"submit",disabled:g,className:"px-4 py-2 rounded-lg bg-[#36135d] hover:bg-[#4d1c83] text-white font-bold flex items-center gap-1.5 cursor-pointer disabled:opacity-50",children:[g&&(0,r.jsx)(s.A,{className:"w-3.5 h-3.5 animate-spin"})," Save"]})]})]}):!w&&(0,r.jsxs)("div",{className:"py-10 flex items-center justify-center gap-2 text-gray-400",children:[(0,r.jsx)(s.A,{className:"w-4 h-4 animate-spin"})," Loading..."]})]})})}var N=a(39092),v=a.n(N),k=a(22350),_=a(3565),A=a(19707),z=a(1275),S=a(44539),C=a(67033),R=a(16369);function E({orderId:e,orderNumber:t,initialMerchantId:a,onOpenSend:n,onClose:d}){let[o,p]=(0,i.useState)(!0),[c,x]=(0,i.useState)(null),[h,b]=(0,i.useState)([]),[g,u]=(0,i.useState)(0),[w,j]=(0,i.useState)(!1),[f,N]=(0,i.useState)("Within 24 hours"),[O,D]=(0,i.useState)("THYAGA OFFICE"),[T,F]=(0,i.useState)("JOY- 0710982629"),[P,$]=(0,i.useState)("No.2 Sulaiman Terrace, Colombo 5"),[L,I]=(0,i.useState)("");(0,i.useEffect)(()=>{(async()=>{let t=localStorage.getItem("thyaga_admin_token")||"";if(!t){x("Admin session expired. Please log in again."),p(!1);return}p(!0);try{let r=await y.F.getAdminOrderWaybills(t,e);if(r.success&&r.data){let e=r.data.waybills||[];b(e),void 0!==a&&u(Math.max(0,e.findIndex(e=>e.merchant.id===a))),r.data.waybills?.[0]&&(N(r.data.waybills[0].delivery_date||"Within 24 hours"),D(r.data.waybills[0].delivery_address||"THYAGA OFFICE"),F(r.data.waybills[0].dispatch_contact||"JOY- 0710982629"),$(r.data.waybills[0].store_address||"No.2 Sulaiman Terrace, Colombo 5")),r.data.order?.shipping_address&&I(`${r.data.order.shipping_address}, ${r.data.order.shipping_city||""}`.trim())}else x("Failed to generate waybills for this order.")}catch(e){x(e instanceof Error?e.message:"Failed to load waybills")}finally{p(!1)}})()},[e,a]);let M=async()=>{let t=window.open("","_blank");try{let a=w?null:h[g]?.merchant.id??0,r=await y.F.getAdminWaybillPrintPage(localStorage.getItem("thyaga_admin_token")||"",e,a,{delivery_date:f,delivery_address:O,dispatch_contact:T,store_address:P}),i=URL.createObjectURL(r);t&&(t.location.href=i),setTimeout(()=>URL.revokeObjectURL(i),6e4)}catch(e){t?.close(),x(e instanceof Error?e.message:"Could not open the printable waybill.")}},U=(0,i.useMemo)(()=>{if(w)return h;let e=h[g];return e?[e]:[]},[h,g,w]);return(0,r.jsxs)("div",{className:"jsx-30bec0addd633955 fixed inset-0 z-50 overflow-y-auto bg-black/60 backdrop-blur-xs flex items-center justify-center p-2 sm:p-4 waybill-modal-backdrop",children:[(0,r.jsxs)("div",{className:"jsx-30bec0addd633955 bg-gray-100 rounded-2xl max-w-4xl w-full max-h-[95vh] flex flex-col shadow-2xl overflow-hidden border border-gray-300 waybill-modal-shell",children:[(0,r.jsxs)("div",{className:"jsx-30bec0addd633955 no-print bg-white px-5 py-4 border-b border-gray-200 flex flex-wrap items-center justify-between gap-3",children:[(0,r.jsxs)("div",{className:"jsx-30bec0addd633955 flex items-center gap-2.5",children:[(0,r.jsx)("div",{className:"jsx-30bec0addd633955 w-8 h-8 rounded-xl bg-purple-100 text-[#36135d] flex items-center justify-center font-bold",children:(0,r.jsx)(k.A,{className:"w-4 h-4"})}),(0,r.jsxs)("div",{className:"jsx-30bec0addd633955",children:[(0,r.jsxs)("h2",{className:"jsx-30bec0addd633955 text-sm sm:text-base font-black text-gray-900 flex items-center gap-2",children:[(0,r.jsx)("span",{className:"jsx-30bec0addd633955",children:"Merchant Waybill Generator"}),(0,r.jsxs)("span",{className:"jsx-30bec0addd633955 text-xs bg-purple-100 text-[#36135d] px-2 py-0.5 rounded-full font-bold",children:["Order #",t]})]}),(0,r.jsx)("p",{className:"jsx-30bec0addd633955 text-[11px] text-gray-500",children:"Generate separate order collection forms for partner merchants"})]})]}),(0,r.jsxs)("div",{className:"jsx-30bec0addd633955 flex items-center gap-2",children:[n&&(0,r.jsxs)("button",{type:"button",onClick:n,disabled:o||0===h.length,className:"jsx-30bec0addd633955 bg-indigo-50 hover:bg-indigo-600 hover:text-white text-indigo-700 border border-indigo-200 px-3.5 py-2 rounded-xl text-xs font-bold transition flex items-center gap-1.5 disabled:opacity-40 cursor-pointer",children:[(0,r.jsx)(l.A,{className:"w-3.5 h-3.5"}),(0,r.jsx)("span",{className:"jsx-30bec0addd633955",children:"Send Waybill"})]}),(0,r.jsxs)("button",{onClick:()=>{window.print()},disabled:o||0===h.length,className:"jsx-30bec0addd633955 bg-[#36135d] hover:bg-[#4d1c83] text-white px-4 py-2 rounded-xl text-xs font-bold transition flex items-center gap-1.5 shadow-sm disabled:opacity-40 cursor-pointer",children:[(0,r.jsx)(_.A,{className:"w-3.5 h-3.5"}),(0,r.jsx)("span",{className:"jsx-30bec0addd633955",children:w?`Print All (${h.length})`:"Print Waybill"})]}),(0,r.jsx)("button",{onClick:d,className:"jsx-30bec0addd633955 text-gray-400 hover:text-gray-600 p-1.5 rounded-lg hover:bg-gray-100 transition",children:(0,r.jsx)(m.A,{className:"w-5 h-5"})})]})]}),!o&&h.length>0&&(0,r.jsxs)("div",{className:"jsx-30bec0addd633955 no-print bg-gray-50 px-5 py-2.5 border-b border-gray-200 flex flex-wrap items-center justify-between gap-2 text-xs",children:[(0,r.jsxs)("div",{className:"jsx-30bec0addd633955 flex items-center gap-1.5 flex-wrap",children:[(0,r.jsx)("span",{className:"jsx-30bec0addd633955 text-[11px] font-bold text-gray-500 uppercase mr-1",children:"Merchants:"}),h.map((e,t)=>{let a=!w&&g===t;return(0,r.jsxs)("button",{onClick:()=>{j(!1),u(t)},className:`jsx-30bec0addd633955 px-3 py-1.5 rounded-lg font-bold text-xs transition cursor-pointer flex items-center gap-1.5 ${a?"bg-[#36135d] text-white shadow-xs":"bg-white border border-gray-200 text-gray-700 hover:border-purple-300"}`,children:[(0,r.jsx)("span",{className:"jsx-30bec0addd633955",children:e.merchant.name}),(0,r.jsxs)("span",{className:`jsx-30bec0addd633955 text-[10px] px-1.5 py-0.2 rounded-full ${a?"bg-white/20 text-white":"bg-gray-100 text-gray-600"}`,children:[e.items.length," ",1===e.items.length?"item":"items"]})]},e.merchant.code||t)}),h.length>1&&(0,r.jsxs)("button",{onClick:()=>j(!0),className:`jsx-30bec0addd633955 px-3 py-1.5 rounded-lg font-bold text-xs transition cursor-pointer flex items-center gap-1 ${w?"bg-[#36135d] text-white shadow-xs":"bg-white border border-gray-200 text-gray-700 hover:border-purple-300"}`,children:[(0,r.jsx)(A.A,{className:"w-3 h-3"}),(0,r.jsxs)("span",{className:"jsx-30bec0addd633955",children:["All Merchants (",h.length,")"]})]})]}),(0,r.jsxs)("button",{type:"button",onClick:M,className:"jsx-30bec0addd633955 text-[#6d28d9] hover:text-[#5b21b6] font-bold text-[11px] flex items-center gap-1 ml-auto cursor-pointer",children:[(0,r.jsx)("span",{className:"jsx-30bec0addd633955",children:"Open in new tab"}),(0,r.jsx)(z.A,{className:"w-3 h-3"})]})]}),!o&&h.length>0&&(0,r.jsxs)("div",{className:"jsx-30bec0addd633955 no-print bg-purple-50/70 border-b border-purple-100 px-5 py-2.5 grid grid-cols-1 sm:grid-cols-3 gap-2.5 text-[11px]",children:[(0,r.jsxs)("div",{className:"jsx-30bec0addd633955",children:[(0,r.jsxs)("label",{className:"jsx-30bec0addd633955 block font-bold text-gray-700 mb-0.5 flex items-center gap-1",children:[(0,r.jsx)(S.A,{className:"w-3 h-3 text-[#36135d]"}),(0,r.jsx)("span",{className:"jsx-30bec0addd633955",children:"Delivery Date"})]}),(0,r.jsx)("div",{className:"jsx-30bec0addd633955 flex gap-1",children:(0,r.jsx)("input",{type:"text",value:f,onChange:e=>N(e.target.value),className:"jsx-30bec0addd633955 w-full bg-white border border-gray-300 rounded px-2 py-1 text-xs font-semibold focus:outline-hidden focus:border-[#36135d]"})})]}),(0,r.jsxs)("div",{className:"jsx-30bec0addd633955",children:[(0,r.jsxs)("label",{className:"jsx-30bec0addd633955 block font-bold text-gray-700 mb-0.5 flex items-center gap-1",children:[(0,r.jsx)(C.A,{className:"w-3 h-3 text-[#36135d]"}),(0,r.jsx)("span",{className:"jsx-30bec0addd633955",children:"Delivery Address"})]}),(0,r.jsxs)("div",{className:"jsx-30bec0addd633955 flex gap-1",children:[(0,r.jsx)("input",{type:"text",value:O,onChange:e=>D(e.target.value),className:"jsx-30bec0addd633955 w-full bg-white border border-gray-300 rounded px-2 py-1 text-xs font-semibold focus:outline-hidden focus:border-[#36135d]"}),L&&(0,r.jsx)("button",{type:"button",title:"Switch between THYAGA OFFICE and Customer Address",onClick:()=>D("THYAGA OFFICE"===O?L:"THYAGA OFFICE"),className:"jsx-30bec0addd633955 shrink-0 bg-white hover:bg-purple-100 text-purple-700 border border-purple-300 rounded px-1.5 py-1 text-[10px] font-bold",children:"Swap"})]})]}),(0,r.jsxs)("div",{className:"jsx-30bec0addd633955",children:[(0,r.jsxs)("label",{className:"jsx-30bec0addd633955 block font-bold text-gray-700 mb-0.5 flex items-center gap-1",children:[(0,r.jsx)(R.A,{className:"w-3 h-3 text-[#36135d]"}),(0,r.jsx)("span",{className:"jsx-30bec0addd633955",children:"Dispatch Contact"})]}),(0,r.jsx)("input",{type:"text",value:T,onChange:e=>F(e.target.value),className:"jsx-30bec0addd633955 w-full bg-white border border-gray-300 rounded px-2 py-1 text-xs font-semibold focus:outline-hidden focus:border-[#36135d]"})]})]}),(0,r.jsx)("div",{className:"jsx-30bec0addd633955 flex-1 overflow-y-auto p-4 sm:p-6 bg-gray-200/60 printable-waybill-content",children:o?(0,r.jsxs)("div",{className:"jsx-30bec0addd633955 p-16 flex flex-col items-center justify-center text-gray-400",children:[(0,r.jsx)(s.A,{className:"w-8 h-8 animate-spin text-[#36135d] mb-2"}),(0,r.jsx)("span",{className:"jsx-30bec0addd633955 text-xs font-semibold",children:"Generating merchant waybills..."})]}):c?(0,r.jsx)("div",{className:"jsx-30bec0addd633955 bg-red-50 border border-red-200 text-red-700 p-4 rounded-xl text-xs font-semibold text-center",children:c}):0===h.length?(0,r.jsx)("div",{className:"jsx-30bec0addd633955 p-16 text-center text-xs text-gray-400",children:"No items or merchants found for this order."}):(0,r.jsx)("div",{className:"jsx-30bec0addd633955 space-y-6",children:U.map((e,t)=>{let a=Math.max(2,10-e.items.length);return(0,r.jsxs)("div",{style:{minHeight:"900px"},className:"jsx-30bec0addd633955 waybill-paper-sheet bg-white max-w-[760px] mx-auto p-8 sm:p-12 rounded-sm shadow-md border border-gray-300 text-black font-mono select-text",children:[(0,r.jsxs)("div",{className:"jsx-30bec0addd633955 text-center mb-2",children:[(0,r.jsx)("div",{className:"jsx-30bec0addd633955 flex justify-center mb-1",children:(0,r.jsx)("img",{src:"/thyaga/logo.png",alt:"Thyaga Mall",onError:e=>{e.target.src="/logo.png"},className:"jsx-30bec0addd633955 h-12 w-auto object-contain mx-auto"})}),(0,r.jsx)("h1",{className:"jsx-30bec0addd633955 font-serif text-lg sm:text-xl font-bold tracking-[0.35em] text-gray-900 uppercase my-2",children:"O R D E R \xa0 F O R M"})]}),(0,r.jsx)("div",{className:"jsx-30bec0addd633955 border-b-2 border-black mb-4"}),(0,r.jsxs)("div",{className:"jsx-30bec0addd633955 grid grid-cols-2 gap-4 text-xs font-bold uppercase mb-4 leading-relaxed tracking-tight",children:[(0,r.jsxs)("div",{className:"jsx-30bec0addd633955 space-y-1",children:[(0,r.jsxs)("div",{className:"jsx-30bec0addd633955 flex justify-between sm:justify-start sm:gap-4",children:[(0,r.jsx)("span",{className:"jsx-30bec0addd633955 w-32 shrink-0",children:"ORDER NO"}),(0,r.jsx)("span",{className:"jsx-30bec0addd633955",children:e.order_no})]}),(0,r.jsxs)("div",{className:"jsx-30bec0addd633955 flex justify-between sm:justify-start sm:gap-4",children:[(0,r.jsx)("span",{className:"jsx-30bec0addd633955 w-32 shrink-0",children:"MERCHANT -"}),(0,r.jsx)("span",{className:"jsx-30bec0addd633955 font-black",children:e.merchant.name})]}),(0,r.jsxs)("div",{className:"jsx-30bec0addd633955 flex justify-between sm:justify-start sm:gap-4",children:[(0,r.jsx)("span",{className:"jsx-30bec0addd633955 w-32 shrink-0",children:"MERCHANT CODE"}),(0,r.jsx)("span",{className:"jsx-30bec0addd633955",children:e.merchant.code})]})]}),(0,r.jsxs)("div",{className:"jsx-30bec0addd633955 space-y-1",children:[(0,r.jsxs)("div",{className:"jsx-30bec0addd633955 flex justify-between sm:justify-start sm:gap-4",children:[(0,r.jsx)("span",{className:"jsx-30bec0addd633955 w-36 shrink-0",children:"DATE:"}),(0,r.jsx)("span",{className:"jsx-30bec0addd633955",children:e.date})]}),(0,r.jsxs)("div",{className:"jsx-30bec0addd633955 flex justify-between sm:justify-start sm:gap-4",children:[(0,r.jsx)("span",{className:"jsx-30bec0addd633955 w-36 shrink-0",children:"DELIVERY DATE"}),(0,r.jsx)("span",{className:"jsx-30bec0addd633955",children:f})]}),(0,r.jsxs)("div",{className:"jsx-30bec0addd633955 flex justify-between sm:justify-start sm:gap-4",children:[(0,r.jsx)("span",{className:"jsx-30bec0addd633955 w-36 shrink-0",children:"DELIVERY ADDRESS"}),(0,r.jsx)("span",{className:"jsx-30bec0addd633955 truncate",children:O})]})]})]}),(0,r.jsxs)("div",{className:"jsx-30bec0addd633955 border-2 border-black mb-6",children:[(0,r.jsxs)("table",{className:"jsx-30bec0addd633955 w-full text-xs border-collapse",children:[(0,r.jsx)("thead",{className:"jsx-30bec0addd633955",children:(0,r.jsxs)("tr",{className:"jsx-30bec0addd633955 border-b border-black font-bold uppercase text-black",children:[(0,r.jsx)("th",{className:"jsx-30bec0addd633955 p-2 text-left border-r border-black w-[55%]",children:"ITEM"}),(0,r.jsxs)("th",{className:"jsx-30bec0addd633955 p-2 text-center border-r border-black w-[12%]",children:["QTY",(0,r.jsx)("div",{className:"jsx-30bec0addd633955 text-[9px] -mt-1 tracking-tighter font-normal",children:"---"})]}),(0,r.jsxs)("th",{className:"jsx-30bec0addd633955 p-2 text-right border-r border-black w-[16%]",children:["PRICE",(0,r.jsx)("div",{className:"jsx-30bec0addd633955 text-[9px] -mt-1 tracking-tighter font-normal",children:"---"})]}),(0,r.jsxs)("th",{className:"jsx-30bec0addd633955 p-2 text-right w-[17%]",children:["TOTAL",(0,r.jsx)("div",{className:"jsx-30bec0addd633955 text-[9px] -mt-1 tracking-tighter font-normal",children:"---"})]})]})}),(0,r.jsxs)("tbody",{className:"jsx-30bec0addd633955",children:[e.items.map((e,t)=>(0,r.jsxs)("tr",{className:"jsx-30bec0addd633955 border-b border-gray-300",children:[(0,r.jsxs)("td",{className:"jsx-30bec0addd633955 p-2 border-r border-black font-semibold text-gray-900",children:[(0,r.jsx)("div",{className:"jsx-30bec0addd633955",children:e.product_name}),e.sku&&(0,r.jsxs)("div",{className:"jsx-30bec0addd633955 text-[10px] text-gray-500 font-normal",children:["SKU: ",e.sku]})]}),(0,r.jsx)("td",{className:"jsx-30bec0addd633955 p-2 border-r border-black text-center font-bold",children:e.quantity}),(0,r.jsx)("td",{className:"jsx-30bec0addd633955 p-2 border-r border-black text-right",children:Number(e.unit_price).toFixed(2)}),(0,r.jsx)("td",{className:"jsx-30bec0addd633955 p-2 text-right font-bold",children:Number(e.total_price).toFixed(2)})]},e.id||t)),Array.from({length:a}).map((e,t)=>(0,r.jsxs)("tr",{className:"jsx-30bec0addd633955 border-b border-gray-200 h-7",children:[(0,r.jsx)("td",{className:"jsx-30bec0addd633955 p-2 border-r border-black",children:"\xa0"}),(0,r.jsx)("td",{className:"jsx-30bec0addd633955 p-2 border-r border-black",children:"\xa0"}),(0,r.jsx)("td",{className:"jsx-30bec0addd633955 p-2 border-r border-black",children:"\xa0"}),(0,r.jsx)("td",{className:"jsx-30bec0addd633955 p-2",children:"\xa0"})]},`blank-${t}`))]})]}),(0,r.jsxs)("div",{className:"jsx-30bec0addd633955 grid grid-cols-2 border-t border-black text-xs",children:[(0,r.jsxs)("div",{className:"jsx-30bec0addd633955 p-3 border-r border-black flex flex-col justify-center space-y-4",children:[(0,r.jsxs)("div",{className:"jsx-30bec0addd633955 flex items-baseline gap-2 font-bold",children:[(0,r.jsx)("span",{className:"jsx-30bec0addd633955 shrink-0",children:e.pickup_label||"Pickup-"}),(0,r.jsx)("span",{className:"jsx-30bec0addd633955 flex-1 border-b border-black inline-block h-2"})]}),(0,r.jsxs)("div",{className:"jsx-30bec0addd633955 flex items-baseline gap-2 font-bold",children:[(0,r.jsx)("span",{className:"jsx-30bec0addd633955 shrink-0",children:e.delivery_label||"Delivery-"}),(0,r.jsx)("span",{className:"jsx-30bec0addd633955 flex-1 border-b border-black inline-block h-2"})]})]}),(0,r.jsxs)("div",{className:"jsx-30bec0addd633955 p-2.5 font-bold uppercase space-y-1",children:[(0,r.jsxs)("div",{className:"jsx-30bec0addd633955 flex justify-between",children:[(0,r.jsx)("span",{className:"jsx-30bec0addd633955",children:"SUBTOTAL"}),(0,r.jsx)("span",{className:"jsx-30bec0addd633955",children:Number(e.subtotal).toFixed(2)})]}),(0,r.jsxs)("div",{className:"jsx-30bec0addd633955 flex justify-between text-gray-700",children:[(0,r.jsx)("span",{className:"jsx-30bec0addd633955",children:"DELIVERY CHARGES"}),(0,r.jsx)("span",{className:"jsx-30bec0addd633955",children:e.delivery_charges>0?Number(e.delivery_charges).toFixed(2):"-"})]}),(0,r.jsxs)("div",{className:"jsx-30bec0addd633955 flex justify-between border-t border-black pt-1.5 font-black text-sm text-black",children:[(0,r.jsx)("span",{className:"jsx-30bec0addd633955",children:"GRAND TOTAL"}),(0,r.jsx)("span",{className:"jsx-30bec0addd633955",children:Number(e.grand_total).toFixed(2)})]})]})]})]}),(0,r.jsxs)("div",{className:"jsx-30bec0addd633955 flex justify-between items-center text-xs font-bold uppercase tracking-tight text-gray-900 pt-2",children:[(0,r.jsx)("div",{className:"jsx-30bec0addd633955",children:P}),(0,r.jsx)("div",{className:"jsx-30bec0addd633955",children:T})]})]},`${e.merchant.code}-${t}`)})})})]}),(0,r.jsx)(v(),{id:"30bec0addd633955",children:"@media print{body{background:#fff!important;padding:0!important;margin:0!important}main{padding:0!important;margin:0!important;max-width:none!important}.no-print,.waybill-modal-backdrop>*:not(.waybill-modal-shell),header,footer,nav,aside{display:none!important}.waybill-modal-backdrop{position:static!important;inset:auto!important;display:block!important;overflow:visible!important;background:#fff!important;padding:0!important;margin:0!important}.waybill-modal-shell{max-width:100%!important;max-height:none!important;display:block!important;overflow:visible!important;border:none!important;border-radius:0!important;box-shadow:none!important;background:#fff!important}.printable-waybill-content{display:block!important;overflow:visible!important;padding:0!important;margin:0!important;background:#fff!important}.waybill-paper-sheet{max-width:100%!important;min-height:0!important;margin:0!important;padding:14mm 12mm!important;border:none!important;box-shadow:none!important;page-break-after:always!important;break-after:page!important;break-inside:avoid!important}.waybill-paper-sheet:last-child{page-break-after:auto!important;break-after:auto!important}@page{size:A4 portrait;margin:0}}"})]})}var O=a(47421),D=a(82879),T=a(85974);function F({orderId:e,orderNumber:t,onClose:a}){let[n,d]=(0,i.useState)(null),[o,l]=(0,i.useState)(!0),[c,x]=(0,i.useState)(null),[h,b]=(0,i.useState)("a4"),[g,u]=(0,i.useState)(""),[w,j]=(0,i.useState)(""),[f,N]=(0,i.useState)(""),[k,A]=(0,i.useState)(""),[E,P]=(0,i.useState)(""),[$,L]=(0,i.useState)(""),[I,M]=(0,i.useState)(""),[U,H]=(0,i.useState)(!1);(0,i.useEffect)(()=>{let t=!1;return(async()=>{l(!0),x(null);try{let a=localStorage.getItem("thyaga_admin_token")||"",r=await y.F.getAdminOrderDeliveryNote(a,e);if(t)return;d(r.data),u(r.data.dispatch_date||""),j(r.data.courier_name||""),N(r.data.tracking_number||""),A(r.data.recipient.notes||""),P(r.data.sender.name||"Thyaga Mall"),L(r.data.sender.address||""),M(r.data.sender.phone||r.data.sender.dispatch_contact||"")}catch(e){t||x(e instanceof Error?e.message:"Failed to load parcel delivery note.")}finally{t||l(!1)}})(),()=>{t=!0}},[e]);let Y=async()=>{if(n&&!U){H(!0);try{let t=localStorage.getItem("thyaga_admin_token")||"",a=await y.F.getAdminDeliveryNotePrintPage(t,e,{dispatch_date:g,courier_name:w,tracking_number:f,delivery_notes:k,sender_name:E,sender_address:$,sender_phone:I,label_size:h}),r=URL.createObjectURL(a);window.open(r,"_blank","noopener,noreferrer"),setTimeout(()=>URL.revokeObjectURL(r),6e4)}catch(e){x(e instanceof Error?e.message:"Could not open printable parcel sticker.")}finally{H(!1)}}};return(0,r.jsxs)("div",{className:v().dynamic([["f02beb1531badd5c",["4x6"===h?`
                max-width: 100% !important;
                width: 100% !important;
                padding: 0 !important;
                border: none !important;
              `:`
                width: 105mm !important;
                max-width: 105mm !important;
                margin: 8mm auto 0 !important;
              `,"4x6"===h?".cut-hint { display: none !important; } @page { size: 100mm 150mm; margin: 2.5mm; }":"@page { size: A4 portrait; margin: 10mm; }"]]])+" fixed inset-0 z-50 overflow-y-auto bg-black/60 backdrop-blur-xs flex items-center justify-center p-2 sm:p-4 delivery-note-modal-backdrop",children:[(0,r.jsxs)("div",{className:v().dynamic([["f02beb1531badd5c",["4x6"===h?`
                max-width: 100% !important;
                width: 100% !important;
                padding: 0 !important;
                border: none !important;
              `:`
                width: 105mm !important;
                max-width: 105mm !important;
                margin: 8mm auto 0 !important;
              `,"4x6"===h?".cut-hint { display: none !important; } @page { size: 100mm 150mm; margin: 2.5mm; }":"@page { size: A4 portrait; margin: 10mm; }"]]])+" bg-gray-100 rounded-2xl max-w-4xl w-full max-h-[95vh] flex flex-col shadow-2xl overflow-hidden delivery-note-modal-shell",children:[(0,r.jsxs)("div",{className:v().dynamic([["f02beb1531badd5c",["4x6"===h?`
                max-width: 100% !important;
                width: 100% !important;
                padding: 0 !important;
                border: none !important;
              `:`
                width: 105mm !important;
                max-width: 105mm !important;
                margin: 8mm auto 0 !important;
              `,"4x6"===h?".cut-hint { display: none !important; } @page { size: 100mm 150mm; margin: 2.5mm; }":"@page { size: A4 portrait; margin: 10mm; }"]]])+" no-print bg-white px-5 py-4 border-b border-gray-200 flex flex-wrap items-center justify-between gap-3",children:[(0,r.jsxs)("div",{className:v().dynamic([["f02beb1531badd5c",["4x6"===h?`
                max-width: 100% !important;
                width: 100% !important;
                padding: 0 !important;
                border: none !important;
              `:`
                width: 105mm !important;
                max-width: 105mm !important;
                margin: 8mm auto 0 !important;
              `,"4x6"===h?".cut-hint { display: none !important; } @page { size: 100mm 150mm; margin: 2.5mm; }":"@page { size: A4 portrait; margin: 10mm; }"]]])+" flex items-center gap-2.5",children:[(0,r.jsx)("div",{className:v().dynamic([["f02beb1531badd5c",["4x6"===h?`
                max-width: 100% !important;
                width: 100% !important;
                padding: 0 !important;
                border: none !important;
              `:`
                width: 105mm !important;
                max-width: 105mm !important;
                margin: 8mm auto 0 !important;
              `,"4x6"===h?".cut-hint { display: none !important; } @page { size: 100mm 150mm; margin: 2.5mm; }":"@page { size: A4 portrait; margin: 10mm; }"]]])+" w-8 h-8 rounded-xl bg-emerald-100 text-emerald-700 flex items-center justify-center font-bold",children:(0,r.jsx)(p.A,{className:"w-4 h-4"})}),(0,r.jsxs)("div",{className:v().dynamic([["f02beb1531badd5c",["4x6"===h?`
                max-width: 100% !important;
                width: 100% !important;
                padding: 0 !important;
                border: none !important;
              `:`
                width: 105mm !important;
                max-width: 105mm !important;
                margin: 8mm auto 0 !important;
              `,"4x6"===h?".cut-hint { display: none !important; } @page { size: 100mm 150mm; margin: 2.5mm; }":"@page { size: A4 portrait; margin: 10mm; }"]]]),children:[(0,r.jsxs)("h2",{className:v().dynamic([["f02beb1531badd5c",["4x6"===h?`
                max-width: 100% !important;
                width: 100% !important;
                padding: 0 !important;
                border: none !important;
              `:`
                width: 105mm !important;
                max-width: 105mm !important;
                margin: 8mm auto 0 !important;
              `,"4x6"===h?".cut-hint { display: none !important; } @page { size: 100mm 150mm; margin: 2.5mm; }":"@page { size: A4 portrait; margin: 10mm; }"]]])+" text-sm sm:text-base font-black text-gray-900 flex items-center gap-2",children:[(0,r.jsx)("span",{className:v().dynamic([["f02beb1531badd5c",["4x6"===h?`
                max-width: 100% !important;
                width: 100% !important;
                padding: 0 !important;
                border: none !important;
              `:`
                width: 105mm !important;
                max-width: 105mm !important;
                margin: 8mm auto 0 !important;
              `,"4x6"===h?".cut-hint { display: none !important; } @page { size: 100mm 150mm; margin: 2.5mm; }":"@page { size: A4 portrait; margin: 10mm; }"]]]),children:"Parcel Delivery Sticker"}),(0,r.jsxs)("span",{className:v().dynamic([["f02beb1531badd5c",["4x6"===h?`
                max-width: 100% !important;
                width: 100% !important;
                padding: 0 !important;
                border: none !important;
              `:`
                width: 105mm !important;
                max-width: 105mm !important;
                margin: 8mm auto 0 !important;
              `,"4x6"===h?".cut-hint { display: none !important; } @page { size: 100mm 150mm; margin: 2.5mm; }":"@page { size: A4 portrait; margin: 10mm; }"]]])+" text-xs bg-emerald-100 text-emerald-800 px-2 py-0.5 rounded-full font-bold",children:["Order #",t]})]}),(0,r.jsx)("p",{className:v().dynamic([["f02beb1531badd5c",["4x6"===h?`
                max-width: 100% !important;
                width: 100% !important;
                padding: 0 !important;
                border: none !important;
              `:`
                width: 105mm !important;
                max-width: 105mm !important;
                margin: 8mm auto 0 !important;
              `,"4x6"===h?".cut-hint { display: none !important; } @page { size: 100mm 150mm; margin: 2.5mm; }":"@page { size: A4 portrait; margin: 10mm; }"]]])+" text-[11px] text-gray-500",children:"Shipping label to stick on the parcel with order, recipient, COD, and store return details"})]})]}),(0,r.jsxs)("div",{className:v().dynamic([["f02beb1531badd5c",["4x6"===h?`
                max-width: 100% !important;
                width: 100% !important;
                padding: 0 !important;
                border: none !important;
              `:`
                width: 105mm !important;
                max-width: 105mm !important;
                margin: 8mm auto 0 !important;
              `,"4x6"===h?".cut-hint { display: none !important; } @page { size: 100mm 150mm; margin: 2.5mm; }":"@page { size: A4 portrait; margin: 10mm; }"]]])+" flex flex-wrap items-center gap-2",children:[(0,r.jsxs)("div",{className:v().dynamic([["f02beb1531badd5c",["4x6"===h?`
                max-width: 100% !important;
                width: 100% !important;
                padding: 0 !important;
                border: none !important;
              `:`
                width: 105mm !important;
                max-width: 105mm !important;
                margin: 8mm auto 0 !important;
              `,"4x6"===h?".cut-hint { display: none !important; } @page { size: 100mm 150mm; margin: 2.5mm; }":"@page { size: A4 portrait; margin: 10mm; }"]]])+" inline-flex rounded-lg border border-gray-200 bg-gray-50 p-0.5 text-[11px] font-bold",children:[(0,r.jsx)("button",{type:"button",onClick:()=>b("a4"),className:v().dynamic([["f02beb1531badd5c",["4x6"===h?`
                max-width: 100% !important;
                width: 100% !important;
                padding: 0 !important;
                border: none !important;
              `:`
                width: 105mm !important;
                max-width: 105mm !important;
                margin: 8mm auto 0 !important;
              `,"4x6"===h?".cut-hint { display: none !important; } @page { size: 100mm 150mm; margin: 2.5mm; }":"@page { size: A4 portrait; margin: 10mm; }"]]])+" "+`px-2.5 py-1 rounded-md transition cursor-pointer ${"a4"===h?"bg-white text-[#36135d] shadow-xs":"text-gray-600 hover:text-gray-900"}`,children:"A4 Cut & Stick"}),(0,r.jsx)("button",{type:"button",onClick:()=>b("4x6"),className:v().dynamic([["f02beb1531badd5c",["4x6"===h?`
                max-width: 100% !important;
                width: 100% !important;
                padding: 0 !important;
                border: none !important;
              `:`
                width: 105mm !important;
                max-width: 105mm !important;
                margin: 8mm auto 0 !important;
              `,"4x6"===h?".cut-hint { display: none !important; } @page { size: 100mm 150mm; margin: 2.5mm; }":"@page { size: A4 portrait; margin: 10mm; }"]]])+" "+`px-2.5 py-1 rounded-md transition cursor-pointer ${"4x6"===h?"bg-white text-[#36135d] shadow-xs":"text-gray-600 hover:text-gray-900"}`,children:"4\xd76 Label"})]}),(0,r.jsxs)("button",{type:"button",onClick:Y,disabled:o||!n||U,className:v().dynamic([["f02beb1531badd5c",["4x6"===h?`
                max-width: 100% !important;
                width: 100% !important;
                padding: 0 !important;
                border: none !important;
              `:`
                width: 105mm !important;
                max-width: 105mm !important;
                margin: 8mm auto 0 !important;
              `,"4x6"===h?".cut-hint { display: none !important; } @page { size: 100mm 150mm; margin: 2.5mm; }":"@page { size: A4 portrait; margin: 10mm; }"]]])+" bg-white border border-gray-300 hover:border-[#36135d] text-gray-700 hover:text-[#36135d] px-3 py-2 rounded-xl text-xs font-bold transition flex items-center gap-1.5 disabled:opacity-40 cursor-pointer",children:[U?(0,r.jsx)(s.A,{className:"w-3.5 h-3.5 animate-spin"}):(0,r.jsx)(z.A,{className:"w-3.5 h-3.5"}),(0,r.jsx)("span",{className:v().dynamic([["f02beb1531badd5c",["4x6"===h?`
                max-width: 100% !important;
                width: 100% !important;
                padding: 0 !important;
                border: none !important;
              `:`
                width: 105mm !important;
                max-width: 105mm !important;
                margin: 8mm auto 0 !important;
              `,"4x6"===h?".cut-hint { display: none !important; } @page { size: 100mm 150mm; margin: 2.5mm; }":"@page { size: A4 portrait; margin: 10mm; }"]]]),children:"Open in new tab"})]}),(0,r.jsxs)("button",{type:"button",onClick:()=>{window.print()},disabled:o||!n,className:v().dynamic([["f02beb1531badd5c",["4x6"===h?`
                max-width: 100% !important;
                width: 100% !important;
                padding: 0 !important;
                border: none !important;
              `:`
                width: 105mm !important;
                max-width: 105mm !important;
                margin: 8mm auto 0 !important;
              `,"4x6"===h?".cut-hint { display: none !important; } @page { size: 100mm 150mm; margin: 2.5mm; }":"@page { size: A4 portrait; margin: 10mm; }"]]])+" bg-[#36135d] hover:bg-[#4d1c83] text-white px-4 py-2 rounded-xl text-xs font-bold transition flex items-center gap-1.5 shadow-sm disabled:opacity-40 cursor-pointer",children:[(0,r.jsx)(_.A,{className:"w-3.5 h-3.5"}),(0,r.jsx)("span",{className:v().dynamic([["f02beb1531badd5c",["4x6"===h?`
                max-width: 100% !important;
                width: 100% !important;
                padding: 0 !important;
                border: none !important;
              `:`
                width: 105mm !important;
                max-width: 105mm !important;
                margin: 8mm auto 0 !important;
              `,"4x6"===h?".cut-hint { display: none !important; } @page { size: 100mm 150mm; margin: 2.5mm; }":"@page { size: A4 portrait; margin: 10mm; }"]]]),children:"Print Sticker"})]}),(0,r.jsx)("button",{type:"button",onClick:a,"aria-label":"Close delivery note modal",className:v().dynamic([["f02beb1531badd5c",["4x6"===h?`
                max-width: 100% !important;
                width: 100% !important;
                padding: 0 !important;
                border: none !important;
              `:`
                width: 105mm !important;
                max-width: 105mm !important;
                margin: 8mm auto 0 !important;
              `,"4x6"===h?".cut-hint { display: none !important; } @page { size: 100mm 150mm; margin: 2.5mm; }":"@page { size: A4 portrait; margin: 10mm; }"]]])+" text-gray-400 hover:text-gray-600 p-1.5 rounded-lg hover:bg-gray-100 transition cursor-pointer",children:(0,r.jsx)(m.A,{className:"w-5 h-5"})})]})]}),!o&&n&&(0,r.jsxs)("div",{className:v().dynamic([["f02beb1531badd5c",["4x6"===h?`
                max-width: 100% !important;
                width: 100% !important;
                padding: 0 !important;
                border: none !important;
              `:`
                width: 105mm !important;
                max-width: 105mm !important;
                margin: 8mm auto 0 !important;
              `,"4x6"===h?".cut-hint { display: none !important; } @page { size: 100mm 150mm; margin: 2.5mm; }":"@page { size: A4 portrait; margin: 10mm; }"]]])+" no-print bg-emerald-50/70 border-b border-emerald-100 px-5 py-3 space-y-2.5 text-[11px]",children:[(0,r.jsxs)("div",{className:v().dynamic([["f02beb1531badd5c",["4x6"===h?`
                max-width: 100% !important;
                width: 100% !important;
                padding: 0 !important;
                border: none !important;
              `:`
                width: 105mm !important;
                max-width: 105mm !important;
                margin: 8mm auto 0 !important;
              `,"4x6"===h?".cut-hint { display: none !important; } @page { size: 100mm 150mm; margin: 2.5mm; }":"@page { size: A4 portrait; margin: 10mm; }"]]])+" grid grid-cols-1 sm:grid-cols-4 gap-2.5",children:[(0,r.jsxs)("div",{className:v().dynamic([["f02beb1531badd5c",["4x6"===h?`
                max-width: 100% !important;
                width: 100% !important;
                padding: 0 !important;
                border: none !important;
              `:`
                width: 105mm !important;
                max-width: 105mm !important;
                margin: 8mm auto 0 !important;
              `,"4x6"===h?".cut-hint { display: none !important; } @page { size: 100mm 150mm; margin: 2.5mm; }":"@page { size: A4 portrait; margin: 10mm; }"]]]),children:[(0,r.jsxs)("label",{className:v().dynamic([["f02beb1531badd5c",["4x6"===h?`
                max-width: 100% !important;
                width: 100% !important;
                padding: 0 !important;
                border: none !important;
              `:`
                width: 105mm !important;
                max-width: 105mm !important;
                margin: 8mm auto 0 !important;
              `,"4x6"===h?".cut-hint { display: none !important; } @page { size: 100mm 150mm; margin: 2.5mm; }":"@page { size: A4 portrait; margin: 10mm; }"]]])+" font-bold text-gray-700 mb-0.5 flex items-center gap-1",children:[(0,r.jsx)(S.A,{className:"w-3 h-3 text-emerald-700"}),(0,r.jsx)("span",{className:v().dynamic([["f02beb1531badd5c",["4x6"===h?`
                max-width: 100% !important;
                width: 100% !important;
                padding: 0 !important;
                border: none !important;
              `:`
                width: 105mm !important;
                max-width: 105mm !important;
                margin: 8mm auto 0 !important;
              `,"4x6"===h?".cut-hint { display: none !important; } @page { size: 100mm 150mm; margin: 2.5mm; }":"@page { size: A4 portrait; margin: 10mm; }"]]]),children:"Dispatch Date"})]}),(0,r.jsx)("input",{type:"text",value:g,onChange:e=>u(e.target.value),placeholder:"DD/MM/YYYY",className:v().dynamic([["f02beb1531badd5c",["4x6"===h?`
                max-width: 100% !important;
                width: 100% !important;
                padding: 0 !important;
                border: none !important;
              `:`
                width: 105mm !important;
                max-width: 105mm !important;
                margin: 8mm auto 0 !important;
              `,"4x6"===h?".cut-hint { display: none !important; } @page { size: 100mm 150mm; margin: 2.5mm; }":"@page { size: A4 portrait; margin: 10mm; }"]]])+" w-full bg-white border border-gray-300 rounded px-2 py-1 text-xs font-semibold focus:outline-hidden focus:border-[#36135d]"})]}),(0,r.jsxs)("div",{className:v().dynamic([["f02beb1531badd5c",["4x6"===h?`
                max-width: 100% !important;
                width: 100% !important;
                padding: 0 !important;
                border: none !important;
              `:`
                width: 105mm !important;
                max-width: 105mm !important;
                margin: 8mm auto 0 !important;
              `,"4x6"===h?".cut-hint { display: none !important; } @page { size: 100mm 150mm; margin: 2.5mm; }":"@page { size: A4 portrait; margin: 10mm; }"]]]),children:[(0,r.jsxs)("label",{className:v().dynamic([["f02beb1531badd5c",["4x6"===h?`
                max-width: 100% !important;
                width: 100% !important;
                padding: 0 !important;
                border: none !important;
              `:`
                width: 105mm !important;
                max-width: 105mm !important;
                margin: 8mm auto 0 !important;
              `,"4x6"===h?".cut-hint { display: none !important; } @page { size: 100mm 150mm; margin: 2.5mm; }":"@page { size: A4 portrait; margin: 10mm; }"]]])+" font-bold text-gray-700 mb-0.5 flex items-center gap-1",children:[(0,r.jsx)(p.A,{className:"w-3 h-3 text-emerald-700"}),(0,r.jsx)("span",{className:v().dynamic([["f02beb1531badd5c",["4x6"===h?`
                max-width: 100% !important;
                width: 100% !important;
                padding: 0 !important;
                border: none !important;
              `:`
                width: 105mm !important;
                max-width: 105mm !important;
                margin: 8mm auto 0 !important;
              `,"4x6"===h?".cut-hint { display: none !important; } @page { size: 100mm 150mm; margin: 2.5mm; }":"@page { size: A4 portrait; margin: 10mm; }"]]]),children:"Courier / Rider"})]}),(0,r.jsx)("input",{type:"text",value:w,onChange:e=>j(e.target.value),placeholder:"e.g. PromptXP",className:v().dynamic([["f02beb1531badd5c",["4x6"===h?`
                max-width: 100% !important;
                width: 100% !important;
                padding: 0 !important;
                border: none !important;
              `:`
                width: 105mm !important;
                max-width: 105mm !important;
                margin: 8mm auto 0 !important;
              `,"4x6"===h?".cut-hint { display: none !important; } @page { size: 100mm 150mm; margin: 2.5mm; }":"@page { size: A4 portrait; margin: 10mm; }"]]])+" w-full bg-white border border-gray-300 rounded px-2 py-1 text-xs font-semibold focus:outline-hidden focus:border-[#36135d]"})]}),(0,r.jsxs)("div",{className:v().dynamic([["f02beb1531badd5c",["4x6"===h?`
                max-width: 100% !important;
                width: 100% !important;
                padding: 0 !important;
                border: none !important;
              `:`
                width: 105mm !important;
                max-width: 105mm !important;
                margin: 8mm auto 0 !important;
              `,"4x6"===h?".cut-hint { display: none !important; } @page { size: 100mm 150mm; margin: 2.5mm; }":"@page { size: A4 portrait; margin: 10mm; }"]]]),children:[(0,r.jsxs)("label",{className:v().dynamic([["f02beb1531badd5c",["4x6"===h?`
                max-width: 100% !important;
                width: 100% !important;
                padding: 0 !important;
                border: none !important;
              `:`
                width: 105mm !important;
                max-width: 105mm !important;
                margin: 8mm auto 0 !important;
              `,"4x6"===h?".cut-hint { display: none !important; } @page { size: 100mm 150mm; margin: 2.5mm; }":"@page { size: A4 portrait; margin: 10mm; }"]]])+" font-bold text-gray-700 mb-0.5 flex items-center gap-1",children:[(0,r.jsx)(O.A,{className:"w-3 h-3 text-emerald-700"}),(0,r.jsx)("span",{className:v().dynamic([["f02beb1531badd5c",["4x6"===h?`
                max-width: 100% !important;
                width: 100% !important;
                padding: 0 !important;
                border: none !important;
              `:`
                width: 105mm !important;
                max-width: 105mm !important;
                margin: 8mm auto 0 !important;
              `,"4x6"===h?".cut-hint { display: none !important; } @page { size: 100mm 150mm; margin: 2.5mm; }":"@page { size: A4 portrait; margin: 10mm; }"]]]),children:"Tracking #"})]}),(0,r.jsx)("input",{type:"text",value:f,onChange:e=>N(e.target.value),placeholder:"Optional tracking ID",className:v().dynamic([["f02beb1531badd5c",["4x6"===h?`
                max-width: 100% !important;
                width: 100% !important;
                padding: 0 !important;
                border: none !important;
              `:`
                width: 105mm !important;
                max-width: 105mm !important;
                margin: 8mm auto 0 !important;
              `,"4x6"===h?".cut-hint { display: none !important; } @page { size: 100mm 150mm; margin: 2.5mm; }":"@page { size: A4 portrait; margin: 10mm; }"]]])+" w-full bg-white border border-gray-300 rounded px-2 py-1 text-xs font-semibold focus:outline-hidden focus:border-[#36135d]"})]}),(0,r.jsxs)("div",{className:v().dynamic([["f02beb1531badd5c",["4x6"===h?`
                max-width: 100% !important;
                width: 100% !important;
                padding: 0 !important;
                border: none !important;
              `:`
                width: 105mm !important;
                max-width: 105mm !important;
                margin: 8mm auto 0 !important;
              `,"4x6"===h?".cut-hint { display: none !important; } @page { size: 100mm 150mm; margin: 2.5mm; }":"@page { size: A4 portrait; margin: 10mm; }"]]]),children:[(0,r.jsxs)("label",{className:v().dynamic([["f02beb1531badd5c",["4x6"===h?`
                max-width: 100% !important;
                width: 100% !important;
                padding: 0 !important;
                border: none !important;
              `:`
                width: 105mm !important;
                max-width: 105mm !important;
                margin: 8mm auto 0 !important;
              `,"4x6"===h?".cut-hint { display: none !important; } @page { size: 100mm 150mm; margin: 2.5mm; }":"@page { size: A4 portrait; margin: 10mm; }"]]])+" font-bold text-gray-700 mb-0.5 flex items-center gap-1",children:[(0,r.jsx)(D.A,{className:"w-3 h-3 text-emerald-700"}),(0,r.jsx)("span",{className:v().dynamic([["f02beb1531badd5c",["4x6"===h?`
                max-width: 100% !important;
                width: 100% !important;
                padding: 0 !important;
                border: none !important;
              `:`
                width: 105mm !important;
                max-width: 105mm !important;
                margin: 8mm auto 0 !important;
              `,"4x6"===h?".cut-hint { display: none !important; } @page { size: 100mm 150mm; margin: 2.5mm; }":"@page { size: A4 portrait; margin: 10mm; }"]]]),children:"Delivery Note"})]}),(0,r.jsx)("input",{type:"text",value:k,onChange:e=>A(e.target.value),placeholder:"Landmark / instructions",className:v().dynamic([["f02beb1531badd5c",["4x6"===h?`
                max-width: 100% !important;
                width: 100% !important;
                padding: 0 !important;
                border: none !important;
              `:`
                width: 105mm !important;
                max-width: 105mm !important;
                margin: 8mm auto 0 !important;
              `,"4x6"===h?".cut-hint { display: none !important; } @page { size: 100mm 150mm; margin: 2.5mm; }":"@page { size: A4 portrait; margin: 10mm; }"]]])+" w-full bg-white border border-gray-300 rounded px-2 py-1 text-xs font-semibold focus:outline-hidden focus:border-[#36135d]"})]})]}),(0,r.jsxs)("div",{className:v().dynamic([["f02beb1531badd5c",["4x6"===h?`
                max-width: 100% !important;
                width: 100% !important;
                padding: 0 !important;
                border: none !important;
              `:`
                width: 105mm !important;
                max-width: 105mm !important;
                margin: 8mm auto 0 !important;
              `,"4x6"===h?".cut-hint { display: none !important; } @page { size: 100mm 150mm; margin: 2.5mm; }":"@page { size: A4 portrait; margin: 10mm; }"]]])+" grid grid-cols-1 sm:grid-cols-3 gap-2.5 pt-1 border-t border-emerald-200/60",children:[(0,r.jsxs)("div",{className:v().dynamic([["f02beb1531badd5c",["4x6"===h?`
                max-width: 100% !important;
                width: 100% !important;
                padding: 0 !important;
                border: none !important;
              `:`
                width: 105mm !important;
                max-width: 105mm !important;
                margin: 8mm auto 0 !important;
              `,"4x6"===h?".cut-hint { display: none !important; } @page { size: 100mm 150mm; margin: 2.5mm; }":"@page { size: A4 portrait; margin: 10mm; }"]]]),children:[(0,r.jsxs)("label",{className:v().dynamic([["f02beb1531badd5c",["4x6"===h?`
                max-width: 100% !important;
                width: 100% !important;
                padding: 0 !important;
                border: none !important;
              `:`
                width: 105mm !important;
                max-width: 105mm !important;
                margin: 8mm auto 0 !important;
              `,"4x6"===h?".cut-hint { display: none !important; } @page { size: 100mm 150mm; margin: 2.5mm; }":"@page { size: A4 portrait; margin: 10mm; }"]]])+" font-bold text-gray-700 mb-0.5 flex items-center gap-1",children:[(0,r.jsx)(T.A,{className:"w-3 h-3 text-emerald-700"}),(0,r.jsx)("span",{className:v().dynamic([["f02beb1531badd5c",["4x6"===h?`
                max-width: 100% !important;
                width: 100% !important;
                padding: 0 !important;
                border: none !important;
              `:`
                width: 105mm !important;
                max-width: 105mm !important;
                margin: 8mm auto 0 !important;
              `,"4x6"===h?".cut-hint { display: none !important; } @page { size: 100mm 150mm; margin: 2.5mm; }":"@page { size: A4 portrait; margin: 10mm; }"]]]),children:"From Store Name"})]}),(0,r.jsx)("input",{type:"text",value:E,onChange:e=>P(e.target.value),className:v().dynamic([["f02beb1531badd5c",["4x6"===h?`
                max-width: 100% !important;
                width: 100% !important;
                padding: 0 !important;
                border: none !important;
              `:`
                width: 105mm !important;
                max-width: 105mm !important;
                margin: 8mm auto 0 !important;
              `,"4x6"===h?".cut-hint { display: none !important; } @page { size: 100mm 150mm; margin: 2.5mm; }":"@page { size: A4 portrait; margin: 10mm; }"]]])+" w-full bg-white border border-gray-300 rounded px-2 py-1 text-xs font-semibold focus:outline-hidden focus:border-[#36135d]"})]}),(0,r.jsxs)("div",{className:v().dynamic([["f02beb1531badd5c",["4x6"===h?`
                max-width: 100% !important;
                width: 100% !important;
                padding: 0 !important;
                border: none !important;
              `:`
                width: 105mm !important;
                max-width: 105mm !important;
                margin: 8mm auto 0 !important;
              `,"4x6"===h?".cut-hint { display: none !important; } @page { size: 100mm 150mm; margin: 2.5mm; }":"@page { size: A4 portrait; margin: 10mm; }"]]]),children:[(0,r.jsxs)("label",{className:v().dynamic([["f02beb1531badd5c",["4x6"===h?`
                max-width: 100% !important;
                width: 100% !important;
                padding: 0 !important;
                border: none !important;
              `:`
                width: 105mm !important;
                max-width: 105mm !important;
                margin: 8mm auto 0 !important;
              `,"4x6"===h?".cut-hint { display: none !important; } @page { size: 100mm 150mm; margin: 2.5mm; }":"@page { size: A4 portrait; margin: 10mm; }"]]])+" font-bold text-gray-700 mb-0.5 flex items-center gap-1",children:[(0,r.jsx)(C.A,{className:"w-3 h-3 text-emerald-700"}),(0,r.jsx)("span",{className:v().dynamic([["f02beb1531badd5c",["4x6"===h?`
                max-width: 100% !important;
                width: 100% !important;
                padding: 0 !important;
                border: none !important;
              `:`
                width: 105mm !important;
                max-width: 105mm !important;
                margin: 8mm auto 0 !important;
              `,"4x6"===h?".cut-hint { display: none !important; } @page { size: 100mm 150mm; margin: 2.5mm; }":"@page { size: A4 portrait; margin: 10mm; }"]]]),children:"From Store Address"})]}),(0,r.jsx)("input",{type:"text",value:$,onChange:e=>L(e.target.value),className:v().dynamic([["f02beb1531badd5c",["4x6"===h?`
                max-width: 100% !important;
                width: 100% !important;
                padding: 0 !important;
                border: none !important;
              `:`
                width: 105mm !important;
                max-width: 105mm !important;
                margin: 8mm auto 0 !important;
              `,"4x6"===h?".cut-hint { display: none !important; } @page { size: 100mm 150mm; margin: 2.5mm; }":"@page { size: A4 portrait; margin: 10mm; }"]]])+" w-full bg-white border border-gray-300 rounded px-2 py-1 text-xs font-semibold focus:outline-hidden focus:border-[#36135d]"})]}),(0,r.jsxs)("div",{className:v().dynamic([["f02beb1531badd5c",["4x6"===h?`
                max-width: 100% !important;
                width: 100% !important;
                padding: 0 !important;
                border: none !important;
              `:`
                width: 105mm !important;
                max-width: 105mm !important;
                margin: 8mm auto 0 !important;
              `,"4x6"===h?".cut-hint { display: none !important; } @page { size: 100mm 150mm; margin: 2.5mm; }":"@page { size: A4 portrait; margin: 10mm; }"]]]),children:[(0,r.jsxs)("label",{className:v().dynamic([["f02beb1531badd5c",["4x6"===h?`
                max-width: 100% !important;
                width: 100% !important;
                padding: 0 !important;
                border: none !important;
              `:`
                width: 105mm !important;
                max-width: 105mm !important;
                margin: 8mm auto 0 !important;
              `,"4x6"===h?".cut-hint { display: none !important; } @page { size: 100mm 150mm; margin: 2.5mm; }":"@page { size: A4 portrait; margin: 10mm; }"]]])+" font-bold text-gray-700 mb-0.5 flex items-center gap-1",children:[(0,r.jsx)(R.A,{className:"w-3 h-3 text-emerald-700"}),(0,r.jsx)("span",{className:v().dynamic([["f02beb1531badd5c",["4x6"===h?`
                max-width: 100% !important;
                width: 100% !important;
                padding: 0 !important;
                border: none !important;
              `:`
                width: 105mm !important;
                max-width: 105mm !important;
                margin: 8mm auto 0 !important;
              `,"4x6"===h?".cut-hint { display: none !important; } @page { size: 100mm 150mm; margin: 2.5mm; }":"@page { size: A4 portrait; margin: 10mm; }"]]]),children:"From Contact #"})]}),(0,r.jsx)("input",{type:"text",value:I,onChange:e=>M(e.target.value),className:v().dynamic([["f02beb1531badd5c",["4x6"===h?`
                max-width: 100% !important;
                width: 100% !important;
                padding: 0 !important;
                border: none !important;
              `:`
                width: 105mm !important;
                max-width: 105mm !important;
                margin: 8mm auto 0 !important;
              `,"4x6"===h?".cut-hint { display: none !important; } @page { size: 100mm 150mm; margin: 2.5mm; }":"@page { size: A4 portrait; margin: 10mm; }"]]])+" w-full bg-white border border-gray-300 rounded px-2 py-1 text-xs font-semibold focus:outline-hidden focus:border-[#36135d]"})]})]})]}),(0,r.jsx)("div",{className:v().dynamic([["f02beb1531badd5c",["4x6"===h?`
                max-width: 100% !important;
                width: 100% !important;
                padding: 0 !important;
                border: none !important;
              `:`
                width: 105mm !important;
                max-width: 105mm !important;
                margin: 8mm auto 0 !important;
              `,"4x6"===h?".cut-hint { display: none !important; } @page { size: 100mm 150mm; margin: 2.5mm; }":"@page { size: A4 portrait; margin: 10mm; }"]]])+" flex-1 overflow-y-auto p-4 sm:p-6 bg-gray-200/70 printable-delivery-note-content",children:o?(0,r.jsxs)("div",{className:v().dynamic([["f02beb1531badd5c",["4x6"===h?`
                max-width: 100% !important;
                width: 100% !important;
                padding: 0 !important;
                border: none !important;
              `:`
                width: 105mm !important;
                max-width: 105mm !important;
                margin: 8mm auto 0 !important;
              `,"4x6"===h?".cut-hint { display: none !important; } @page { size: 100mm 150mm; margin: 2.5mm; }":"@page { size: A4 portrait; margin: 10mm; }"]]])+" p-16 flex flex-col items-center justify-center text-gray-400",children:[(0,r.jsx)(s.A,{className:"w-8 h-8 animate-spin text-[#36135d] mb-2"}),(0,r.jsx)("span",{className:v().dynamic([["f02beb1531badd5c",["4x6"===h?`
                max-width: 100% !important;
                width: 100% !important;
                padding: 0 !important;
                border: none !important;
              `:`
                width: 105mm !important;
                max-width: 105mm !important;
                margin: 8mm auto 0 !important;
              `,"4x6"===h?".cut-hint { display: none !important; } @page { size: 100mm 150mm; margin: 2.5mm; }":"@page { size: A4 portrait; margin: 10mm; }"]]])+" text-xs font-semibold",children:"Generating parcel delivery sticker..."})]}):c?(0,r.jsx)("div",{className:v().dynamic([["f02beb1531badd5c",["4x6"===h?`
                max-width: 100% !important;
                width: 100% !important;
                padding: 0 !important;
                border: none !important;
              `:`
                width: 105mm !important;
                max-width: 105mm !important;
                margin: 8mm auto 0 !important;
              `,"4x6"===h?".cut-hint { display: none !important; } @page { size: 100mm 150mm; margin: 2.5mm; }":"@page { size: A4 portrait; margin: 10mm; }"]]])+" bg-red-50 border border-red-200 text-red-700 p-4 rounded-xl text-xs font-semibold text-center",children:c}):n?(0,r.jsxs)("div",{className:v().dynamic([["f02beb1531badd5c",["4x6"===h?`
                max-width: 100% !important;
                width: 100% !important;
                padding: 0 !important;
                border: none !important;
              `:`
                width: 105mm !important;
                max-width: 105mm !important;
                margin: 8mm auto 0 !important;
              `,"4x6"===h?".cut-hint { display: none !important; } @page { size: 100mm 150mm; margin: 2.5mm; }":"@page { size: A4 portrait; margin: 10mm; }"]]])+" delivery-sticker-cut-frame max-w-[430px] mx-auto bg-white p-3.5 border border-dashed border-gray-400 rounded shadow-md text-black select-text",children:[(0,r.jsx)("div",{className:v().dynamic([["f02beb1531badd5c",["4x6"===h?`
                max-width: 100% !important;
                width: 100% !important;
                padding: 0 !important;
                border: none !important;
              `:`
                width: 105mm !important;
                max-width: 105mm !important;
                margin: 8mm auto 0 !important;
              `,"4x6"===h?".cut-hint { display: none !important; } @page { size: 100mm 150mm; margin: 2.5mm; }":"@page { size: A4 portrait; margin: 10mm; }"]]])+" cut-hint text-center text-[9px] font-bold tracking-widest uppercase text-gray-500 mb-2",children:"Parcel Delivery Sticker • Cut & Affix to Package"}),(0,r.jsxs)("div",{className:v().dynamic([["f02beb1531badd5c",["4x6"===h?`
                max-width: 100% !important;
                width: 100% !important;
                padding: 0 !important;
                border: none !important;
              `:`
                width: 105mm !important;
                max-width: 105mm !important;
                margin: 8mm auto 0 !important;
              `,"4x6"===h?".cut-hint { display: none !important; } @page { size: 100mm 150mm; margin: 2.5mm; }":"@page { size: A4 portrait; margin: 10mm; }"]]])+" border-2 border-black bg-white",children:[(0,r.jsxs)("div",{className:v().dynamic([["f02beb1531badd5c",["4x6"===h?`
                max-width: 100% !important;
                width: 100% !important;
                padding: 0 !important;
                border: none !important;
              `:`
                width: 105mm !important;
                max-width: 105mm !important;
                margin: 8mm auto 0 !important;
              `,"4x6"===h?".cut-hint { display: none !important; } @page { size: 100mm 150mm; margin: 2.5mm; }":"@page { size: A4 portrait; margin: 10mm; }"]]])+" flex items-center justify-between gap-3 px-3 py-2 border-b-2 border-black",children:[(0,r.jsx)("img",{src:"/thyaga/logo.png",alt:"Thyaga Mall",onError:e=>{e.target.src="/logo.png"},className:v().dynamic([["f02beb1531badd5c",["4x6"===h?`
                max-width: 100% !important;
                width: 100% !important;
                padding: 0 !important;
                border: none !important;
              `:`
                width: 105mm !important;
                max-width: 105mm !important;
                margin: 8mm auto 0 !important;
              `,"4x6"===h?".cut-hint { display: none !important; } @page { size: 100mm 150mm; margin: 2.5mm; }":"@page { size: A4 portrait; margin: 10mm; }"]]])+" h-7 w-auto object-contain"}),(0,r.jsxs)("div",{className:v().dynamic([["f02beb1531badd5c",["4x6"===h?`
                max-width: 100% !important;
                width: 100% !important;
                padding: 0 !important;
                border: none !important;
              `:`
                width: 105mm !important;
                max-width: 105mm !important;
                margin: 8mm auto 0 !important;
              `,"4x6"===h?".cut-hint { display: none !important; } @page { size: 100mm 150mm; margin: 2.5mm; }":"@page { size: A4 portrait; margin: 10mm; }"]]])+" text-right",children:[(0,r.jsx)("span",{className:v().dynamic([["f02beb1531badd5c",["4x6"===h?`
                max-width: 100% !important;
                width: 100% !important;
                padding: 0 !important;
                border: none !important;
              `:`
                width: 105mm !important;
                max-width: 105mm !important;
                margin: 8mm auto 0 !important;
              `,"4x6"===h?".cut-hint { display: none !important; } @page { size: 100mm 150mm; margin: 2.5mm; }":"@page { size: A4 portrait; margin: 10mm; }"]]])+" inline-block bg-black text-white text-[9px] font-extrabold tracking-widest uppercase px-2 py-0.5",children:"DELIVERY NOTE"}),(0,r.jsxs)("div",{className:v().dynamic([["f02beb1531badd5c",["4x6"===h?`
                max-width: 100% !important;
                width: 100% !important;
                padding: 0 !important;
                border: none !important;
              `:`
                width: 105mm !important;
                max-width: 105mm !important;
                margin: 8mm auto 0 !important;
              `,"4x6"===h?".cut-hint { display: none !important; } @page { size: 100mm 150mm; margin: 2.5mm; }":"@page { size: A4 portrait; margin: 10mm; }"]]])+" font-mono text-[10px] font-bold mt-0.5",children:["DATE: ",g||n.dispatch_date]})]})]}),(0,r.jsxs)("div",{className:v().dynamic([["f02beb1531badd5c",["4x6"===h?`
                max-width: 100% !important;
                width: 100% !important;
                padding: 0 !important;
                border: none !important;
              `:`
                width: 105mm !important;
                max-width: 105mm !important;
                margin: 8mm auto 0 !important;
              `,"4x6"===h?".cut-hint { display: none !important; } @page { size: 100mm 150mm; margin: 2.5mm; }":"@page { size: A4 portrait; margin: 10mm; }"]]])+" px-3 py-2 border-b-2 border-black bg-gray-50 flex items-center justify-between gap-2",children:[(0,r.jsxs)("div",{className:v().dynamic([["f02beb1531badd5c",["4x6"===h?`
                max-width: 100% !important;
                width: 100% !important;
                padding: 0 !important;
                border: none !important;
              `:`
                width: 105mm !important;
                max-width: 105mm !important;
                margin: 8mm auto 0 !important;
              `,"4x6"===h?".cut-hint { display: none !important; } @page { size: 100mm 150mm; margin: 2.5mm; }":"@page { size: A4 portrait; margin: 10mm; }"]]]),children:[(0,r.jsx)("div",{className:v().dynamic([["f02beb1531badd5c",["4x6"===h?`
                max-width: 100% !important;
                width: 100% !important;
                padding: 0 !important;
                border: none !important;
              `:`
                width: 105mm !important;
                max-width: 105mm !important;
                margin: 8mm auto 0 !important;
              `,"4x6"===h?".cut-hint { display: none !important; } @page { size: 100mm 150mm; margin: 2.5mm; }":"@page { size: A4 portrait; margin: 10mm; }"]]])+" text-[9px] font-extrabold uppercase tracking-wider text-gray-600",children:"Order Number"}),(0,r.jsx)("div",{className:v().dynamic([["f02beb1531badd5c",["4x6"===h?`
                max-width: 100% !important;
                width: 100% !important;
                padding: 0 !important;
                border: none !important;
              `:`
                width: 105mm !important;
                max-width: 105mm !important;
                margin: 8mm auto 0 !important;
              `,"4x6"===h?".cut-hint { display: none !important; } @page { size: 100mm 150mm; margin: 2.5mm; }":"@page { size: A4 portrait; margin: 10mm; }"]]])+" font-mono text-base font-black tracking-tight text-black",children:n.order_number})]}),(0,r.jsxs)("div",{className:v().dynamic([["f02beb1531badd5c",["4x6"===h?`
                max-width: 100% !important;
                width: 100% !important;
                padding: 0 !important;
                border: none !important;
              `:`
                width: 105mm !important;
                max-width: 105mm !important;
                margin: 8mm auto 0 !important;
              `,"4x6"===h?".cut-hint { display: none !important; } @page { size: 100mm 150mm; margin: 2.5mm; }":"@page { size: A4 portrait; margin: 10mm; }"]]])+" text-right font-mono text-[10px] font-bold",children:[(0,r.jsx)("div",{className:v().dynamic([["f02beb1531badd5c",["4x6"===h?`
                max-width: 100% !important;
                width: 100% !important;
                padding: 0 !important;
                border: none !important;
              `:`
                width: 105mm !important;
                max-width: 105mm !important;
                margin: 8mm auto 0 !important;
              `,"4x6"===h?".cut-hint { display: none !important; } @page { size: 100mm 150mm; margin: 2.5mm; }":"@page { size: A4 portrait; margin: 10mm; }"]]]),children:n.delivery_note_number}),(0,r.jsxs)("div",{className:v().dynamic([["f02beb1531badd5c",["4x6"===h?`
                max-width: 100% !important;
                width: 100% !important;
                padding: 0 !important;
                border: none !important;
              `:`
                width: 105mm !important;
                max-width: 105mm !important;
                margin: 8mm auto 0 !important;
              `,"4x6"===h?".cut-hint { display: none !important; } @page { size: 100mm 150mm; margin: 2.5mm; }":"@page { size: A4 portrait; margin: 10mm; }"]]]),children:[n.total_quantity," ",1===n.total_quantity?"ITEM":"ITEMS"]})]})]}),(w.trim()||f.trim())&&(0,r.jsxs)("div",{className:v().dynamic([["f02beb1531badd5c",["4x6"===h?`
                max-width: 100% !important;
                width: 100% !important;
                padding: 0 !important;
                border: none !important;
              `:`
                width: 105mm !important;
                max-width: 105mm !important;
                margin: 8mm auto 0 !important;
              `,"4x6"===h?".cut-hint { display: none !important; } @page { size: 100mm 150mm; margin: 2.5mm; }":"@page { size: A4 portrait; margin: 10mm; }"]]])+" px-3 py-1.5 border-b border-black flex items-center justify-between font-mono text-[10px] font-bold uppercase",children:[(0,r.jsx)("span",{className:v().dynamic([["f02beb1531badd5c",["4x6"===h?`
                max-width: 100% !important;
                width: 100% !important;
                padding: 0 !important;
                border: none !important;
              `:`
                width: 105mm !important;
                max-width: 105mm !important;
                margin: 8mm auto 0 !important;
              `,"4x6"===h?".cut-hint { display: none !important; } @page { size: 100mm 150mm; margin: 2.5mm; }":"@page { size: A4 portrait; margin: 10mm; }"]]]),children:w.trim()?`COURIER: ${w}`:"DISPATCH PARCEL"}),f.trim()&&(0,r.jsxs)("span",{className:v().dynamic([["f02beb1531badd5c",["4x6"===h?`
                max-width: 100% !important;
                width: 100% !important;
                padding: 0 !important;
                border: none !important;
              `:`
                width: 105mm !important;
                max-width: 105mm !important;
                margin: 8mm auto 0 !important;
              `,"4x6"===h?".cut-hint { display: none !important; } @page { size: 100mm 150mm; margin: 2.5mm; }":"@page { size: A4 portrait; margin: 10mm; }"]]]),children:["TRK: ",f]})]}),(0,r.jsxs)("div",{className:v().dynamic([["f02beb1531badd5c",["4x6"===h?`
                max-width: 100% !important;
                width: 100% !important;
                padding: 0 !important;
                border: none !important;
              `:`
                width: 105mm !important;
                max-width: 105mm !important;
                margin: 8mm auto 0 !important;
              `,"4x6"===h?".cut-hint { display: none !important; } @page { size: 100mm 150mm; margin: 2.5mm; }":"@page { size: A4 portrait; margin: 10mm; }"]]])+" px-3 py-3 border-b-2 border-black",children:[(0,r.jsx)("div",{className:v().dynamic([["f02beb1531badd5c",["4x6"===h?`
                max-width: 100% !important;
                width: 100% !important;
                padding: 0 !important;
                border: none !important;
              `:`
                width: 105mm !important;
                max-width: 105mm !important;
                margin: 8mm auto 0 !important;
              `,"4x6"===h?".cut-hint { display: none !important; } @page { size: 100mm 150mm; margin: 2.5mm; }":"@page { size: A4 portrait; margin: 10mm; }"]]])+" inline-block text-[9px] font-black uppercase tracking-widest border-b border-black pb-0.5 mb-1.5",children:"Deliver To (Customer Shipping Details)"}),(0,r.jsx)("div",{className:v().dynamic([["f02beb1531badd5c",["4x6"===h?`
                max-width: 100% !important;
                width: 100% !important;
                padding: 0 !important;
                border: none !important;
              `:`
                width: 105mm !important;
                max-width: 105mm !important;
                margin: 8mm auto 0 !important;
              `,"4x6"===h?".cut-hint { display: none !important; } @page { size: 100mm 150mm; margin: 2.5mm; }":"@page { size: A4 portrait; margin: 10mm; }"]]])+" text-[15px] font-black leading-tight text-black mb-1",children:n.recipient.name}),(0,r.jsx)("div",{className:v().dynamic([["f02beb1531badd5c",["4x6"===h?`
                max-width: 100% !important;
                width: 100% !important;
                padding: 0 !important;
                border: none !important;
              `:`
                width: 105mm !important;
                max-width: 105mm !important;
                margin: 8mm auto 0 !important;
              `,"4x6"===h?".cut-hint { display: none !important; } @page { size: 100mm 150mm; margin: 2.5mm; }":"@page { size: A4 portrait; margin: 10mm; }"]]])+" text-xs font-semibold leading-snug text-gray-900",children:n.recipient.address}),(0,r.jsxs)("div",{className:v().dynamic([["f02beb1531badd5c",["4x6"===h?`
                max-width: 100% !important;
                width: 100% !important;
                padding: 0 !important;
                border: none !important;
              `:`
                width: 105mm !important;
                max-width: 105mm !important;
                margin: 8mm auto 0 !important;
              `,"4x6"===h?".cut-hint { display: none !important; } @page { size: 100mm 150mm; margin: 2.5mm; }":"@page { size: A4 portrait; margin: 10mm; }"]]])+" text-xs font-extrabold uppercase mt-0.5",children:[n.recipient.city,n.recipient.postal_code?` - ${n.recipient.postal_code}`:""]}),(0,r.jsxs)("div",{className:v().dynamic([["f02beb1531badd5c",["4x6"===h?`
                max-width: 100% !important;
                width: 100% !important;
                padding: 0 !important;
                border: none !important;
              `:`
                width: 105mm !important;
                max-width: 105mm !important;
                margin: 8mm auto 0 !important;
              `,"4x6"===h?".cut-hint { display: none !important; } @page { size: 100mm 150mm; margin: 2.5mm; }":"@page { size: A4 portrait; margin: 10mm; }"]]])+" mt-2 inline-block border border-black bg-gray-50 px-2 py-0.5 font-mono text-xs font-black tracking-wide",children:["TEL: ",n.recipient.phone]}),k.trim()&&(0,r.jsxs)("div",{className:v().dynamic([["f02beb1531badd5c",["4x6"===h?`
                max-width: 100% !important;
                width: 100% !important;
                padding: 0 !important;
                border: none !important;
              `:`
                width: 105mm !important;
                max-width: 105mm !important;
                margin: 8mm auto 0 !important;
              `,"4x6"===h?".cut-hint { display: none !important; } @page { size: 100mm 150mm; margin: 2.5mm; }":"@page { size: A4 portrait; margin: 10mm; }"]]])+" mt-2 pt-1.5 border-t border-dashed border-gray-400 text-[10.5px]",children:[(0,r.jsx)("strong",{className:v().dynamic([["f02beb1531badd5c",["4x6"===h?`
                max-width: 100% !important;
                width: 100% !important;
                padding: 0 !important;
                border: none !important;
              `:`
                width: 105mm !important;
                max-width: 105mm !important;
                margin: 8mm auto 0 !important;
              `,"4x6"===h?".cut-hint { display: none !important; } @page { size: 100mm 150mm; margin: 2.5mm; }":"@page { size: A4 portrait; margin: 10mm; }"]]]),children:"Note:"})," ",k]})]}),(0,r.jsx)("div",{className:v().dynamic([["f02beb1531badd5c",["4x6"===h?`
                max-width: 100% !important;
                width: 100% !important;
                padding: 0 !important;
                border: none !important;
              `:`
                width: 105mm !important;
                max-width: 105mm !important;
                margin: 8mm auto 0 !important;
              `,"4x6"===h?".cut-hint { display: none !important; } @page { size: 100mm 150mm; margin: 2.5mm; }":"@page { size: A4 portrait; margin: 10mm; }"]]])+" "+`px-3 py-2 border-b-2 border-black font-mono text-xs font-black uppercase flex items-center justify-between ${n.totals.is_paid?"bg-gray-100 text-black":"bg-black text-white"}`,children:n.totals.is_paid?(0,r.jsxs)(r.Fragment,{children:[(0,r.jsx)("span",{className:v().dynamic([["f02beb1531badd5c",["4x6"===h?`
                max-width: 100% !important;
                width: 100% !important;
                padding: 0 !important;
                border: none !important;
              `:`
                width: 105mm !important;
                max-width: 105mm !important;
                margin: 8mm auto 0 !important;
              `,"4x6"===h?".cut-hint { display: none !important; } @page { size: 100mm 150mm; margin: 2.5mm; }":"@page { size: A4 portrait; margin: 10mm; }"]]]),children:"PREPAID ORDER"}),(0,r.jsx)("span",{className:v().dynamic([["f02beb1531badd5c",["4x6"===h?`
                max-width: 100% !important;
                width: 100% !important;
                padding: 0 !important;
                border: none !important;
              `:`
                width: 105mm !important;
                max-width: 105mm !important;
                margin: 8mm auto 0 !important;
              `,"4x6"===h?".cut-hint { display: none !important; } @page { size: 100mm 150mm; margin: 2.5mm; }":"@page { size: A4 portrait; margin: 10mm; }"]]]),children:"DO NOT COLLECT CASH"})]}):(0,r.jsxs)(r.Fragment,{children:[(0,r.jsx)("span",{className:v().dynamic([["f02beb1531badd5c",["4x6"===h?`
                max-width: 100% !important;
                width: 100% !important;
                padding: 0 !important;
                border: none !important;
              `:`
                width: 105mm !important;
                max-width: 105mm !important;
                margin: 8mm auto 0 !important;
              `,"4x6"===h?".cut-hint { display: none !important; } @page { size: 100mm 150mm; margin: 2.5mm; }":"@page { size: A4 portrait; margin: 10mm; }"]]]),children:"COD • COLLECT CASH"}),(0,r.jsxs)("span",{className:v().dynamic([["f02beb1531badd5c",["4x6"===h?`
                max-width: 100% !important;
                width: 100% !important;
                padding: 0 !important;
                border: none !important;
              `:`
                width: 105mm !important;
                max-width: 105mm !important;
                margin: 8mm auto 0 !important;
              `,"4x6"===h?".cut-hint { display: none !important; } @page { size: 100mm 150mm; margin: 2.5mm; }":"@page { size: A4 portrait; margin: 10mm; }"]]]),children:["RS. ",Number(n.totals.amount_to_collect).toFixed(2)]})]})}),(0,r.jsxs)("div",{className:v().dynamic([["f02beb1531badd5c",["4x6"===h?`
                max-width: 100% !important;
                width: 100% !important;
                padding: 0 !important;
                border: none !important;
              `:`
                width: 105mm !important;
                max-width: 105mm !important;
                margin: 8mm auto 0 !important;
              `,"4x6"===h?".cut-hint { display: none !important; } @page { size: 100mm 150mm; margin: 2.5mm; }":"@page { size: A4 portrait; margin: 10mm; }"]]])+" px-3 py-2 border-b-2 border-black text-[11px]",children:[(0,r.jsxs)("div",{className:v().dynamic([["f02beb1531badd5c",["4x6"===h?`
                max-width: 100% !important;
                width: 100% !important;
                padding: 0 !important;
                border: none !important;
              `:`
                width: 105mm !important;
                max-width: 105mm !important;
                margin: 8mm auto 0 !important;
              `,"4x6"===h?".cut-hint { display: none !important; } @page { size: 100mm 150mm; margin: 2.5mm; }":"@page { size: A4 portrait; margin: 10mm; }"]]])+" flex justify-between text-[9px] font-extrabold uppercase tracking-wider text-gray-600 mb-1",children:[(0,r.jsx)("span",{className:v().dynamic([["f02beb1531badd5c",["4x6"===h?`
                max-width: 100% !important;
                width: 100% !important;
                padding: 0 !important;
                border: none !important;
              `:`
                width: 105mm !important;
                max-width: 105mm !important;
                margin: 8mm auto 0 !important;
              `,"4x6"===h?".cut-hint { display: none !important; } @page { size: 100mm 150mm; margin: 2.5mm; }":"@page { size: A4 portrait; margin: 10mm; }"]]]),children:"Parcel Contents"}),(0,r.jsxs)("span",{className:v().dynamic([["f02beb1531badd5c",["4x6"===h?`
                max-width: 100% !important;
                width: 100% !important;
                padding: 0 !important;
                border: none !important;
              `:`
                width: 105mm !important;
                max-width: 105mm !important;
                margin: 8mm auto 0 !important;
              `,"4x6"===h?".cut-hint { display: none !important; } @page { size: 100mm 150mm; margin: 2.5mm; }":"@page { size: A4 portrait; margin: 10mm; }"]]]),children:["Total: Rs. ",Number(n.totals.total).toFixed(2)]})]}),(0,r.jsx)("ul",{className:v().dynamic([["f02beb1531badd5c",["4x6"===h?`
                max-width: 100% !important;
                width: 100% !important;
                padding: 0 !important;
                border: none !important;
              `:`
                width: 105mm !important;
                max-width: 105mm !important;
                margin: 8mm auto 0 !important;
              `,"4x6"===h?".cut-hint { display: none !important; } @page { size: 100mm 150mm; margin: 2.5mm; }":"@page { size: A4 portrait; margin: 10mm; }"]]])+" font-mono text-[10px] space-y-0.5",children:n.items.map((e,t)=>(0,r.jsxs)("li",{className:v().dynamic([["f02beb1531badd5c",["4x6"===h?`
                max-width: 100% !important;
                width: 100% !important;
                padding: 0 !important;
                border: none !important;
              `:`
                width: 105mm !important;
                max-width: 105mm !important;
                margin: 8mm auto 0 !important;
              `,"4x6"===h?".cut-hint { display: none !important; } @page { size: 100mm 150mm; margin: 2.5mm; }":"@page { size: A4 portrait; margin: 10mm; }"]]]),children:[e.quantity,"x ",e.product_name,e.sku?` [${e.sku}]`:""]},e.id||t))})]}),(0,r.jsxs)("div",{className:v().dynamic([["f02beb1531badd5c",["4x6"===h?`
                max-width: 100% !important;
                width: 100% !important;
                padding: 0 !important;
                border: none !important;
              `:`
                width: 105mm !important;
                max-width: 105mm !important;
                margin: 8mm auto 0 !important;
              `,"4x6"===h?".cut-hint { display: none !important; } @page { size: 100mm 150mm; margin: 2.5mm; }":"@page { size: A4 portrait; margin: 10mm; }"]]])+" px-3 py-2 border-b border-black bg-gray-50 text-[10.5px] leading-snug",children:[(0,r.jsx)("div",{className:v().dynamic([["f02beb1531badd5c",["4x6"===h?`
                max-width: 100% !important;
                width: 100% !important;
                padding: 0 !important;
                border: none !important;
              `:`
                width: 105mm !important;
                max-width: 105mm !important;
                margin: 8mm auto 0 !important;
              `,"4x6"===h?".cut-hint { display: none !important; } @page { size: 100mm 150mm; margin: 2.5mm; }":"@page { size: A4 portrait; margin: 10mm; }"]]])+" inline-block text-[9px] font-black uppercase tracking-widest border-b border-black pb-0.5 mb-1",children:"From (Store Return Address)"}),(0,r.jsx)("div",{className:v().dynamic([["f02beb1531badd5c",["4x6"===h?`
                max-width: 100% !important;
                width: 100% !important;
                padding: 0 !important;
                border: none !important;
              `:`
                width: 105mm !important;
                max-width: 105mm !important;
                margin: 8mm auto 0 !important;
              `,"4x6"===h?".cut-hint { display: none !important; } @page { size: 100mm 150mm; margin: 2.5mm; }":"@page { size: A4 portrait; margin: 10mm; }"]]])+" font-extrabold uppercase",children:E}),(0,r.jsx)("div",{className:v().dynamic([["f02beb1531badd5c",["4x6"===h?`
                max-width: 100% !important;
                width: 100% !important;
                padding: 0 !important;
                border: none !important;
              `:`
                width: 105mm !important;
                max-width: 105mm !important;
                margin: 8mm auto 0 !important;
              `,"4x6"===h?".cut-hint { display: none !important; } @page { size: 100mm 150mm; margin: 2.5mm; }":"@page { size: A4 portrait; margin: 10mm; }"]]]),children:$}),(0,r.jsxs)("div",{className:v().dynamic([["f02beb1531badd5c",["4x6"===h?`
                max-width: 100% !important;
                width: 100% !important;
                padding: 0 !important;
                border: none !important;
              `:`
                width: 105mm !important;
                max-width: 105mm !important;
                margin: 8mm auto 0 !important;
              `,"4x6"===h?".cut-hint { display: none !important; } @page { size: 100mm 150mm; margin: 2.5mm; }":"@page { size: A4 portrait; margin: 10mm; }"]]]),children:[(0,r.jsx)("strong",{className:v().dynamic([["f02beb1531badd5c",["4x6"===h?`
                max-width: 100% !important;
                width: 100% !important;
                padding: 0 !important;
                border: none !important;
              `:`
                width: 105mm !important;
                max-width: 105mm !important;
                margin: 8mm auto 0 !important;
              `,"4x6"===h?".cut-hint { display: none !important; } @page { size: 100mm 150mm; margin: 2.5mm; }":"@page { size: A4 portrait; margin: 10mm; }"]]]),children:"Contact:"})," ",I]})]}),(0,r.jsxs)("div",{className:v().dynamic([["f02beb1531badd5c",["4x6"===h?`
                max-width: 100% !important;
                width: 100% !important;
                padding: 0 !important;
                border: none !important;
              `:`
                width: 105mm !important;
                max-width: 105mm !important;
                margin: 8mm auto 0 !important;
              `,"4x6"===h?".cut-hint { display: none !important; } @page { size: 100mm 150mm; margin: 2.5mm; }":"@page { size: A4 portrait; margin: 10mm; }"]]])+" px-3 py-1.5 flex justify-between items-center font-mono text-[9px] font-bold",children:[(0,r.jsx)("span",{className:v().dynamic([["f02beb1531badd5c",["4x6"===h?`
                max-width: 100% !important;
                width: 100% !important;
                padding: 0 !important;
                border: none !important;
              `:`
                width: 105mm !important;
                max-width: 105mm !important;
                margin: 8mm auto 0 !important;
              `,"4x6"===h?".cut-hint { display: none !important; } @page { size: 100mm 150mm; margin: 2.5mm; }":"@page { size: A4 portrait; margin: 10mm; }"]]]),children:"HANDLE WITH CARE"}),(0,r.jsx)("span",{className:v().dynamic([["f02beb1531badd5c",["4x6"===h?`
                max-width: 100% !important;
                width: 100% !important;
                padding: 0 !important;
                border: none !important;
              `:`
                width: 105mm !important;
                max-width: 105mm !important;
                margin: 8mm auto 0 !important;
              `,"4x6"===h?".cut-hint { display: none !important; } @page { size: 100mm 150mm; margin: 2.5mm; }":"@page { size: A4 portrait; margin: 10mm; }"]]]),children:"RCV SIGN: __________________"})]})]})]}):null})]}),(0,r.jsx)(v(),{id:"f02beb1531badd5c",dynamic:["4x6"===h?`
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
        }`})]})}let P=[{value:"pending",label:"Pending",accentClass:"accent-amber-600 focus:ring-amber-500",headerClass:"text-amber-700"},{value:"processing",label:"Processing",accentClass:"accent-purple-700 focus:ring-purple-600",headerClass:"text-purple-700"},{value:"shipped",label:"Shipped",accentClass:"accent-blue-600 focus:ring-blue-500",headerClass:"text-blue-700"},{value:"delivered",label:"Delivered",accentClass:"accent-emerald-600 focus:ring-emerald-500",headerClass:"text-emerald-700"},{value:"cancelled",label:"Cancelled",accentClass:"accent-red-600 focus:ring-red-500",headerClass:"text-red-700"}];function $(e){return!!e?.voucher_redemption_id&&e?.voucher_hold?.status!=="released"}function L(e){let t=new Map,a=e?.merchant_dispatches??[];return e?.items?.forEach(e=>{let r=e.product?.merchant,i=r?.id??null,n=null!==i?String(i):"direct",m=e.product?.cost_price,d=null!=m&&""!==m?Number(m):null,s=null===d||Number.isNaN(d)?null:d,o=null!==s?s*e.quantity:null,l=t.get(n);if(!l){let e=a.find(e=>(e.merchant_id??null)===i)??null;l={key:n,id:i,name:r?.name??"Thyaga In-House / Direct",code:r?.code??null,email:r?.email??"",items:[],itemSummary:[],totalUnits:0,costTotal:0,hasAllCosts:!0,dispatch:e},t.set(n,l)}l.items.push({productName:e.product_name,quantity:e.quantity,sku:e.product?.sku??null,unitCost:s,lineCostTotal:o}),l.itemSummary.push(`${e.product_name} \xd7${e.quantity}`),l.totalUnits+=e.quantity,null===o?l.hasAllCosts=!1:l.costTotal+=o}),Array.from(t.values())}function I(){let e,[t,a]=(0,i.useState)([]),[u,j]=(0,i.useState)({current_page:1,last_page:1,total:0}),[N,v]=(0,i.useState)(""),[k,_]=(0,i.useState)(""),[A,z]=(0,i.useState)(""),[S,C]=(0,i.useState)(!0),[R,O]=(0,i.useState)(null),[D,T]=(0,i.useState)(null),[I,U]=(0,i.useState)(null),[H,Y]=(0,i.useState)(null),[q,V]=(0,i.useState)(!1),[G,W]=(0,i.useState)(!1),[K,B]=(0,i.useState)(!1),[J,Q]=(0,i.useState)({}),[X,Z]=(0,i.useState)([]),[ee,et]=(0,i.useState)("processing"),[ea,er]=(0,i.useState)(!1),[ei,en]=(0,i.useState)(!1),[em,ed]=(0,i.useState)(null),[es,eo]=(0,i.useState)(!1),[el,ep]=(0,i.useState)(!0),[ec,ex]=(0,i.useState)(!1),[eh,eb]=(0,i.useState)(!1),[eg,eu]=(0,i.useState)(""),[ey,ew]=(0,i.useState)(null),[ej,ef]=(0,i.useState)(null),[eN,ev]=(0,i.useState)(!1),[ek,e_]=(0,i.useState)([]),[eA,ez]=(0,i.useState)({}),[eS,eC]=(0,i.useState)(!1),[eR,eE]=(0,i.useState)(null),[eO,eD]=(0,i.useState)(null),[eT,eF]=(0,i.useState)(null),[eP,e$]=(0,i.useState)(null),eL=L(R),eI=e=>{eE(null),eD(null);let t=L(e);e_(t.filter(e=>!e.dispatch).map(e=>e.key));let a={};t.forEach(e=>{a[e.key]=e.dispatch?.recipient_email||e.email||""}),ez(a)},eM=e=>{ed(e),ep($(e))},eU=e=>{a(t=>t.map(t=>t.id===e.id?e:t)),O(t=>t&&t.id===e.id?e:t),T(t=>t&&t.id===e.id?e:t)},eH=e=>{O(null),T(e),eI(e)},eY=e=>{eD(null),e_(t=>t.includes(e)?t.filter(t=>t!==e):[...t,e])},eq=async e=>{if(!e||0===ek.length)return;let t=localStorage.getItem("thyaga_admin_token")||"";if(!t)return;let r=L(e).find(e=>ek.includes(e.key)&&!(eA[e.key]||e.email||"").trim());if(r)return void eD(`Please enter a valid email address for ${r.name}.`);let i={};ek.forEach(e=>{let t=(eA[e]||"").trim();t&&(i[e]=t)}),eC(!0),eD(null),eE(null);try{let r=await y.F.sendAdminOrderToMerchants(t,e.id,{merchant_keys:ek,emails:i});if(r.success){let t=r.data.merchant_dispatches;O(a=>a&&a.id===e.id?{...a,merchant_dispatches:t}:a),T(a=>a&&a.id===e.id?{...a,merchant_dispatches:t}:a),a(a=>a.map(a=>a.id===e.id?{...a,merchant_dispatches:t}:a)),e_([]),eE(r.message),eG(r.message)}}catch(t){let e=t instanceof Error?t.message:"Failed to send order to selected merchants.";eD(e)}finally{eC(!1)}},eV=async(e=1,t=A)=>{let r=localStorage.getItem("thyaga_admin_token")||"";if(r){C(!0);try{let i=await y.F.getAdminOrders(r,{page:e,status:N||void 0,payment_status:k||void 0,search:t||void 0});i.success&&(a(i.data),j(i.pagination),Z([]))}catch{}finally{C(!1)}}};(0,i.useEffect)(()=>{let e=localStorage.getItem("thyaga_admin_token");if(!e)return;let t=localStorage.getItem("thyaga_admin_user");if(t)try{let e=JSON.parse(t);en(e?.role==="super_admin")}catch{}let a=!1;return y.F.getAdminMe(e).then(e=>{!a&&e.success&&e.admin&&en("super_admin"===e.admin.role)}).catch(()=>{}),()=>{a=!0}},[]),(0,i.useEffect)(()=>{let e=new URLSearchParams(window.location.search).get("search");if(e&&!A){z(e),eV(1,e),window.history.replaceState(null,"",window.location.pathname);return}eV(1)},[N,k]);let eG=e=>{e$(null),eF(e),setTimeout(()=>eF(null),3e3)},eW=async e=>{if(!R)return;if("cancelled"===e&&$(R))return void ef(R);let t=localStorage.getItem("thyaga_admin_token")||"";if(t){W(!0);try{let r=await y.F.updateAdminOrderStatus(t,R.id,e);r.success&&(O(e=>e?{...e,order_status:r.data.order_status}:r.data),a(e=>e.map(e=>e.id===R.id?{...e,order_status:r.data.order_status}:e)),eG(`Order #${R.order_number} status changed to ${e.toUpperCase()}`),N&&N!==e&&eV(u.current_page))}catch{e$("Could not update order status. Please try again.")}finally{W(!1)}}},eK=async e=>{if(!R||R.payment_status===e)return;let t=localStorage.getItem("thyaga_admin_token")||"";if(t){B(!0);try{let a=await y.F.updateAdminOrderStatus(t,R.id,void 0,{payment_status:e});if(a.success){eU(a.data);let e=(0,w.K)(a.data.payment_status).label;eG(`Order #${R.order_number} marked as ${e}`),k&&k!==a.data.payment_status&&eV(u.current_page)}}catch{e$("Could not update payment status. Please try again.")}finally{B(!1)}}},eB=async(e,t)=>{if(e.order_status===t||J[e.id])return;if("cancelled"===t&&$(e))return void ef(e);let r=localStorage.getItem("thyaga_admin_token")||"";if(!r)return;let i=e.order_status;Q(t=>({...t,[e.id]:!0})),a(a=>a.map(a=>a.id===e.id?{...a,order_status:t}:a)),R?.id===e.id&&O(e=>e?{...e,order_status:t}:null);try{let i=await y.F.updateAdminOrderStatus(r,e.id,t);if(i.success){let t=i.data.order_status;a(a=>a.map(a=>a.id===e.id?{...a,order_status:t}:a)),R?.id===e.id&&O(e=>e?{...e,order_status:t}:null),eG(`Order #${e.order_number} updated to ${t.toUpperCase()}`),N&&N!==t&&eV(u.current_page)}else throw Error("Failed to update status")}catch{a(t=>t.map(t=>t.id===e.id?{...t,order_status:i}:t)),R?.id===e.id&&O(e=>e?{...e,order_status:i}:null),e$(`Could not update Order #${e.order_number} status.`)}finally{Q(t=>{let a={...t};return delete a[e.id],a})}},eJ=t.length>0&&t.every(e=>X.includes(e.id)),eQ=async()=>{if(0===X.length||ea)return;let e=localStorage.getItem("thyaga_admin_token")||"";if(e){er(!0),e$(null);try{let t=await y.F.bulkUpdateAdminOrderStatus(e,X,ee);if(t.success){let e=new Set(t.data.order_ids),r=t.data.order_status;a(t=>t.map(t=>e.has(t.id)?{...t,order_status:r}:t)),R&&e.has(R.id)&&O(e=>e?{...e,order_status:r}:null),Z([]),eG(t.message),N&&N!==r&&eV(u.current_page)}else e$("Could not apply bulk status update. Please try again.")}catch(e){e$(e instanceof Error?e.message:"Could not apply bulk status update. Please try again.")}finally{er(!1)}}},eX=async e=>{if(ec)return;let t=localStorage.getItem("thyaga_admin_token")||"";if(t){ex(!0),ew(null),e$(null);try{let a=await y.F.reverseAdminOrderVoucher(t,e.id,eg.trim()||void 0);a.success?(eU(a.data),eb(!1),eu(""),eG(a.message)):ew(a.message||"Could not reverse voucher redemption.")}catch(e){ew(e instanceof Error?e.message:"Failed to reverse Thyāga voucher.")}finally{ex(!1)}}},eZ=async e=>{if(!ej||eN)return;let t=localStorage.getItem("thyaga_admin_token")||"";if(t){ev(!0),e$(null);try{let a=await y.F.updateAdminOrderStatus(t,ej.id,"cancelled",{reverse_voucher:e});a.success?(eU(a.data),ef(null),eG(a.message),N&&"cancelled"!==N&&eV(u.current_page)):e$(a.message||"Could not cancel order.")}catch(e){e$(e instanceof Error?e.message:"Could not cancel order."),ef(null)}finally{ev(!1)}}},e0=async()=>{if(!em||es||!ei)return;let e=localStorage.getItem("thyaga_admin_token")||"";if(!e)return;eo(!0),e$(null);let r=em.id,i=t.length-1,n=$(em)&&el;try{let t=await y.F.deleteAdminOrder(e,r,{reverse_voucher:n});t.success?(a(e=>e.filter(e=>e.id!==r)),Z(e=>e.filter(e=>e!==r)),j(e=>({...e,total:Math.max(0,e.total-1)})),R?.id===r&&O(null),D?.id===r&&T(null),ed(null),eG(t.message),0===i&&u.current_page>1&&eV(u.current_page-1)):e$("Could not delete the order. Please try again.")}catch(e){e$(e instanceof Error?e.message:"Failed to delete the order.")}finally{eo(!1)}};return(0,r.jsxs)("div",{className:"space-y-6",children:[(0,r.jsxs)("div",{className:`space-y-6 ${H||I?"print:hidden":""}`,children:[(0,r.jsxs)("div",{className:"bg-white rounded-2xl border border-gray-200/80 p-6 shadow-xs flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4",children:[(0,r.jsxs)("div",{children:[(0,r.jsx)("h1",{className:"text-xl sm:text-2xl font-black text-gray-900",children:"Order Fulfillment"}),(0,r.jsx)("p",{className:"text-xs text-gray-500",children:"Track and dispatch customer orders across Sri Lanka"})]}),(0,r.jsx)("button",{type:"button",onClick:()=>V(!0),className:"px-4 py-2 rounded-lg border border-purple-200 bg-purple-50 hover:bg-[#36135d] hover:text-white text-[#36135d] text-xs font-bold transition cursor-pointer",children:"Order numbers"})]}),eT&&(0,r.jsxs)("div",{className:"p-3 bg-emerald-50 border border-emerald-200 text-emerald-800 text-xs rounded-xl font-semibold flex items-center gap-2",children:[(0,r.jsx)(n.A,{className:"w-4 h-4 text-emerald-600"}),(0,r.jsx)("span",{children:eT})]}),eP&&(0,r.jsxs)("div",{className:"p-3 bg-red-50 border border-red-200 text-red-800 text-xs rounded-xl font-semibold flex items-center justify-between gap-2",children:[(0,r.jsx)("span",{children:eP}),(0,r.jsx)("button",{type:"button",onClick:()=>e$(null),className:"text-red-500 hover:text-red-700 cursor-pointer",children:(0,r.jsx)(m.A,{className:"w-4 h-4"})})]}),(0,r.jsxs)("div",{className:"bg-white p-4 rounded-xl border border-gray-200/80 shadow-xs flex flex-wrap items-center justify-between gap-4",children:[(0,r.jsxs)("form",{onSubmit:e=>{e.preventDefault(),eV(1)},className:"flex-1 max-w-md flex gap-2",children:[(0,r.jsx)("input",{type:"text",placeholder:"Search by order number or customer name...",value:A,onChange:e=>z(e.target.value),className:"flex-1 px-3 py-2 text-xs border border-gray-300 rounded-lg focus:outline-hidden focus:border-[#36135d]"}),(0,r.jsx)("button",{type:"submit",className:"bg-gray-100 hover:bg-[#36135d] hover:text-white px-3 py-2 rounded-lg text-xs font-bold transition cursor-pointer",children:(0,r.jsx)(d.A,{className:"w-3.5 h-3.5"})})]}),(0,r.jsxs)("div",{className:"flex flex-wrap items-center gap-3",children:[(0,r.jsxs)("div",{className:"flex items-center gap-2",children:[(0,r.jsx)("span",{className:"text-xs text-gray-500",children:"Status:"}),(0,r.jsxs)("select",{value:N,onChange:e=>v(e.target.value),className:"bg-gray-50 border border-gray-200 text-xs rounded-lg px-3 py-2 focus:outline-hidden",children:[(0,r.jsx)("option",{value:"",children:"All Orders"}),(0,r.jsx)("option",{value:"pending",children:"Pending"}),(0,r.jsx)("option",{value:"processing",children:"Processing"}),(0,r.jsx)("option",{value:"shipped",children:"Shipped"}),(0,r.jsx)("option",{value:"delivered",children:"Delivered"}),(0,r.jsx)("option",{value:"cancelled",children:"Cancelled"})]})]}),(0,r.jsxs)("div",{className:"flex items-center gap-2",children:[(0,r.jsx)("span",{className:"text-xs text-gray-500",children:"Payment:"}),(0,r.jsxs)("select",{value:k,onChange:e=>_(e.target.value),className:"bg-gray-50 border border-gray-200 text-xs rounded-lg px-3 py-2 focus:outline-hidden",children:[(0,r.jsx)("option",{value:"",children:"All Payments"}),w.R.map(e=>(0,r.jsx)("option",{value:e.value,children:e.label},e.value))]})]})]})]}),X.length>0&&(0,r.jsxs)("div",{className:"bg-purple-50 border border-purple-200 rounded-xl px-4 py-3 flex flex-wrap items-center justify-between gap-3 shadow-xs",children:[(0,r.jsxs)("div",{className:"flex items-center gap-3 text-xs",children:[(0,r.jsxs)("span",{className:"inline-flex items-center gap-1.5 font-bold text-[#36135d]",children:[(0,r.jsx)(n.A,{className:"w-4 h-4"}),(0,r.jsxs)("span",{children:[X.length," order",1===X.length?"":"s"," selected"]})]}),(0,r.jsx)("button",{type:"button",onClick:()=>Z([]),disabled:ea,className:"text-gray-500 hover:text-gray-800 underline font-medium cursor-pointer disabled:opacity-50",children:"Clear selection"})]}),(0,r.jsxs)("div",{className:"flex flex-wrap items-center gap-2",children:[(0,r.jsx)("label",{htmlFor:"bulk-order-status",className:"text-xs font-semibold text-gray-700",children:"Set status to:"}),(0,r.jsx)("select",{id:"bulk-order-status",value:ee,onChange:e=>et(e.target.value),disabled:ea,className:"bg-white border border-purple-200 text-xs font-semibold text-gray-800 rounded-lg px-3 py-1.5 focus:outline-hidden focus:border-[#36135d]",children:P.map(e=>(0,r.jsx)("option",{value:e.value,children:e.label},e.value))}),(0,r.jsxs)("button",{type:"button",onClick:eQ,disabled:ea,className:"bg-[#36135d] hover:bg-[#4c1c82] disabled:opacity-60 text-white px-4 py-1.5 rounded-lg text-xs font-bold transition cursor-pointer disabled:cursor-not-allowed flex items-center gap-1.5 shadow-xs",children:[ea&&(0,r.jsx)(s.A,{className:"w-3.5 h-3.5 animate-spin"}),(0,r.jsx)("span",{children:ea?"Applying...":"Apply Status"})]})]})]}),(0,r.jsx)("div",{className:"bg-white rounded-2xl border border-gray-200/80 shadow-xs overflow-hidden",children:(0,r.jsx)("div",{className:"overflow-x-auto",children:S?(0,r.jsxs)("div",{className:"p-16 flex flex-col items-center justify-center text-gray-400",children:[(0,r.jsx)(s.A,{className:"w-8 h-8 animate-spin text-[#36135d] mb-2"}),(0,r.jsx)("span",{className:"text-xs font-semibold",children:"Loading orders..."})]}):0===t.length?(0,r.jsx)("div",{className:"p-16 text-center text-xs text-gray-400",children:"No orders found."}):(0,r.jsxs)("table",{className:"w-full text-left text-xs",children:[(0,r.jsx)("thead",{className:"bg-gray-50 text-gray-500 font-bold uppercase text-[10px] border-b border-gray-100",children:(0,r.jsxs)("tr",{children:[(0,r.jsx)("th",{className:"p-3 w-10 text-center",children:(0,r.jsx)("input",{type:"checkbox",checked:eJ,onChange:()=>{Z(eJ?[]:t.map(e=>e.id))},"aria-label":"Select all orders on this page",title:"Select all on this page",className:"w-4 h-4 rounded border-gray-300 text-[#36135d] accent-[#36135d] cursor-pointer"})}),(0,r.jsx)("th",{className:"p-3",children:"Order Number"}),(0,r.jsx)("th",{className:"p-3",children:"Customer"}),(0,r.jsx)("th",{className:"p-3",children:"Destination"}),(0,r.jsx)("th",{className:"p-3",children:"Total Amount"}),(0,r.jsx)("th",{className:"p-3",children:"Payment"}),(0,r.jsx)("th",{className:"p-3",children:"Status"}),P.map(e=>(0,r.jsx)("th",{className:`px-2 py-3 text-center whitespace-nowrap ${e.headerClass}`,children:e.label},e.value)),(0,r.jsx)("th",{className:"p-3 text-right",children:"Actions"})]})}),(0,r.jsx)("tbody",{className:"divide-y divide-gray-100",children:t.map(e=>{let t,a=!!J[e.id],i=X.includes(e.id);return(0,r.jsxs)("tr",{className:`transition ${i?"bg-purple-50/50 hover:bg-purple-50/70":"hover:bg-gray-50/50"}`,children:[(0,r.jsx)("td",{className:"p-3 text-center",children:(0,r.jsx)("input",{type:"checkbox",checked:i,disabled:ea,onChange:()=>{var t;return t=e.id,void Z(e=>e.includes(t)?e.filter(e=>e!==t):[...e,t])},"aria-label":`Select order ${e.order_number}`,className:"w-4 h-4 rounded border-gray-300 text-[#36135d] accent-[#36135d] cursor-pointer disabled:opacity-50"})}),(0,r.jsx)("td",{className:"p-3 font-bold text-[#36135d] whitespace-nowrap",children:e.order_number}),(0,r.jsxs)("td",{className:"p-3",children:[(0,r.jsx)("div",{className:"font-semibold text-gray-900",children:e.customer_name}),(0,r.jsx)("div",{className:"text-[10px] text-gray-400",children:e.customer_phone})]}),(0,r.jsx)("td",{className:"p-3 text-gray-600",children:"pickup"===e.delivery_method?(0,r.jsx)("span",{className:"inline-block rounded-full bg-emerald-100 px-2 py-0.5 text-[10px] font-bold uppercase text-emerald-800 whitespace-nowrap",children:"Store Pickup"}):e.shipping_city}),(0,r.jsxs)("td",{className:"p-3 font-black text-gray-900 whitespace-nowrap",children:["Rs. ",Number(e.total).toLocaleString()]}),(0,r.jsxs)("td",{className:"p-3 font-semibold text-gray-600",children:[(0,r.jsx)("div",{className:"uppercase",children:e.payment_method}),(t=(0,w.K)(e.payment_status),(0,r.jsx)("span",{className:`inline-block mt-1 px-2 py-0.5 rounded-full text-[10px] font-bold border whitespace-nowrap ${t.badgeClass}`,children:t.label})),e.voucher_redemption_id&&(0,r.jsx)("span",{className:`inline-block mt-1 ml-1 px-1.5 py-0.5 rounded text-[9px] font-bold normal-case ${e.voucher_hold?.status==="released"?"bg-emerald-50 text-emerald-700 border border-emerald-200":"bg-purple-50 text-[#36135d] border border-purple-200"}`,children:e.voucher_hold?.status==="released"?"Voucher Reversed":"Thyāga Voucher"})]}),(0,r.jsx)("td",{className:"p-3",children:(0,r.jsxs)("div",{className:"flex items-center gap-1.5",children:[(0,r.jsx)("span",{className:`px-2 py-0.5 rounded-full text-[10px] font-black uppercase whitespace-nowrap ${"delivered"===e.order_status?"bg-emerald-100 text-emerald-800":"shipped"===e.order_status?"bg-blue-100 text-blue-800":"processing"===e.order_status?"bg-purple-100 text-purple-800":"cancelled"===e.order_status?"bg-red-100 text-red-800":"bg-amber-100 text-amber-800"}`,children:e.order_status}),a&&(0,r.jsx)(s.A,{className:"w-3 h-3 animate-spin text-[#36135d] shrink-0"})]})}),P.map(t=>{let i=e.order_status===t.value;return(0,r.jsx)("td",{className:"px-2 py-3 text-center",children:(0,r.jsx)("input",{type:"checkbox",checked:i,disabled:a,onChange:()=>eB(e,t.value),"aria-label":`Set order ${e.order_number} status to ${t.label}`,title:`Mark as ${t.label}`,className:`w-4 h-4 rounded border-gray-300 cursor-pointer disabled:opacity-50 disabled:cursor-wait ${t.accentClass}`})},t.value)}),(0,r.jsx)("td",{className:"p-3 text-right",children:(0,r.jsxs)("div",{className:"flex items-center justify-end gap-1.5",children:[(0,r.jsxs)("button",{onClick:()=>U({id:e.id,order_number:e.order_number}),className:"bg-purple-50 hover:bg-[#36135d] hover:text-white text-[#36135d] px-2.5 py-1.5 rounded-lg font-bold text-xs transition cursor-pointer flex items-center gap-1 border border-purple-200 whitespace-nowrap",title:"Generate Merchant Waybill",children:[(0,r.jsx)(o.A,{className:"w-3.5 h-3.5"}),(0,r.jsx)("span",{children:"Waybill"})]}),(()=>{let t=L(e);if(0===t.length)return null;let a=t.filter(e=>!!e.dispatch).length,i=a===t.length;return(0,r.jsxs)("button",{type:"button",onClick:()=>eH(e),className:`px-2.5 py-1.5 rounded-lg font-bold text-xs transition cursor-pointer flex items-center gap-1 border whitespace-nowrap ${i?"bg-emerald-50 hover:bg-emerald-700 hover:text-white text-emerald-700 border-emerald-200":"bg-indigo-50 hover:bg-indigo-700 hover:text-white text-indigo-700 border-indigo-200"}`,title:`Send separated waybill / order to merchant (${a} of ${t.length} sent)`,children:[(0,r.jsx)(l.A,{className:"w-3.5 h-3.5"}),(0,r.jsx)("span",{children:"Send Waybill"}),(0,r.jsxs)("span",{className:`px-1.5 py-0.5 rounded-full text-[9px] font-bold leading-none ${i?"bg-emerald-100 text-emerald-800":a>0?"bg-amber-100 text-amber-800":"bg-white/90 text-indigo-800"}`,children:[a,"/",t.length]})]})})(),"pickup"!==e.delivery_method&&(0,r.jsxs)("button",{type:"button",onClick:()=>Y({id:e.id,order_number:e.order_number}),className:"bg-emerald-50 hover:bg-emerald-700 hover:text-white text-emerald-700 px-2.5 py-1.5 rounded-lg font-bold text-xs transition cursor-pointer flex items-center gap-1 border border-emerald-200 whitespace-nowrap",title:"Generate Customer Delivery Note",children:[(0,r.jsx)(p.A,{className:"w-3.5 h-3.5"}),(0,r.jsx)("span",{children:"Delivery Note"})]}),(0,r.jsxs)("button",{onClick:()=>{T(null),O(e),eb(!1),eu(""),ew(null),eI(e)},className:"bg-gray-100 hover:bg-gray-800 hover:text-white text-gray-700 px-2.5 py-1.5 rounded-lg font-bold text-xs transition cursor-pointer flex items-center gap-1",children:[(0,r.jsx)(c.A,{className:"w-3.5 h-3.5"}),(0,r.jsx)("span",{children:"Manage"})]}),ei&&(0,r.jsx)("button",{type:"button",onClick:()=>eM(e),className:"bg-rose-50 hover:bg-rose-600 hover:text-white text-rose-600 px-2 py-1.5 rounded-lg font-bold text-xs transition cursor-pointer flex items-center gap-1 border border-rose-200",title:"Delete order and restore product stock (Super Admin only)","aria-label":`Delete order ${e.order_number}`,children:(0,r.jsx)(x.A,{className:"w-3.5 h-3.5"})})]})})]},e.id)})})]})})}),u.last_page>1&&(0,r.jsxs)("div",{className:"bg-white p-3 rounded-xl border border-gray-100 flex items-center justify-between text-xs text-gray-600",children:[(0,r.jsxs)("span",{children:["Page ",u.current_page," of ",u.last_page," (",u.total," total orders)"]}),(0,r.jsxs)("div",{className:"flex gap-2",children:[(0,r.jsx)("button",{disabled:u.current_page<=1,onClick:()=>eV(u.current_page-1),className:"px-3 py-1 rounded border border-gray-200 disabled:opacity-40 hover:bg-gray-50 cursor-pointer",children:"Previous"}),(0,r.jsx)("button",{disabled:u.current_page>=u.last_page,onClick:()=>eV(u.current_page+1),className:"px-3 py-1 rounded border border-gray-200 disabled:opacity-40 hover:bg-gray-50 cursor-pointer",children:"Next"})]})]}),R&&(0,r.jsx)("div",{className:"fixed inset-0 z-50 overflow-y-auto bg-black/50 backdrop-blur-xs flex items-center justify-center p-4",children:(0,r.jsxs)("div",{className:"bg-white rounded-2xl max-w-lg w-full max-h-[92vh] overflow-y-auto p-6 shadow-2xl space-y-4",children:[(0,r.jsxs)("div",{className:"flex items-center justify-between border-b border-gray-100 pb-3",children:[(0,r.jsxs)("div",{children:[(0,r.jsxs)("h3",{className:"text-base font-black text-gray-900",children:["Order Details: ",R.order_number]}),(0,r.jsxs)("span",{className:"text-[11px] text-gray-400",children:["Placed on ",new Date(R.created_at).toLocaleString()]})]}),(0,r.jsx)("button",{onClick:()=>O(null),className:"text-gray-400 hover:text-gray-600",children:(0,r.jsx)(m.A,{className:"w-5 h-5"})})]}),(0,r.jsxs)("div",{className:"space-y-4 text-xs",children:[(0,r.jsxs)("div",{className:"bg-gray-50 p-3.5 rounded-xl space-y-1 text-gray-700",children:[(0,r.jsxs)("div",{children:[(0,r.jsx)("strong",{children:"Customer:"})," ",R.customer_name]}),(0,r.jsxs)("div",{children:[(0,r.jsx)("strong",{children:"Email:"})," ",R.customer_email]}),(0,r.jsxs)("div",{children:[(0,r.jsx)("strong",{children:"Phone:"})," ",R.customer_phone]}),(0,r.jsxs)("div",{children:[(0,r.jsx)("strong",{children:"pickup"===R.delivery_method?"Store Pickup at:":"Shipping Address:"})," ",R.shipping_address,", ",R.shipping_city]}),(0,r.jsxs)("div",{className:"flex items-center gap-2 pt-0.5",children:[(0,r.jsx)("strong",{children:"Payment:"}),(0,r.jsx)("span",{className:"uppercase font-semibold",children:R.payment_method}),(e=(0,w.K)(R.payment_status),(0,r.jsx)("span",{className:`inline-block px-2 py-0.5 rounded-full text-[10px] font-bold border ${e.badgeClass}`,children:e.label}))]}),R.notes&&(0,r.jsxs)("div",{children:[(0,r.jsx)("strong",{children:"Notes:"})," ",R.notes]})]}),(0,r.jsxs)("div",{children:[(0,r.jsxs)("h4",{className:"font-bold text-gray-900 uppercase text-[10px] tracking-wider mb-2",children:["Purchased Items (",R.items?.length||0,")"]}),(0,r.jsx)("div",{className:"space-y-2 max-h-40 overflow-y-auto pr-1",children:R.items?.map(e=>(0,r.jsxs)("div",{className:"flex justify-between items-center p-2 border border-gray-100 rounded-lg",children:[(0,r.jsxs)("div",{children:[(0,r.jsx)("div",{className:"font-bold text-gray-800",children:e.product_name}),(0,r.jsxs)("span",{className:"text-gray-400",children:["Qty: ",e.quantity," \xd7 Rs. ",Number(e.unit_price).toLocaleString()]})]}),(0,r.jsxs)("span",{className:"font-bold text-gray-900",children:["Rs. ",Number(e.total_price).toLocaleString()]})]},e.id||e.product_id))})]}),(0,r.jsxs)("div",{className:"pt-2 border-t border-gray-100 space-y-1 text-gray-600",children:[(0,r.jsxs)("div",{className:"flex justify-between",children:[(0,r.jsx)("span",{children:"Subtotal:"}),(0,r.jsxs)("span",{children:["Rs. ",Number(R.subtotal).toLocaleString()]})]}),Number(R.discount)>0&&(0,r.jsxs)("div",{className:"flex justify-between text-emerald-700 font-semibold",children:[(0,r.jsx)("span",{children:"Voucher Discount:"}),(0,r.jsxs)("span",{children:["- Rs. ",Number(R.discount).toLocaleString()]})]}),(0,r.jsxs)("div",{className:"flex justify-between",children:[(0,r.jsx)("span",{children:"pickup"===R.delivery_method?"Store Pickup:":"Delivery Fee:"}),(0,r.jsxs)("span",{children:["Rs. ",Number(R.shipping_fee).toLocaleString()]})]}),(0,r.jsxs)("div",{className:"flex justify-between text-sm font-black text-gray-900 pt-1 border-t border-gray-100",children:[(0,r.jsx)("span",{children:"Total Payable:"}),(0,r.jsxs)("span",{className:"text-[#36135d]",children:["Rs. ",Number(R.total).toLocaleString()]})]})]}),(0,r.jsxs)("div",{className:"pt-3 border-t border-gray-100 grid grid-cols-1 sm:grid-cols-2 gap-3",children:[(0,r.jsxs)("div",{children:[(0,r.jsx)("label",{className:"block font-bold text-gray-800 mb-1.5",children:"Update Order Fulfillment Status:"}),(0,r.jsxs)("div",{className:"flex items-center gap-2",children:[(0,r.jsxs)("select",{disabled:G,value:R.order_status,onChange:e=>eW(e.target.value),className:"flex-1 bg-purple-50 border border-purple-200 text-xs font-bold text-[#36135d] rounded-lg px-3 py-2 focus:outline-hidden",children:[(0,r.jsx)("option",{value:"pending",children:"Pending (Awaiting Confirmation)"}),(0,r.jsx)("option",{value:"processing",children:"Processing (Packing / Ready)"}),(0,r.jsx)("option",{value:"shipped",children:"Shipped (Handed to Courier)"}),(0,r.jsx)("option",{value:"delivered",children:"Delivered (Successfully Received)"}),(0,r.jsx)("option",{value:"cancelled",children:"Cancelled"})]}),G&&(0,r.jsx)(s.A,{className:"w-4 h-4 animate-spin text-[#36135d]"})]})]}),(0,r.jsxs)("div",{children:[(0,r.jsx)("label",{className:"block font-bold text-gray-800 mb-1.5",children:"Update Payment Status:"}),(0,r.jsxs)("div",{className:"flex items-center gap-2",children:[(0,r.jsx)("select",{disabled:K,value:R.payment_status||"pending",onChange:e=>eK(e.target.value),className:"flex-1 bg-gray-50 border border-gray-200 text-xs font-bold text-gray-800 rounded-lg px-3 py-2 focus:outline-hidden",children:w.R.map(e=>(0,r.jsx)("option",{value:e.value,children:e.label},e.value))}),K&&(0,r.jsx)(s.A,{className:"w-4 h-4 animate-spin text-[#36135d]"})]})]})]}),R.voucher_redemption_id&&(0,r.jsx)("div",{className:"pt-3 border-t border-gray-100",children:(0,r.jsxs)("div",{className:`rounded-xl border p-3.5 space-y-2.5 ${R.voucher_hold?.status==="released"?"bg-emerald-50/70 border-emerald-200":"bg-purple-50/60 border-purple-200"}`,children:[(0,r.jsxs)("div",{className:"flex items-start justify-between gap-2",children:[(0,r.jsxs)("div",{className:"min-w-0",children:[(0,r.jsxs)("div",{className:"flex items-center gap-1.5 font-bold text-gray-900",children:[(0,r.jsx)(h.A,{className:"w-3.5 h-3.5 text-[#36135d]"}),(0,r.jsx)("span",{children:"Thyāga Voucher Redemption"}),R.voucher_hold?.status==="released"?(0,r.jsxs)("span",{className:"inline-flex items-center gap-1 text-[10px] font-bold bg-emerald-100 text-emerald-800 px-2 py-0.5 rounded-full",children:[(0,r.jsx)(n.A,{className:"w-3 h-3"}),"Reversed"]}):(0,r.jsx)("span",{className:"text-[10px] font-bold bg-purple-100 text-[#36135d] px-2 py-0.5 rounded-full",children:"Active / Used"})]}),(0,r.jsxs)("div",{className:"text-[11px] text-gray-600 mt-1 space-y-0.5",children:[(0,r.jsxs)("div",{children:["Code: ",(0,r.jsx)("span",{className:"font-mono font-bold text-gray-900",children:R.voucher_code||R.voucher_hold?.voucher_code||"THYAGA-VOUCHER"}),R.voucher_owner_name&&(0,r.jsxs)("span",{className:"text-gray-500",children:[" • ",R.voucher_owner_name]})]}),(0,r.jsxs)("div",{children:["Redemption ID: ",(0,r.jsx)("span",{className:"font-mono text-gray-800",children:R.voucher_redemption_id})]}),(0,r.jsxs)("div",{children:["Redeemed Amount: ",(0,r.jsxs)("strong",{className:"text-[#36135d]",children:["Rs. ",Number(R.voucher_hold?.amount??R.discount).toLocaleString()]}),R.voucher_hold?.released_at&&(0,r.jsxs)("span",{className:"text-emerald-700 ml-2",children:["(Released ",new Date(R.voucher_hold.released_at).toLocaleString(),")"]})]})]})]}),$(R)&&!eh&&(0,r.jsxs)("button",{type:"button",onClick:()=>{ew(null),eb(!0)},className:"shrink-0 bg-white hover:bg-rose-600 hover:text-white text-rose-700 border border-rose-200 px-3 py-1.5 rounded-lg font-bold text-[11px] transition cursor-pointer flex items-center gap-1.5 shadow-2xs",children:[(0,r.jsx)(b.A,{className:"w-3.5 h-3.5"}),(0,r.jsx)("span",{children:"Reverse Voucher"})]})]}),eh&&$(R)&&(0,r.jsxs)("div",{className:"pt-2 border-t border-purple-200/70 space-y-2",children:[(0,r.jsx)("input",{type:"text",value:eg,onChange:e=>eu(e.target.value),placeholder:"Reason for reversal (optional, e.g. customer requested refund)",disabled:ec,className:"w-full px-3 py-1.5 text-[11px] bg-white border border-gray-200 rounded-lg focus:outline-none focus:border-[#36135d]"}),(0,r.jsxs)("div",{className:"flex items-center justify-end gap-2",children:[(0,r.jsx)("button",{type:"button",disabled:ec,onClick:()=>{eb(!1),eu(""),ew(null)},className:"px-3 py-1.5 rounded-lg border border-gray-200 bg-white text-gray-600 font-bold text-[11px] hover:bg-gray-50 cursor-pointer disabled:opacity-50",children:"Cancel"}),(0,r.jsxs)("button",{type:"button",disabled:ec,onClick:()=>eX(R),className:"bg-rose-600 hover:bg-rose-700 disabled:opacity-60 text-white px-3.5 py-1.5 rounded-lg font-bold text-[11px] transition cursor-pointer flex items-center gap-1.5",children:[ec?(0,r.jsx)(s.A,{className:"w-3.5 h-3.5 animate-spin"}):(0,r.jsx)(b.A,{className:"w-3.5 h-3.5"}),(0,r.jsx)("span",{children:ec?"Reversing...":"Confirm Reverse Voucher"})]})]})]}),ey&&(0,r.jsx)("div",{className:"text-[11px] font-semibold text-red-700 bg-red-50 border border-red-200 rounded-lg px-3 py-2",children:ey})]})}),"pickup"!==R.delivery_method&&(0,r.jsxs)("div",{className:"pt-3 border-t border-gray-100 flex items-center justify-between gap-3",children:[(0,r.jsxs)("div",{children:[(0,r.jsx)("h4",{className:"font-bold text-gray-900 uppercase text-[10px] tracking-wider",children:"Customer Delivery Note"}),(0,r.jsx)("p",{className:"text-[11px] text-gray-400",children:"Printable dispatch slip with recipient address & COD summary"})]}),(0,r.jsxs)("button",{type:"button",onClick:()=>Y({id:R.id,order_number:R.order_number}),className:"shrink-0 bg-emerald-50 hover:bg-emerald-700 hover:text-white text-emerald-700 px-3 py-1.5 rounded-lg font-bold transition cursor-pointer flex items-center gap-1 border border-emerald-200",children:[(0,r.jsx)(p.A,{className:"w-3.5 h-3.5"}),(0,r.jsx)("span",{children:"Delivery Note"})]})]}),(0,r.jsx)("div",{className:"pt-3 border-t border-gray-100",children:(0,r.jsx)(M,{order:R,groups:eL,selectedMerchantKeys:ek,merchantEmails:eA,sendingMerchants:eS,dispatchError:eO,dispatchFeedback:eR,onToggleMerchant:eY,onChangeEmail:(e,t)=>{eD(null),ez(a=>({...a,[e]:t}))},onOpenWaybill:e=>U({id:R.id,order_number:R.order_number,merchantId:e}),onSend:()=>eq(R)})}),ei&&(0,r.jsxs)("div",{className:"pt-3 border-t border-gray-100 flex items-center justify-between gap-3",children:[(0,r.jsx)("span",{className:"text-[11px] text-gray-400",children:"Super Admin: Permanently remove order & restore stock"}),(0,r.jsxs)("button",{type:"button",onClick:()=>eM(R),className:"shrink-0 bg-rose-50 hover:bg-rose-600 hover:text-white text-rose-700 px-3 py-1.5 rounded-lg font-bold transition cursor-pointer flex items-center gap-1.5 border border-rose-200",children:[(0,r.jsx)(x.A,{className:"w-3.5 h-3.5"}),(0,r.jsx)("span",{children:"Delete Order"})]})]})]})]})}),D&&(0,r.jsx)("div",{className:"fixed inset-0 z-50 overflow-y-auto bg-black/50 backdrop-blur-xs flex items-center justify-center p-4",children:(0,r.jsxs)("div",{className:"bg-white rounded-2xl max-w-lg w-full max-h-[92vh] overflow-y-auto p-6 shadow-2xl space-y-4",children:[(0,r.jsxs)("div",{className:"flex items-center justify-between border-b border-gray-100 pb-3",children:[(0,r.jsxs)("div",{children:[(0,r.jsxs)("h3",{className:"text-base font-black text-gray-900",children:["Send Waybill to Merchant: ",D.order_number]}),(0,r.jsxs)("span",{className:"text-[11px] text-gray-400",children:[D.customer_name," • ",new Date(D.created_at).toLocaleString()]})]}),(0,r.jsx)("button",{type:"button",onClick:()=>T(null),className:"text-gray-400 hover:text-gray-600 cursor-pointer",children:(0,r.jsx)(m.A,{className:"w-5 h-5"})})]}),(0,r.jsx)(M,{order:D,groups:L(D),selectedMerchantKeys:ek,merchantEmails:eA,sendingMerchants:eS,dispatchError:eO,dispatchFeedback:eR,onToggleMerchant:eY,onChangeEmail:(e,t)=>{eD(null),ez(a=>({...a,[e]:t}))},onOpenWaybill:e=>U({id:D.id,order_number:D.order_number,merchantId:e}),onSend:()=>eq(D)})]})}),q&&(0,r.jsx)(f,{onClose:()=>V(!1),onSaved:e=>{V(!1),eG(e)}})]}),I&&(0,r.jsx)(E,{orderId:I.id,orderNumber:I.order_number,initialMerchantId:I.merchantId,onOpenSend:()=>{let e=t.find(e=>e.id===I.id)||(R?.id===I.id?R:null)||(D?.id===I.id?D:null);U(null),e&&eH(e)},onClose:()=>U(null)}),H&&(0,r.jsx)(F,{orderId:H.id,orderNumber:H.order_number,onClose:()=>Y(null)}),em&&(0,r.jsx)("div",{className:"fixed inset-0 z-[60] overflow-y-auto bg-black/55 backdrop-blur-xs flex items-center justify-center p-4",children:(0,r.jsxs)("div",{className:"bg-white rounded-2xl max-w-md w-full p-6 shadow-2xl space-y-4",children:[(0,r.jsxs)("div",{className:"flex items-start gap-3",children:[(0,r.jsx)("div",{className:"w-10 h-10 rounded-xl bg-rose-100 text-rose-600 flex items-center justify-center shrink-0",children:(0,r.jsx)(g.A,{className:"w-5 h-5"})}),(0,r.jsxs)("div",{className:"min-w-0 flex-1",children:[(0,r.jsxs)("h3",{className:"text-base font-black text-gray-900",children:["Delete Order #",em.order_number,"?"]}),(0,r.jsxs)("p",{className:"text-xs text-gray-500 mt-0.5",children:["Customer: ",em.customer_name," • Rs. ",Number(em.total).toLocaleString()]})]}),(0,r.jsx)("button",{type:"button",disabled:es,onClick:()=>ed(null),className:"text-gray-400 hover:text-gray-600 cursor-pointer disabled:opacity-40",children:(0,r.jsx)(m.A,{className:"w-5 h-5"})})]}),(0,r.jsxs)("div",{className:"bg-amber-50 border border-amber-200 rounded-xl p-3 text-xs text-amber-900 leading-relaxed",children:[(0,r.jsx)("strong",{children:"Stock will be restored:"})," ","All ordered item quantities (",em.items?.reduce((e,t)=>e+Number(t.quantity||0),0)||0," ","unit(s)) will be added back to their product stock automatically. This cannot be undone."]}),$(em)&&(0,r.jsxs)("label",{className:"flex items-start gap-2.5 p-3 rounded-xl border border-purple-200 bg-purple-50/70 text-xs text-gray-800 cursor-pointer",children:[(0,r.jsx)("input",{type:"checkbox",checked:el,disabled:es,onChange:e=>ep(e.target.checked),className:"mt-0.5 w-4 h-4 rounded border-gray-300 text-[#36135d] accent-[#36135d] cursor-pointer shrink-0"}),(0,r.jsxs)("span",{children:[(0,r.jsx)("strong",{className:"text-[#36135d]",children:"Reverse Thyāga voucher redemption"})," ","(Rs. ",Number(em.voucher_hold?.amount??em.discount).toLocaleString()," •"," ",(0,r.jsx)("span",{className:"font-mono",children:em.voucher_redemption_id}),") so the customer gets the voucher balance back."]})]}),(0,r.jsxs)("div",{className:"flex items-center justify-end gap-2 pt-1",children:[(0,r.jsx)("button",{type:"button",disabled:es,onClick:()=>ed(null),className:"px-4 py-2 rounded-lg border border-gray-200 text-xs font-bold text-gray-700 hover:bg-gray-50 transition cursor-pointer disabled:opacity-50",children:"Cancel"}),(0,r.jsxs)("button",{type:"button",disabled:es,onClick:e0,className:"bg-rose-600 hover:bg-rose-700 disabled:opacity-60 text-white px-4 py-2 rounded-lg text-xs font-bold transition cursor-pointer disabled:cursor-not-allowed flex items-center gap-1.5 shadow-sm",children:[es?(0,r.jsx)(s.A,{className:"w-3.5 h-3.5 animate-spin"}):(0,r.jsx)(x.A,{className:"w-3.5 h-3.5"}),(0,r.jsx)("span",{children:es?"Deleting...":"Delete & Restore Stock"})]})]})]})}),ej&&(0,r.jsx)("div",{className:"fixed inset-0 z-[60] overflow-y-auto bg-black/55 backdrop-blur-xs flex items-center justify-center p-4",children:(0,r.jsxs)("div",{className:"bg-white rounded-2xl max-w-md w-full p-6 shadow-2xl space-y-4",children:[(0,r.jsxs)("div",{className:"flex items-start gap-3",children:[(0,r.jsx)("div",{className:"w-10 h-10 rounded-xl bg-purple-100 text-[#36135d] flex items-center justify-center shrink-0",children:(0,r.jsx)(b.A,{className:"w-5 h-5"})}),(0,r.jsxs)("div",{className:"min-w-0 flex-1",children:[(0,r.jsx)("h3",{className:"text-base font-black text-gray-900",children:"Reverse Voucher on Cancel?"}),(0,r.jsxs)("p",{className:"text-xs text-gray-500 mt-0.5",children:["Order #",ej.order_number," used a Thyāga voucher (Rs."," ",Number(ej.voucher_hold?.amount??ej.discount).toLocaleString(),")."]})]}),(0,r.jsx)("button",{type:"button",disabled:eN,onClick:()=>ef(null),className:"text-gray-400 hover:text-gray-600 cursor-pointer disabled:opacity-40",children:(0,r.jsx)(m.A,{className:"w-5 h-5"})})]}),(0,r.jsxs)("div",{className:"bg-purple-50 border border-purple-200 rounded-xl p-3 text-xs text-gray-800 space-y-1",children:[(0,r.jsxs)("div",{children:[(0,r.jsx)("strong",{children:"Voucher Code:"})," ",(0,r.jsx)("span",{className:"font-mono",children:ej.voucher_code||"THYAGA-VOUCHER"})]}),(0,r.jsxs)("div",{children:[(0,r.jsx)("strong",{children:"Redemption ID:"})," ",(0,r.jsx)("span",{className:"font-mono",children:ej.voucher_redemption_id})]})]}),(0,r.jsxs)("div",{className:"flex flex-col sm:flex-row sm:justify-end gap-2 pt-1",children:[(0,r.jsx)("button",{type:"button",disabled:eN,onClick:()=>ef(null),className:"px-3.5 py-2 rounded-lg border border-gray-200 text-xs font-bold text-gray-700 hover:bg-gray-50 transition cursor-pointer disabled:opacity-50",children:"Back"}),(0,r.jsx)("button",{type:"button",disabled:eN,onClick:()=>eZ(!1),className:"px-3.5 py-2 rounded-lg border border-amber-300 bg-amber-50 hover:bg-amber-100 text-amber-800 text-xs font-bold transition cursor-pointer disabled:opacity-50",children:"Cancel Order Only"}),(0,r.jsxs)("button",{type:"button",disabled:eN,onClick:()=>eZ(!0),className:"bg-[#36135d] hover:bg-[#4c1c82] disabled:opacity-60 text-white px-4 py-2 rounded-lg text-xs font-bold transition cursor-pointer disabled:cursor-not-allowed flex items-center justify-center gap-1.5 shadow-sm",children:[eN?(0,r.jsx)(s.A,{className:"w-3.5 h-3.5 animate-spin"}):(0,r.jsx)(b.A,{className:"w-3.5 h-3.5"}),(0,r.jsx)("span",{children:"Cancel & Reverse Voucher"})]})]})]})})]})}function M({groups:e,selectedMerchantKeys:t,merchantEmails:a,sendingMerchants:i,dispatchError:m,dispatchFeedback:d,onToggleMerchant:p,onChangeEmail:c,onOpenWaybill:x,onSend:h}){return(0,r.jsxs)("div",{className:"space-y-2.5 text-xs",children:[(0,r.jsxs)("div",{className:"flex items-center justify-between gap-2",children:[(0,r.jsxs)("div",{children:[(0,r.jsxs)("h4",{className:"font-bold text-gray-900 uppercase text-[10px] tracking-wider",children:["Merchant-Wise Separation & Dispatch (",e.length,")"]}),(0,r.jsx)("p",{className:"text-[11px] text-gray-500",children:"Tick merchants below to email separated items & cost prices."})]}),t.length>0&&(0,r.jsxs)("span",{className:"shrink-0 text-[10px] font-bold bg-purple-100 text-[#36135d] px-2 py-0.5 rounded-full",children:[t.length," ticked"]})]}),e.map(e=>{let i=t.includes(e.key),m=a[e.key]??"";return(0,r.jsxs)("div",{className:`p-3 rounded-xl border transition space-y-2.5 ${i?"border-[#36135d]/40 bg-purple-50/40":"border-gray-200 bg-white"}`,children:[(0,r.jsxs)("div",{className:"flex items-start justify-between gap-2",children:[(0,r.jsxs)("label",{className:"flex items-start gap-2.5 cursor-pointer min-w-0 flex-1",children:[(0,r.jsx)("input",{type:"checkbox",checked:i,onChange:()=>p(e.key),"aria-label":`Select ${e.name} to send order`,className:"mt-0.5 w-4 h-4 rounded border-gray-300 text-[#36135d] focus:ring-[#36135d] cursor-pointer shrink-0"}),(0,r.jsx)("div",{className:"min-w-0",children:(0,r.jsxs)("div",{className:"flex items-center flex-wrap gap-1.5",children:[(0,r.jsx)("span",{className:"font-bold text-gray-900 text-xs",children:e.name}),e.code&&(0,r.jsx)("span",{className:"text-[10px] font-semibold text-gray-500 bg-gray-100 px-1.5 py-0.5 rounded",children:e.code}),e.dispatch?(0,r.jsxs)("span",{className:"inline-flex items-center gap-1 text-[10px] font-bold bg-emerald-50 text-emerald-700 border border-emerald-200 px-1.5 py-0.5 rounded-full",title:`Sent to ${e.dispatch.recipient_email}`,children:[(0,r.jsx)(n.A,{className:"w-3 h-3"}),"Sent \xb7 ",new Date(e.dispatch.sent_at).toLocaleDateString()]}):(0,r.jsx)("span",{className:"text-[10px] font-bold bg-amber-50 text-amber-700 border border-amber-200 px-1.5 py-0.5 rounded-full",children:"Not Sent"})]})})]}),(0,r.jsxs)("button",{type:"button",onClick:()=>x(e.id),className:"shrink-0 bg-purple-50 hover:bg-[#36135d] hover:text-white text-[#36135d] px-2.5 py-1.5 rounded-lg font-bold transition cursor-pointer flex items-center gap-1 border border-purple-200 text-[11px]",children:[(0,r.jsx)(o.A,{className:"w-3.5 h-3.5"}),(0,r.jsx)("span",{children:"Waybill"})]})]}),(0,r.jsxs)("div",{className:"bg-white rounded-lg border border-gray-100 divide-y divide-gray-100",children:[e.items.map((e,t)=>(0,r.jsxs)("div",{className:"px-2.5 py-1.5 flex items-center justify-between gap-2 text-[11px]",children:[(0,r.jsxs)("div",{className:"min-w-0",children:[(0,r.jsx)("span",{className:"font-semibold text-gray-800",children:e.productName}),e.sku&&(0,r.jsxs)("span",{className:"ml-1.5 text-[10px] text-gray-400",children:["(",e.sku,")"]}),(0,r.jsxs)("span",{className:"ml-1.5 font-bold text-[#36135d]",children:["\xd7",e.quantity]})]}),(0,r.jsx)("div",{className:"shrink-0 text-right font-mono text-[11px]",children:null!==e.lineCostTotal&&null!==e.unitCost?(0,r.jsxs)("span",{className:"text-gray-700 font-semibold",children:["Rs. ",e.unitCost.toLocaleString("en-LK",{minimumFractionDigits:2})," ="," ",(0,r.jsxs)("span",{className:"text-[#36135d] font-bold",children:["Rs. ",e.lineCostTotal.toLocaleString("en-LK",{minimumFractionDigits:2})]})]}):(0,r.jsx)("span",{className:"text-amber-600 font-sans font-semibold",children:"Cost N/A"})})]},t)),(0,r.jsxs)("div",{className:"px-2.5 py-1.5 bg-gray-50 flex items-center justify-between text-[11px] font-bold",children:[(0,r.jsxs)("span",{className:"text-gray-600",children:[e.totalUnits," ",1===e.totalUnits?"unit":"units",!e.hasAllCosts&&(0,r.jsx)("span",{className:"ml-1.5 font-normal text-amber-600",children:"(some costs missing)"})]}),(0,r.jsxs)("span",{className:"text-[#36135d]",children:["Cost Subtotal: Rs. ",e.costTotal.toLocaleString("en-LK",{minimumFractionDigits:2})]})]})]}),(0,r.jsxs)("div",{className:"flex items-center gap-2",children:[(0,r.jsxs)("div",{className:"relative flex-1",children:[(0,r.jsx)(u.A,{className:"w-3.5 h-3.5 text-gray-400 absolute left-2.5 top-1/2 -translate-y-1/2"}),(0,r.jsx)("input",{type:"email",value:m,onChange:t=>c(e.key,t.target.value),placeholder:"Enter merchant email...",className:"w-full pl-8 pr-2.5 py-1.5 text-[11px] bg-white border border-gray-200 rounded-lg focus:outline-none focus:border-[#36135d]"})]}),e.dispatch&&(0,r.jsxs)("span",{className:"text-[10px] text-gray-500 shrink-0 max-w-[140px] truncate",title:`Last sent to ${e.dispatch.recipient_email}`,children:["To: ",e.dispatch.recipient_email]})]})]},e.key)}),m&&(0,r.jsx)("div",{className:"text-[11px] font-semibold text-red-700 bg-red-50 border border-red-200 rounded-lg px-3 py-2",children:m}),d&&(0,r.jsx)("div",{className:"text-[11px] font-semibold text-emerald-700 bg-emerald-50 border border-emerald-200 rounded-lg px-3 py-2",children:d}),(0,r.jsx)("div",{className:"flex justify-end pt-1",children:(0,r.jsxs)("button",{type:"button",disabled:0===t.length||i,onClick:h,className:"bg-[#36135d] hover:bg-[#4c1c82] disabled:bg-gray-200 disabled:text-gray-400 text-white px-4 py-2 rounded-lg font-bold text-xs transition cursor-pointer disabled:cursor-not-allowed flex items-center gap-1.5 shadow-sm",children:[i?(0,r.jsx)(s.A,{className:"w-3.5 h-3.5 animate-spin"}):(0,r.jsx)(l.A,{className:"w-3.5 h-3.5"}),(0,r.jsx)("span",{children:i?"Sending...":t.length>0?`Send to Ticked Merchant${t.length>1?`s (${t.length})`:""}`:"Tick Merchants to Send"})]})})]})}},42699:(e,t,a)=>{"use strict";a.d(t,{K:()=>i,R:()=>r});let r=[{value:"pending",label:"Payment Pending"},{value:"paid",label:"Payment Successful"},{value:"failed",label:"Unsuccessful Payment"},{value:"refunded",label:"Refunded"}];function i(e){switch((e||"").toLowerCase()){case"paid":return{value:"paid",label:"Payment Successful",badgeClass:"bg-emerald-100 text-emerald-800 border-emerald-200",textClass:"text-emerald-700"};case"failed":return{value:"failed",label:"Unsuccessful Payment",badgeClass:"bg-red-100 text-red-800 border-red-200",textClass:"text-red-700"};case"refunded":return{value:"refunded",label:"Refunded",badgeClass:"bg-slate-100 text-slate-700 border-slate-200",textClass:"text-slate-700"};default:return{value:"pending",label:"Payment Pending",badgeClass:"bg-amber-100 text-amber-800 border-amber-200",textClass:"text-amber-700"}}}}},e=>{e.O(0,[2120,668,8441,3794,7358],()=>e(e.s=1351)),_N_E=e.O()}]);