
let form = document.getElementById("form");

form.addEventListener("submit",function(event){
 event.preventDefault();
let name = document.getElementById("name");
let email = document.getElementById("email");
let subject = document.getElementById("subject");
let message = document.getElementById("message");
let password = document.getElementById("password");
   
if(name.value ===""){
    alert("please enter your name");
    return false;
}

if(!email.value.includes("@") || !email.value.includes(".")){
    alert("please write valide email");
    return false;
}

if(password.value ===""){
    alert("please enter your password");
    return false;
}

if(subject.value ===""){
    alert("please choose your subject");
    return false;
}
 
console.log("name", name.value);
console.log("email", email.value);
console.log("subject", subject.value);
console.log("password", password.value);
return true;

})