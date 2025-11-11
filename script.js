let signupBtn = document.getElementById("signupBtn");
let signinBtn = document.getElementById("signinBtn");
let nameField = document.getElementById("nameField");
let title = document.getElementById("title");

signupBtn.onclick = function () {
  nameField.style.display = "block";
  title.innerHTML = "Sign Up";
  signupBtn.classList.add("active");
  signinBtn.classList.remove("active");
};

signinBtn.onclick = function () {
  nameField.style.display = "none";
  title.innerHTML = "Sign In";
  signinBtn.classList.add("active");
  signupBtn.classList.remove("active");
};
