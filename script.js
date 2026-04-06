/* Scroll Progress */
window.addEventListener("scroll",()=>{
  const scrollTop=document.documentElement.scrollTop;
  const height=document.documentElement.scrollHeight -
               document.documentElement.clientHeight;
  document.getElementById("progress").style.width =
    (scrollTop/height)*100+"%";
});

/* Dark Mode */
document.getElementById("themeToggle").onclick=()=>{
  document.body.classList.toggle("dark");
};

/* Reveal Animation */
const observer=new IntersectionObserver(entries=>{
  entries.forEach(entry=>{
    if(entry.isIntersecting){
      entry.target.classList.add("active");
    }
  });
},{threshold:0.2});

document.querySelectorAll(".reveal").forEach(el=>{
  observer.observe(el);
});

/* Counter Animation */
document.querySelectorAll(".counter").forEach(counter=>{
  const target=+counter.dataset.target;
  let count=0;
  const update=()=>{
    count+=target/100;
    if(count<target){
      counter.textContent=Math.ceil(count);
      requestAnimationFrame(update);
    }else{
      counter.textContent=target;
    }
  };
  update();
});

/* Contact */
document.getElementById("contactForm").addEventListener("submit",e=>{
  e.preventDefault();
  alert("Message sent successfully ✅");
  e.target.reset();
});