const form = document.getElementById("loginForm");
const message = document.getElementById("message");

form.addEventListener("submit", function(e){
    e.preventDefault();

    const email = document.getElementById("email").value;
    const password = document.getElementById("password").value;

    if(email === "" || password === ""){
        message.style.color = "red";
        message.textContent = "Please fill all fields!";
        return;
    }

    message.style.color = "green";
    message.textContent = "Login Successful!";
});