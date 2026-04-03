const API = "http://localhost:5000";

// REGISTER
async function register() {
  const name = document.getElementById("name").value;
  const email = document.getElementById("email").value;
  const password = document.getElementById("password").value;

  const res = await fetch(API + "/register", {
    method: "POST",
    headers: {"Content-Type":"application/json"},
    body: JSON.stringify({ name, email, password })
  });

  const data = await res.json();

  const msg = document.getElementById("msg");

  if (res.ok) {
    msg.style.color = "green";
    msg.innerText = data.message;

    setTimeout(()=>{
      window.location.href = "login.html";
    },1500);

  } else {
    msg.style.color = "red";
    msg.innerText = data.message;
  }
}


// LOGIN
async function login() {
  const email = document.getElementById("email").value;
  const password = document.getElementById("password").value;

  const res = await fetch(API + "/login", {
    method: "POST",
    headers: {"Content-Type":"application/json"},
    body: JSON.stringify({ email, password })
  });

  const data = await res.json();

  const msg = document.getElementById("msg");

  if (res.ok) {
    msg.style.color = "green";
    msg.innerText = data.message;

    // store user
    localStorage.setItem("user", JSON.stringify(data.user));

    setTimeout(()=>{
      window.location.href = "index.html";
    },1500);

  } else {
    msg.style.color = "red";
    msg.innerText = data.message;
  }
}