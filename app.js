const nav=document.querySelector(".navbar");
const links=[...nav.querySelectorAll("a")];
const indicator=nav.querySelector(".indicator");
function moveIndicator(link,animate=true){
  if(!link)return;
  const navRect=nav.getBoundingClientRect();
  const linkRect=link.getBoundingClientRect();
  indicator.style.width=`${linkRect.width}px`;
  indicator.style.left=`${linkRect.left-navRect.left}px`;
  links.forEach(a=>{
    const selected=a===link;
    a.classList.toggle("active",selected);
    if(selected)a.setAttribute("aria-current","page");
    else a.removeAttribute("aria-current");
  });
}
links.forEach(link=>link.addEventListener("click",event=>{
  event.preventDefault();
  moveIndicator(link);
  history.replaceState(null,"",link.getAttribute("href"));
}));
window.addEventListener("resize",()=>moveIndicator(nav.querySelector("a.active")));
window.addEventListener("load",()=>moveIndicator(nav.querySelector("a.active")));
if(document.fonts?.ready)document.fonts.ready.then(()=>moveIndicator(nav.querySelector("a.active")));
