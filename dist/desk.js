'use strict';(()=>{
const catalogue=[
["Formulation development","From a formula to a manufacturable product.","Explore formulation development, excipient selection, QbD assessments and process-risk reviews for generic medicines.","Set the target|Assess materials|Understand the process"],
["Product site transfer","Move a product between manufacturing sites.","Plan technical assessments, gap reviews, manufacturing documents, batch execution and follow-up actions during product site transfer.","Review the product|Close transfer gaps|Track execution"],
["Pharmacy operations","Keep pharmacy work connected.","Greylad Pharmacy is being developed around stock, dispensing, receiving, sales and branch-level oversight, with access shaped by staff roles.","Manage branch stock|Process pharmacy work|Review operations"],
["Personal finance","See your money more clearly.","VybaCash is a live personal finance tool for income, expenses, budgets, savings goals and day-to-day spending decisions.","Record income and costs|Set savings goals|Review spending"],
["Health data & reporting","Make service data easier to review.","An independent prototype explores healthcare activity, medicine use, suspected-event review and stock reporting. It uses fictional demonstration data.","Capture records|Check data quality|Review trends"],
["Orders & documents","Keep orders and payment records together.","Greylad Orders has a preview build for customer orders, payment confirmation, receipts and invoices. It is still being refined.","Capture an order|Confirm payment|Issue documents"],
["Web applications","Build the right tool for the task.","Greylad develops focused web applications, connected databases and practical workflows around the people who will use them.","Understand the task|Build a useful version|Test and refine"],
["Research & writing","Turn questions and evidence into clear work.","Applied pharmaceutical research, technical writing, published books and creative work in progress sit alongside the product builds.","Frame a question|Review evidence|Share the work"]
],id=x=>document.getElementById(x),controls=[...document.querySelectorAll('[data-pick]')];let current=0;
function select(n){current=n;const [label,title,desc,steps]=catalogue[n];controls.forEach((b,i)=>b.setAttribute('aria-pressed',String(i===n)));id('desk-title').textContent=title;id('desk-copy').textContent=desc;id('sheetnum').textContent=String(n+1).padStart(2,'0')+' / 08';id('desk-steps').replaceChildren(...steps.split('|').map(step=>{const li=document.createElement('li');li.textContent=step;return li}));}
controls.forEach((b,i)=>b.onclick=()=>select(i));
id('start-brief').onclick=()=>{id('kind').value=catalogue[current][0];id('idea').focus({preventScroll:true})};
id('work-search').onclick=()=>id('search').focus({preventScroll:true});
function body(){return 'Project direction: '+(id('kind').value||'Open idea')+'\n\n'+id('idea').value.trim()+'\n\nFrom: '+id('who').value.trim()}
id('brief-form').onsubmit=e=>{e.preventDefault();location.href='mailto:hello@greylad.me?subject='+encodeURIComponent('Greylad idea: '+(id('kind').value||'New project'))+'&body='+encodeURIComponent(body());id('brief-result').textContent='If no email app opened, use Copy brief.'};
id('copybrief').onclick=async()=>{if(!id('brief-form').reportValidity())return;try{await navigator.clipboard.writeText(body());id('brief-result').textContent='Brief copied.'}catch{id('brief-result').textContent=body()}};
})();
