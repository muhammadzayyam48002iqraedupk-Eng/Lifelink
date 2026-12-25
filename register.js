const form=document.getElementById("reg"),out=document.getElementById("status");
form.onsubmit=async e=>{e.preventDefault();const b=form.querySelector("button");b.disabled=true;out.textContent="Sending…";
  try{const r=await fetch(form.action,{method:"POST",body:new FormData(form),headers:{Accept:"application/json"}});
    if(!r.ok)throw 0;form.reset();out.textContent="Registration sent. Thank you!"}
  catch(x){out.textContent="Could not send. Please check your connection and try again."}
  b.disabled=false};
