const cards = document.querySelectorAll(".card");

window.addEventListener("scroll",()=>{

cards.forEach(card=>{

const top = card.getBoundingClientRect().top;
const screen = window.innerHeight;

if(top < screen - 100){

card.style.opacity="1";
card.style.transform="translateY(0px)";

}

});

});

cards.forEach(card=>{

card.style.opacity="0";
card.style.transform="translateY(80px)";
card.style.transition=".7s";

});

const plans = document.querySelectorAll(".plan");

plans.forEach(plan=>{

plan.addEventListener("mouseenter",()=>{

plan.style.transform="scale(1.08)";

});

plan.addEventListener("mouseleave",()=>{

if(plan.classList.contains("premium")){

plan.style.transform="scale(1.05)";

}else{

plan.style.transform="scale(1)";

}

});

});

console.log("Services Page Loaded");