const email = document.getElementById("email");
const password = document.getElementById("password");
const submitBtn = document.getElementById("submit");

submitBtn.addEventListener("click", (e) => {
  if (email.value == "" && password.value == "") {
    alert("Fill both inputs!");
  } else {
    alert("Successfully logged in!");
    window.location.href = "https://oj.ilmhub.uz/";
  }
});
