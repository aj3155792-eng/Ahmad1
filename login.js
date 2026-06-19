const togglePassword =
document.getElementById(
"togglePassword"
);

const password =
document.getElementById(
"password"
);

togglePassword.addEventListener(
"click",
()=>{

if(
password.type === "password"
){

password.type = "text";

togglePassword.classList.remove(
"fa-eye"
);

togglePassword.classList.add(
"fa-eye-slash"
);

}
else{

password.type = "password";

togglePassword.classList.remove(
"fa-eye-slash"
);

togglePassword.classList.add(
"fa-eye"
);

}

}
);

const loginForm =
document.getElementById(
"loginForm"
);

loginForm.addEventListener(
"submit",
(e)=>{

e.preventDefault();

let email =
document.getElementById(
"email"
).value;

let pass =
document.getElementById(
"password"
).value;

if(
email === "" ||
pass === ""
){

alert(
"Please Enter Email And Password"
);

return;

}

alert(
"Login Successful"
);

/*
بعد میں Dashboard Page سے
Connect کریں:

window.location.href =
"dashboard.html";

*/

}
);

console.log(
"Login Page Loaded"
);