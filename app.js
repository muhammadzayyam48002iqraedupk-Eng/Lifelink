const root=document.documentElement;
try{if(localStorage.theme==="dark")root.classList.add("dark")}catch(e){}
document.getElementById("theme").onclick=()=>{const d=root.classList.toggle("dark");try{localStorage.theme=d?"dark":"light"}catch(e){}};
const io=new IntersectionObserver(es=>es.forEach(e=>{if(!e.isIntersecting)return;io.unobserve(e.target);
  e.target.animate([{opacity:0,transform:"translateY(20px)"},{opacity:1,transform:"none"}],500);
  const n=e.target.querySelector("[data-n]");
  if(n)e.target.querySelectorAll("[data-n]").forEach(x=>{let i=0;const t=setInterval(()=>{x.textContent=Math.min(++i,+x.dataset.n);if(i>=+x.dataset.n)clearInterval(t)},600/+x.dataset.n)})}));
if(!matchMedia("(prefers-reduced-motion: reduce)").matches)document.querySelectorAll(".card,.stats,.tiles").forEach(e=>io.observe(e));
