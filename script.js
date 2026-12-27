const timer = document.querySelector("#timer");
let countdown = 11;
const interval = setInterval(() => {
  countdown--;
  timer.innerHTML = countdown;
  if (countdown <= 0) {
    clearInterval(interval);
    alert("Redirecting you to the first question...");
    window.open("./questions.html", "_blank");
  }
}, 1000);
