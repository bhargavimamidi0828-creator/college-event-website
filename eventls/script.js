function saveData(){

let name=document.getElementById("name").value;
let email=document.getElementById("email").value;
let dept=document.getElementById("dept").value;
let event=document.getElementById("event").value;

let userData={
name:name,
email:email,
dept:dept,
event:event
};

localStorage.setItem(email,JSON.stringify(userData));

alert("Registration Successful!");

}