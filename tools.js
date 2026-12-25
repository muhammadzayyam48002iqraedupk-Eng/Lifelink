const G=["O-","O+","A-","A+","B-","B+","AB-","AB+"];
const $=id=>document.getElementById(id);
// red cells: donor antigens (A, B, +) must all exist in the receiver
const can=(d,r)=>["A","B","+"].every(x=>!d.includes(x)||r.includes(x));
for(const g of G){const b=document.createElement("button");b.textContent=g;
  b.onclick=()=>{for(const o of $("groups").children)o.setAttribute("aria-pressed",o===b);
    $("compat").textContent=g+" can give to: "+G.filter(r=>can(g,r)).join(", ")+". Can receive from: "+G.filter(d=>can(d,g)).join(", ")+"."};
  $("groups").appendChild(b)}
function quiz(){const a=+$("qa").value,w=+$("qw").value;let m;
  if(!a||!w)m="Please enter your age and weight.";
  else if(a<18||a>65||w<50)m="You may not be eligible: age should be 18 to 65 and weight at least 50 kg.";
  else if($("q1").checked||$("q2").checked||$("q3").checked)m="Please wait or ask a doctor before donating.";
  else if(a>60)m="Ask your blood bank: some stop at age 60.";
  else m="You may be eligible. Blood bank staff make the final decision.";
  $("quizOut").textContent=m}
function nextDate(){const v=$("last").value;if(!v){$("dateOut").textContent="Choose a date first.";return}
  const d=new Date(v);d.setDate(d.getDate()+ +$("sex").value);
  $("dateOut").textContent="Earliest estimated date: "+d.toDateString()}
function request(){const h=$("rh").value.trim(),p=$("rp").value.trim();$("wa").hidden=!(h&&p);
  if(!(h&&p)){$("reqOut").textContent="Enter the hospital and contact number.";return}
  const m="URGENT: "+$("rg").value+" blood needed at "+h+". Contact: "+p;
  $("reqOut").textContent=m;$("wa").href="https://wa.me/?text="+encodeURIComponent(m)}
