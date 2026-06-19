const filterButtons =
document.querySelectorAll(".filter-btn");

const projects =
document.querySelectorAll(".project");

filterButtons.forEach(button=>{

button.addEventListener("click",()=>{

filterButtons.forEach(btn=>{

btn.classList.remove("active");

});

button.classList.add("active");

const filter =
button.getAttribute("data-filter");

projects.forEach(project=>{

if(filter==="all"){

project.style.display="block";

}else if(
project.classList.contains(filter)
){

project.style.display="block";

}else{

project.style.display="none";

}

});

});

});

window.addEventListener("scroll",()=>{

projects.forEach(project=>{

let top=
project.getBoundingClientRect().top;

let screen=
window.innerHeight;

if(top < screen-100){

project.style.opacity="1";

project.style.transform=
"translateY(0px)";

}

});

});

projects.forEach(project=>{

project.style.opacity="0";

project.style.transform=
"translateY(80px)";

project.style.transition=".8s";

});

console.log("Portfolio Loaded");