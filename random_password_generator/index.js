const btnE1 = document.querySelector(".btn");
const inputE1 = document.getElementById("input");
const copyIconE1 = document.querySelector(".fa-copy");
const alertContainerE1 = document.querySelector(".alart-container");

btnE1.addEventListener("click", () => {
  createPassword();
});

copyIconE1.addEventListener("click", () => {
  if (inputE1.value) {
    copyPassword();
    alertContainerE1.classList.remove("active");

    setTimeout(() => {
      alertContainerE1.classList.add("active");
    }, 2000);
  }
});

function createPassword() {
  const chars =
    "0123456789asdfghjklzxcvbnmqwertyuiopQWERTYUIOPASDFGHJKLZXCVBNM!@#$%^&*(){}+_?{}[]\/.";
  const passwordLength = 16;
  let password = "";
  for (let index = 0; index < passwordLength; index++) {
    const randomNum = Math.floor(Math.random() * chars.length);
    password += chars.substring(randomNum, randomNum + 1);
  }
  inputE1.value = password;
  alertContainerE1.innerText = password + "copied!";
}

function copyPassword() {
  inputE1.select();
  inputE1.setSelectionRange(0, 999);
  navigator.clipboard.writeText(inputE1.value);
}
