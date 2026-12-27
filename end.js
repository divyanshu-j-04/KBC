const winScore = document.querySelector(".winScore span");

winScore.textContent = String(localStorage.getItem("quizScore") || 0);

function clickedReplay() {
  localStorage.removeItem("quizScore");
  window.location.href = "./index.html";
}
