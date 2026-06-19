const form =
document.getElementById("contactForm");

const popup =
document.getElementById("popup");

form.addEventListener("submit",(e)=>{

e.preventDefault();

let name =
document.getElementById("name").value;

let email =
document.getElementById("email").value;

let subject =
document.getElementById("subject").value;

let message =
document.getElementById("message").value;

if(
name === "" ||
email === "" ||
subject === "" ||
message === ""
){

alert("Please Fill All Fields");

return;

}

popup.style.display = "block";

setTimeout(()=>{

popup.style.display = "none";

},3000);

form.reset();

});

window.addEventListener("scroll",()=>{

const sections =
document.querySelectorAll(
".contact-info,.contact-form"
);

sections.forEach(section=>{

let top =
section.getBoundingClientRect().top;

let screen =
window.innerHeight;

if(top < screen - 100){

section.style.opacity="1";

section.style.transform=
"translateY(0px)";

}

});

});

document
.querySelectorAll(
".contact-info,.contact-form"
)
.forEach(section=>{

section.style.opacity="0";

section.style.transform=
"translateY(80px)";

section.style.transition=".8s";

});

console.log("Contact Page Loaded");