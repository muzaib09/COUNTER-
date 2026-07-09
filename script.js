let countEl = document.getElementById("count");
let btnAdd = document.getElementById("increase");
let btnSub = document.getElementById("decrease");
let btnReset = document.getElementById("reset");
let counter = 0;

countEl.innerHTML = counter;

function add() {
  counter++;
  countEl.innerHTML = counter;
  btnSub.style.visibility = "visible";
}
function sub() {
  if (counter > 0) {
    counter--;
    countEl.innerHTML = counter;
  }
  if (counter === 0) {
    btnSub.style.visibility = "hidden";
  }
}
function reset() {
  counter = 0;
  countEl.innerHTML = counter;
  btnSub.style.visibility = "hidden";
}
