window.addEventListener("scroll",()=>{

const boxes=document.querySelectorAll(".box");

boxes.forEach(box=>{

let top=box.getBoundingClientRect().top;

let screen=window.innerHeight;

if(top < screen-100){

box.style.opacity="1";
box.style.transform="translateY(0px)";

}

});

});

const boxes=document.querySelectorAll(".box");

boxes.forEach(box=>{

box.style.opacity="0";

box.style.transform="translateY(80px)";

box.style.transition=".7s";

});

console.log("About Page Loaded");