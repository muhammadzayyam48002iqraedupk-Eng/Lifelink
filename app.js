const root=document.documentElement;
try{if(localStorage.theme==="dark")root.classList.add("dark")}catch(e){}
document.getElementById("theme").onclick=()=>{const d=root.classList.toggle("dark");try{localStorage.theme=d?"dark":"light"}catch(e){}};
const io=new IntersectionObserver(es=>es.forEach(e=>{if(!e.isIntersecting)return;io.unobserve(e.target);
  e.target.animate([{opacity:0,transform:"translateY(20px)"},{opacity:1,transform:"none"}],500);
  const n=e.target.querySelector("[data-n]");
  if(n)e.target.querySelectorAll("[data-n]").forEach(x=>{let i=0;const t=setInterval(()=>{x.textContent=Math.min(++i,+x.dataset.n);if(i>=+x.dataset.n)clearInterval(t)},600/+x.dataset.n)})}));
if(!matchMedia("(prefers-reduced-motion: reduce)").matches)document.querySelectorAll(".card,.stats,.tiles").forEach(e=>io.observe(e));
const sl=document.getElementById("slide");
if(sl){const m=["BE SOMEONE’S LIFELINE","CHECK YOUR BLOOD MATCH","REGISTER AS A DONOR"];let i=0;setInterval(()=>sl.textContent=m[++i%m.length],3500)}
const kq=document.getElementById("kq");
if(kq){const Q=[["Which group is the universal red cell donor?",["AB+","O-","A+"],"O-"],["Minimum donor weight in this guide?",["40 kg","50 kg","70 kg"],"50 kg"],["Who makes the final eligibility decision?",["Blood bank staff","A website","A friend"],"Blood bank staff"]];let n=0,score=0;
const show=()=>{const ka=document.getElementById("ka");ka.textContent="";if(n===Q.length){kq.textContent="Your score: "+score+" / "+n;return}
kq.textContent=Q[n][0];Q[n][1].forEach(o=>{const b=document.createElement("button");b.textContent=o;b.onclick=()=>{const ok=o===Q[n][2];score+=ok;document.getElementById("kr").textContent=ok?"Correct!":"Answer: "+Q[n][2];n++;show()};ka.append(b," ")})};show()}
